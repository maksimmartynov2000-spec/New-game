// Ядро переводов. Код, а не содержимое: тексты лежат в content/lang/<язык>.js.
//
// Здесь — какие есть языки, какой выбран, загрузка нужных файлов языков и функции
// подстановки t() и tf(). Этим ядром пользуются другие вынесенные файлы: js/mistakes.js
// строит таблицу подписей прямо при загрузке, поэтому к его загрузке и t(), и словари
// уже должны быть на месте. Порядок подключения в index.html поэтому не произволен.
//
// ДВА ВЫБОРА (решение 25.12.2026, по образцу тренажёров):
//   LANG       — язык интерфейса: кнопки, подсказки, разбор ошибок, карточки пазлов;
//   TASK_LANG  — язык заданий: задачи за мастерство, десятичный знак, знаки × и ÷.
// Числа и знаки внутри подсказок и карточек — тоже по языку заданий (mathView, num).
// Ключи ответов, проверка, генератор и сохранения про языки не знают: меняется только показ.
//
// Язык переключается перезагрузкой страницы (см. setLang в index.html), поэтому
// LANG и TASK_LANG за время работы не меняются, и таблицы, собранные один раз при
// загрузке, не могут разойтись с текущим языком. Единственное исключение — первый
// запуск: экран выбора языков применяет выбор без перезагрузки, если язык интерфейса
// остался тем, что был загружен (applyFirstLangChoice).

// Названия — на самих языках и без флагов: язык не равен стране, а на Windows флаги
// шрифтом не нарисованы. Код 'en' — это прежний английский: он стал English (US), и у
// тех, кто его выбрал, в сохранениях остаётся то же 'en'. English (UK) хранится как
// отличия от en (content/lang/en-GB.js). Знаки умножения и деления — как в школе
// этой страны: «·» и «:» в России, Германии и Испании, «×» и «÷» в остальных.
const LANGS = [
    { code: 'ru',    name: 'Русский',      short: 'RU', uiLabel: 'Язык: ',     locale: 'ru-RU', html: 'ru',      comma: true,  mul: '·', div: ':' },
    { code: 'en-GB', name: 'English (UK)', short: 'UK', uiLabel: 'Language: ', locale: 'en-GB', html: 'en-GB',   comma: false, mul: '×', div: '÷', base: 'en' },
    { code: 'en',    name: 'English (US)', short: 'US', uiLabel: 'Language: ', locale: 'en-US', html: 'en-US',   comma: false, mul: '×', div: '÷' },
    { code: 'de',    name: 'Deutsch',      short: 'DE', uiLabel: 'Sprache: ',  locale: 'de-DE', html: 'de',      comma: true,  mul: '·', div: ':' },
    { code: 'fr',    name: 'Français',     short: 'FR', uiLabel: 'Langue : ',  locale: 'fr-FR', html: 'fr',      comma: true,  mul: '×', div: '÷' },
    { code: 'es',    name: 'Español',      short: 'ES', uiLabel: 'Idioma: ',   locale: 'es-ES', html: 'es',      comma: true,  mul: '·', div: ':' },
    { code: 'zh',    name: '中文',          short: '中文', uiLabel: '语言：',     locale: 'zh-CN', html: 'zh-Hans', comma: false, mul: '×', div: '÷' }
];
const LANG_KEY = 'mathCitadelLang_v1';           // язык интерфейса (прежний ключ)
const TASK_LANG_KEY = 'mathCitadelTaskLang_v1';  // язык заданий; нет ключа — «как раньше»

function langKnown(c) { return LANGS.some(l => l.code === c); }
// Язык для таблиц, где English (UK) не отличается от English (US).
function langBase(c) { const l = LANGS.find(x => x.code === c); return (l && l.base) || c; }

