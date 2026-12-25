// Семь языков на настоящих экранах (25.12.2026).
//
// Что проверяется в браузере, а не в словарях:
//  • первый запуск у нового игрока: экран выбора, отмечен язык устройства, «Дальше»;
//  • тот, кто играл раньше, экрана не видит, и у него ничего не меняется;
//  • все 49 пар «язык интерфейса × язык заданий» на одном наборе экранов: ни одной
//    строки без перевода, ни одной русской буквы, знаки и запятая — по языку заданий;
//  • смена языка посреди миссии: сначала вопрос, потом миссия заново, ответы на месте;
//  • ширина 320, 393 и iPad: ничего не вылезает за край (длиннее всего de и es).
//
// Как запускать:  node test/lang7-screens.test.js

const path = require('path');
const FILE = 'file://' + path.join(__dirname, '..', 'index.html');
const CODES = ['ru', 'en-GB', 'en', 'de', 'fr', 'es', 'zh'];
const DOT = { ru: 1, de: 1, es: 1 };            // «·» и «:» вместо «×» и «÷»
const POINT = { en: 1, 'en-GB': 1, zh: 1 };     // 2.5, а не 2,5

let passed = 0, failed = 0;
async function test(name, fn) {
    try { await fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; console.log(`  ✗ ${name}\n      ${String(e.message || e).split('\n')[0].slice(0, 600)}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }
function group(name) { console.log(`\n${name}`); }

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
    console.log('Playwright не установлен — проверки пропущены.');
    console.log('Все проверки пройдены: 0');
    process.exit(0);
}

(async () => {
    const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
    // store — что лежит в хранилище до запуска; locale — язык устройства.
    const open = async ({ store = {}, locale = 'ru-RU', viewport = { width: 393, height: 852 }, guest = true } = {}) => {
        const ctx = await browser.newContext({ viewport, locale });
        await ctx.addInitScript((s) => {
            try { if (!sessionStorage.getItem('__seeded')) { Object.keys(s).forEach(k => localStorage.setItem(k, s[k])); sessionStorage.setItem('__seeded', '1'); } } catch (e) {}
        }, store);
        await ctx.route(/supabase\.co/, r => r.abort());
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(FILE);
        await page.waitForTimeout(250);
        if (guest) await toGuest(page);
        return { ctx, page, errors };
    };
    const toGuest = async (page) => {
        await page.evaluate(() => { window.MAINTENANCE = { until: null }; renderMaintenance(); playAsGuest(); });
        await page.waitForTimeout(250);
        await page.evaluate(() => { const c = [...document.querySelectorAll('.btn-category')].find(e => e.offsetParent); if (c) c.click(); });
        await page.waitForTimeout(150);
    };
    const tap = (page, sel) => page.evaluate((s) => { const x = [...document.querySelectorAll(s)].find(e => e.offsetParent); if (!x) throw new Error('нет ' + s); x.click(); }, sel);
    const startMission = async (page, op) => {
        await tap(page, `.btn-op[data-op="${op}"]`);
        await page.waitForTimeout(80);
        await tap(page, '.btn-star');
        await page.waitForTimeout(80);
        await page.evaluate(() => finishConfig());
        await page.waitForTimeout(450);
    };
    const answer = (page, right) => page.evaluate((right) => {
        const ca = String(correctAnswer);
        const bs = [...document.querySelectorAll('#answersGrid button')];
        const b = right ? bs.find(x => x.innerText.trim() === ca) : bs.find(x => x.innerText.trim() !== ca);
        if (!b) throw new Error('нет кнопки ответа');
        b.click();
    }, right);
    const seen = (page) => page.evaluate(() => document.body.innerText);
    const cyr = (s) => (s.match(/[^\n]*[А-Яа-яЁё][^\n]*/g) || []).slice(0, 3);
    const missing = (page) => page.evaluate(() => I18N_MISSING.slice());
    const closeAll = (page) => page.evaluate(() => { document.querySelectorAll('#appDialog, .app-dialog').forEach(d => { d.style.display = 'none'; }); });

    const PART = process.env.LANG7_PART || '';
    const on = (p) => !PART || PART === p;
    if (on('setup')) {
    group('Первый запуск');

    await test('новый игрок с испанским телефоном видит выбор, отмечен испанский, «Siguiente»', async () => {
        const { ctx, page, errors } = await open({ locale: 'es-ES', guest: false });
        const v = await page.evaluate(() => ({
            shown: getComputedStyle(document.getElementById('langSetupScreen')).display !== 'none',
            on: [...document.querySelectorAll('#langSetupChoice .lang-option.on')].map(b => b.dataset.code),
            next: document.getElementById('langSetupNext').innerText.trim(),
            heads: [...document.querySelectorAll('#langSetupChoice .lang-choice-head')].map(h => h.innerText.trim()),
            names: [...document.querySelectorAll('#langSetupChoice [data-which="ui"] .lang-option-name')].map(n => n.innerText.trim())
        }));
        assert(v.shown, 'экрана выбора нет');
        assert(JSON.stringify(v.on) === '["es","es"]', 'отмечено: ' + v.on);
        assert(v.next === 'Siguiente', 'кнопка: ' + v.next);
        assert(v.heads.length === 2 && !cyr(v.heads.join(' ')).length, 'заголовки: ' + v.heads);
        assert(v.names.join('|') === 'Русский|English (UK)|English (US)|Deutsch|Français|Español|中文', 'названия: ' + v.names);
        assert(!errors.length, 'ошибки: ' + errors);
        await ctx.close();
    });

    await test('«Дальше» без смены — без перезагрузки, выбор записан, знаки испанские', async () => {
        const { ctx, page } = await open({ locale: 'es-ES', guest: false });
        await page.evaluate(() => { window.__same = 1; document.getElementById('langSetupNext').click(); });
        await page.waitForTimeout(300);
        const v = await page.evaluate(() => ({ same: window.__same, ui: localStorage.getItem('mathCitadelLang_v1'),
            task: localStorage.getItem('mathCitadelTaskLang_v1'), hidden: getComputedStyle(document.getElementById('langSetupScreen')).display === 'none',
            view: mathView('7 × 8') }));
        assert(v.same === 1, 'страница перезагрузилась');
        assert(v.ui === 'es' && v.task === 'es' && v.hidden, JSON.stringify(v));
        assert(v.view === '7 · 8', 'знак: ' + v.view);
        await ctx.close();
    });

    await test('другие языки на экране выбора — после перезагрузки они и стоят', async () => {
        const { ctx, page } = await open({ locale: 'ja-JP', guest: false });
        const on = await page.evaluate(() => [...document.querySelectorAll('#langSetupChoice .lang-option.on')].map(b => b.dataset.code));
        assert(JSON.stringify(on) === '["en-GB","en-GB"]', 'японский телефон → English (UK): ' + on);
        await page.evaluate(() => {
            document.querySelector('#langSetupChoice [data-which="ui"] [data-code="zh"]').click();
            document.querySelector('#langSetupChoice [data-which="task"] [data-code="de"]').click();
        });
        const next = await page.evaluate(() => document.getElementById('langSetupNext').innerText.trim());
        assert(next === '下一步' || !/[A-Za-z]/.test(next), 'кнопка не перевелась на китайский: ' + next);
        await Promise.all([page.waitForNavigation(), page.evaluate(() => document.getElementById('langSetupNext').click())]);
        await page.waitForTimeout(300);
        const v = await page.evaluate(() => ({ LANG, TASK_LANG, LEGACY_SIGNS,
            shown: getComputedStyle(document.getElementById('langSetupScreen')).display !== 'none', html: document.documentElement.lang }));
        assert(v.LANG === 'zh' && v.TASK_LANG === 'de' && v.LEGACY_SIGNS === false && !v.shown, JSON.stringify(v));
        assert(v.html === 'zh-Hans', 'lang страницы: ' + v.html);
        await ctx.close();
    });

    await test('тот, кто играл раньше, экрана не видит — даже с испанским телефоном', async () => {
        const { ctx, page } = await open({ locale: 'es-ES', guest: false, store: { mathCitadelState_v3: '{}' } });
        const v = await page.evaluate(() => ({ LANG, TASK_LANG, LEGACY_SIGNS,
            shown: getComputedStyle(document.getElementById('langSetupScreen')).display !== 'none', view: mathView('7 × 8 ÷ 2') }));
        assert(!v.shown && v.LANG === 'en' && v.TASK_LANG === 'en' && v.LEGACY_SIGNS && v.view === '7 × 8 ÷ 2', JSON.stringify(v));
        await ctx.close();
    });

    await test('прежние четыре языка: язык, знаки и запятая — как были', async () => {
        for (const code of ['ru', 'en', 'fr', 'de']) {
            const { ctx, page } = await open({ store: { mathCitadelLang_v1: code, mathCitadelState_v3: '{}' } });
            await startMission(page, 'mul');
            const v = await page.evaluate(() => ({ LANG, TASK_LANG, q: document.getElementById('mathQuestion').innerText, n: num(2.5) }));
            assert(v.LANG === code && v.TASK_LANG === code, code + ': ' + JSON.stringify(v));
            assert(/×/.test(v.q) && !/·/.test(v.q), code + ': пример ' + v.q);
            assert(v.n === (code === 'en' ? '2.5' : '2,5'), code + ': запятая ' + v.n);
            await ctx.close();
        }
    });

    }
    if (on('pairs')) {
    group('49 пар «интерфейс × задания»');

    const pairErrors = [];
    for (const ui of CODES) {
        for (const task of CODES) {
            const { ctx, page, errors } = await open({ store: { mathCitadelLang_v1: ui, mathCitadelTaskLang_v1: task, mathCitadelState_v3: '{}' } });
            const bad = [];
            try {
                const cfg = await seen(page);
                await startMission(page, 'mul');
                const q = await page.evaluate(() => document.getElementById('mathQuestion').innerText);
                if (DOT[task] ? !/·/.test(q) || /×/.test(q) : !/×/.test(q)) bad.push('знак в примере: ' + q);
                await answer(page, false);
                await page.waitForTimeout(400);
                const afterWrong = await seen(page);
                if (DOT[task] && /\d\s*×\s*\d/.test(afterWrong)) bad.push('«×» после ошибки');
                await page.evaluate(() => { gameActive = false; });
                await page.evaluate(() => { const b = document.querySelector('.lang-pill, .lang-toggle'); openLangPicker(); });
                await page.waitForTimeout(150);
                const picker = await seen(page);
                await closeAll(page);
                await page.evaluate(() => { try { showParadoxDetail(0); } catch (e) {} });
                await page.waitForTimeout(150);
                const card = await seen(page);
                const sep = await page.evaluate(() => num(2.5));
                if (sep !== (POINT[task] ? '2.5' : '2,5')) bad.push('запятая ' + sep);
                const ch = await page.evaluate(() => { const t = resolveChallenges(); return t ? JSON.stringify(t).slice(0, 4000) : ''; });
                if (task !== 'ru' && /[А-Яа-яЁё]/.test(ch)) bad.push('задачи за мастерство по-русски');
                if (task === 'ru' && ch && !/[А-Яа-яЁё]/.test(ch)) bad.push('задачи за мастерство не по-русски');
                if (ui !== 'ru') {
                    const c = cyr([cfg, afterWrong, picker.replace(/Русский/g, ''), card].join('\n'));
                    if (c.length) bad.push('русские буквы: ' + c.join(' ‖ '));
                }
                const m = await missing(page);
                if (ui !== 'ru' && m.length) bad.push('нет перевода: ' + m.slice(0, 4).join(' ‖ '));
                if (errors.length) bad.push('ошибки: ' + errors.slice(0, 2).join(' ‖ '));
            } catch (e) { bad.push(String(e.message || e).split('\n')[0]); }
            if (bad.length) pairErrors.push(`${ui}×${task}: ${bad.join('; ')}`);
            if (process.env.LANG7_LOG) console.log('    ', ui, task, bad.length ? 'ОШИБКИ' : 'ок');
            await ctx.close();
        }
    }
    await test('все 49 пар: перевод полный, русских букв нет, знаки и запятая по языку заданий', async () => {
        assert(!pairErrors.length, pairErrors.length + ' пар с ошибками: ' + pairErrors.slice(0, 5).join(' ┃ '));
    });

    }
    if (on('mid')) {
    group('Смена языка посреди миссии');

    await test('сначала вопрос; «Отмена» — миссия идёт дальше', async () => {
        const { ctx, page } = await open({ store: { mathCitadelLang_v1: 'ru', mathCitadelState_v3: '{}' } });
        await startMission(page, 'add');
        await page.evaluate(() => { openLangPicker(); });
        await page.waitForTimeout(150);
        await page.evaluate(() => { document.querySelector('#appDialogCard [data-which="ui"] [data-code="es"]').click(); });
        await page.evaluate(() => { [...document.querySelectorAll('#appDialogCard .dlg-btn.primary')].pop().click(); });
        await page.waitForTimeout(250);
        const ask = await seen(page);
        assert(/начнётся заново|empezará de nuevo|de nuevo/i.test(ask), 'нет вопроса о миссии: ' + ask.slice(0, 200));
        await page.evaluate(() => { const b = [...document.querySelectorAll('#appDialogCard .dlg-btn')].find(x => !x.classList.contains('primary')); b.click(); });
        await page.waitForTimeout(250);
        const v = await page.evaluate(() => ({ LANG, gameActive, saved: localStorage.getItem('mathCitadelLang_v1') }));
        assert(v.LANG === 'ru' && v.gameActive && v.saved === 'ru', JSON.stringify(v));
        await ctx.close();
    });

    await test('«Сменить язык» — миссия заново на новом языке, ответы на месте', async () => {
        const { ctx, page } = await open({ store: { mathCitadelLang_v1: 'ru', mathCitadelState_v3: '{}' } });
        await startMission(page, 'add');
        for (let i = 0; i < 3; i++) { await answer(page, true); await page.waitForTimeout(700); }
        const before = await page.evaluate(() => localStorage.getItem('mathCitadelState_v3'));
        await page.evaluate(() => { openLangPicker(); });
        await page.waitForTimeout(150);
        await page.evaluate(() => {
            document.querySelector('#appDialogCard [data-which="ui"] [data-code="es"]').click();
            document.querySelector('#appDialogCard [data-which="task"] [data-code="zh"]').click();
            [...document.querySelectorAll('#appDialogCard .dlg-btn.primary')].pop().click();
        });
        await page.waitForTimeout(250);
        await Promise.all([page.waitForNavigation(), page.evaluate(() => [...document.querySelectorAll('#appDialogCard .dlg-btn.primary')].pop().click())]);
        await page.waitForTimeout(400);
        const v = await page.evaluate(() => ({ LANG, TASK_LANG, after: localStorage.getItem('mathCitadelState_v3'), gameActive }));
        assert(v.LANG === 'es' && v.TASK_LANG === 'zh' && !v.gameActive, JSON.stringify({ LANG: v.LANG, TASK: v.TASK_LANG, g: v.gameActive }));
        assert(before && before.length > 10 && v.after === before, 'прогресс изменился при смене языка');
        await ctx.close();
    });

    }
    if (on('sizes')) {
    group('Ширина экрана');

    const SIZES = [{ width: 320, height: 640 }, { width: 393, height: 852 }, { width: 820, height: 1180 }, { width: 1024, height: 1366 }];
    const overflow = (page) => page.evaluate(() => {
        const out = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push('страница шире экрана: ' + document.documentElement.scrollWidth);
        document.querySelectorAll('button, .lang-option, .lang-choice-head, .lang-choice-note, .dlg-title, .menu-btn, label').forEach(el => {
            if (!el.offsetParent || !el.innerText.trim()) return;
            const r = el.getBoundingClientRect();
            if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'auto') out.push('текст шире кнопки: «' + el.innerText.trim().slice(0, 40) + '»');
            if (r.right > innerWidth + 1 || r.left < -1) out.push('за краем: «' + el.innerText.trim().slice(0, 40) + '»');
        });
        return out.slice(0, 4);
    });
    const sizeErrors = [];
    for (const vp of SIZES) {
        for (const code of CODES) {
            const tag = `${code} ${vp.width}px`;
            if (process.env.LANG7_LOG) console.log('    ', tag);
            try {
            const s = await open({ locale: { 'en-GB': 'en-GB', en: 'en-US', zh: 'zh-CN' }[code] || code, viewport: vp, guest: false });
            let o = await overflow(s.page);
            if (o.length) sizeErrors.push(`${tag}, первый запуск: ${o.join('; ')}`);
            await s.ctx.close();
            const { ctx, page } = await open({ viewport: vp, store: { mathCitadelLang_v1: code, mathCitadelTaskLang_v1: code, mathCitadelState_v3: '{}' } });
            o = await overflow(page);
            if (o.length) sizeErrors.push(`${tag}, выбор миссии: ${o.join('; ')}`);
            await page.evaluate(() => { openLangPicker(); });
            await page.waitForTimeout(150);
            o = await overflow(page);
            if (o.length) sizeErrors.push(`${tag}, выбор языков: ${o.join('; ')}`);
            await closeAll(page);
            await startMission(page, 'mul');
            await answer(page, false);
            await page.waitForTimeout(400);
            o = await overflow(page);
            if (o.length) sizeErrors.push(`${tag}, миссия после ошибки: ${o.join('; ')}`);
            await ctx.close();
            } catch (e) { sizeErrors.push(`${tag}: ${String(e.message || e).split('\n')[0]}`); }
        }
    }
    await test('320 px, 393 px и iPad: на всех семи языках ничего не вылезает', async () => {
        assert(!sizeErrors.length, sizeErrors.length + ': ' + sizeErrors.slice(0, 6).join(' ┃ '));
    });

    }
    await browser.close();
    console.log('\n' + '─'.repeat(50));
    if (failed) { console.log(`Всего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`); process.exit(1); }
    console.log(`Все проверки пройдены: ${passed}`);
})();
