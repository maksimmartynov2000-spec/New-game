// Загрузочная заставка (splash/splash.js): правила, которые легко сломать незаметно.
//
// Что проверяем:
//   • в автотестах её нет (иначе все живые проверки ждали бы по 15 секунд), а с ?splash= — есть;
//   • касание до готовности не убирает её, после готовности — убирает сразу;
//   • без касания уходит сама, когда вышло время;
//   • после перезагрузки изнутри игры (флаг mxQuietReload) её нет;
//   • каждый запуск — другая сцена, чем в прошлый раз; ?scene=N — нужная;
//   • все шесть сцен рисуются без ошибок, фон до самого низа экрана;
//   • «уменьшение движения» — без анимации; подписи на языке игры;
//   • все перезагрузки страницы идут через quietReload().
//
// Как запускать:  node test/splash.test.js   (нужен Playwright и браузер в /opt/pw-browsers/chromium)

const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const FILE = 'file://' + path.join(ROOT, 'index.html');

let passed = 0, failed = 0;
const failures = [];
function record(name, err) {
    if (err) { failed++; failures.push(name); console.log(`  \u2717 ${name}\n      ${err}`); }
    else { passed++; console.log(`  \u2713 ${name}`); }
}
async function test(name, fn) {
    try { await fn(); record(name); } catch (e) { record(name, e.message.split('\n')[0]); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

(async () => {
    console.log('\nБез браузера');
    await test('все перезагрузки страницы идут через quietReload()', () => {
        const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
        const all = (html.match(/location\.reload\(\)/g) || []).length;
        const fn = html.match(/function quietReload\(\) \{[\s\S]*?\n        \}/);
        assert(fn && /mxQuietReload/.test(fn[0]), 'нет quietReload() с флагом mxQuietReload');
        assert(all === 1 && /location\.reload\(\)/.test(fn[0]),
            `location.reload() вне quietReload(): ${all - 1} шт. — после такой перезагрузки покажется длинная заставка`);
    });
    await test('заставка подключена первой в <head> и лежит в кеше для офлайна', () => {
        const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
        const first = html.match(/<script src="([^"]+)"/);
        assert(first && first[1] === 'splash/splash.js', 'первым скриптом должна идти splash/splash.js, сейчас ' + (first && first[1]));
        assert(html.indexOf('splash/splash.js') < html.indexOf('<body'), 'заставка должна подключаться в <head>');
        const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
        assert(/'\.\/splash\/splash\.js'/.test(sw), 'splash/splash.js нет в SHELL_ASSETS');
    });

    let chromium;
    try { ({ chromium } = require('playwright')); } catch (e) {
        console.log('\nPlaywright не установлен — живая часть пропущена.');
        finish(); return;
    }
    const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
    const open = async (query, opts = {}) => {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
        if (opts.init) await ctx.addInitScript(opts.init);
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(FILE + query);
        return { ctx, page, errors };
    };
    const state = (page) => page.evaluate(() => ({ s: window.__MXSPLASH || null, el: !!document.getElementById('mxs') }));

    console.log('\nВ браузере');
    await test('в автотестах заставки нет, с ?splash= — есть', async () => {
        let o = await open('');
        let st = await state(o.page);
        assert(!st.el && st.s && st.s.skip, 'без ?splash заставка не должна появляться в автотестах');
        await o.ctx.close();
        o = await open('?splash=3000&scene=2');
        st = await state(o.page);
        assert(st.el && st.s.scene === 2, 'с ?splash=3000&scene=2 должна быть сцена 2');
        await o.ctx.close();
    });

    await test('касание до готовности не убирает, после — убирает сразу', async () => {
        const o = await open('?splash=12000&scene=1');
        await o.page.mouse.click(195, 700);
        await o.page.waitForTimeout(300);
        let st = await state(o.page);
        assert(st.el && st.s.state === 'show', 'касание в первые секунды не должно убирать заставку');
        await o.page.waitForFunction(() => window.__MXSPLASH.state === 'ready', null, { timeout: 12000 });
        const t = await o.page.evaluate(() => getComputedStyle(document.querySelector('.mxs-tap')).visibility);
        assert(t === 'visible', '«Коснитесь, чтобы начать» не видно, когда уже можно');
        await o.page.mouse.click(195, 700);
        await o.page.waitForFunction(() => !document.getElementById('mxs'), null, { timeout: 1500 });
        await o.ctx.close();
    });

    await test('без касания уходит сама, когда вышло время', async () => {
        const o = await open('?splash=6000&scene=3');
        await o.page.waitForTimeout(1000);
        assert((await state(o.page)).el, 'ушла раньше времени');
        await o.page.waitForFunction(() => !document.getElementById('mxs'), null, { timeout: 9000 });
        await o.ctx.close();
    });

    await test('после перезагрузки изнутри игры (quietReload) заставки нет, дальше — снова есть', async () => {
        const o = await open('?splash=60000');
        let st = await state(o.page);
        assert(st.el, 'обычный запуск — с заставкой');
        // Настоящая функция игры, а не подстановка флага руками: так проверяется вся цепочка.
        await Promise.all([o.page.waitForNavigation(), o.page.evaluate(() => quietReload())]);
        st = await state(o.page);
        assert(!st.el && st.s && st.s.quiet, 'после quietReload заставка не должна показываться: ' + JSON.stringify(st));
        const flag = await o.page.evaluate(() => sessionStorage.getItem('mxQuietReload'));
        assert(flag === null, 'флаг mxQuietReload должен стираться сразу');
        await o.page.reload();
        st = await state(o.page);
        assert(st.s && !st.s.skip && st.s.scene >= 1, 'следующий обычный запуск — снова с заставкой: ' + JSON.stringify(st));
        await o.ctx.close();
    });

    await test('каждый запуск — не та сцена, что в прошлый раз', async () => {
        const ctx = await browser.newContext();
        const page = await ctx.newPage();
        let prev = null; const seen = new Set();
        for (let i = 0; i < 14; i++) {
            await page.goto(FILE + '?splash=60000');
            const sc = await page.evaluate(() => window.__MXSPLASH.scene);
            assert(sc >= 1 && sc <= 6, 'номер сцены вне 1…6: ' + sc);
            assert(sc !== prev, `сцена ${sc} повторилась два запуска подряд`);
            prev = sc; seen.add(sc);
        }
        assert(seen.size >= 3, 'за 14 запусков выпало слишком мало разных сцен: ' + [...seen]);
        await ctx.close();
    });

    await test('все шесть сцен рисуются без ошибок, фон до самого низа', async () => {
        for (let k = 1; k <= 6; k++) {
            const o = await open(`?splash=60000&scene=${k}`);
            await o.page.waitForTimeout(150);
            const r = await o.page.evaluate(() => {
                const el = document.getElementById('mxs'), b = el.getBoundingClientRect();
                return { scene: +el.dataset.scene, kids: el.querySelector('.mxs-sc').children.length, top: b.top, bottom: b.bottom, h: innerHeight };
            });
            assert(r.scene === k && r.kids > 0, `сцена ${k} пустая`);
            assert(r.top <= 0 && r.bottom >= r.h, `сцена ${k}: фон не до низа экрана`);
            assert(!o.errors.length, `сцена ${k}: ошибка на странице: ${o.errors[0]}`);
            await o.ctx.close();
        }
    });

    await test('«уменьшение движения» — без анимации, название и полоса видны сразу', async () => {
        const o = await open('?splash=60000&scene=4', { reduced: true });
        const r = await o.page.evaluate(() => {
            const cs = (s) => getComputedStyle(document.querySelector(s));
            return { bar: cs('.mxs-bar > i').animationName, title: cs('.mxs-title').animationName, op: cs('.mxs-title').opacity, rm: cs('.mxs-steps .rm').display };
        });
        assert(r.bar === 'none' && r.title === 'none', 'анимации не выключены: ' + JSON.stringify(r));
        assert(r.op === '1' && r.rm === 'block', 'без движения название и подпись должны стоять готовыми');
        await o.ctx.close();
    });

    await test('подписи — на языке игры', async () => {
        const o = await open('?splash=60000&scene=6', { init: () => { try { localStorage.setItem('mathCitadelLang_v1', 'de'); } catch (e) {} } });
        const r = await o.page.evaluate(() => ({ tap: document.querySelector('.mxs-tap').textContent, step: document.querySelector('.mxs-steps span').textContent }));
        assert(r.tap === 'Tippen zum Starten' && /Einmaleins/.test(r.step), 'не немецкий: ' + JSON.stringify(r));
        await o.ctx.close();
    });

    await browser.close();
    finish();
})();

function finish() {
    console.log('\n' + '\u2500'.repeat(50));
    if (failed) { console.log(`Упало: ${failed} из ${passed + failed}`); failures.forEach(f => console.log('  \u2717 ' + f)); process.exit(1); }
    console.log(`Все проверки пройдены: ${passed}`);
}
