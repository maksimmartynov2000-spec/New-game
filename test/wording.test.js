const { langContentSource } = require('./app-source');
// Тесты языка, на котором приложение разговаривает с УЧЕНИКОМ.
//
// Зачем: у приложения два собеседника с разными словарями. Репетитор понимает «ступень
// количества», «клетка карты», «сводный ранг» — он это и придумывал. Одиннадцатилетний
// не понимает ничего из этого, а спросить ему некого: он просто перестаёт читать.
//
// Слова протекали к нему годами и незаметно. Самое яркое: на игровом экране крупно и
// золотом стояло «⏳ Время Эпохи» — это были обычные часы миссии, а «эпоха» в этом
// приложении значит совсем другое (свёрнутые 180 дней в статистике). А экзамен при сбое
// предлагал ребёнку «запустить supabase/exam.sql».
//
// Проверяется не красота, а три правила:
//   1) в текстах для ученика нет наших внутренних слов;
//   2) в них нет слов из машинного мира — сервер, SQL, токен и прочего, с чем ребёнок
//      всё равно ничего сделать не может;
//   3) в них нет прошедшего времени во втором лице. По-русски «ты не сократил»
//      подходит мальчику и не подходит девочке, а игрой пользуются и те и другие.
//      Пол мы не спрашиваем и спрашивать не будем — это лишний вопрос ребёнку ради
//      одной строки. Значит, таких оборотов быть не должно вовсе: остаются
//      повелительное наклонение («реши», «подтяни») и безличные («ответ не сокращён»).
//
// Как запускать:  node test/wording.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const { ROOT, CODE_FILES, inlineScript } = require('./app-source');

