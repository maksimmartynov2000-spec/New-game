// Тесты игры без регистрации и переезда прогресса в новый аккаунт.
//
// Зачем. «Играть без регистрации» и мягкое напоминание «заведи аккаунт, а то потеряешь»
// держатся на одном обещании: у гостя ЕСТЬ что терять. Если гостевой прогресс не
// переживает перезагрузку или не переезжает в аккаунт целиком — обещание ложное, и
// лучше бы кнопки не было вовсе.
//
// Отдельная опасность — служебный код гостя. Он не должен попасть на сервер ни при
// каких обстоятельствах: в базе такой строки быть не может, а попытка синхронизации
// под ним — это мусор в чужой таблице и ошибки в консоли у ребёнка.
//
// Как запускать:  node test/guest.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SQL = fs.readFileSync(path.join(ROOT, 'supabase', 'self-register.sql'), 'utf8');

// ---------- модуль Progress в песочнице с общим «диском» ----------
// disk передаётся снаружи, чтобы можно было пережить перезагрузку: новый экземпляр
// модуля читает то же хранилище, что записал предыдущий.
function loadProgress(disk) {
    const moduleSrc = fs.readFileSync(path.join(ROOT, 'js', 'progress.js'), 'utf8');
    const store = disk || {};
    const sandbox = {
        console, Math, Number, Object, Array, String, JSON, Set, Map, Date,
        isNaN, parseInt, parseFloat, Promise,
        localStorage: {
            getItem: (k) => (k in store ? store[k] : null),
            setItem: (k, v) => { store[k] = String(v); },
            removeItem: (k) => { delete store[k]; }
        },
        setTimeout: () => 0, clearTimeout: () => {},
        setInterval: () => 0, clearInterval: () => {}
    };
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    vm.runInContext(moduleSrc + '\n;globalThis.Progress = Progress;', sandbox,
                    { filename: 'js/progress.js' });
    sandbox.Progress.init();
    return { P: sandbox.Progress, store };
}

// ---------- раннер ----------
let passed = 0, failed = 0;
const failures = [];
const queue = [];
function test(name, fn) {
    queue.push(async () => {
        try { await fn(); passed++; console.log(`  ✓ ${name}`); }
        catch (e) { failed++; failures.push({ name, message: e.message }); console.log(`  ✗ ${name}\n      ${e.message}`); }
    });
}
function group(name) { queue.push(async () => console.log(`\n${name}`)); }
function assert(cond, msg) { if (!cond) throw new Error(msg || 'не выполнилось'); }
function eq(a, b, what) { assert(a === b, `${what}: ожидалось ${JSON.stringify(b)}, получено ${JSON.stringify(a)}`); }

group('Гостевой прогресс не пропадает');

test('гость переживает перезагрузку', async () => {
    // Ровно то, на чём прежний анонимный режим ломался: playerCode был null,
    // profiles его не хранил, и init() собирал пустое состояние.
    const disk = {};
    const a = loadProgress(disk);
    a.P.startGuest();
    a.P.recordAnswer('integer+:add:1', 'correct', 1200);
    a.P.recordAnswer('integer+:add:1', 'correct', 1100);

    const b = loadProgress(disk);          // «закрыли и открыли заново»
    eq(b.P.isGuest(), true, 'после перезапуска гость перестал быть гостем');
    eq(b.P.get().totals.correct, 2, 'верные ответы гостя не пережили перезапуск');
});

test('гость продолжает с того же места, а не с экрана входа', async () => {
    // bootCodeScreen обязан узнать гостя и не спрашивать его заново.
    const m = HTML.match(/function bootCodeScreen\(\) \{[\s\S]*?\n        \}/);
    assert(m, 'bootCodeScreen не найден — срез сломался');
    assert(/isGuest\(\)/.test(m[0]),
        'запуск не отличает гостя — при каждом открытии его будет встречать экран входа');
});

group('Гость не уходит на сервер');