// Язык устройства (правило тренажёров): en-US → English (US), остальные английские →
// English (UK); любой испанский, любой китайский; языка нет в списке → English (UK).
function detectLang(list) {
    for (let i = 0; i < (list || []).length; i++) {
        const l = String(list[i] || '').toLowerCase().replace(/_/g, '-'), b = l.split('-')[0];
        if (b === 'en') return /^en(-[a-z]{4})?-us\b/.test(l) ? 'en' : 'en-GB';
        if (['ru', 'de', 'fr', 'es', 'zh'].indexOf(b) > -1) return b;
    }
    return 'en-GB';
}
// Как язык выбирался до 25.12.2026 — для тех, кто играл раньше и язык сам не выбирал:
// у них ничего не должно поменяться (испанское устройство так и остаётся на английском).
function legacyDetectLang(nav) {
    const c = String(nav || 'ru').toLowerCase().slice(0, 2);
    return ['ru', 'en', 'fr', 'de'].indexOf(c) > -1 ? c : 'en';
}
// Играл ли человек на этом устройстве до появления выбора языков. Признак — любой наш
// ключ в хранилище (прогресс, настройки, вход) или вход Supabase. Ключ заставки сюда
// не подходит: она пишет его на каждом запуске, ещё до этого файла.
function hadPlayedBefore(storage) {
    try {
        for (let i = 0; i < storage.length; i++) {
            const k = storage.key(i) || '';
            if (/^(mathCitadel|kluch|sb-)/.test(k)) return true;
        }
    } catch (e) { /* хранилище недоступно */ }
    return false;
}

// Что выбрано. Один раз при загрузке; функция отдельно — её зовут проверки.
function chooseLangs(storage, navLangs, navLang) {
    let ui = null, task = null;
    try { ui = storage.getItem(LANG_KEY); task = storage.getItem(TASK_LANG_KEY); } catch (e) { /* нет хранилища */ }
    const out = { ui: null, task: null, legacySigns: false, needSetup: false, saveUi: false };
    if (langKnown(ui)) out.ui = ui;
    else if (hadPlayedBefore(storage)) { out.ui = legacyDetectLang(navLang); out.saveUi = true; }
    else if (!navLang && !(navLangs && navLangs.length)) out.ui = 'ru';   // язык устройства неизвестен — как раньше
    else { out.ui = detectLang(navLangs && navLangs.length ? navLangs : [navLang]); out.needSetup = true; }
    if (langKnown(task)) out.task = task;
    else {
        // Язык заданий ещё никто не выбирал: задания на языке интерфейса, знаки — «×» и «÷»,
        // как было до 25.12.2026. Меняется, только когда человек сам выберет языки.
        out.task = out.ui;
        out.legacySigns = true;
    }
    return out;
}

const LANG_CHOICE = (() => {
    const nav = (typeof navigator !== 'undefined') ? navigator : {};
    let storage = null;
    try { storage = localStorage; } catch (e) { /* нет хранилища */ }
    const c = storage ? chooseLangs(storage, nav.languages, nav.language)
        : { ui: detectLang(nav.languages || [nav.language]), task: null, legacySigns: true, needSetup: false };
    if (!c.task) c.task = c.ui;
    if (c.saveUi) { try { storage.setItem(LANG_KEY, c.ui); } catch (e) { /* хранилище недоступно */ } }
    return c;
})();
let LANG = LANG_CHOICE.ui;
let TASK_LANG = LANG_CHOICE.task;
let LEGACY_SIGNS = LANG_CHOICE.legacySigns;

// ---------- словари ----------
// Файлы языков сами кладут себя в эти таблицы через MX_ADD_LANG. Прежние имена
// (TRANSLATIONS, CHALLENGE_CONTENT…) оставлены: их читают resolveHints и остальные.
(function () {
    if (typeof window === 'undefined') return;
    ['TRANSLATIONS', 'CHALLENGE_CONTENT', 'HINT_CONTENT', 'TRICK_CONTENT', 'PARADOX_CONTENT', 'PARADOX_PREVIEW', 'MX_LANG_PACKS']
        .forEach(k => { if (!window[k]) window[k] = {}; });
})();
const TRANSLATIONS = (typeof window !== 'undefined' && window.TRANSLATIONS) || {};

// Слияние «база + отличия». Отличия массива записаны объектом по номерам: { 6: {…} }.
function mergeLangPart(base, over) {
    if (over === undefined) return base;
    if (typeof over !== 'object' || over === null || typeof base !== 'object' || base === null) return over;
    const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(over).forEach(k => { out[k] = mergeLangPart(base[k], over[k]); });
    return out;
}
// Вызывается из content/lang/<язык>.js. base — язык, отличия от которого записаны в файле.
function MX_ADD_LANG(code, data, base) {
    const W = window;
    const full = base ? mergeLangPart(W.MX_LANG_PACKS[base] || {}, data) : data;
    W.MX_LANG_PACKS[code] = full;
    W.TRANSLATIONS[code] = full.ui || {};
    if (full.challenges) W.CHALLENGE_CONTENT[code] = full.challenges;
    if (full.hints) W.HINT_CONTENT[code] = full.hints;
    if (full.tricks) W.TRICK_CONTENT[code] = full.tricks;
    if (full.paradoxes) W.PARADOX_CONTENT[code] = full.paradoxes;
    W.PARADOX_PREVIEW[code] = full.preview || {};
}

