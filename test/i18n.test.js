const { langContentSource } = require('./app-source');
// Тесты словарей перевода.
//
// Зачем отдельным файлом: словари — это 1400 строк данных, которые никто не читает
// глазами, а ломаются они молча. Пропал ключ — интерфейс в этом месте просто
// проваливается в русский. Потерялась подстановка %1 — из фразы молча исчезает число,
// и «до золота ещё 12 ответов» превращается в «до золота ещё ответов». Ни то, ни
// другое не роняет страницу и не видно, пока не откроешь нужный экран на нужном языке.
//
// Как запускать:  node test/i18n.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const { ROOT, appScript } = require('./app-source');

function loadDicts() {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    // LANGS и t() уехали в js/i18n.js — берём весь код приложения, а не только
    // встроенный скрипт, иначе метки перестают находиться после каждого выноса.
    const script = appScript(html);

    // Словари переехали из index.html в отдельный файл: полторы тысячи строк чистых
    // данных посреди логики читать было нечем. Берём их оттуда, где они теперь живут,
    // и ровно так же, как их берёт само приложение — через window.
    const box = { window: {} };
    vm.createContext(box);
    vm.runInContext(langContentSource(),
                    box, { filename: 'content/i18n.js' });
    const TR = box.window.TRANSLATIONS || {};
    const dict = (code) => {
        const d = TR[code];
        if (!d) throw new Error('не найден словарь ' + code + ' в content/i18n.js');
        return d;
    };

    // Список языков: коды и то, ставит ли язык запятую в дробях.
    const langsFrom = script.indexOf('const LANGS = [');
    const langsTo = script.indexOf('];', langsFrom);
    const langsSrc = script.slice(langsFrom, langsTo + 2) + '\n;globalThis.__l = LANGS;';
    const lb = {};
    vm.createContext(lb);
    vm.runInContext(langsSrc, lb, { filename: 'index.html<LANGS>' });

    return { en: dict('en'), fr: dict('fr'), de: dict('de'), all: TR, langs: lb.__l, script };
}

let passed = 0, failed = 0;
const failures = [];
function test(name, fn) {
    try { fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; failures.push({ name, message: e.message }); console.log(`  ✗ ${name}\n      ${e.message}`); }
}
function eq(got, want, what) {
    if (got !== want) throw new Error(`${what}: ожидали ${want}, получили ${got}`);
}
function assert(cond, msg) { if (!cond) throw new Error(msg || 'не выполнилось'); }
function group(name) { console.log(`\n${name}`); }

const D = loadDicts();
// Все словари, кроме английского (с ним сверяем) и русского (ключ и есть текст).
const LANGS_WITH_DICT = D.langs.map(l => l.code).filter(c => c !== 'ru' && c !== 'en').map(c => [c, D.all[c]]);
const enKeys = Object.keys(D.en);

group('Состав словарей');

test('английский словарь на месте и не пуст', () => {
    assert(enKeys.length > 400, `в TR_EN всего ${enKeys.length} ключей — похоже, он обрезался`);
});

test('во всех языках ровно те же ключи, что в английском', () => {
    // Разный состав ключей означает, что часть интерфейса на одном языке молча
    // проваливается в русский, а на другом — нет. Заметить это можно только глазами.
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        const keys = Object.keys(dict);
        const missing = enKeys.filter(k => !(k in dict));
        const extra = keys.filter(k => !(k in D.en));
        assert(!missing.length, `в ${lang} не хватает ${missing.length} ключей, первый: «${missing[0]}»`);
        assert(!extra.length, `в ${lang} лишние ключи (${extra.length}), первый: «${extra[0]}»`);
        eq(keys.length, enKeys.length, `число ключей в ${lang}`);
    });
});

test('ни одного пустого перевода', () => {
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        const empty = enKeys.filter(k => !String(dict[k] || '').trim());
        assert(!empty.length, `в ${lang} пустых переводов: ${empty.length}, первый у «${empty[0]}»`);
    });
});

test('перевод нигде не остался русским текстом', () => {
    // Пропущенная строка выглядит как работающая: она просто копия ключа.
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        const cyr = enKeys.filter(k => /[А-Яа-яЁё]/.test(dict[k]));
        assert(!cyr.length, `в ${lang} осталась кириллица в ${cyr.length} строках, первая: «${dict[cyr[0]]}»`);
    });
});

group('Подстановки и разметка');

