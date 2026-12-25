// Семь языков (25.12.2026): выбор языков, переход тех, кто играл раньше, полнота
// словарей, чужие буквы, загрузка только нужного, заставка в лад с игрой.
//
// Зачем отдельным файлом: до 25.12 языков было четыре, и один выбор — язык игры. Теперь
// их семь и выбора два — язык интерфейса и язык заданий, — а у тех, кто уже играет,
// не должно поменяться ничего, пока они сами не выберут. Ломается это молча: ребёнок
// с французским телефоном вдруг видит испанский, или «7 · 8» вместо привычного «7 × 8».
//
// Как запускать:  node test/lang7.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, langContentSource } = require('./app-source');

let passed = 0, failed = 0;
function test(name, fn) {
    try { fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; console.log(`  ✗ ${name}\n      ${e.message}`); }
}
function eq(got, want, what) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) throw new Error(`${what}: ожидали ${w}, получили ${g}`);
}
function assert(cond, msg) { if (!cond) throw new Error(msg || 'не выполнилось'); }
function group(name) { console.log(`\n${name}`); }

const I18N = fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8');
const SPLASH = fs.readFileSync(path.join(ROOT, 'splash/splash.js'), 'utf8');
const CODES = ['ru', 'en-GB', 'en', 'de', 'fr', 'es', 'zh'];

// Хранилище как в браузере: getItem/setItem/key/length.
function store(obj) {
    const data = Object.assign({}, obj);
    return {
        getItem: k => (k in data ? data[k] : null),
        setItem: (k, v) => { data[k] = String(v); },
        removeItem: k => { delete data[k]; },
        key: i => Object.keys(data)[i] || null,
        get length() { return Object.keys(data).length; },
        _data: data
    };
}
// Весь js/i18n.js — как в браузере, с заданными хранилищем и языками устройства.
function boot(storage, languages, language) {
    const box = { window: {}, localStorage: storage, navigator: { languages, language } };
    vm.createContext(box);
    vm.runInContext(I18N + ';globalThis.__ = { LANG, TASK_LANG, LEGACY_SIGNS, LANG_CHOICE, chooseLangs, langFilesFor,'
        + ' detectLang, currentLang, taskLang, taskComma, num, mathView, plural, LANGS, LANG_SETUP_WORDS };', box);
    return box.__;
}
// Тот же выбор глазами заставки: она идёт раньше js/i18n.js и решает сама.
function splashLangs(storage, languages, language) {
    const from = SPLASH.indexOf("    var LANG = 'en', TASK = null, OLD_SIGNS = false;");
    const to = SPLASH.indexOf('\n', SPLASH.indexOf('    var COMMA = ', from));
    assert(from > 0 && to > from, 'в заставке не найден выбор языка');
    const box = { localStorage: storage, navigator: { languages, language } };
    vm.createContext(box);
    vm.runInContext(SPLASH.slice(from, to) + ';globalThis.__ = { LANG, TASK, OLD_SIGNS, COMMA, view: ops("7 × 8 ÷ 2") };', box);
    return box.__;
}
const OLD = { mathCitadelProgress_v3: '{}' };     // любой наш ключ — признак «играл раньше»

group('Кто уже играл: не меняется ничего');