let passed = 0, failed = 0;
const failures = [];
function test(name, fn) {
    try { fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; failures.push({ name, message: e.message }); console.log(`  ✗ ${name}\n      ${e.message}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }
function group(name) { console.log(`\n${name}`); }

const HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const CODE = CODE_FILES.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n')
           + '\n' + inlineScript(HTML);

// Файлы содержимого — это тоже речь к ученику, только данными, а не кодом: подсказки
// после ошибки, парадоксы, задачи за мастерство. Строки там не идут через t(), поэтому
// studentStrings() их не видит, и род в них жил незамеченным дольше всего.
// С 25.12.2026 всё это лежит по языкам в content/lang/<язык>.js вместе со словарём
// интерфейса; словарь проверяется ниже отдельно (его ключи — русские строки для
// репетитора тоже), поэтому здесь — только подсказки, карточки и задачи.
const CONTENT = (() => {
    const box = { window: {} };
    require('vm').createContext(box);
    require('vm').runInContext(langContentSource(), box);
    const W = box.window;
    return Object.keys(W.MX_LANG_PACKS).map(L => JSON.stringify(
        [W.HINT_CONTENT[L], W.TRICK_CONTENT[L], W.PARADOX_CONTENT[L], W.CHALLENGE_CONTENT[L], W.PARADOX_PREVIEW[L]], null, 1)).join('\n');
})();

// Экраны репетитора остаются русскими и своими словами — они и не переводятся.
// Отделяем их по признаку: строки внутри t()/tf() показываются всем, включая ученика.
function studentStrings() {
    const out = [];
    const re = /(?<![\w$.])tf?\(\s*'((?:\\.|[^'\\])*)'/g;
    let m;
    while ((m = re.exec(CODE))) out.push(m[1].replace(/\\'/g, "'"));
    return out;
}

// Текст прямо в разметке ученик тоже видит — и его тоже переводит applyStaticI18n.
function markupStrings() {
    const body = HTML.slice(HTML.indexOf('<body>'), HTML.indexOf('<script>', HTML.indexOf('</head>')));
    const out = [];
    const re = />([^<>{}]{3,160})</g;
    let m;
    while ((m = re.exec(body))) {
        const x = m[1].trim();
        if (x && /[А-Яа-яЁё]/.test(x)) out.push(x);
    }
    return out;
}

const ALL = studentStrings().concat(markupStrings());

group('Слова, которых ученик не знает');

test('наших внутренних слов в текстах для ученика нет', () => {
    // «Эпоха» осталась в одном месте намеренно: в статистике так называется карточка
    // за 180 дней, и прямо под заголовком написано, что это. Слово там объяснено —
    // а на игровом экране оно стояло без объяснения и значило другое.
    const banned = [
        ['ступен', 'у ученика это медали: Бронза, Серебро, Золото'],
        ['лесенк', 'у ученика это медали и звёзды'],
        ['сводн',  'внутреннее название ранга'],
        ['дистрактор', 'название вариантов ответа из кода']
    ];
    const bad = [];
    ALL.forEach(x => {
        banned.forEach(([w, why]) => {
            if (x.toLowerCase().includes(w)) bad.push(`«${x.slice(0, 60)}» — ${why}`);
        });
    });
    assert(bad.length === 0, bad.join('; '));
});

test('«Эпоха» не встречается вне статистики', () => {
    // На игровом экране это были просто часы миссии.
    // Комментарии разметки выбрасываем: ученик их не читает, а объяснение этой самой
    // правки стоит рядом с часами и содержит слово «эпоха» — проверка ловила себя.
    const body = HTML.slice(HTML.indexOf('<body>'), HTML.indexOf('<script>', HTML.indexOf('</head>')))
        .replace(/<!--[\s\S]*?-->/g, '');
    const clock = body.slice(body.indexOf('id="gameClock"'), body.indexOf('</header>'));
    assert(clock.length > 0, 'часы миссии не нашлись — проверка стала пустой');
    assert(!/эпох/i.test(clock), 'на игровом экране снова появилась «эпоха»');
});

test('слова машинного мира ученику не показываются', () => {
    // Ребёнок не может ни запустить SQL, ни починить сервер: такое сообщение для него
    // просто страшный шум. Подсказка разработчику должна уходить в консоль.
    const banned = ['supabase', 'sql', 'токен', 'rpc', 'json'];
    const bad = [];
    studentStrings().forEach(x => {
        const low = x.toLowerCase();
        banned.forEach(w => { if (low.includes(w)) bad.push(`«${x.slice(0, 70)}»`); });
    });
    assert(bad.length === 0, `видит ученик: ${bad.join('; ')}`);
});

test('в текстах для ученика нет прошедшего времени во втором лице', () => {
    // Границу слова тут нельзя задавать через \b: в JavaScript он знает только
    // латиницу, и рядом с кириллицей его просто нет — проверка молчала бы на всём.
    //
    // Что ищем: обращение «ты ...л» и глаголы, которыми приложение описывало действие
    // ученика. Их было больше всего в подписях ошибок — 26 из 31, и ученик видит их
    // после КАЖДОЙ ошибки: «Не сократил ответ», «Промахнулся на единицу», «Перепутал
    // действие». Коды ошибок при этом остались как были: они лежат в базе.
    const VERBS = 'сократил|привёл|сложил|перевернул|потерял|ошибся|промахнулся|учёл'
        + '|перенёс|занял|поменял|назвал|выровнял|умножил|нашёл|перемножил|перепутал'
        + '|заметил|посчитал|вычел|разделил|поделил|забыл|взял|выбрал|пропустил|решил'
        + '|сделал|набрал|справился|смог|дошёл|прошёл|получил';
    const re = new RegExp('(?<![а-яё])(ты\\s+[а-яё]+л(?![аиоьы])|(?:' + VERBS + '))(?![а-яё])', 'i');
    const bad = [];
    // В строках интерфейса подлежащее опущено, и это всегда ученик: «Не сократил
    // ответ» значит «ты не сократил». Поэтому тут запрещён любой мужской род.
    studentStrings().forEach(x => { const m = x.match(re); if (m) bad.push(`«${m[0]}» в «${x.slice(0, 60)}»`); });
    // Содержимое: там строки лежат данными, и надо смотреть на сами значения.
    // А в содержимом правило ДРУГОЕ, и это не послабление. Парадоксы и задачи — это
    // рассказ, и в рассказе мужской род законен: «Пенроуз назвал», «шаг привёл
    // к выводу», «брат вернулся моложе». Запрещать там всё подряд значит запрещать
    // повествование. Ученику адресовано только явное «ты …л» — его и ищем.
    //
    // Ключи пропускаем: коды ошибок («не занял десяток», «перепутал действие:add»)
    // лежат в базе, переименовать их нельзя, и ученику они не показываются.
    // Отличаются позицией: за ключом идёт двоеточие, за текстом — запятая или скобка.
    const second = /(?<![а-яё])ты\s+[а-яё]+л(?![аиоьы])(?![а-яё])/i;
    const vals = /'((?:\\.|[^'\\])*)'(\s*:)?/g;
    let m;
    while ((m = vals.exec(CONTENT))) {
        const x = m[1];
        if (m[2]) continue;                                     // это ключ, а не текст
        if (!/[А-Яа-яЁё]/.test(x)) continue;
        const hit = x.match(second);
        if (hit) bad.push(`«${hit[0]}» в «${x.slice(0, 60)}»`);
    }
    assert(bad.length === 0, bad.slice(0, 6).join('; ') + (bad.length > 6 ? ` … и ещё ${bad.length - 6}` : ''));
});

test('в подсказках нет мужского рода вовсе', () => {
    // Правило здесь строже, чем в остальном содержимом, и это не придирка.
    // В парадоксах и задачах мужской род законен: там рассказ, и «Пенроуз назвал»
    // относится к Пенроузу. А подсказка всегда обращена к тому, кто только что
    // ошибся, — подлежащее в ней опущено и это всегда ученик. Общая проверка ищет
    // явное «ты …л» и потому пропустила «Ответ рядом — значит СЧИТАЛ верно»:
    // «ты» там не было, а мужской род был, и его читали две девочки.
    const box = { window: {} };
    require('vm').createContext(box);
    require('vm').runInContext(langContentSource(['ru']), box);
    const VERBS = 'считал|посчитал|решал|решил|сложил|вычел|умножил|разделил|поделил'
        + '|перепутал|забыл|потерял|пропустил|ошибся|промахнулся|выбрал|взял|нашёл'
        + '|занял|перенёс|сократил|проверил|сделал|успел|начал|дошёл|смог';
    const re = new RegExp('(?<![а-яё])(?:' + VERBS + ')(?![а-яё])', 'i');
    const bad = [];
    // Ключи пропускаем: коды видов ошибок («перепутал действие:add») лежат в базе,
    // ученику не показываются и переименованы быть не могут. Смотрим только значения.
    const walk = (v) => {
        if (typeof v === 'string') { const hit = v.match(re); if (hit) bad.push(`«${hit[0]}» в «${v.slice(0, 50)}»`); }
        else if (v && typeof v === 'object') Object.keys(v).forEach(k => walk(v[k]));
    };
    walk(box.window.HINT_CONTENT.ru);
    walk(box.window.TRICK_CONTENT.ru);
    assert(Object.keys(box.window.HINT_CONTENT.ru).length > 50, 'подсказки не загрузились — проверять нечего');
    assert(bad.length === 0, bad.join('; '));
});

test('в крючках парадоксов нет мужского рода', () => {
    // Тело карточки — рассказ, и мужской род там законен: «Пенроуз назвал»,
    // «брат вернулся моложе». А крючок — обращение к тому, кто карточку открыл,
    // подлежащее в нём опущено: «Отрезал дольку, съел» девочка прочитает про себя
    // в мужском роде. Я сам занёс туда такую строчку и поймал только перечитыванием.
    const box = { window: {} };
    vm.runInNewContext(langContentSource(), box);
    const VERBS = 'отрезал|съел|считал|посчитал|решал|решил|сложил|вычел|умножил|разделил'
        + '|поделил|перепутал|забыл|потерял|пропустил|ошибся|промахнулся|выбрал|взял'
        + '|нашёл|занял|сделал|успел|начал|добавил|представил|повторил';
    const re = new RegExp('(?<![а-яё])(?:' + VERBS + ')(?![а-яё])', 'i');
    const bad = [];
    // И новые карточки, которые пока видит только репетитор: они тоже уйдут детям. Между
    // партиями их нет — новое уже открыто всем и лежит среди основных.
    const preview = Object.values((box.window.PARADOX_PREVIEW || {}).ru || {});
    const all = (box.window.PARADOX_CONTENT.ru || []).concat(preview);
    all.forEach(px => {
        const hit = px.hook.match(re);
        if (hit) bad.push(`«${hit[0]}» в крючке «${px.name}»`);
    });
    assert(all.length > 0, 'карточки не нашлись — проверка их не видит');
    assert(bad.length === 0, bad.join('; '));
});

test('ярлыки ошибок берутся из таблицы, а не пишутся строкой', () => {
    // Ярлык «почти» на карточке разбора был зашит строкой мимо MISTAKE_SHORT — и
    // остался в мужском роде («не сократил»), когда вся таблица стала безличной.
    // Проверка выше его не видела: он не идёт через t(), а всех строковых литералов
    // в index.html слишком много, чтобы проверять их подряд. Поэтому проверяем
    // правило, а не текст: у одного слова один источник.
    const from = CODE.indexOf('const tag = head.querySelector(\'.mistake-tag\')');
    assert(from > 0, 'место, где ставится ярлык, не нашлось');
    const body = CODE.slice(from, CODE.indexOf('card.appendChild(head);', from));
    assert(/tag\.innerText = mistakeShort\(/.test(body),
        'ярлык снова пишется мимо mistakeShort()');
});

group('Одно и то же называется одинаково');

test('медаль всегда показывается значком и именем', () => {
    // Было три разных вида в трёх местах: «🥈 «Серебро»», «Серебро 🥈» и просто
    // «Серебро». Одна и та же вещь должна выглядеть одинаково всюду.
    const uses = [...CODE.matchAll(/TIER_NAMES\[[^\]]+\]/g)].length;
    const viaMedal = [...CODE.matchAll(/medal\([^)]+\)/g)].length;
    assert(viaMedal >= 3, `medal() зовётся всего ${viaMedal} раз — где-то медаль собирается вручную`);
    // TIER_NAMES допустим внутри самого medal(), в таблицах — и в подписи (title)
    // к значку медали: там значок и есть сам элемент, под которым всплывает подпись,
    // и medal() нарисовал бы значок второй раз.
    const inTexts = CODE.split('\n')
        .filter(line => /tf?\([^)]*TIER_NAMES/.test(line))
        .filter(line => !/\.title\s*=/.test(line));
    assert(inTexts.length === 0,
        `медаль подставляется в текст мимо medal(): ${(inTexts[0] || '').trim()}`);
});

test('шаги выбора миссии пронумерованы подряд с первого', () => {
    // Клавишная цифра — это три знака: цифра, селектор начертания и U+20E3.
    // Без \ufe0f регулярное выражение не находило ни одного шага и проверка молчала.
    const steps = [...HTML.matchAll(/config-section-title">([1-9]\ufe0f?\u20e3[^<]*)</g)].map(m => m[1]);
    const nums = steps.map(x => x.codePointAt(0) - 0x30);
    assert(nums.length >= 3, `шагов найдено ${nums.length}`);
    assert(nums[0] === 1, `нумерация начинается с ${nums[0]}, а не с первого экрана`);
    for (let i = 1; i < nums.length; i++) {
        assert(nums[i] === nums[i - 1] + 1, `после ${nums[i - 1]} идёт ${nums[i]}`);
    }
});

test('один и тот же вопрос не задаётся дважды', () => {
    // Сравнивать надо ВНУТРИ экрана. «🎯 Задания» стоит и в статистике, и на выборе
    // миссии — это один и тот же раздел, показанный в двух местах, а не повтор.
    // Повтор — это когда на одном экране два одинаковых заголовка подряд.
    const re = /id="([A-Za-z]+Screen)"|config-section-title">([^<]+)</g;
    const byScreen = {};
    let screen = '(до первого экрана)', m;
    while ((m = re.exec(HTML))) {
        if (m[1]) { screen = m[1]; continue; }
        const title = m[2].replace(/^[1-9]\ufe0f?\u20e3\s*/, '').trim();
        (byScreen[screen] = byScreen[screen] || []).push(title);
    }
    const dupes = [];
    Object.keys(byScreen).forEach(s => {
        const seen = {};
        byScreen[s].forEach(x => { if ((seen[x] = (seen[x] || 0) + 1) === 2) dupes.push(`${s}: ${x}`); });
    });
    assert(Object.keys(byScreen).length > 3, 'экраны не нашлись — проверка стала пустой');
    assert(dupes.length === 0, `повторяется заголовок: ${dupes.join(', ')}`);
});

group('Как называется то, что собирают');

// Во всём приложении это «пазл»: «Текущий пазл», «Пазл собран!», «Коллекция пазлов».
// А в восьми строках жила «картинка», и ребёнок видел два названия одной вещи —
// вплоть до вкладки «Картинки» внутри «Коллекции пазлов». Нашёл Максим.
global.window = {};
require('vm').runInThisContext(langContentSource());
const DICT = global.window.TRANSLATIONS;

test('собранное называется пазлом, а не картинкой', () => {
    const bad = ALL.filter(x => /картин/i.test(x));
    assert(bad.length === 0, `«картинка» в текстах: ${bad.map(x => `«${x.slice(0, 50)}»`).join('; ')}`);
});

test('и в переводах тоже пазл, а не picture, image, Bild', () => {
    // «Bildschirm» (экран) сюда не попадает: границы слова.
    const words = { en: /\bpictures?\b/i, fr: /\bimages?\b/i, de: /\bBild(er|ern)?\b/ };
    const bad = [];
    Object.keys(words).forEach(l => Object.keys(DICT[l]).forEach(k => {
        if (words[l].test(DICT[l][k])) bad.push(`${l}: «${DICT[l][k].slice(0, 50)}»`);
    }));
    assert(bad.length === 0, bad.join('; '));
});

test('🧩 — значок пазла, и только его', () => {
    // Задачам за мастерство значок 💎: их и дают за 💎 и 👑. Под 🧩 они читались
    // бы как ещё один пазл — ровно так было со вкладкой «🧩 Задачи».
    const withPuzzle = ALL.filter(x => x.includes('🧩'));
    assert(withPuzzle.length >= 3, 'строк с 🧩 не нашлось — проверка стала пустой');
    const bad = withPuzzle.filter(x => !/пазл/i.test(x));
    assert(bad.length === 0, `🧩 не у пазла: ${bad.map(x => `«${x.slice(0, 50)}»`).join('; ')}`);
});

group('Род во французском');

test('по-французски о ребёнке, репетиторе и учениках — без мужского рода', () => {
    // Во французском прошедшее время с être и прилагательные о человеке меняются по
    // роду: «tu es sûr» девочке не подходит, нужно «sûre»; «s'est trompé» — о мальчике.
    // Договорённость — писать так, чтобы род не угадывался: «Vraiment ?», «Erreur de
    // signe», «En difficulté». Формы с avoir («a perdu») род не выдают — они в порядке.
    // До этой проверки таких строк было семь. Буквы с акцентом — не «слово» для \b,
    // поэтому конец слова проверяется через \p{L}.
    const forms = [
        /\b(tu es|es-tu|t['’]es)\s+(pas\s+)?(sûrs?|prêts?|contents?|seuls?|partis?|arrivés?|allés?|venus?|restés?|tombés?|perdus?|bloqués?)(?![\p{L}])/iu,
        /\bs['’]est\s+(pas\s+)?(trompé|synchronisé|connecté|inscrit|perdu|arrêté|amélioré)(?![\p{L}])/iu,
        /\bse sont\s+(pas\s+)?(trompés|synchronisés|connectés|inscrits)(?![\p{L}])/iu,
        /^\W*(Bloqués|Prêts|Inscrits|Connectés|Absents)(?![\p{L}])/u
    ];
    const bad = Object.keys(DICT.fr).filter(k => forms.some(re => re.test(DICT.fr[k])))
        .map(k => `«${DICT.fr[k].slice(0, 60)}»`);
    assert(bad.length === 0, `формы с родом: ${bad.join('; ')}`);
    // Сторож не пустой: прежние строки он бы поймал.
    ['Tu es sûr ?', "S'est trompé de signe", '🧱 Bloqués', "🚀 Prêts pour l'étoile suivante",
     '%1 élève ne s’est pas synchronisé depuis plus d’une semaine.'].forEach(x =>
        assert(forms.some(re => re.test(x)), `сторож пропускает «${x}»`));
});

console.log(`\n${'─'.repeat(50)}`);
if (failed === 0) {
    console.log(`Все проверки пройдены: ${passed}`);
    process.exit(0);
} else {
    console.log(`Провалено: ${failed} из ${passed + failed}`);
    failures.forEach(f => console.log(`  • ${f.name}\n    ${f.message}`));
    process.exit(1);
}