test('обычная синхронизация гостя не отправляет', async () => {
    const { P } = loadProgress();
    P.startGuest();
    const log = [];
    P.attachRemote({
        async read() { log.push('read'); return {}; },
        async write() { log.push('write'); },
        writeKeepalive() { log.push('farewell'); return true; }
    });
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    await P.flush(true);                   // даже с force
    eq(log.length, 0, `гость постучался на сервер: ${log.join(', ')}`);
});

test('гостю приписали пароль — он всё равно не уходит на сервер', async () => {
    // Проверка именно ЯВНОГО запрета в flush(). Без пароля гость не отправляется и так:
    // подтверждать личность нечем, и flush выходит раньше. Первая версия этой проверки
    // не заметила подсадки «убрать явный запрет» — потому что проверяла не то. Здесь
    // гостю нарочно приписывается пароль, то есть воспроизводится ровно та ошибка,
    // ради которой запрет и стоит.
    const { P } = loadProgress();
    P.switchTo(P.GUEST_CODE, 'случайно-приписанный-пароль');
    const log = [];
    P.attachRemote({
        async read() { log.push('read'); return {}; },
        async write() { log.push('write'); },
        writeKeepalive() { log.push('farewell'); return true; }
    });
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    await P.flush(true);
    eq(log.length, 0, `служебный код ушёл на сервер: ${log.join(', ')}`);
    eq(P.farewell(), false, 'гостю с паролем разрешили прощальную запись');
});

test('прощальная запись гостя не отправляет', async () => {
    const { P } = loadProgress();
    P.startGuest();
    const log = [];
    P.attachRemote({
        async read() { return {}; }, async write() {},
        writeKeepalive() { log.push('farewell'); return true; }
    });
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    eq(P.farewell(), false, 'гостю разрешили прощальную запись');
    eq(log.length, 0, 'служебный код ушёл на сервер при закрытии вкладки');
});

test('служебный код не похож на человеческий и не пройдёт проверку сервера', async () => {
    const { P } = loadProgress();
    // Сервер требует три знака из букв, цифр, дефиса и подчёркивания (см.
    // supabase/self-register.sql). Служебный код обязан этой проверке НЕ удовлетворять,
    // иначе однажды кто-то заведёт себе такой логин руками.
    assert(!/^[A-Za-z0-9А-Яа-яЁё_-]+$/.test(P.GUEST_CODE),
        `служебный код «${P.GUEST_CODE}» человек может ввести как обычный логин`);
});

group('Переезд в аккаунт');

test('прогресс переезжает целиком', async () => {
    const { P } = loadProgress();
    P.startGuest();
    P.recordAnswer('integer+:mul:2', 'correct', 900);
    P.recordAnswer('integer+:mul:2', 'wrong', 3000);
    P.recordPuzzleCompleted();
    const before = JSON.parse(JSON.stringify(P.get().totals));

    eq(P.adoptGuest('MASHA', 'secret'), true, 'переезд не состоялся');
    eq(P.isGuest(), false, 'после переезда всё ещё гость');
    eq(P.getCode(), 'MASHA', 'код профиля не сменился');
    eq(JSON.stringify(P.get().totals), JSON.stringify(before), 'счётчики изменились при переезде');
    // Именно 'solo', а не 'self': 'self' означает репетитора, и вчерашний гость
    // получил бы доступ ко всем разделам, включая те, что ещё в разработке.
    eq(P.get().accountType, 'solo', 'аккаунт из гостя заведён с правами репетитора');
});

test('после переезда гостевого профиля больше нет', async () => {
    const disk = {};
    const a = loadProgress(disk);
    a.P.startGuest();
    a.P.recordAnswer('integer+:add:1', 'correct', 1000);
    a.P.adoptGuest('MASHA', 'secret');

    const b = loadProgress(disk);
    eq(b.P.isGuest(), false, 'после перезапуска вернулись в гостя');
    // Гостевой профиль не должен остаться на устройстве вторым «призраком»
    // с копией того же прогресса.
    const codes = b.P.listProfiles().map(p => p.code || p);
    assert(codes.indexOf(a.P.GUEST_CODE) < 0,
        `гостевой профиль остался на устройстве: ${JSON.stringify(codes)}`);
});