// Как выбирался язык до 25.12.2026: первые две буквы, ru/en/fr/de, иначе английский.
const LEGACY = [
    [['ru-RU'], 'ru-RU', 'ru'], [['en-US'], 'en-US', 'en'], [['en-GB'], 'en-GB', 'en'],
    [['fr-FR'], 'fr-FR', 'fr'], [['de-DE'], 'de-DE', 'de'], [['es-ES'], 'es-ES', 'en'],
    [['zh-CN'], 'zh-CN', 'en'], [['ja-JP'], 'ja-JP', 'en'], [['uk-UA', 'ru-RU'], 'uk-UA', 'en']
];
test('язык не выбран сам — тот же, что выбрался бы раньше, и он запоминается', () => {
    LEGACY.forEach(([list, one, want]) => {
        const s = store(OLD);
        const x = boot(s, list, one);
        eq([x.LANG, x.TASK_LANG, x.LEGACY_SIGNS, x.LANG_CHOICE.needSetup], [want, want, true, false], `устройство ${one}`);
        eq(s._data.mathCitadelLang_v1, want, `${one}: язык записан, чтобы не зависеть от нового правила`);
    });
});
test('выбранный раньше язык остаётся, экрана выбора нет, знаки прежние', () => {
    ['ru', 'en', 'fr', 'de'].forEach(code => ['es-ES', 'zh-CN', 'en-US', 'ru-RU'].forEach(dev => {
        const x = boot(store(Object.assign({ mathCitadelLang_v1: code }, OLD)), [dev], dev);
        eq([x.LANG, x.TASK_LANG, x.LEGACY_SIGNS, x.LANG_CHOICE.needSetup], [code, code, true, false], `${code} на ${dev}`);
        eq(x.mathView('7 × 8 и 56 ÷ 8'), '7 × 8 и 56 ÷ 8', `${code}: знаки не меняются, пока языки не выбраны`);
    }));
});
test('даже без ключа прогресса, по одному лишь входу, это «играл раньше»', () => {
    ['sb-abc-auth-token', 'kluchCode', 'mathCitadelSettings'].forEach(k => {
        const x = boot(store({ [k]: '1' }), ['es-ES'], 'es-ES');
        eq([x.LANG, x.LANG_CHOICE.needSetup], ['en', false], k);
    });
});
test('ключ заставки — не признак игры (она пишет его на каждом запуске)', () => {
    const x = boot(store({ 'mathx-splash-scene': '3' }), ['es-ES'], 'es-ES');
    eq([x.LANG, x.LANG_CHOICE.needSetup], ['es', true], 'новый игрок');
});

group('Новый игрок: язык устройства и экран выбора');

const DEVICE = [
    [['en-US'], 'en'], [['en-GB'], 'en-GB'], [['en-AU'], 'en-GB'], [['en'], 'en-GB'], [['en-Latn-US'], 'en'],
    [['es-ES'], 'es'], [['es-MX'], 'es'], [['zh-CN'], 'zh'], [['zh-TW'], 'zh'], [['zh-Hans-CN'], 'zh'],
    [['ru-RU'], 'ru'], [['de-AT'], 'de'], [['fr-CA'], 'fr'], [['ja-JP'], 'en-GB'], [['ja-JP', 'de-DE'], 'de'],
    [['pt_BR'], 'en-GB']
];
test('язык устройства — по правилу тренажёров', () => {
    DEVICE.forEach(([list, want]) => {
        const x = boot(store({}), list, list[0]);
        eq([x.LANG, x.TASK_LANG, x.LANG_CHOICE.needSetup], [want, want, true], list.join(','));
    });
});
test('выбранные языки берутся как есть, и знаки — по языку заданий', () => {
    const x = boot(store({ mathCitadelLang_v1: 'zh', mathCitadelTaskLang_v1: 'de' }), ['en-US'], 'en-US');
    eq([x.LANG, x.TASK_LANG, x.LEGACY_SIGNS, x.LANG_CHOICE.needSetup], ['zh', 'de', false, false], 'zh / de');
    eq(x.mathView('7 × 8, 56 ÷ 8'), '7 · 8, 56 : 8', 'немецкие задания');
    eq(x.num(2.5), '2,5', 'немецкая запятая');
});
test('знаки и запятая по каждому языку заданий', () => {
    const WANT = { ru: ['7 · 8 : 2', '2,5'], 'en-GB': ['7 × 8 ÷ 2', '2.5'], en: ['7 × 8 ÷ 2', '2.5'],
                   de: ['7 · 8 : 2', '2,5'], fr: ['7 × 8 ÷ 2', '2,5'], es: ['7 · 8 : 2', '2,5'], zh: ['7 × 8 ÷ 2', '2.5'] };
    CODES.forEach(task => {
        const x = boot(store({ mathCitadelLang_v1: 'ru', mathCitadelTaskLang_v1: task }), ['ru'], 'ru');
        eq([x.mathView('7 × 8 ÷ 2'), x.num(2.5)], WANT[task], task);
    });
});
test('незнакомое значение в хранилище — как будто не выбрано', () => {
    const x = boot(store({ mathCitadelLang_v1: 'xx', mathCitadelTaskLang_v1: 'yy', ...OLD }), ['de-DE'], 'de-DE');
    eq([x.LANG, x.TASK_LANG, x.LEGACY_SIGNS], ['de', 'de', true], 'xx/yy');
});