const placeholders = (s) => (String(s).match(/%\d/g) || []).sort().join('');
const tagNames = (s) => (String(s).match(/<\/?[a-z]+/gi) || []).join(',');

test('все подстановки %N дошли до перевода', () => {
    // Потерянная %1 не роняет ничего: из фразы просто исчезает число.
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        enKeys.forEach(k => {
            eq(placeholders(dict[k]), placeholders(k), `подстановки в ${lang} у «${k.slice(0, 45)}»`);
        });
    });
});

test('разметка внутри строк не поехала', () => {
    // Часть строк несёт HTML целиком. Потерянный или лишний тег ломает вёрстку
    // ровно на том языке, на котором его потеряли.
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        enKeys.filter(k => /</.test(k)).forEach(k => {
            eq(tagNames(dict[k]), tagNames(D.en[k]), `теги в ${lang} у «${k.slice(0, 45)}»`);
        });
    });
});

test('краевые пробелы совпадают с английскими', () => {
    // Часть строк склеивается с соседними («до золота: » + «ещё 12»). Съеденный
    // пробел по краям слепляет слова, и заметно это только в готовой фразе.
    const lead = (s) => (String(s).match(/^ +/) || [''])[0].length;
    const trail = (s) => (String(s).match(/ +$/) || [''])[0].length;
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        enKeys.forEach(k => {
            eq(lead(dict[k]), lead(D.en[k]), `пробелы слева в ${lang} у «${k}»`);
            eq(trail(dict[k]), trail(D.en[k]), `пробелы справа в ${lang} у «${k}»`);
        });
    });
});

test('табуляции в копируемых таблицах на месте', () => {
    // Две строки — заголовки таблицы, которую репетитор вставляет в редактор.
    // Таб там разделитель колонок: потеряли — таблица склеилась в одну колонку.
    const tabs = (s) => (String(s).match(/\t/g) || []).length;
    LANGS_WITH_DICT.forEach(([lang, dict]) => {
        enKeys.filter(k => tabs(k) > 0).forEach(k => {
            eq(tabs(dict[k]), tabs(D.en[k]), `табы в ${lang} у «${k.replace(/\t/g, '→')}»`);
        });
    });
});

group('Название приложения');

test('старое название режима нигде не осталось', () => {
    // Переименование «испытание» → «миссия» задело десяток строк интерфейса и три
    // словаря. Половинчатая замена не роняет ничего: экран просто говорит двумя
    // словами об одном и том же, и заметить это можно только глазами.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const hits = html.split('\n')
        .map((l, i) => ({ n: i + 1, l }))
        .filter(x => /спытан|Экзамен сдан/.test(x.l));
    assert(hits.length === 0,
        'старое слово осталось в строках: ' + hits.map(x => x.n).join(', '));
});

test('старое название экрана выбора нигде не осталось', () => {
    // Экран ничего не настраивает: там три шага выбора и кнопка «Начать». «Настройка»
    // обещала возню с параметрами, а хрустальный шар — гадание. Половинчатая замена
    // ничего не роняет, просто экран начинает называть себя двумя именами.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const hits = html.split('\n')
        .map((l, i) => ({ n: i + 1, l }))
        .filter(x => /🔮|Настройка миссии|настройку миссии|настройки примеров/.test(x.l));
    assert(hits.length === 0, 'старое название осталось в строках: ' + hits.map(x => x.n).join(', '));
});

test('у каждого экрана свой значок в заголовке', () => {
    // Значок в заголовке — это то, по чему экран узнают, не читая. Два одинаковых
    // значка на разных экранах ровно так же сбивают, как ➗ у деления и сокращения.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const icons = {};
    const re = /<h1 class="start-title"[^>]*>([^<]*)</g;
    let m;
    while ((m = re.exec(html))) {
        const first = m[1].trim().split(' ')[0];
        if (!first || !/[\u203C-\u3299\uD83C-\uDBFF\uDC00-\uDFFF]/.test(first)) continue;
        assert(!icons[first], `значок ${first} стоит и на «${icons[first]}», и на «${m[1].trim()}»`);
        icons[first] = m[1].trim();
    }
    assert(Object.keys(icons).length >= 5, 'значков в заголовках подозрительно мало');
});

