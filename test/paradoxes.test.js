const { langContentSource } = require('./app-source');
// Тесты карточек парадоксов.
//
// Зачем отдельным файлом: тексты переехали в content/paradoxes.js, и с этого момента
// у приложения появилась внешняя зависимость. Файл может не доехать — тогда игра
// обязана работать без карточек, а не падать посреди примеров. Плюс порядок записей
// значим: индекс парадокса совпадает с индексом картинки пазла, и перестановка
// разъедет картинку с текстом у всех, кто уже собрал коллекцию.
//
// Как запускать:  node test/paradoxes.test.js

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SCRIPT = HTML.match(/<script>([\s\S]*)<\/script>/)[1];

function loadWindow() {
    const box = { window: {} };
    vm.createContext(box);
    vm.runInContext(langContentSource(), box,
        { filename: 'content/paradoxes.js' });
    return box.window;
}
function loadContent() { return loadWindow().PARADOX_CONTENT; }

// resolveParadoxes вырезаем и исполняем: именно она решает, что делать, когда файла нет.
// extra — что ещё положить в песочницу (например, seesPuzzlePreview).
function loadResolver(windowObj, extra) {
    const from = SCRIPT.indexOf('function resolveParadoxes()');
    const to = SCRIPT.indexOf('\n\n', from);
    const box = Object.assign({ window: windowObj, LANG: 'ru' }, extra || {});
    vm.createContext(box);
    vm.runInContext(SCRIPT.slice(from, to) + ';globalThis.R = resolveParadoxes;', box);
    return box;
}

