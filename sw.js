// Service worker: без него приложение только выглядело как PWA — иконка на экране «Домой»
// была, а офлайн-работы не было, и Safari мог в любой момент выбросить кеш, после чего
// игра просто не открывалась. Для инструмента, который берут с собой на занятие, это плохо.
//
// Стратегия намеренно простая и разная для двух видов файлов:
//   — оболочка (index.html, библиотека, иконки, манифест) — сначала сеть, но не дольше
//     NET_WAIT_MS. Ответила сеть вовремя — страница и все её скрипты берутся из сети, и
//     обновление доезжает сразу. Не ответила (метро, «связь есть, а данных нет») — игра
//     открывается с устройства, а новая версия качается незаметно и включается при
//     следующем запуске. Раньше ожидание сети не ограничивалось ничем: при задержке
//     в 3 с повторный запуск шёл 12 с, при 8 с — 32 с, хотя всё лежало на устройстве.
//
//     Страница и её скрипты всегда ОДНОЙ версии. Поэтому оболочка хранится не россыпью
//     файлов, а «выпусками»: кеш ${VERSION}-shell-<время> заполняется целиком и только
//     потом получает отметку «готово» (DONE). Страница, открытая с устройства, берёт все
//     скрипты из того же выпуска; страница из сети — только из сети. Оборвалась загрузка
//     на середине — недокачанный выпуск выбрасывается, прежний остаётся целым.
//   — картинки — сначала кеш. Они неизменяемые: файл IMG_2427.webp всегда один и тот
//     же, перекачивать его незачем. Сюда же попадает фоновая догрузка со страницы:
//     она просто запрашивает файлы, а кладёт их в кеш этот обработчик.
//
// «Неизменяемые» — это не пожелание, а условие, на котором тут всё держится. В #173
// пять картинок заменили на новые ПОД ТЕМИ ЖЕ ИМЕНАМИ, и у ученика карточка
// «Бесконечная шоколадка» открылась с рогом Гавриила: в кеше лежала картинка
// парадокса, которого в игре уже нет. В репозитории при этом всё было верно, и
// тесты были зелёные. Новая картинка — НОВОЕ ИМЯ ФАЙЛА, старое не используется
// больше никогда. Стережёт это test/images.test.js.
//
// Запросы к Supabase через service worker не проходят вообще (см. fetch ниже): кешировать
// синхронизацию прогресса нельзя ни в каком виде — отдать старый ответ здесь означало бы
// показать ученику вчерашние цифры и, хуже того, слить их обратно на сервер.

// Версия сменена вместе с переводом картинок в WebP: старые PNG лежали в кеше
// картинок под этими же именами, и без смены версии они остались бы там навсегда.
const VERSION = 'kluch-v23';
const SHELL_CACHE = `${VERSION}-shell`;
const IMAGE_CACHE = `${VERSION}-img`;

// Все подключённые скрипты обязаны быть в этом списке. index.html постепенно
// разрезается на файлы, и каждый вынесенный кусок — это ещё один запрос, без которого
// приложение либо теряет часть, либо не запускается вовсе. Проверка в тестах сверяет
// этот список с тегами <script src> в index.html, чтобы следующий вынос не забыли.
const SHELL_ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './splash/splash.js',
    './vendor/supabase.js',
    './js/i18n.js',
    './js/topics.js',
    './js/generator.js',
    './js/mistakes.js',
    './js/charts.js',
    './js/progress.js',
    // Все семь языков, хотя страница грузит только выбранные (js/i18n.js): копия на
    // устройстве докачивает остальные в фоне, и без сети открывается любой язык.
    './content/lang/ru.js',
    './content/lang/en.js',
    './content/lang/en-GB.js',
    './content/lang/de.js',
    './content/lang/fr.js',
    './content/lang/es.js',
    './content/lang/zh.js',
    './content/maintenance.js',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png'
];