test('название одинаково во всех местах, где оно записано', () => {
    // Оно лежит в четырёх разных файлах и форматах: заголовок вкладки, подпись ярлыка
    // на iOS и два поля манифеста. Разъезжаются они молча — человек видит на домашнем
    // экране одно название, во вкладке другое, и понять, какое настоящее, неоткуда.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
    const apple = (html.match(/name="apple-mobile-web-app-title" content="([^"]*)"/) || [])[1];
    assert(title, 'в разметке нет <title>');
    eq(apple, title, 'подпись ярлыка на iOS');
    eq(manifest.name, title, 'name в манифесте');
    eq(manifest.short_name, title, 'short_name в манифесте');
});

test('название не переводится ни на один язык', () => {
    // Решено отдельно: имя приложения одно на все языки. Ключ в словаре означал бы,
    // что на каком-то языке оно тихо станет другим.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
    Object.keys(D.all).forEach(lang => { const dict = D.all[lang];
        assert(!(title in dict), `название «${title}» попало в словарь ${lang}`);
    });
});

group('Список языков');

test('каждый язык кроме русского ПОДКЛЮЧЁН к словарю', () => {
    // Мало того, чтобы словарь существовал: t() берёт его из TRANSLATIONS, и язык,
    // забытый в этой карте, даёт полностью русский интерфейс при живом словаре рядом.
    // Первая версия теста проверяла только существование и такую мутацию пропускала.
    D.langs.forEach(l => {
        if (l.code === 'ru') return;
        const dict = D.all[l.code];
        assert(dict && Object.keys(dict).length > 0,
            `язык ${l.code} не подключён в TRANSLATIONS — интерфейс будет весь русский`);
    });
});

test('приложение действительно берёт словари из файлов языков', () => {
    // Переезд словарей опасен ровно одним: файл подключить забыли, а t() молча отдаёт
    // ключи — интерфейс становится русским для всех, и ни одна проверка выше этого
    // не заметит, потому что сам файл на месте и полон.
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert(/<script src="js\/i18n\.js"><\/script>/.test(html), 'js/i18n.js не подключён в index.html');
    assert(/'content\/lang\/' \+ c \+ '\.js'/.test(D.script), 'js/i18n.js не подключает файлы языков');
    D.langs.forEach(l => assert(fs.existsSync(path.join(ROOT, 'content/lang', l.code + '.js')), `нет файла языка ${l.code}`));
    assert(/window\.TRANSLATIONS/.test(D.script),
        'код больше не читает словари из window — переводы никуда не доедут');
});

test('коды и подписи языков не повторяются', () => {
    const codes = D.langs.map(l => l.code);
    const shorts = D.langs.map(l => l.short);
    eq(new Set(codes).size, codes.length, 'уникальных кодов');
    eq(new Set(shorts).size, shorts.length, 'уникальных подписей на пилюле');
});

test('у каждого языка заполнены подпись, локаль и правило запятой', () => {
    D.langs.forEach(l => {
        assert(typeof l.uiLabel === 'string' && l.uiLabel, `у ${l.code} нет uiLabel`);
        assert(typeof l.locale === 'string' && /^[a-z]{2}-[A-Z]{2}$/.test(l.locale), `у ${l.code} странная локаль: ${l.locale}`);
        assert(typeof l.comma === 'boolean', `у ${l.code} не задано правило десятичной запятой`);
    });
});

test('десятичный разделитель: точка в английском и китайском, у остальных запятая', () => {
    // Так пишут в школе: 3,5 — в России, Германии, Франции и Испании; 3.5 — в Британии,
    // США и Китае.
    const POINT = ['en', 'en-GB', 'zh'];
    D.langs.forEach(l => {
        eq(l.comma, !POINT.includes(l.code), `запятая у ${l.code}`);
    });
});

test('знаки умножения и деления — как в школе этой страны', () => {
    // ru/de/es пишут «·» и «:», en/fr/zh — «×» и «÷».
    const DOT = ['ru', 'de', 'es'];
    D.langs.forEach(l => {
        eq(l.mul, DOT.includes(l.code) ? '·' : '×', `умножение у ${l.code}`);
        eq(l.div, DOT.includes(l.code) ? ':' : '÷', `деление у ${l.code}`);
    });
});