test('переезд не затирает уже существующий профиль', async () => {
    const { P } = loadProgress();
    P.switchTo('MASHA', 'pw');              // этот профиль уже есть на устройстве
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    P.startGuest();
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    eq(P.adoptGuest('MASHA', 'pw'), false, 'переезд поверх чужого профиля разрешён');
    eq(P.isGuest(), true, 'после отказа перестали быть гостем');
});

test('переезд возможен только из гостя', async () => {
    const { P } = loadProgress();
    P.switchTo('PETYA', 'pw');
    eq(P.adoptGuest('MASHA', 'pw'), false, 'обычному профилю разрешили «переезд»');
    eq(P.getCode(), 'PETYA', 'профиль сменился, хотя переезд должен был отказать');
});

test('после переезда прогресс уходит на сервер', async () => {
    const { P } = loadProgress();
    P.startGuest();
    P.recordAnswer('integer+:add:1', 'correct', 1000);
    const log = [];
    P.attachRemote({
        async read() { return {}; },
        async write() { log.push('write'); },
        writeKeepalive() { return true; }
    });
    P.adoptGuest('MASHA', 'secret');
    await P.flush(true);
    assert(log.includes('write'), 'заведённый аккаунт всё ещё не синхронизируется');
});

group('То, что сломалось у живого человека');

test('полный доступ есть только у репетитора', () => {
    // Раньше правило звучало «не ученик — значит всё открыто», и это было верно, пока
    // «self» означало только репетитора. С гостем и самостоятельной регистрацией под то
    // же слово попали дети с улицы — и получили права репетитора: им открывались
    // отрицательные, десятичные и дроби, то есть разделы, которые ещё в разработке.
    const m = HTML.match(/function hasFullAccess\(\)[\s\S]*?\n        \}/);
    assert(m, 'hasFullAccess не найдена — срез сломался');
    assert(/type === 'solo'\) return false/.test(m[0]),
        'самостоятельный игрок снова получает полный доступ ко всем разделам');
    assert(/type === 'self'\) return true/.test(m[0]),
        'репетитор потерял полный доступ — это сломает ему работу с учениками');
});

test('ворота по звёздам действуют и на самостоятельных', () => {
    // Иначе зарегистрировавшийся сам открывал бы все пять звёзд сразу, а ученик
    // репетитора — нет. Правила должны быть одни.
    const m = HTML.match(/function levelGateApplies\(\)[\s\S]*?\n        \}/);
    assert(m, 'levelGateApplies не найдена — срез сломался');
    assert(/'solo'/.test(m[0]),
        'самостоятельному игроку звёзды открыты без счёта, в отличие от ученика');
});

test('в базе самостоятельный аккаунт заводится как solo', () => {
    // Если сервер поставит 'self', приложение сочтёт ребёнка репетитором при первом же
    // входе с другого устройства — там локальной копии нет, и тип приедет с сервера.
    assert(/'solo'/.test(SQL),
        'session_register всё ещё заводит аккаунт с типом репетитора');
    assert(!/\n    'self',/.test(SQL),
        'в колонке account_type осталось значение репетитора');
});

test('регистрация без гостя заводит самостоятельного, а не репетитора', () => {
    // Здесь стояло accountType: 'self' — со времён, когда третьего типа ещё не было.
    // До первой удачной синхронизации ребёнок был «репетитором» и видел всё.
    const m = HTML.match(/async function doRegister\(\)[\s\S]*?\n        \}\n/);
    assert(m, 'doRegister не найдена — срез сломался');
    assert(/switchTo\(code, pw, \{ accountType: 'solo' \}\)/.test(m[0]),
        'новый аккаунт без гостя заводится не как solo');
    assert(!/accountType: 'self'/.test(m[0]), 'при регистрации остался тип репетитора');
});