let passed = 0, failed = 0;
const failures = [];
function test(name, fn) {
    try { fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; failures.push({ name, message: e.message }); console.log(`  ✗ ${name}\n      ${e.message}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg || 'не выполнилось'); }
function eq(a, b, msg) { if (a !== b) throw new Error(`${msg || 'не совпало'}: получили ${JSON.stringify(a)}, ждали ${JSON.stringify(b)}`); }
function group(name) { console.log(`\n${name}`); }

const CONTENT = loadContent();
const RU = CONTENT.ru;
const LANGS = Object.keys(CONTENT);
// Новые карточки к новым картинкам: пока их видит только репетитор.
const PREVIEW = loadWindow().PARADOX_PREVIEW;
const FIELDS = ['name', 'era', 'hook', 'body', 'probe', 'answer'];

// Задача в строке «проверь» — пример той же клетки, только с историей. Берём последнее
// равенство, где ровно один «?» и только знаки действий: «5 + ? = 7», «34 + 55 = ?»,
// «20 − 4 − 4 − 4 − 4 = ?», «2 × 2 × 2 = ?», «24 ÷ 2 + 24 ÷ 3 = ?». Отрицательное число
// записано, как в игре: в скобках или первым — «5 + (−8) = ?», «−25 + 18 = ?». Время
// «5:49» и числа в словах сюда не попадают.
const TERM = String.raw`(?:\(\s*[−-]\s*\d+\s*\)|\d+|\?)`;
const EQUATION = new RegExp(String.raw`(?:[−-]\s*)?${TERM}(?:\s*[+−×÷-]\s*${TERM})*\s*=\s*(?:[−-]?\d+|\?)`, 'g');
function probeEquation(probe) {
    const all = (probe.match(EQUATION) || []).filter(s => (s.match(/\?/g) || []).length === 1);
    return all.length ? all[all.length - 1].replace(/\s+/g, ' ').replace(/-/g, '−') : null;
}
// Число из примера. Отрицательное — в скобках или первым — это одно число, а не
// вычитание, поэтому parseSide сразу пишет его минус в само число: «~8» — это −8.
const num = (v) => (String(v)[0] === '~' ? -Number(String(v).slice(1)) : Number(v));
// Сторона равенства — слагаемые со знаком, каждое слагаемое — цепочка «× и ÷»: так и
// порядок действий школьный, умножение и деление раньше сложения и вычитания.
function parseSide(side) {
    const terms = [];
    let sign = 1;
    side.replace(/\(\s*−\s*(\d+)\s*\)/g, '~$1').replace(/^\s*−\s*(?=\d)/, '~')
        .split(/\s*([+−])\s*/).forEach(tok => {
        if (tok === '+') sign = 1;
        else if (tok === '−') sign = -1;
        else if (tok) {
            const parts = tok.split(/\s*([×÷])\s*/), chain = [{ op: '×', v: parts[0] }];
            for (let i = 1; i < parts.length; i += 2) chain.push({ op: parts[i], v: parts[i + 1] });
            terms.push({ sign, chain });
            sign = 1;
        }
    });
    return terms;
}
// Значение цепочки и её шаги умножения: «2 × 2 × 2» — это 2 × 2, а потом 4 × 2. Шаги деления
// отдельно, каждый — тем фактом умножения, на котором он держится: 42 ÷ 7 = 6 — это 7 × 6.
function evalChain(chain, unknown) {
    let acc = null;
    const facts = [], divs = [];
    chain.forEach(({ op, v }) => {
        const n = v === '?' ? unknown : num(v);
        if (acc === null) acc = n;
        else if (op === '×') { facts.push([acc, n]); acc *= n; }
        else { divs.push([n, acc / n]); acc /= n; }
    });
    return { value: acc, facts, divs };
}
// Чему равен «?», самое большое число равенства (сумма или уменьшаемое), все шаги умножения
// и все шаги деления.
function solveEquation(equation) {
    const [lhs, rhs] = equation.split('=').map(s => s.trim());
    const terms = parseSide(lhs);
    let value;
    if (rhs === '?') value = terms.reduce((s, t) => s + t.sign * evalChain(t.chain).value, 0);
    else {
        // «?» слева. Остальные слагаемые известны, а своё слагаемое «?» меняет пропорционально:
        // как множитель или делимое — прямо, как делитель — обратно.
        const tq = terms.find(t => t.chain.some(c => c.v === '?'));
        const rest = terms.filter(t => t !== tq).reduce((s, t) => s + t.sign * evalChain(t.chain).value, 0);
        const need = (num(rhs.replace(/^−\s*/, '~')) - rest) * tq.sign, atOne = evalChain(tq.chain, 1).value;
        const q = tq.chain.find(c => c.v === '?');
        value = q.op === '÷' && tq.chain.indexOf(q) > 0 ? atOne / need : need / atOne;
    }
    const numbers = [...equation.matchAll(/\d+/g)].map(m => Number(m[0]));
    return { value, biggest: Math.max(value, ...numbers),
             facts: [].concat(...terms.map(t => evalChain(t.chain, value).facts)),
             divs: [].concat(...terms.map(t => evalChain(t.chain, value).divs)) };
}

// Все карточки, которые кто-то видит: основные — все, новые — репетитор, пока они есть.
const everyCard = (lang) => CONTENT[lang].map((px, i) => ({ where: `карточка ${i}`, idx: i, px }))
    .concat(Object.keys((PREVIEW || {})[lang] || {}).map(k => ({ where: `новая карточка ${k}`, idx: +k, px: PREVIEW[lang][k] })));

group('Состав');

test('парадоксов ровно столько же, сколько картинок пазлов', () => {
    // Индекс парадокса — это индекс картинки. Расхождение сдвинет тексты у всех.
    const from = SCRIPT.indexOf('const PUZZLE_IMAGE_SRCS = [');
    const list = SCRIPT.slice(from, SCRIPT.indexOf('];', from));
    const images = (list.match(/'/g) || []).length / 2;
    eq(RU.length, images, 'парадоксов и картинок должно быть поровну');
});

test('у каждой карточки во всех языках заполнены все поля', () => {
    LANGS.forEach(lang => {
        CONTENT[lang].forEach((px, i) => {
            FIELDS.forEach(k => {
                assert(typeof px[k] === 'string' && px[k].trim().length > 0,
                    `[${lang}] у карточки №${i + 1} («${px.name}») пусто поле ${k}`);
            });
        });
    });
});

test('во всех языках одинаковое число карточек', () => {
    LANGS.forEach(lang => {
        eq(CONTENT[lang].length, RU.length, `в языке ${lang} карточек не столько же`);
    });
});

test('порядок карточек одинаков во всех языках', () => {
    // Индекс — это картинка пазла. Если перевод переставили, у собравшего коллекцию
    // под картинкой окажется чужой текст, и никакой тест кроме этого не заметит.
    // Сверяется то, что не переводится: год в строке «кто и когда» и пример в строке
    // «проверь». Пример есть у каждой карточки, поэтому сверяется каждая — по одним
    // годам выходило только 13 из 20.
    const year = (era) => { const m = /\d{3,4}/.exec(era); return m ? m[0] : null; };
    const mark = (px) => `${year(px.era) || '—'} | ${probeEquation(px.probe)}`;
    RU.forEach((px, i) => {
        assert(probeEquation(px.probe), `карточка №${i + 1} («${px.name}»): в строке «проверь» нет примера с «?»`);
        LANGS.forEach(lang => {
            const other = mark(CONTENT[lang][i]);
            assert(other === mark(px),
                `[${lang}] карточка №${i + 1}: «${other}» вместо «${mark(px)}» — порядок разъехался`);
        });
    });
});

test('в переводах не осталось русского текста', () => {
    LANGS.filter(l => l !== 'ru').forEach(lang => {
        CONTENT[lang].forEach((px, i) => {
            FIELDS.forEach(k => {
                assert(!/[А-Яа-яЁё]/.test(px[k]),
                    `[${lang}] карточка №${i + 1}, поле ${k}: остался русский текст`);
            });
        });
    });
});

test('названия не повторяются', () => {
    const seen = {};
    RU.forEach(px => {
        assert(!seen[px.name], `«${px.name}» встречается дважды`);
        seen[px.name] = true;
    });
});

group('Форма текста');

// Новые карточки репетитора подчиняются тем же правилам формы: потом они займут места
// прежних, и разбираться с длиной и абзацами тогда будет поздно.
const each = (fn) => {
    LANGS.forEach(lang => CONTENT[lang].forEach((px, i) => fn(px, lang, i)));
    Object.keys(PREVIEW || {}).forEach(lang => Object.keys(PREVIEW[lang]).forEach(k => fn(PREVIEW[lang][k], lang, +k)));
};

test('в теле два абзаца: что происходит и в чём подвох', () => {
    each((px, lang) => {
        const parts = px.body.split('\n\n').filter(x => x.trim());
        eq(parts.length, 2, `[${lang}] у «${px.name}» абзацев ${parts.length}, а должно быть два`);
    });
});

test('тело не разрастается: карточку читают с телефона', () => {
    // Немецкий и французский длиннее русского, поэтому потолок общий и с запасом.
    each((px, lang) => {
        assert(px.body.length <= 750, `[${lang}] у «${px.name}» тело ${px.body.length} символов — длинновато`);
    });
});

test('крючок — одна короткая фраза', () => {
    each((px, lang) => {
        assert(px.hook.length <= 120, `[${lang}] крючок «${px.name}» длиной ${px.hook.length} — это уже не крючок`);
    });
});

test('вопрос «проверь» действительно вопрос', () => {
    each((px, lang) => {
        assert(/\?/.test(px.probe), `[${lang}] у «${px.name}» строка проверки не спрашивает: ${px.probe}`);
    });
});

test('ответ не бывает пустым и не повторяет вопрос дословно', () => {
    each((px, lang) => {
        // Китайский плотнее: один знак — слово, поэтому порог в знаках у него свой.
        assert(px.answer.length >= (lang === 'zh' ? 8 : 20), `[${lang}] ответ у «${px.name}» слишком короткий`);
        assert(px.answer.trim() !== px.probe.trim(), `[${lang}] ответ у «${px.name}» повторяет вопрос`);
    });
});

group('Новые карточки (пока только у репетитора)');

// Индексы, у которых есть новая картинка, — прямо из index.html.
// Список может быть пустым — так бывает между партиями, когда новое уже открыто всем.
const PREVIEW_IDX = (() => {
    const from = SCRIPT.indexOf('const PUZZLE_PREVIEW_SRCS = {');
    if (from < 0) return null;
    const body = SCRIPT.slice(from, SCRIPT.indexOf('};', from));
    return [...body.matchAll(/(\d+):\s*'images\//g)].map(m => m[1]).sort().join(',');
})();

test('новые карточки есть на всех языках, что и прежние', () => {
    assert(PREVIEW && typeof PREVIEW === 'object', 'window.PARADOX_PREVIEW не задан');
    eq(Object.keys(PREVIEW).sort().join(','), LANGS.slice().sort().join(','), 'языки новых карточек');
});

test('в каждом языке ровно те клетки, у которых есть новая картинка', () => {
    assert(PREVIEW_IDX !== null, 'в index.html не нашлось PUZZLE_PREVIEW_SRCS');
    LANGS.forEach(lang => {
        eq(Object.keys(PREVIEW[lang]).sort().join(','), PREVIEW_IDX, `[${lang}] клетки новых карточек`);
    });
});

test('у новых карточек заполнены все поля, а в переводах нет русского', () => {
    LANGS.forEach(lang => Object.keys(PREVIEW[lang]).forEach(k => {
        const px = PREVIEW[lang][k];
        FIELDS.forEach(f => {
            assert(typeof px[f] === 'string' && px[f].trim().length > 0, `[${lang}] новая карточка ${k}: пусто поле ${f}`);
            if (lang !== 'ru') assert(!/[А-Яа-яЁё]/.test(px[f]), `[${lang}] новая карточка ${k}, поле ${f}: остался русский текст`);
        });
    }));
});

test('у новых карточек во всех языках тот же год', () => {
    // Та же сверка порядка, что и у прежних: год в строке «кто и когда» один на всех.
    const year = (era) => { const m = /\d{3,4}/.exec(era); return m ? m[0] : null; };
    Object.keys(PREVIEW.ru).forEach(k => {
        const ruYear = year(PREVIEW.ru[k].era);
        LANGS.forEach(lang => eq(year(PREVIEW[lang][k].era), ruYear, `[${lang}] год новой карточки ${k}`));
    });
});

// Ответ обязан сходиться с примером на каждом языке: переводчик ошибётся в одной цифре —
// и ребёнок, решивший верно, увидит под карточкой «другой» ответ.
test('ответ сходится с примером в строке «проверь»', () => {
    const bad = [];
    LANGS.forEach(lang => everyCard(lang).forEach(({ where, px }) => {
        const equation = probeEquation(px.probe);
        const lead = /^\s*([−-]?\d+)/.exec(px.answer);
        if (!equation) bad.push(`[${lang}] ${where}: в строке «проверь» нет примера с «?»: ${px.probe}`);
        else if (!lead) bad.push(`[${lang}] ${where}: ответ не начинается с числа: ${px.answer}`);
        else if (Number(lead[1].replace('−', '-')) !== solveEquation(equation).value)
            bad.push(`[${lang}] ${where}: ${equation} — это ${solveEquation(equation).value}, а в ответе ${lead[1]}`);
    }));
    assert(bad.length === 0, bad.join('; '));
});

test('у новых карточек пример одинаков во всех языках', () => {
    Object.keys(PREVIEW.ru).forEach(k => {
        const ruEquation = probeEquation(PREVIEW.ru[k].probe);
        LANGS.forEach(lang => eq(probeEquation(PREVIEW[lang][k].probe), ruEquation, `[${lang}] пример новой карточки ${k}`));
    });
});

// Задача не легче своей звезды: самое большое число равенства — не ниже главной полосы
// этой звезды в генераторе примеров (полосы берутся прямо из js/generator.js). Две карточки
// попались именно на этом: 91 на сложении 5★, где суммы 101–200, и 31 − 10 на вычитании 4★,
// где 51–100. Вверх чуть-чуть можно: пять пар по 11 у Гаусса дают 55 на 3★, где до 50, —
// а лёгкая задача на высокой звезде обесценивает звезду. Клетки 0–4 — сложение, 5–9 — вычитание.
const ADD_BANDS = vm.runInNewContext(
    /const ADD_BANDS = (\[[^;]*\]);/.exec(fs.readFileSync(path.join(ROOT, 'js', 'generator.js'), 'utf8'))[1]);
test('у карточек сложения и вычитания задача не легче своей звезды', () => {
    const cards = everyCard('ru').filter(c => c.idx < 10);
    assert(cards.length > 0, 'карточек сложения и вычитания не нашлось — проверять нечего');
    const bad = [];
    cards.forEach(({ where, idx, px }) => {
        const level = idx % 5 + 1, [lo, hi] = ADD_BANDS[level - 1];
        const { biggest } = solveEquation(probeEquation(px.probe));
        if (biggest < lo) bad.push(`${where} (${idx < 5 ? 'сложение' : 'вычитание'} ${level}★): `
            + `самое большое число ${biggest}, а главная полоса этой звезды в игре — ${lo}–${hi}`);
    });
    assert(bad.length === 0, bad.join('; '));
});

// То же для умножения. Там важен не размер чисел, а приём (см. MUL_GROUPS в js/generator.js):
// 9 × 9 = 81 мельче 50 × 2 = 100, но труднее. Поэтому задача на звезде должна содержать шаг
// не легче главной группы этой звезды — той, что занимает в MUL_SHARES наибольшую долю.
// Ступени приёмов: ×0, ×1, ×10 — без счёта; удвоение и пятёрки; тройки, четвёрки и девятки;
// ядро 6–8 × 6–8; круглое на однозначное; двузначное. Ровно на этом попались бы черновики:
// 10 × 10 × 10 на 4★ и 10 × 9 ÷ 2 на 5★ — одни «приписать ноль». Клетки 10–14 — умножение.
const MUL_SHARES = vm.runInNewContext('(' +
    /const MUL_SHARES = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(ROOT, 'js', 'generator.js'), 'utf8'))[1] + ')');
const MUL_STEP = { triv: 0, two: 1, twoExt: 1, five: 1, small: 2, nine: 2, core: 3, round: 4,
                   tworound: 5, twoPlain: 5, twoCarry: 5 };
function mulStep(a, b) {
    const triv = n => n === 0 || n === 1 || (n >= 10 && /^10*$/.test(String(n)));
    const plain = n => n >= 11 && n % 10 !== 0;                // двузначное (и больше) не круглое
    const round = n => n >= 20 && n % 10 === 0;
    if (triv(a) || triv(b)) return 0;
    // Удвоение до пятнадцати — та же ступень, что 2 × 7 (группа twoExt), а не двузначное:
    // без этой строки 24 ÷ 2 сошло бы за задачу пятой звезды.
    if ((a === 2 && b >= 11 && b <= 15) || (b === 2 && a >= 11 && a <= 15)) return 1;
    if (plain(a) || plain(b)) return 5;
    if (round(a) || round(b)) return 4;
    if (a === 2 || b === 2 || a === 5 || b === 5) return 1;
    if (a === 9 || b === 9) return 2;
    if ([6, 7, 8].includes(a) && [6, 7, 8].includes(b)) return 3;
    return 2;
}
test('у карточек умножения задача не легче своей звезды', () => {
    const cards = everyCard('ru').filter(c => c.idx >= 10 && c.idx < 15);
    assert(cards.length > 0, 'карточек умножения не нашлось — проверять нечего');
    const bad = [];
    cards.forEach(({ where, idx, px }) => {
        const level = idx % 5 + 1;
        const main = MUL_SHARES[level].reduce((m, g) => g[1] > m[1] ? g : m)[0];
        assert(main in MUL_STEP, `в MUL_SHARES новая группа «${main}» — допиши её ступень в MUL_STEP`);
        const equation = probeEquation(px.probe);
        const steps = solveEquation(equation).facts.map(([a, b]) => ({ a, b, step: mulStep(a, b) }));
        const top = steps.reduce((m, s) => s.step > m.step ? s : m, { step: -1 });
        if (top.step < MUL_STEP[main]) bad.push(`${where} (умножение ${level}★): в «${equation}» самый трудный шаг `
            + (top.step < 0 ? 'не найден' : `${top.a} × ${top.b}`) + `, а главная группа этой звезды в игре — ${main}`);
    });
    assert(bad.length === 0, bad.join('; '));
});

// И для деления. Деление в игре — зеркало умножения (см. DIV_GROUPS в js/generator.js):
// 42 ÷ 7 — тот же факт ядра 7 × 6, поэтому ступень шага деления — ступень его факта, а
// главная группа звезды берётся из DIV_SHARES. Клетки 15–19 — деление. Деления в примере
// нет совсем — тоже ошибка: карточка стоит на клетке деления.
const DIV_SHARES = vm.runInNewContext('(' +
    /const DIV_SHARES = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(ROOT, 'js', 'generator.js'), 'utf8'))[1] + ')');
test('у карточек деления задача не легче своей звезды', () => {
    const cards = everyCard('ru').filter(c => c.idx >= 15 && c.idx < 20);
    assert(cards.length > 0, 'карточек деления не нашлось — проверять нечего');
    const bad = [];
    cards.forEach(({ where, idx, px }) => {
        const level = idx % 5 + 1;
        const main = DIV_SHARES[level].reduce((m, g) => g[1] > m[1] ? g : m)[0];
        assert(main in MUL_STEP, `в DIV_SHARES новая группа «${main}» — допиши её ступень в MUL_STEP`);
        const equation = probeEquation(px.probe);
        const steps = solveEquation(equation).divs.map(([d, q]) => ({ d, q, step: mulStep(d, q) }));
        const top = steps.reduce((m, s) => s.step > m.step ? s : m, { step: -1 });
        if (top.step < MUL_STEP[main]) bad.push(`${where} (деление ${level}★): в «${equation}» `
            + (top.step < 0 ? 'деления нет' : `самый трудный шаг ${top.d * top.q} ÷ ${top.d}`)
            + `, а главная группа этой звезды в игре — ${main}`);
    });
    assert(bad.length === 0, bad.join('; '));
});

// И для сложения отрицательных. Мерка здесь не размер чисел — полосы у отрицательных нарочно
// ниже (NEG_ADD_RANGE в js/generator.js): упор на знак, а не на разряды. Мерка — нижняя граница
// модуля NEG_ADD_MIN: чисел меньше неё на этой звезде в игре нет вовсе, «−10 + 1» генератор
// не даёт. Задача на карточке не легче: каждое число в ней по модулю не меньше этой границы,
// хотя бы одно отрицательное, и сам пример — сложение. Клетки 20–24 — сложение отрицательных.
const NEG_ADD_MIN = vm.runInNewContext('(' +
    /const NEG_ADD_MIN = (\{[^}]*\});/.exec(fs.readFileSync(path.join(ROOT, 'js', 'generator.js'), 'utf8'))[1] + ')');
test('у карточек сложения отрицательных задача не легче своей звезды', () => {
    const cards = everyCard('ru').filter(c => c.idx >= 20 && c.idx < 25);
    assert(cards.length > 0, 'карточек сложения отрицательных не нашлось — проверять нечего');
    const bad = [];
    cards.forEach(({ where, idx, px }) => {
        const level = idx % 5 + 1, min = NEG_ADD_MIN[level];
        const equation = probeEquation(px.probe);
        const value = solveEquation(equation).value;
        // Слагаемые примера: только «+» между ними и ни одного «×» или «÷» внутри.
        const nums = parseSide(equation.split('=')[0]).map(t => (t.sign === 1 && t.chain.length === 1)
            ? (t.chain[0].v === '?' ? value : num(t.chain[0].v)) : null);
        const at = `${where} (сложение ${level}★): «${equation}»`;
        if (nums.length < 2 || nums.indexOf(null) >= 0) bad.push(`${at} — не сложение`);
        else if (!nums.some(n => n < 0)) bad.push(`${at} — ни одного отрицательного числа`);
        else nums.filter(n => Math.abs(n) < min).forEach(n => bad.push(
            `${at} — число ${n}, а меньше ${min} по модулю на этой звезде в игре чисел не бывает`));
    });
    assert(bad.length === 0, bad.join('; '));
});

// Повтор названия виден, только когда обе карточки на виду одновременно. У репетитора
// новая карточка заменяет прежнюю на том же месте, поэтому сверяется его коллекция
// целиком — новые на своих местах, прежние на остальных — и на каждом языке. Так новый
// «Корабль Тесея» (вычитание 5★) законен: прежний «Корабль Тесея» стоял на месте, которое
// у репетитора заняла шахматная доска. А второй такой же рядом с ним — уже нет.
test('у репетитора названия не повторяются ни на одном языке', () => {
    LANGS.forEach(lang => {
        const seen = {};
        CONTENT[lang].forEach((old, i) => {
            const px = Object.prototype.hasOwnProperty.call(PREVIEW[lang], i) ? PREVIEW[lang][i] : old;
            assert(!seen[px.name], `[${lang}] «${px.name}» встречается дважды`);
            seen[px.name] = true;
        });
    });
});

test('репетитор получает новые карточки на своих местах, остальное — прежнее', () => {
    LANGS.forEach(lang => {
        const box = loadResolver({ PARADOX_CONTENT: CONTENT, PARADOX_PREVIEW: PREVIEW },
                                 { seesPuzzlePreview: () => true, LANG: lang });
        const got = box.R();
        eq(got.length, RU.length, `[${lang}] карточек`);
        got.forEach((px, i) => {
            const want = Object.prototype.hasOwnProperty.call(PREVIEW[lang], i) ? PREVIEW[lang][i] : CONTENT[lang][i];
            eq(px.name, want.name, `[${lang}] карточка ${i}`);
        });
    });
});

test('ученик видит прежние карточки', () => {
    const box = loadResolver({ PARADOX_CONTENT: CONTENT, PARADOX_PREVIEW: PREVIEW }, { seesPuzzlePreview: () => false });
    eq(box.R().map(px => px.name).join('|'), RU.map(px => px.name).join('|'), 'список карточек');
});

test('без проверки репетитора и без новых карточек — прежние, и ничего не падает', () => {
    // Вырезанная отдельно функция не знает seesPuzzlePreview — так же, как страница,
    // где скрипт оборвался на середине. Это не повод показывать новое кому попало.
    const alone = loadResolver({ PARADOX_CONTENT: CONTENT, PARADOX_PREVIEW: PREVIEW });
    eq(alone.R()[0].name, RU[0].name, 'без seesPuzzlePreview');
    const noNew = loadResolver({ PARADOX_CONTENT: CONTENT }, { seesPuzzlePreview: () => true });
    eq(noNew.R()[0].name, RU[0].name, 'без PARADOX_PREVIEW');
});

test('язык, которого нет, и у репетитора откатывается на русский', () => {
    // Новых карточек сейчас нет — все открыты всем, — поэтому новую делаем сами: на месте
    // клетки 0 у репетитора карточка клетки 19, на всех языках.
    const demo = {};
    LANGS.forEach(lang => { demo[lang] = { 0: CONTENT[lang][19] }; });
    const box = loadResolver({ PARADOX_CONTENT: CONTENT, PARADOX_PREVIEW: demo },
                             { seesPuzzlePreview: () => true, LANG: 'xx' });
    eq(box.R()[0].name, RU[19].name, 'такого языка нет — новая карточка по-русски');
    eq(box.R()[5].name, RU[5].name, 'и прежняя — по-русски');
});

group('Связь с приложением');

test('файл с текстами подключён в index.html', () => {
    // С 25.12.2026 тексты лежат по языкам в content/lang/<язык>.js, и подключает их
    // js/i18n.js (только выбранные языки). Проверяем, что ядро подключено и знает путь.
    assert(/<script src="js\/i18n\.js"><\/script>/.test(HTML), 'js/i18n.js не подключён — карточек не будет');
    assert(/'content\/lang\/' \+ c \+ '\.js'/.test(fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8')),
        'js/i18n.js не подключает файлы языков');
});

test('текстов больше нет внутри index.html', () => {
    assert(!/const PARADOXES = \[/.test(SCRIPT),
        'массив парадоксов снова лежит в index.html');
});

test('без файла с текстами игра не падает', () => {
    // Внешний файл может не доехать: кэш, обрыв, чужая копия папки. Ронять из-за
    // текста игру, в которой считают примеры, нельзя.
    const box = loadResolver({});
    const got = box.R();
    assert(Array.isArray(got) && got.length === 0, 'без содержимого должен вернуться пустой список');
});

test('каждый язык отдаёт свои тексты', () => {
    LANGS.forEach(lang => {
        const box = loadResolver({ PARADOX_CONTENT: CONTENT });
        box.LANG = lang;
        eq(box.R()[0].name, CONTENT[lang][0].name, `язык ${lang}`);
    });
});

test('язык, которого нет, откатывается на русский', () => {
    const box = loadResolver({ PARADOX_CONTENT: CONTENT });
    box.LANG = 'xx';
    eq(box.R()[0].name, RU[0].name, 'такого языка нет — должен показаться русский');
});

test('русский берётся, когда язык русский', () => {
    const box = loadResolver({ PARADOX_CONTENT: CONTENT });
    eq(box.R()[0].name, RU[0].name, 'первый парадокс');
});

console.log(`\nВсего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`);
if (failed) {
    console.log('\nУпавшие проверки:');
    failures.forEach(f => console.log(`  • ${f.name}: ${f.message}`));
    process.exit(1);
}