test('семь языков, названия — на самом языке, без флагов', () => {
    // Решение 24.12.2026: язык не равен стране, а на Windows флаги не рисуются вовсе.
    eq(D.langs.map(l => l.code).join(','), 'ru,en-GB,en,de,fr,es,zh', 'языки и порядок');
    eq(D.langs.map(l => l.name).join(' | '),
        'Русский | English (UK) | English (US) | Deutsch | Français | Español | 中文', 'названия');
    D.langs.forEach(l => assert(!('flag' in l), `у ${l.code} снова флаг`));
    const from = D.script.indexOf('function buildLangChoice(');
    const to = D.script.indexOf('function openLangPicker()', from);
    assert(from >= 0 && to > from, 'не найден выбор языка');
    assert(/\.name\b/.test(D.script.slice(from, to)), 'в выборе языка нет названия языка');
});

test('в словарях нет повторяющихся ключей', () => {
    // Дубль не заметен: второй молча перекрывает первый, и одна из двух фраз
    // навсегда остаётся непереведённой. Так уже случалось.
    //
    // Раньше эта проверка искала словари в index.html (const TR_EN = {…}). Словари
    // оттуда давно переехали в content/i18n.js, срез стал пустым, и проверка
    // проходила, ничего не проверяя. За это время набралось по шесть повторов на
    // язык, и один был виден: в английском выходе гостя кнопка «Всё равно выйти»
    // говорила по-французски — «Partir quand même».
    // Ищем повторы прямо в тексте файлов: после загрузки в объект их уже не видно.
    const seen = [];
    D.langs.forEach(l => {
        if (l.code === 'ru') return;
        const src = fs.readFileSync(path.join(ROOT, 'content/lang', l.code + '.js'), 'utf8');
        const from = src.indexOf('    ui: {'), to = src.indexOf('\n    },', from);
        assert(from >= 0 && to > from, `[${l.code}] не найден словарь ui`);
        const keys = [...src.slice(from, to).matchAll(/^\s{8}("(?:[^"\\]|\\.)*")\s*:/gm)].map(m => m[1]);
        assert(keys.length > (l.base ? 20 : 500), `[${l.code}] ключей ${keys.length} — срез словаря сломался`);
        const dup = keys.filter((k, j) => keys.indexOf(k) !== j);
        eq(dup.join(', '), '', `[${l.code}] повторяющиеся ключи`);
        seen.push(l.code);
    });
    eq(seen.length, 6, 'проверено словарей');
});

test('выход гостя на каждом языке говорит на этом языке', () => {
    eq(D.en['Всё равно выйти'], 'Sign out anyway', 'английский');
    eq(D.fr['Всё равно выйти'], 'Partir quand même', 'французский');
    eq(D.de['Всё равно выйти'], 'Trotzdem abmelden', 'немецкий');
});

test('все семь дней недели в календаре переведены', () => {
    // «Пн» и «Пт» из словарей пропали, остальные пять были: в календаре занятий
    // на английском неделя начиналась с «Пн» и посередине стояла «Пт».
    const charts = fs.readFileSync(path.join(ROOT, 'js/charts.js'), 'utf8');
    const m = charts.match(/const WEEKDAY_SHORT = \[([^\]]*)\]/);
    assert(m, 'не найден список дней недели');
    const days = m[1].match(/'[^']*'/g).map(x => x.slice(1, -1));
    eq(days.length, 7, 'дней в неделе');
    ['en', 'fr', 'de'].forEach(lang => days.forEach(d => {
        assert(D[lang][d] && !/[А-Яа-яЁё]/.test(D[lang][d]), `[${lang}] «${d}» не переведён`);
    }));
});

test('кнопка «Войти» в списке профилей идёт через перевод', () => {
    // Её видит и ребёнок: два профиля на одном телефоне — обычное дело в семье.
    const from = D.script.indexOf('function renderProfileList');
    assert(from >= 0, 'renderProfileList не найдена');
    const body = D.script.slice(from, D.script.indexOf('\n        }\n', from));
    assert(!/>Войти</.test(body), 'надпись «Войти» вставлена мимо перевода');
    assert(/t\('Войти'\)/.test(body), 'кнопка «Войти» не берёт перевод');
});

// Ядро переводов в песочнице на нужном языке: plural() смотрит на LANG.
function loadCore(lang) {
    const box = { window: {}, navigator: { language: lang },
                  localStorage: { getItem: () => lang, setItem() {}, removeItem() {} } };
    vm.createContext(box);
    vm.runInContext(langContentSource(), box);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8')
        + ';globalThis.__c = { plural, t, tf, LANG };', box);
    return box.__c;
}