// Какие файлы языков нужны странице: язык интерфейса и язык заданий. English (UK) —
// отличия от English (US), поэтому en грузится раньше него. Остальные языки страница
// не грузит: на слабой сети это лишние сотни килобайт. Без сети они всё равно есть —
// sw.js кладёт в копию на устройстве все языки (SHELL_ASSETS).
function langFilesFor(ui, task) {
    const out = [];
    [ui, task].forEach(c => {
        const b = langBase(c);
        if (b !== c && out.indexOf(b) < 0) out.push(b);
        if (out.indexOf(c) < 0) out.push(c);
    });
    return out.map(c => 'content/lang/' + c + '.js');
}
// Подключение — document.write, а не вставкой узла: так файлы грузятся ДО следующих
// скриптов страницы, по порядку, как обычные <script src> в <head>. Это свои файлы
// того же сайта, браузеры такое не блокируют. Не доехал файл — t() отдаёт русский
// ключ, и игра работает (то же поведение, что было у content/i18n.js).
(function () {
    if (typeof document === 'undefined' || !document.write || document.readyState !== 'loading') return;
    langFilesFor(LANG, TASK_LANG).forEach(src => document.write('<script src="' + src + '"><\/script>'));
})();

// Чего не нашлось в словаре — для проверок: на экране такого быть не должно.
const I18N_MISSING = [];

function t(ru) {
    if (LANG === 'ru') return ru;
    const dict = TRANSLATIONS[LANG];
    const v = dict && dict[ru];
    if (v !== undefined) return v;
    if (I18N_MISSING.indexOf(ru) < 0) I18N_MISSING.push(ru);
    // Нет перевода — лучше английский, чем русский: русский незнаком почти всем,
    // кто выбрал не русский. Нет и английского — русский ключ, но не пустота.
    const en = TRANSLATIONS.en && TRANSLATIONS.en[ru];
    return en !== undefined ? en : ru;
}
// То же для строк с подстановками: tf('Подряд: %1', n).
function tf(ru) {
    let out = t(ru);
    for (let i = 1; i < arguments.length; i++) {
        out = out.split('%' + i).join(String(arguments[i]));
    }
    return out;
}

// Форма при числе. По-русски форм три (1 день, 2 дня, 5 дней), в английском, немецком,
// испанском две (единственное — только при 1), во французском единственное при 0 и 1,
// в китайском форма одна. Переводится русская форма «один» или «много».
//
// Передавать лучше ЦЕЛУЮ ФРАЗУ с %1, а не одно слово: tf(plural(n, '%1 день',
// '%1 дня', '%1 дней'), n). Тогда в переводе можно поставить нужный падеж —
// по-немецки «in den letzten 5 Tagen», а не «5 Tage».
function plural(n, one, few, many) {
    const a = Math.abs(Math.trunc(Number(n) || 0));
    if (LANG === 'ru') {
        const d100 = a % 100, d10 = a % 10;
        if (d100 >= 11 && d100 <= 14) return many;
        if (d10 === 1) return one;
        if (d10 >= 2 && d10 <= 4) return few;
        return many;
    }
    if (LANG === 'zh') return t(many);
    const single = LANG === 'fr' ? a < 2 : a === 1;
    return t(single ? one : many);
}

function currentLang() {
    return LANGS.find(l => l.code === LANG) || LANGS[0];
}
// Пока язык заданий не выбирали, он следует за языком интерфейса — ровно как было.
function taskLang() {
    if (LEGACY_SIGNS) return currentLang();
    return LANGS.find(l => l.code === TASK_LANG) || currentLang();
}
// Десятичный знак — по языку заданий. До выбора языка заданий он совпадает с языком
// интерфейса, то есть ровно как было.
function taskComma() { return !!taskLang().comma; }

