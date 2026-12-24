// Полировка (12.2026): то, что ученик видит руками, а прежние тесты не ловили.
//
//   • Главный экран после миссии открывается с начала, а не с середины.
//   • Итоги миссии на коротком экране: все кнопки на экране без прокрутки.
//   • Выбор миссии: после «Сложение» звёзды, после звезды «Начать миссию» — в окне.
//   • «Верно!» / «Ошибка!» не закрывают ни числа ответов, ни пример, ни «Подряд».
//
// Как запускать:  node test/polish.test.js   (нужен Playwright и браузер в /opt/pw-browsers/chromium)

const path = require('path');
const FILE = 'file://' + path.join(__dirname, '..', 'index.html');

let passed = 0, failed = 0;
const failures = [];
function record(name, err) {
    if (err) { failed++; failures.push(name); console.log(`  \u2717 ${name}\n      ${err}`); }
    else { passed++; console.log(`  \u2713 ${name}`); }
}
async function test(name, fn) {
    try { await fn(); record(name); } catch (e) { record(name, String(e.message || e).split('\n')[0]); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
    console.log('Playwright не установлен — проверки пропущены.');
    console.log('Все проверки пройдены: 0');
    process.exit(0);
}

(async () => {
    const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
    const open = async (viewport, opts = {}) => {
        const ctx = await browser.newContext({ viewport, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
        await ctx.addInitScript((lang) => { try { localStorage.setItem('mathCitadelLang_v1', lang); } catch (e) {} }, opts.lang || 'ru');
        // К настоящему серверу не ходим: всё, что уходит на Supabase, обрывается.
        await ctx.route(/supabase\.co/, r => r.abort());
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(FILE);
        await page.evaluate(() => { window.MAINTENANCE = { until: null }; renderMaintenance(); playAsGuest(); });
        await page.waitForTimeout(300);
        // Раздел один (гость) — но шаг выбора раздела бывает показан; нажимаем, если он есть.
        await page.evaluate(() => { const c = [...document.querySelectorAll('.btn-category')].find(e => e.offsetParent); if (c) c.click(); });
        await page.waitForTimeout(200);
        await page.evaluate(() => { document.getElementById('configScreen').scrollTop = 0; });
        return { ctx, page, errors };
    };
    // Нажатие «как пальцем»: element.click() без прокрутки, которую делает Playwright.
    const tap = (page, sel) => page.evaluate((s) => { const x = [...document.querySelectorAll(s)].find(e => e.offsetParent); if (!x) throw new Error('нет ' + s); x.click(); }, sel);
    const inView = (page, id) => page.evaluate((id) => {
        const scr = document.getElementById('configScreen').getBoundingClientRect();
        const r = document.getElementById(id).getBoundingClientRect();
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), scrTop: Math.round(scr.top), scrBottom: Math.round(scr.bottom), ok: r.top >= scr.top - 1 && r.bottom <= scr.bottom + 1 };
    }, id);
    const startMission = async (page) => {
        await tap(page, '.btn-op[data-op="add"]');
        await page.waitForTimeout(100);
        await tap(page, '.btn-star');
        await page.waitForTimeout(100);
        await page.evaluate(() => finishConfig());
        await page.waitForTimeout(500);
    };
    const answer = (page, right) => page.evaluate((right) => {
        const ca = String(correctAnswer);
        const bs = [...document.querySelectorAll('#answersGrid button')];
        (right ? bs.find(x => x.innerText.trim() === ca) : bs.find(x => x.innerText.trim() !== ca)).click();
    }, right);

    console.log('\nВыбор миссии: следующий шаг в окне');
    for (const [label, reduced] of [['плавно', false], ['без движения', true]]) {
        await test(`iPhone, ${label}: после «Сложение» видны звёзды, после звезды — «Начать миссию»`, async () => {
            const { ctx, page } = await open({ width: 390, height: 664 }, { reduced });
            await tap(page, '.btn-op[data-op="add"]');
            await page.waitForTimeout(reduced ? 150 : 900);
            let v = await inView(page, 'difficultyContainer');
            assert(v.ok, 'звёзды ниже края экрана: ' + JSON.stringify(v));
            await tap(page, '.btn-star');
            await page.waitForTimeout(reduced ? 150 : 900);
            v = await inView(page, 'btnConfigContinue');
            assert(v.ok, '«Начать миссию» ниже края экрана: ' + JSON.stringify(v));
            await ctx.close();
        });
    }
    await test('видимое не дёргается: на высоком экране прокрутки нет', async () => {
        const { ctx, page } = await open({ width: 834, height: 1194 });
        await tap(page, '.btn-op[data-op="add"]');
        await page.waitForTimeout(700);
        await tap(page, '.btn-star');
        await page.waitForTimeout(700);
        const top = await page.evaluate(() => document.getElementById('configScreen').scrollTop);
        assert(top === 0, 'экран прокрутился, хотя всё и так было видно: ' + top);
        await ctx.close();
    });

    console.log('\n«Верно!» и «Ошибка!» ничего не закрывают');
    const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    for (const [dev, vp] of [['iPhone', { width: 390, height: 664 }], ['iPad', { width: 834, height: 1194 }]]) {
        for (const lang of ['ru', 'de']) {
            await test(`${dev}, ${lang}: надпись не на числах ответов, не на примере и не на «Подряд»`, async () => {
                const { ctx, page } = await open(vp, { lang });
                await startMission(page);
                const seen = [];
                for (const right of [true, true, false]) {
                    await answer(page, right);
                    await page.waitForTimeout(120);
                    const r = await page.evaluate(() => {
                        const box = (e) => { const q = e.getBoundingClientRect(); return { left: q.left, right: q.right, top: q.top, bottom: q.bottom }; };
                        // Сама надпись — то, что живёт сейчас (последняя).
                        const labels = [...document.querySelectorAll('.floating-reward')];
                        const lab = labels[labels.length - 1];
                        // Числа ответов — сами цифры, а не вся кнопка: так честнее для пальца и глаза.
                        const nums = [...document.querySelectorAll('#answersGrid button')].map(b => { const rg = document.createRange(); rg.selectNodeContents(b); return box(rg); });
                        const qn = document.getElementById('mathQuestion'); const rg = document.createRange(); rg.selectNodeContents(qn);
                        const badge = document.getElementById('comboBadge');
                        return { lab: lab ? box(lab) : null, text: lab ? lab.innerText : '', nums, q: box(rg), badge: badge && badge.offsetParent ? box(badge) : null };
                    });
                    assert(r.lab, 'надписи нет');
                    r.nums.forEach((n, i) => assert(!overlap(r.lab, n), `«${r.text}» на числе ответа №${i + 1}`));
                    assert(!overlap(r.lab, r.q), `«${r.text}» на примере`);
                    if (r.badge) assert(!overlap(r.lab, r.badge), `«${r.text}» на значке «Подряд»`);
                    seen.push(r.text);
                    await page.waitForTimeout(right ? 800 : 2600);
                }
                await ctx.close();
            });
        }
    }

    console.log('\nИтоги миссии и возврат на главный');
    for (const [name, vp] of [['iPhone 13 в браузере', { width: 390, height: 664 }], ['iPhone SE', { width: 375, height: 667 }], ['iPhone SE в браузере', { width: 375, height: 548 }]]) {
        await test(`${name}: все кнопки итогов на экране без прокрутки`, async () => {
            const { ctx, page } = await open(vp);
            await startMission(page);
            await answer(page, true); await page.waitForTimeout(700);
            await answer(page, false); await page.waitForTimeout(2600);
            await page.evaluate(() => finishChallenge());
            await page.waitForTimeout(1200);
            const r = await page.evaluate(() => {
                const ws = document.getElementById('winScreen');
                return { scroll: ws.scrollTop, h: innerHeight, btns: [...ws.querySelectorAll('.btn-win')].filter(b => b.offsetParent).map(b => ({ t: b.innerText.trim(), bottom: Math.round(b.getBoundingClientRect().bottom) })) };
            });
            assert(r.btns.length >= 3, 'кнопок итогов меньше трёх: ' + JSON.stringify(r.btns));
            const out = r.btns.filter(b => b.bottom > r.h);
            assert(!out.length, `за нижним краем (${r.h}px): ` + out.map(b => `${b.t} (${b.bottom})`).join(', '));
            await ctx.close();
        });
    }
    await test('«На главную» после миссии — главный экран с начала, а не с середины', async () => {
        const { ctx, page } = await open({ width: 390, height: 664 });
        await page.evaluate(() => { const c = document.getElementById('configScreen'); c.scrollTop = c.scrollHeight; });
        await startMission(page);
        await answer(page, true); await page.waitForTimeout(700);
        await page.evaluate(() => finishChallenge());
        await page.waitForTimeout(1000);
        await page.evaluate(() => winGoHome());
        await page.waitForTimeout(400);
        const top = await page.evaluate(() => document.getElementById('configScreen').scrollTop);
        assert(top === 0, 'главный экран открылся прокрученным на ' + top + ' px');
        await ctx.close();
    });

    await browser.close();
    console.log('\n' + '\u2500'.repeat(50));
    if (failed) { console.log(`Упало: ${failed} из ${passed + failed}`); failures.forEach(f => console.log('  \u2717 ' + f)); process.exit(1); }
    console.log(`Все проверки пройдены: ${passed}`);
})();