// Сколько ждать сеть, прежде чем открыть игру с устройства. Две секунды: на нормальной
// связи страница успевает с запасом, а дольше ребёнок у пустого экрана не ждёт.
const NET_WAIT_MS = 2000;
// Скрипт страницы из сети, если сеть потом застряла: дольше ждать нельзя, а подставлять
// старый скрипт под новую страницу — тем более. Отказ ловит guardHalfUpdate на странице:
// она один раз перезапускается и открывается целиком с устройства.
const NET_SCRIPT_MS = 10000;
const SNAP_PREFIX = `${VERSION}-shell-`;
const DONE = './__complete';
const SHELL_URLS = SHELL_ASSETS.map(u => new URL(u, self.location).href);
const SHELL_SET = new Set(SHELL_URLS);
const LANG_FILE = /\/content\/lang\/[^/]+\.js$/;
const PAGE_URL = new URL('./index.html', self.location).href;
const ROOT_URL = new URL('./', self.location).href;

const offline = () => new Response('', { status: 504, statusText: 'offline' });
const timeout = (ms) => new Promise(resolve => setTimeout(() => resolve(null), ms));
const stamp = () => String(Date.now()).padStart(15, '0');

// Готовые выпуски, свежий первым. Прежний кеш одного уровня (${VERSION}-shell, до 12.2026)
// годится как запасной, пока не появился первый настоящий выпуск.
async function readySnapshots() {
    const names = (await caches.keys()).filter(k => k.startsWith(SNAP_PREFIX)).sort().reverse();
    const out = [];
    for (const n of names) if (await (await caches.open(n)).match(DONE)) out.push(n);
    return out;
}
async function currentSnapshot() {
    const ready = await readySnapshots();
    if (ready.length) return ready[0];
    return (await caches.has(SHELL_CACHE)) ? SHELL_CACHE : null;
}
// Держим два готовых выпуска: свежий и предыдущий (им ещё может пользоваться открытая
// страница). Недокачанные старше десяти минут — мусор от оборванной загрузки.
async function prune() {
    const ready = await readySnapshots();
    const keep = new Set(ready.slice(0, 2));
    const now = Date.now();
    for (const k of await caches.keys()) {
        if (!k.startsWith(SNAP_PREFIX) || keep.has(k) || busy.has(k)) continue;
        const born = Number(k.slice(SNAP_PREFIX.length)) || 0;
        if (ready.includes(k) || now - born > 10 * 60 * 1000) await caches.delete(k);
    }
    if (ready.length && await caches.has(SHELL_CACHE)) await caches.delete(SHELL_CACHE);
}

// Выпуски, которые сейчас заполняются, — их уборка не трогает.
const busy = new Set();

// Скачать выпуск целиком в новый кеш и отметить готовым. Хоть один файл не доехал —
// выпуск выбрасывается: лучше старая игра целиком, чем новая страница со старым скриптом.
let filling = null;
function fillSnapshot() {
    if (filling) return filling;
    const name = SNAP_PREFIX + stamp();
    busy.add(name);
    filling = (async () => {
        const cache = await caches.open(name);
        try {
            await Promise.all(SHELL_URLS.map(async url => {
                const res = await fetch(url, { cache: 'no-store' });
                if (!res || !res.ok) throw new Error('не скачался ' + url);
                await cache.put(url, res);
            }));
            await cache.put(DONE, new Response(stamp()));
            return name;
        } catch (e) {
            await caches.delete(name);
            return null;
        } finally {
            busy.delete(name);
            await prune().catch(() => {});
        }
    })().finally(() => { filling = null; });
    return filling;
}