group('Заставка выбирает так же');

test('во всех случаях выше заставка решает то же, что игра', () => {
    const cases = [];
    LEGACY.forEach(([l, one]) => cases.push([OLD, l, one]));
    DEVICE.forEach(([l]) => cases.push([{}, l, l[0]]));
    CODES.forEach(u => CODES.forEach(t => cases.push([{ mathCitadelLang_v1: u, mathCitadelTaskLang_v1: t }, ['ja'], 'ja'])));
    ['ru', 'en', 'fr', 'de'].forEach(c => cases.push([{ mathCitadelLang_v1: c, ...OLD }, ['es-ES'], 'es-ES']));
    cases.push([{ 'mathx-splash-scene': '1' }, ['zh-TW'], 'zh-TW']);
    ['sb-abc-auth-token', 'kluchCode', 'mathCitadelSettings'].forEach(k => cases.push([{ [k]: '1' }, ['es-ES'], 'es-ES']));
    cases.forEach(([data, list, one]) => {
        const g = boot(store(data), list, one), s = splashLangs(store(data), list, one);
        eq([s.LANG, s.TASK, s.OLD_SIGNS, s.COMMA, s.view], [g.LANG, g.TASK_LANG, g.LEGACY_SIGNS,
            g.taskComma() ? ',' : '.', g.mathView('7 × 8 ÷ 2')], JSON.stringify([data, list]));
    });
    assert(cases.length > 70, 'случаев мало');
});
test('у заставки подписи на всех семи языках', () => {
    CODES.forEach(c => assert(new RegExp("(^|\\s)(" + c.replace('-', '\\-') + "|'" + c + "'): \\{|TX\\['" + c + "'\\] =").test(SPLASH),
        `у заставки нет подписей ${c}`));
});

group('Грузим только нужное, без сети есть всё');

test('страница грузит язык интерфейса и язык заданий, и только их', () => {
    const x = boot(store({}), ['ru'], 'ru');
    eq(x.langFilesFor('ru', 'ru'), ['content/lang/ru.js'], 'ru/ru');
    eq(x.langFilesFor('es', 'zh'), ['content/lang/es.js', 'content/lang/zh.js'], 'es/zh');
    eq(x.langFilesFor('en-GB', 'de'), ['content/lang/en.js', 'content/lang/en-GB.js', 'content/lang/de.js'], 'UK раньше — en');
    eq(x.langFilesFor('zh', 'en-GB'), ['content/lang/zh.js', 'content/lang/en.js', 'content/lang/en-GB.js'], 'zh/UK');
    eq(x.langFilesFor('en', 'en-GB'), ['content/lang/en.js', 'content/lang/en-GB.js'], 'en дважды не грузится');
});
test('копия на устройстве держит все семь языков', () => {
    const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
    CODES.forEach(c => assert(sw.includes(`'./content/lang/${c}.js'`), `sw.js не кладёт ${c} в копию`));
    ['i18n', 'challenges', 'hints', 'paradoxes'].forEach(f =>
        assert(!sw.includes(`content/${f}.js`), `sw.js ещё ждёт удалённый content/${f}.js`));
});
test('файлы языков — те и только те, что в списке', () => {
    eq(fs.readdirSync(path.join(ROOT, 'content/lang')).sort(), CODES.map(c => c + '.js').sort(), 'content/lang');
});

