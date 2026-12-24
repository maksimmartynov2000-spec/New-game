// Service worker: без него приложение только выглядело как PWA — иконка на экране «Домой»
// была, а офлайн-работы не было, и Safari мог в любой момент выбросить кеш, после чего
// игра просто не открывалась. Для инструмента, который берут с собой на занятие, это плохо.
//
// Стратегия намеренно простая и разная для двух видов файлов:
//   — оболочка (index.html, библиотека, иконки, манифест) — сначала сеть, потом кеш.
//     Так обновление приложения доезжает сразу, а если сети нет, открывается сохранённое.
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
const VERSION = 'kluch-v22';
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
    './content/paradoxes.js',
    './content/hints.js',
    './content/challenges.js',
    './content/i18n.js',
    './content/maintenance.js',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(SHELL_CACHE)
            // addAll падает целиком, если хоть один файл не скачался, — поэтому кладём
            // по одному и не срываем установку из-за отсутствующей иконки.
            .then(cache => Promise.all(SHELL_ASSETS.map(url =>
                cache.add(url).catch(() => null)
            )))
            .then(() => self.skipWaiting())
    );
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
        event.respondWith(
            fetch(req, { cache: 'no-store' }).catch(() =>
                caches.match('./content/maintenance.js')
                    .then(hit => hit || new Response('', { status: 504, statusText: 'offline' })))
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

    // Оболочка: сначала сеть, чтобы обновления приезжали без плясок с очисткой кеша;
    // при отсутствии сети отдаём сохранённое.
    event.respondWith(
        fetch(req).then(res => {
            if (res && res.ok) {
                const copy = res.clone();
                caches.open(SHELL_CACHE).then(c => c.put(req, copy));
            }
            return res;
        }).catch(() => caches.match(req).then(hit => {
            if (hit) return hit;
            // Запасной index.html годится только для перехода на страницу. Раньше он
            // отдавался в ответ на ЛЮБОЙ несохранённый запрос — в том числе на <script>,
            // и тогда браузер получал HTML вместо кода и пытался его исполнить. Теперь
            // такой запрос честно падает: не загрузившийся скрипт виден сразу, а игра
            // с молча пропавшим модулем — нет.
            if (req.mode === 'navigate') return caches.match('./index.html');
            return new Response('', { status: 504, statusText: 'offline' });
        }))
    );
});