// Страница пришла из сети: её файлы складываем в свой выпуск по мере загрузки, и когда
// собраны все — недостающие (иконки, манифест) докачиваем и ставим «готово». Так
// обновление на хорошей связи сохраняется без второй загрузки тех же файлов.
const stages = new Map();   // имя выпуска → { broken, sealing }
async function stagePut(name, url, res) {
    const st = stages.get(name);
    if (!st || st.broken) return;
    const cache = await caches.open(name);
    await cache.put(url, res);
    if (url === PAGE_URL || url === ROOT_URL) await cache.put(url === PAGE_URL ? ROOT_URL : PAGE_URL, (await cache.match(url)).clone());
    const have = new Set((await cache.keys()).map(r => r.url));
    // Страница почти собрана — докачиваем остальное и запечатываем.
    // Файлы языков не считаем: страница грузит только выбранные, остальные докачиваются здесь же.
    if (!st.sealing && have.has(PAGE_URL) && SHELL_URLS.filter(u => !have.has(u) && !LANG_FILE.test(u)).length <= 6) {
        st.sealing = (async () => {
            await new Promise(r => setTimeout(r, 1500));   // дать странице дозапросить своё
            const left = SHELL_URLS.filter(u => !have.has(u));
            const now = new Set((await cache.keys()).map(r => r.url));
            for (const url of left) {
                if (now.has(url)) continue;
                const r = await fetch(url, { cache: 'no-store' });
                if (!r || !r.ok) throw new Error('не скачался ' + url);
                await cache.put(url, r);
            }
            if (stages.get(name).broken) throw new Error('выпуск сломан');
            await cache.put(DONE, new Response(stamp()));
        })().catch(() => caches.delete(name)).finally(() => { stages.delete(name); busy.delete(name); prune().catch(() => {}); });
    }
}

// Какой выпуск у какой страницы. По clientId; где его нет (старый Safari) — по последнему
// переходу, если он был только что: скрипты страницы запрашиваются сразу за ней.
const pages = new Map();     // clientId → { mode: 'net'|'cache', name }
let lastNav = null;           // { mode, name, at }
function pageOf(event) {
    const id = event.clientId || '';
    if (id && pages.has(id)) return pages.get(id);
    if (lastNav && Date.now() - lastNav.at < 20000) return lastNav;
    return null;
}
function remember(event, rec) {
    lastNav = Object.assign({ at: Date.now() }, rec);
    const id = event.resultingClientId || '';
    if (id) pages.set(id, rec);
    if (pages.size > 20) pages.delete(pages.keys().next().value);
}

self.addEventListener('install', (event) => {
    // Первый выпуск — при установке. Не скачался целиком — установка всё равно идёт:
    // игра работает из сети и соберёт выпуск при первом же запуске.
    event.waitUntil(fillSnapshot().catch(() => null).then(() => self.skipWaiting()));
});