// Сервер со старой версией session_register: тип в колонке — 'self', и каждое
// сохранение принудительно ставит его в состояние (pin_identity). Так и было на
// живой базе: ребёнок проходил гостем до сотого ответа, заводил аккаунт, а после
// первой синхронизации без новых ответов (ничья по времени — побеждает сервер)
// становился репетитором. Открывалось всё: разделы и все пять звёзд.
function pinnedServer(type) {
    const row = { state: { schema: 2, updatedAt: 0, accountType: type, ownerCode: null } };
    return {
        row,
        driver: {
            async read() { return JSON.parse(JSON.stringify(row.state)); },
            async write(code, auth, st) {
                const copy = JSON.parse(JSON.stringify(st));
                copy.accountType = type; copy.ownerCode = null;
                row.state = copy;
            },
            writeKeepalive() { return true; }
        }
    };
}

test('сервер со старым «self» не делает из ребёнка репетитора (через гостя)', async () => {
    const { P } = loadProgress();
    P.startGuest();
    for (let i = 0; i < 100; i++) P.recordAnswer('integer+:add:1', 'correct', 1500);
    P.adoptGuest('MASHA', 'secret12');
    P.setToken('MASHA', 'tok');
    P.attachRemote(pinnedServer('self').driver);
    await P.flush(true);       // первая: локальная копия новее — побеждает она
    await P.flush(true);       // вторая: ничья — раньше здесь побеждал сервер
    await P.flush(true);
    eq(P.getAccountType(), 'solo', 'после синхронизаций ребёнок стал репетитором');
});

test('сервер со старым «self» не делает из ребёнка репетитора (без гостя)', async () => {
    const { P } = loadProgress();
    P.switchTo('PETYA', 'secret12', { accountType: 'solo' });
    P.setToken('PETYA', 'tok');
    P.attachRemote(pinnedServer('self').driver);
    await P.flush(true);
    P.recordAnswer('integer+:add:1', 'correct', 1500);
    await P.flush(true);
    await P.flush(true);
    eq(P.getAccountType(), 'solo', 'после синхронизаций ребёнок стал репетитором');
});

test('слияние: самостоятельный не становится репетитором ни в какую сторону', () => {
    const { P } = loadProgress();
    const st = (type, at) => ({ schema: 2, updatedAt: at, accountType: type, ownerCode: null });
    [[1, 1], [1, 2], [2, 1]].forEach(([x, y]) => {
        eq(P._merge(st('solo', x), st('self', y)).accountType, 'solo', `solo@${x} + self@${y}`);
        eq(P._merge(st('self', x), st('solo', y)).accountType, 'solo', `self@${x} + solo@${y}`);
    });
    // А репетитор остаётся репетитором, и ученик — учеником: правило «свежее
    // побеждает» для них прежнее.
    eq(P._merge(st('self', 1), st('self', 2)).accountType, 'self', 'репетитор потерял свой тип');
    eq(P._merge(st('self', 0), st('linked', 0)).accountType, 'self', 'ничья: сервер (первый) побеждает');
    eq(P._merge(st('linked', 0), st('self', 0)).accountType, 'linked', 'ничья: ученик с сервера затёрт заготовкой');
});

test('регистрация открывается поверх профиля, а не под ним', () => {
    // Было: у профиля z-index 230, у регистрации 211. Кнопка «Сохранить прогресс»
    // выглядела мёртвой, а при закрытии профиля из-под него появлялась форма.
    const reg = HTML.match(/id="registerScreen"[^>]*z-index:\s*(\d+)/);
    const prof = HTML.match(/id="profileScreen"[^>]*z-index:\s*(\d+)/);
    assert(reg && prof, 'не найдены слои экранов регистрации и профиля');
    assert(Number(reg[1]) > Number(prof[1]),
        `регистрация (${reg[1]}) ниже профиля (${prof[1]}) — она откроется под ним`);
});

test('закрытая регистрация обязательно куда-то приводит', () => {
    // Куда именно — проверяет test/auth-doors.test.js в настоящем браузере. Здесь только
    // то, что решение принимается по тому, ОТКУДА пришли, а не по одному признаку
    // «из профиля»: на этом одном признаке гость оставался без единого экрана.
    const m = HTML.match(/function returnFromRegister\(\)[\s\S]*?\n        \}/);
    assert(m, 'returnFromRegister не найдена — срез сломался');
    assert(/registerReturnTo === 'profile'/.test(m[0]) && /registerReturnTo === 'game'/.test(m[0]),
        'возврат не различает, откуда позвали регистрацию');
    assert(/configScreen/.test(m[0]),
        'нет ветки «обратно в игру» — закрытая регистрация покажет пустоту');
});