// Разделитель дробной части: точка в английском и китайском, запятая в остальных.
// Числа собираются через toFixed, поэтому правим на выходе.
function num(x, digits) {
    const v = Number(x).toFixed(digits === undefined ? 1 : digits);
    return taskComma() ? v.replace('.', ',') : v;
}

// Знаки действий на экране — по языку заданий: «7 · 8» и «12 : 4» по-русски, по-немецки и
// по-испански, «7 × 8» и «12 ÷ 4» в остальных. Пока язык заданий не выбран (все, кто
// играл до 25.12.2026), — «×» и «÷», как было. Только вид: в данных, ключах ответов и
// проверке знаки прежние. Применяется ко всему тексту на экране (см. watchMathSigns в
// index.html); счётчики вроде «×3» помечены data-ops="keep" и не трогаются.
function mathView(s) {
    if (LEGACY_SIGNS) return s;
    const l = taskLang();
    if (l.mul === '×' && l.div === '÷') return s;
    return String(s).replace(/×/g, l.mul).replace(/÷/g, l.div);
}

// Минус на экране — настоящий «−» (U+2212), а не дефис: в отрицательных, где всё
// держится на знаке, короткая чёрточка теряется, и «-3» читается как «3». Только
// вид: в данных, ключах ответов и проверке остаются обычные числа и строки.
// Стоит здесь, рядом с num(), потому что нужна всем: игре, экзамену, разбору,
// подсказкам и копилке. Числа с дефисом-словом сюда не передавать («21-mal»).
function showMinus(v) {
    return String(v).replace(/-/g, '\u2212');
}

// Слова экрана выбора языков. Лежат здесь, а не в словарях: на первом запуске
// загружен только язык устройства, а надписи должны сразу переключаться на тот язык
// интерфейса, который человек коснулся.
const LANG_SETUP_WORDS = {
    'ru':    { ui: 'Язык интерфейса', task: 'Язык заданий', taskNote: 'Задачи, запись чисел, знаки действий', next: 'Дальше', done: 'Готово', cancel: 'Отмена',
               midGame: 'Чтобы сменить язык, миссия начнётся заново. Ответы уже сохранены.', change: 'Сменить язык', title: 'Языки' },
    'en-GB': { ui: 'App language', task: 'Task language', taskNote: 'Problems, how numbers and signs are written', next: 'Next', done: 'Done', cancel: 'Cancel',
               midGame: 'To change the language, the mission will start again. Your answers are already saved.', change: 'Change language', title: 'Languages' },
    'en':    { ui: 'App language', task: 'Task language', taskNote: 'Problems, how numbers and signs are written', next: 'Next', done: 'Done', cancel: 'Cancel',
               midGame: 'To change the language, the mission will start over. Your answers are already saved.', change: 'Change language', title: 'Languages' },
    'de':    { ui: 'Sprache der App', task: 'Sprache der Aufgaben', taskNote: 'Aufgaben, Schreibweise von Zahlen und Rechenzeichen', next: 'Weiter', done: 'Fertig', cancel: 'Abbrechen',
               midGame: 'Um die Sprache zu wechseln, beginnt die Mission von vorn. Deine Antworten sind schon gespeichert.', change: 'Sprache wechseln', title: 'Sprachen' },
    'fr':    { ui: 'Langue de l’appli', task: 'Langue des exercices', taskNote: 'Problèmes, écriture des nombres et des signes', next: 'Suivant', done: 'Terminé', cancel: 'Annuler',
               midGame: 'Pour changer de langue, la mission recommence. Tes réponses sont déjà enregistrées.', change: 'Changer de langue', title: 'Langues' },
    'es':    { ui: 'Idioma de la app', task: 'Idioma de los ejercicios', taskNote: 'Problemas, escritura de números y signos', next: 'Siguiente', done: 'Listo', cancel: 'Cancelar',
               midGame: 'Para cambiar el idioma, la misión empezará de nuevo. Tus respuestas ya están guardadas.', change: 'Cambiar idioma', title: 'Idiomas' },
    'zh':    { ui: '界面语言', task: '题目语言', taskNote: '题目、数字和运算符号的写法', next: '下一步', done: '完成', cancel: '取消',
               midGame: '更换语言后，本次任务将重新开始。你的答案已经保存。', change: '更换语言', title: '语言' }
};