// Удаляем только СВОИ прежние копии. Адрес github.io общий для всех приложений
// владельца, и хранилище кешей у них одно на всех: прежнее правило «всё, что не
// текущая версия» стирало офлайн-копии соседних приложений, и они переставали
// открываться без интернета. Свои копии за всю историю назывались только
// kluch-v1 … kluch-v22 с хвостом -shell или -img — по этому образцу и ищем.
const OWN_CACHE = /^kluch-v\d+-/;

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k => OWN_CACHE.test(k) && !k.startsWith(VERSION + '-')).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);

    // Чужие домены (в первую очередь Supabase) не трогаем совсем — пусть идут напрямую.
    if (url.origin !== self.location.origin) return;

    // Файл технических работ — ЕДИНСТВЕННЫЙ, который никогда не отдаётся из кеша и
    // никогда в кеш не кладётся. Он и существует затем, чтобы доехать до уже открытого
    // приложения; отданная из кеша копия означала бы, что заглушка просто не появилась.
    // Приложение перезапрашивает его раз в минуту с меткой времени в адресе — если бы
    // мы эти адреса складывали, кеш рос бы по записи в минуту и никогда не чистился.
    // Сети нет — отдаём копию, сохранённую при установке: она без метки времени.
    if (url.pathname.endsWith('/content/maintenance.js')) {
        // Сеть застряла дольше NET_WAIT_MS — тоже копия: файл подключён в <head>, и иначе
        // вся игра ждала бы его вместе с сетью. Свежий приложение само перечитает (раз в
        // минуту, с меткой времени), и он снова пойдёт из сети.
        // Перечитывание со страницы (адрес с меткой ?t=) — только сеть, сколько бы ни шла:
        // ради него этот файл и существует. Копия — лишь при обрыве, как раньше.
        const net = fetch(req, { cache: 'no-store' });
        const saved = () => caches.match('./content/maintenance.js');
        const live = url.searchParams.has('t');
        event.respondWith(
            Promise.race([net.catch(() => null), live ? net.catch(() => null) : timeout(NET_WAIT_MS)]).then(res => res
                || saved().then(hit => hit || net).catch(() => offline()))
                .catch(() => saved().then(hit => hit || offline()))
        );
        return;
    }

    // Картинки: сначала кеш. Файлы неизменяемые, гонять их по сети повторно незачем.
    if (/\.(png|webp|jpg|jpeg|svg|ico)$/i.test(url.pathname)) {
        event.respondWith(
            caches.match(req).then(hit => hit || fetch(req).then(res => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(IMAGE_CACHE).then(c => c.put(req, copy));
                }
                return res;
            }).catch(() => hit))
        );
        return;
    }

    // Оболочка — переход на страницу. Сеть, но не дольше NET_WAIT_MS (если на
    // устройстве есть готовый выпуск); иначе — страница из выпуска, а новая версия
    // качается в фоне и включится при следующем запуске.
    if (req.mode === 'navigate') {
        event.respondWith((async () => {
            const snap = await currentSnapshot();
            const net = fetch(req);
            const res = await (snap ? Promise.race([net.catch(() => null), timeout(NET_WAIT_MS)]) : net.catch(() => null));
            if (res && res.ok) {
                const name = SNAP_PREFIX + stamp();
                busy.add(name);
                stages.set(name, { broken: false, sealing: null });
                remember(event, { mode: 'net', name });
                const key = url.pathname.endsWith('/') ? ROOT_URL : PAGE_URL;
                event.waitUntil(stagePut(name, key, res.clone()).catch(() => {}));
                return res;
            }
            if (snap) {
                remember(event, { mode: 'cache', name: snap });
                event.waitUntil(fillSnapshot().catch(() => null));
                const cache = await caches.open(snap);
                const hit = await cache.match(req, { ignoreSearch: true }) || await cache.match(PAGE_URL) || await cache.match(ROOT_URL);
                if (hit) return hit;
            }
            return res || offline();
        })());
        return;
    }

    // Файлы страницы: из того же источника, откуда пришла сама страница.
    const page = pageOf(event);
    if (page && page.mode === 'cache' && SHELL_SET.has(url.origin + url.pathname)) {
        event.respondWith(caches.open(page.name)
            .then(c => c.match(req, { ignoreSearch: true }))
            .then(hit => hit || fetch(req))
            .catch(() => offline()));
        return;
    }
    if (page && page.mode === 'net') {
        // Только сеть: старый скрипт под новую страницу не подставляем никогда.
        event.respondWith(Promise.race([fetch(req), timeout(NET_SCRIPT_MS)]).then(res => {
            if (!res || !res.ok) throw new Error('сеть не отдала ' + url.pathname);
            if (SHELL_SET.has(url.origin + url.pathname)) event.waitUntil(stagePut(page.name, url.origin + url.pathname, res.clone()).catch(() => {}));
            return res;
        }).catch(() => {
            const st = stages.get(page.name);
            if (st) st.broken = true;
            return offline();
        }));
        return;
    }

    // Чей запрос — неизвестно (страница открыта прежним service worker'ом): как раньше,
    // сеть, а без сети — сохранённое.
    event.respondWith(
        fetch(req).catch(() => caches.match(req).then(hit => {
            if (hit) return hit;
            // Запасной index.html годится только для перехода на страницу. Раньше он
            // отдавался в ответ на ЛЮБОЙ несохранённый запрос — в том числе на <script>,
            // и тогда браузер получал HTML вместо кода и пытался его исполнить. Теперь
            // такой запрос честно падает: не загрузившийся скрипт виден сразу, а игра
            // с молча пропавшим модулем — нет.
            if (req.mode === 'navigate') return caches.match('./index.html');
            return offline();
        }))
    );
});