group('Полнота: ничего не остаётся по-русски');

const box = { window: {} };
vm.createContext(box);
vm.runInContext(langContentSource(), box);
const W = box.window, P = W.MX_LANG_PACKS;

// Форма данных: те же ключи, те же длины массивов, у строк — непусто.
function sameShape(a, b, where, out) {
    if (typeof a === 'string') {
        if (typeof b !== 'string' || !b.trim()) out.push(where + ': пусто');
        return;
    }
    if (a === null || typeof a !== 'object') { if (typeof b !== typeof a) out.push(where + ': другой тип'); return; }
    if (b === null || typeof b !== 'object') { out.push(where + ': нет'); return; }
    if (Array.isArray(a) && a.length !== b.length) out.push(`${where}: ${b.length} из ${a.length}`);
    Object.keys(a).forEach(k => sameShape(a[k], b[k], where + '.' + k, out));
    Object.keys(b).forEach(k => { if (!(k in a)) out.push(where + '.' + k + ': лишнее'); });
}
test('у всех семи языков всё содержимое: задачи, подсказки, приёмы, карточки', () => {
    const bad = [];
    CODES.filter(c => c !== 'ru').forEach(c => ['challenges', 'hints', 'tricks', 'paradoxes'].forEach(part =>
        sameShape(P.ru[part], P[c] && P[c][part], `${c}.${part}`, bad)));
    eq(bad.slice(0, 8), [], `расхождений ${bad.length}`);
});
test('словарь интерфейса: одинаковый набор ключей у шести переводов', () => {
    const en = Object.keys(W.TRANSLATIONS.en).sort();
    assert(en.length > 1000, 'английский словарь подозрительно мал: ' + en.length);
    CODES.filter(c => c !== 'ru').forEach(c => {
        const k = Object.keys(W.TRANSLATIONS[c]).sort();
        const miss = en.filter(x => !(x in W.TRANSLATIONS[c])), extra = k.filter(x => !(x in W.TRANSLATIONS.en));
        eq([miss.slice(0, 3), extra.slice(0, 3)], [[], []], `${c}: нет ${miss.length}, лишних ${extra.length}`);
    });
});
test('подстановки %N дошли до перевода в задачах, подсказках и приёмах', () => {
    const marks = s => (String(s).match(/%\d/g) || []).sort().join('');
    const bad = [];
    const walk = (a, b, where) => {
        if (typeof a === 'string') { if (marks(a) !== marks(b)) bad.push(`${where}: ${marks(a)} → ${marks(b)}`); return; }
        if (a && typeof a === 'object' && b && typeof b === 'object') Object.keys(a).forEach(k => walk(a[k], b[k], where + '.' + k));
    };
    CODES.filter(c => c !== 'ru').forEach(c => ['hints', 'tricks', 'challenges'].forEach(p => walk(P.ru[p], P[c][p], c + '.' + p)));
    eq(bad.slice(0, 6), [], `расхождений ${bad.length}`);
});
test('разбор ошибок по-испански и по-китайски: свои слова счёта и разрядов', () => {
    const mis = fs.readFileSync(path.join(ROOT, 'js/mistakes.js'), 'utf8');
    ['DEC_PLACE_WORDS', 'HINT_COUNT_WORDS'].forEach(name => {
        const from = mis.indexOf('const ' + name + ' = {'), to = mis.indexOf('\n};', from);
        const src = mis.slice(from, to);
        ['ru', 'en', 'fr', 'de', 'es', 'zh'].forEach(c => assert(new RegExp('\\b' + c + ':').test(src), `${name}: нет ${c}`));
    });
});
test('экран выбора языков говорит на всех семи языках', () => {
    const x = boot(store({}), ['ru'], 'ru');
    const keys = Object.keys(x.LANG_SETUP_WORDS.ru);
    eq(Object.keys(x.LANG_SETUP_WORDS).sort(), CODES.slice().sort(), 'языки');
    CODES.forEach(c => keys.forEach(k => assert(String(x.LANG_SETUP_WORDS[c][k] || '').trim(), `${c}.${k} пусто`)));
});
test('заметка о технических работах есть на всех языках', () => {
    const box2 = { window: {} };
    vm.createContext(box2);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'content/maintenance.js'), 'utf8'), box2);
    const note = box2.window.MAINTENANCE && box2.window.MAINTENANCE.note;
    if (note && typeof note === 'object') ['ru', 'en', 'fr', 'de', 'es', 'zh'].forEach(c => assert(note[c], `нет заметки ${c}`));
});