test('половина обновления не оставляет приложение мёртвым', () => {
    // index.html и js/*.js — разные файлы, и на медленной связи браузер может взять
    // одни из сети, а другие из кеша. Тогда разметка новая, код старый, и приложение
    // застревает без единой кнопки.
    const m = HTML.match(/function guardHalfUpdate\(\)[\s\S]*?\n        \}\)\(\);/);
    assert(m, 'страховки от половинчатого обновления нет');
    assert(/typeof Progress === 'undefined'/.test(m[0]),
        'проверка идёт не через typeof — Progress объявлен как const и в window не попадает');
    // Перезагрузка — через quietReload(): после неё нет длинной заставки (splash/splash.js).
    assert(/sessionStorage/.test(m[0]) && /quietReload\(\)/.test(m[0]),
        'нет одноразовой перезагрузки — либо не чинится, либо зациклится');
});

group('Выход из профиля');

test('выход убирает профиль с устройства, а не просто переключает', async () => {
    // Если профиль остаётся, он виден в списке и открывается обратно одним касанием
    // без пароля. Тогда «выйти» означало бы «переключиться», а это у нас уже есть.
    const disk = {};
    const a = loadProgress(disk);
    a.P.switchTo('MASHA', 'secret12');
    a.P.setToken('MASHA', 'tok');
    a.P.recordAnswer('integer+:add:1', 'correct', 1000);
    eq(a.P.logout(), true, 'выход не состоялся');
    eq(a.P.getCode(), null, 'после выхода профиль всё ещё активен');

    const b = loadProgress(disk);              // «закрыли и открыли заново»
    eq(b.P.getCode(), null, 'после перезапуска вернулись в тот же профиль');
    const codes = b.P.listProfiles().map(p => p.code || p);
    assert(codes.indexOf('MASHA') < 0,
        `профиль остался на устройстве после выхода: ${JSON.stringify(codes)}`);
});

test('выход уносит с собой ключи от аккаунта', async () => {
    // Токен живёт 90 дней и сам по себе является ключом. Оставить его на устройстве,
    // с которого вышли, — то же самое, что не выходить.
    const { P } = loadProgress();
    P.switchTo('MASHA', 'secret12');
    P.setToken('MASHA', 'tok');
    P.logout();
    eq(P.getTokenFor('MASHA'), null, 'токен остался на устройстве после выхода');
    eq(P.getPasswordFor('MASHA'), null, 'пароль остался на устройстве после выхода');
});

test('выходить не из чего — выход честно отказывает', async () => {
    const { P } = loadProgress();
    eq(P.logout(), false, 'выход «сработал» без активного профиля');
});

test('перед выходом прогресс отправляют на сервер и проверяют результат', () => {
    // Выход стирает локальную копию. Если отправить и не проверить, всё, что не успело
    // уехать, пропадёт молча — а это ровно то, чего мы весь день избегали.
    const m = HTML.match(/async function logoutHere\(\)[\s\S]*?\n        \}\n/);
    assert(m, 'logoutHere не найден — срез сломался');
    const flushAt = m[0].indexOf('Progress.flush(true)');
    const logoutAt = m[0].lastIndexOf('Progress.logout()');
    assert(flushAt >= 0, 'перед выходом прогресс на сервер не отправляется');
    assert(flushAt < logoutAt, 'профиль стирается раньше, чем прогресс уходит на сервер');
    assert(/if \(!sent\)/.test(m[0]),
        'результат отправки не проверяется — потеря пройдёт молча');
});

test('гостя предупреждают, что выход сотрёт всё', () => {
    const m = HTML.match(/async function logoutHere\(\)[\s\S]*?\n        \}\n/);
    assert(/isGuest\(\)/.test(m[0]), 'гость выходит по общему пути, а терять ему больше всех');
    assert(/danger: true/.test(m[0]), 'необратимый выход гостя не помечен опасным');
});