test('слово при числе выбирается по правилу языка, а не по русскому', () => {
    // Раньше слово подбиралось по-русски и переводилось само: 21 требует «день»,
    // и по-английски выходило «21 day».
    const en = loadCore('en'), fr = loadCore('fr'), de = loadCore('de'), ru = loadCore('ru');
    const days = n => [n, 'день', 'дня', 'дней'];
    eq(ru.plural(...days(21)), 'день', 'ru 21');
    eq(ru.plural(...days(22)), 'дня', 'ru 22');
    eq(ru.plural(...days(11)), 'дней', 'ru 11');
    eq(en.plural(...days(21)), 'days', 'en 21');
    eq(en.plural(...days(1)), 'day', 'en 1');
    eq(de.plural(...days(21)), 'Tage', 'de 21');
    eq(fr.plural(...days(0)), 'jour', 'fr 0 — во французском единственное');
    eq(fr.plural(...days(2)), 'jours', 'fr 2');
    // Целая фраза с падежом: по-немецки «in den letzten 21 Tagen».
    eq(de.tf(de.plural(21, 'За %1 день', 'За %1 дня', 'За %1 дней'), 21), 'In den letzten 21 Tagen', 'de период');
});

test('детские счётчики идут через plural, а не через перевод русской формы', () => {
    // «до медали: ещё 21 answer» — та же беда, что «21 day».
    const charts = fs.readFileSync(path.join(ROOT, 'js/charts.js'), 'utf8');
    assert(/function pluralDaysWord\(n\) \{\s*return plural\(/.test(charts), 'дни считаются мимо plural');
    ['pluralMistakes', 'pluralMinutes', 'pluralAnswers'].forEach(name => {
        const m = D.script.match(new RegExp('function ' + name + '\\(n\\) \\{([\\s\\S]*?)\\n        \\}'));
        assert(m && /return plural\(/.test(m[1]), `${name} считает мимо plural`);
    });
});

test('экраны репетитора переведены: исключений больше нет', () => {
    // Раньше полсотни строк репетитора были русскими по решению. Решение поменялось,
    // и вернуть исключение значит отменить его, а не починить тест.
    const drift = fs.readFileSync(path.join(__dirname, 'i18n-drift.test.js'), 'utf8');
    assert(/const TUTOR_ONLY = \[\];/.test(drift), 'в коде снова есть непереведённые строки репетитора');
    assert(/const MARKUP_TUTOR_ONLY = \[\];/.test(drift), 'в разметке снова есть непереведённые строки репетитора');
});

test('сообщение родителям не собирает фразы по-русски', () => {
    // Падеж и порядок слов в других языках другие: «Точность на прежних темах
    // выросла» нельзя собрать вставкой куска внутрь чужого предложения.
    const from = D.script.indexOf('function parentSummaryLines');
    const body = D.script.slice(from, D.script.indexOf('function longestStreak', from));
    const raw = body.match(/`[^`]*[А-Яа-яЁё][^`]*`/g) || [];
    eq(raw.join(' | '), '', 'русский текст в шаблонной строке мимо перевода');
    assert(!/same\s*\?\s*' на прежних/.test(body), 'вставка « на прежних темах» внутрь предложения вернулась');
    // У особых действий дробей раздел не приписывается: было «дробь от числа дробей».
    assert(/PARENT_OP_HAS_SUBJECT\[p\.op\]/.test(D.script), 'раздел приписывается к действию, которое его уже называет');
});

test('«заморозка» серии названа одним словом в каждом языке', () => {
    // Во французском было «gel» и «protection», в немецком «Frost» и «Einfrierung».
    const word = { fr: /\bgels?\b/i, de: /Serienschutz/ };
    const banned = { fr: /protection/i, de: /Frost|Einfrierung/ };
    ['fr', 'de'].forEach(lang => {
        const keys = Object.keys(D[lang]).filter(k => /заморозк/i.test(k));
        assert(keys.length >= 4, `[${lang}] ключей про заморозку ${keys.length}`);
        keys.forEach(k => {
            assert(word[lang].test(D[lang][k]), `[${lang}] «${k.trim()}» → ${D[lang][k]}`);
            assert(!banned[lang].test(D[lang][k]), `[${lang}] второе слово: ${D[lang][k]}`);
        });
    });
});

console.log(`\nВсего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`);
if (failed) {
    console.log('\nУпавшие проверки:');
    failures.forEach(f => console.log(`  • ${f.name}: ${f.message}`));
    process.exit(1);
}