group('Чужие буквы');

// Все строки содержимого языка — вместе со словарём интерфейса.
function strings(code) {
    const out = [];
    const walk = v => { if (typeof v === 'string') out.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(P[code]);
    return out;
}
test('ни в одном переводе нет кириллицы', () => {
    CODES.filter(c => c !== 'ru').forEach(c => {
        const bad = strings(c).filter(s => /[а-яё]/i.test(s));
        eq(bad.slice(0, 3), [], `${c}: строк с кириллицей ${bad.length}`);
    });
});
test('в китайском нет латинских слов, кроме названий и единиц', () => {
    // Разрешено: название игры, единицы и обозначения, которые и в китайской школе
    // пишут латиницей, имена учёных в скобках после китайского имени.
    const OK = /^(Math|X|km|cm|mm|kg|m|g|l|ml|h|min|s|x|y|n|a|b|c|d|k|LCM|GCD|PIN|Wi|Fi|OK|iPad|iPhone|Supabase|Google|Apple|PDF|ID|CSV|LOGIN|Lo|Shu|vs|kluch)$/i;
    const words = {};
    strings('zh').forEach(s => (s.replace(/<[^>]+>|&[a-z]+;|%\d|\{[^}]*\}/g, ' ').match(/[A-Za-z]{2,}/g) || [])
        .forEach(w => { if (!OK.test(w)) words[w] = (words[w] || 0) + 1; }));
    const list = Object.keys(words).sort((a, b) => words[b] - words[a]);
    eq(list.slice(0, 20), [], 'латиница в китайском');
});
test('английский (UK) отличается от US: британская запись и фунты', () => {
    const uk = W.TRANSLATIONS['en-GB'], us = W.TRANSLATIONS.en;
    const both = Object.keys(us).filter(k => uk[k] !== us[k]);
    assert(both.length > 20, 'UK и US почти совпадают: ' + both.length);
    const usAll = strings('en').join('\n'), ukAll = strings('en-GB').join('\n');
    assert(!/\bcolour|\bmaths\b|\bmetres?\b/i.test(usAll), 'в US британская запись');
    assert(/colour|maths/i.test(ukAll), 'в UK нет британской записи');
    assert(!/£/.test(usAll), 'в US фунты');
});

group('Число и слово');

test('слово при числе: у испанского и китайского свои правила', () => {
    const x = boot(store({ mathCitadelLang_v1: 'es' }), ['es'], 'es');
    eq([1, 2, 5, 21].map(n => x.plural(n, 'día', 'días', 'días')), ['día', 'días', 'días', 'días'], 'es');
    const z = boot(store({ mathCitadelLang_v1: 'zh' }), ['zh'], 'zh');
    eq([1, 2, 5].map(n => z.plural(n, 'A', 'B', 'C')), ['C', 'C', 'C'], 'zh — одна форма');
    const r = boot(store({ mathCitadelLang_v1: 'ru' }), ['ru'], 'ru');
    eq([1, 2, 5, 21, 12].map(n => r.plural(n, 'день', 'дня', 'дней')), ['день', 'дня', 'дней', 'день', 'дней'], 'ru');
});

console.log('\n' + '─'.repeat(50));
if (failed) { console.log(`Всего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`); process.exit(1); }
console.log(`Все проверки пройдены: ${passed}`);