group('Свой логин и пароль');

test('логин можно скопировать, пароль — нельзя показать', () => {
    assert(/function copyOwnCode\(\)/.test(HTML), 'логин нельзя скопировать');
    // Пароля нет ни на устройстве (стирается после обмена на токен), ни на сервере
    // (только хэш). Любая кнопка «показать пароль» в профиле была бы обманом.
    assert(!/getPasswordFor\([^)]*\)[^;]*innerText|Показать пароль аккаунта|Твой пароль:/.test(HTML),
        'в профиле появился показ пароля — прочитать его неоткуда, это обман');
});

test('свой пароль можно сменить, и приложение берёт новый токен', () => {
    // Сервер гасит все сессии при смене, включая текущую. Без нового токена приложение
    // продолжит ходить со старым и получит отказ на первом же запросе.
    const m = HTML.match(/async function changeOwnPassword\(\)[\s\S]*?\n        \}\n/);
    assert(m, 'смены своего пароля в приложении нет');
    assert(/session_change_own_password/.test(m[0]), 'зовётся не та функция сервера');
    assert(/session_login/.test(m[0]) && /setToken/.test(m[0]),
        'после смены пароля новый токен не берётся — приложение останется с мёртвым');
});

test('ученику смену пароля не предлагают', () => {
    // На сервере это запрещено (not_allowed), и прятать кнопку правильнее, чем
    // показывать её и потом объяснять отказ.
    const m = HTML.match(/async function changeOwnPassword\(\)[\s\S]*?\n        \}\n/);
    assert(/getAccountType\(\) === 'linked'/.test(m[0]),
        'ученик может попытаться сменить пароль и получит непонятный отказ');
});

group('Регистрация собрана правильно');

test('в приложении есть все три двери', () => {
    assert(/playAsGuest\(\)/.test(HTML), 'нет входа без регистрации');
    assert(/openRegisterScreen\(\)/.test(HTML), 'нет перехода к регистрации');
    assert(/loginWithExistingCode\(\)/.test(HTML), 'пропал обычный вход');
});

test('повтора пароля нет, а глазик есть', () => {
    // Решение принято осознанно: повтор дети проваливают чаще, чем он что-то спасает,
    // и заменён он именно возможностью увидеть набранное.
    assert(/togglePassword\(/.test(HTML), 'нечем показать пароль — проверить себя ребёнку нечем');
    assert(!/Повтори пароль|Повторите пароль|repeatPassword/i.test(HTML),
        'вернулось поле повтора пароля');
});

test('почты в регистрации нет', () => {
    const m = HTML.match(/id="registerScreen"[\s\S]*?\n    <\/div>/);
    assert(m, 'экран регистрации не найден — срез сломался');
    assert(!/type="email"|Почта|E-mail|email/i.test(m[0]),
        'в регистрации появилась почта — это лишние данные ребёнка');
});

test('пороги в приложении и на сервере совпадают', () => {
    const codeMin = HTML.match(/REG_CODE_MIN\s*=\s*(\d+)/);
    const pwMin = HTML.match(/REG_PW_MIN\s*=\s*(\d+)/);
    assert(codeMin && pwMin, 'пороги регистрации не найдены');
    const sqlCode = SQL.match(/length\(btrim\(p_code\)\)\s*<\s*(\d+)/);
    const sqlPw = SQL.match(/length\(p_password\)\s*<\s*(\d+)/);
    assert(sqlCode && sqlPw, 'пороги не найдены в self-register.sql');
    eq(sqlCode[1], codeMin[1], 'порог логина в базе и в приложении разошёлся');
    eq(sqlPw[1], pwMin[1], 'порог пароля в базе и в приложении разошёлся');
});

test('сервер не принимает состояние при регистрации', () => {
    // Иначе любой одним запросом заводил бы себе аккаунт с любыми цифрами.
    assert(!/p_state/.test(SQL),
        'session_register принимает состояние из браузера — это дыра в статистике');
});

test('подсказка под полями короткая, пока не во что упереться', () => {
    // Читать правила до того, как в них упёрся, ребёнок не станет. Поэтому по умолчанию
    // стоит одна короткая строчка, а длинное объяснение приходит только на ошибку —
    // и говорит ровно про то, во что упёрся именно он.
    const m = HTML.match(/function registerHint\([\s\S]*?\n        \}/);
    assert(m, 'registerHint не найден — срез сломался');
    assert(/return null;/.test(m[0]),
        'подсказка ничего не возвращает как «всё в порядке» — длинный текст будет висеть всегда');
    // Три разные беды — три разные строчки, а не одна на все случаи.
    const texts = m[0].match(/t f?\(|tf?\('/g) || [];
    assert(texts.length >= 3,
        `объяснений всего ${texts.length} — на все беды одна строчка не годится`);
    const call = HTML.match(/function onRegisterInput\(\)[\s\S]*?\n        \}/);
    assert(call && /registerHint\(/.test(call[0]),
        'подсказка считается, но на экран не попадает');
});

test('запрещённые знаки в логине ловятся до нажатия кнопки', () => {
    // Иначе «маша!» уедет на сервер и вернётся общим отказом, из которого не понять,
    // что именно не так.
    const m = HTML.match(/const REG_CODE_RE = (.+);/);
    assert(m, 'в приложении нет проверки знаков логина — она есть только на сервере');
    const re = new RegExp(m[1].trim().replace(/^\/|\/$/g, ''));
    assert(re.test('masha7') && re.test('Маша_1') && re.test('ma-sha'),
        'обычные логины отвергаются');
    assert(!re.test('маша!') && !re.test('ма ша') && !re.test('ma.sha'),
        'служебные знаки в логине проходят');
});

test('гость не видит учительских разделов', () => {
    // Нашлось на снимках экрана: гость формально 'self', и ему показывали «Мои ученики»,
    // «Резервную копию», «Вход на устройствах» и «Опасную зону» — весь учительский слой.
    // «Опасная зона» страшнее прочего: там необратимый сброс всего прогресса.
    const m = HTML.match(/function renderProfileScreen\(\)[\s\S]*?setupFolds\('profileScreen'\)/);
    assert(m, 'renderProfileScreen не найден — срез сломался');
    // Проверяем именно СТРОКУ, где решается видимость. Первая версия искала
    // Progress.isGuest() по всей функции — и не замечала подсадки: этот вызов есть в
    // renderProfileScreen и по другому поводу (подпись «Гость» вместо кода).
    const rule = m[0].split('\n').find(l => l.includes('const tutorHidden'));
    assert(rule, 'признак «прятать учительское» не найден — срез сломался');
    assert(/Progress\.isGuest\(\)/.test(rule),
        `видимость учительских разделов не смотрит на гостя: ${rule.trim()}`);
    // «Мои ученики» прячутся ветвлением, остальные три — тернарником. Проверяем и то,
    // и другое: одного правила на все четыре тут нет.
    assert(/if \(tutorHidden\) \{/.test(m[0]),
        'раздел «Мои ученики» прячется не от гостя, а только от ученика репетитора');
    ['dangerSection', 'backupSection', 'sessionsSection'].forEach(id => {
        const line = m[0].split('\n').find(l => l.includes(id) && l.includes('style.display'));
        assert(line && /tutorHidden/.test(line),
            `раздел ${id} прячется не от гостя, а только от ученика репетитора`);
    });
});

test('напоминание гостю показывается после картинки, а не вместо неё', () => {
    const m = HTML.match(/function onPuzzleComplete\([\s\S]*?\n        \}/);
    assert(m, 'onPuzzleComplete не найден — срез сломался');
    assert(/isGuest\(\)/.test(m[0]), 'гостю не напоминают про аккаунт вовсе');
    assert(/setTimeout\(\s*offerAccountToGuest/.test(m[0]),
        'разговор про аккаунт начинается сразу и перебивает показ собранной картинки');
});

(async () => {
    for (const step of queue) await step();
    console.log(`\nВсего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`);
    if (failed) { failures.forEach(f => console.log(`  ✗ ${f.name}: ${f.message}`)); process.exit(1); }
})();
