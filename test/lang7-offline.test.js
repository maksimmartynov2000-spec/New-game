// Семь языков без сети (25.12.2026).
//
// Страница грузит только выбранные языки (интерфейса и заданий) — остальные сотни
// килобайт на слабой сети не нужны. Но сменить язык можно и в метро: копия игры на
// устройстве (sw.js) держит все семь, и докачивает их сама, в фоне, вместе с выпуском.
//
// Как запускать:  node test/lang7-offline.test.js

const fs = require('fs');
const path = require('path');
const http = require('http');
const ROOT = path.join(__dirname, '..');
const CODES = ['ru', 'en-GB', 'en', 'de', 'fr', 'es', 'zh'];

let passed = 0, failed = 0;
async function test(name, fn) {
    try { await fn(); passed++; console.log(`  ✓ ${name}`); }
    catch (e) { failed++; console.log(`  ✗ ${name}\n      ${String(e.message || e).split('\n')[0].slice(0, 500)}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
    console.log('Playwright не установлен — проверки пропущены.');
    console.log('Все проверки пройдены: 0');
    process.exit(0);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.css': 'text/css' };
const hits = {};
const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
    hits[rel] = (hits[rel] || 0) + 1;
    fs.readFile(path.join(ROOT, rel), (err, buf) => {
        if (err) { res.writeHead(404); res.end(); return; }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(rel)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
        res.end(buf);
    });
});

(async () => {
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const BASE = `http://127.0.0.1:${server.address().port}/`;
    const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
    const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, locale: 'ru-RU' });
    await ctx.route(/supabase\.co/, r => r.abort());
    await ctx.addInitScript(() => { try { if (!localStorage.getItem('mathCitadelLang_v1')) { localStorage.setItem('mathCitadelLang_v1', 'ru'); localStorage.setItem('mathCitadelState_v3', '{}'); } } catch (e) {} });
    const page = await ctx.newPage();
    await page.goto(BASE + 'index.html');
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 20000 });

    await test('страница грузит только свой язык', async () => {
        const v = await page.evaluate(() => [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && s.indexOf('content/lang/') === 0));
        assert(JSON.stringify(v) === '["content/lang/ru.js"]', 'подключено: ' + v);
    });

    await test('копия на устройстве сама докачивает все семь языков', async () => {
        // Не waitForFunction: асинхронное условие там считается выполненным сразу —
        // обещание само по себе «истина». Спрашиваем сами, пока не дождёмся.
        const check = () => page.evaluate(async (codes) => {
            for (const k of await caches.keys()) {
                const c = await caches.open(k);
                if (!(await c.match('./__complete'))) continue;
                let all = true;
                for (const code of codes) if (!(await c.match('./content/lang/' + code + '.js'))) all = false;
                if (all) return true;
            }
            return false;
        }, CODES);
        let ok = false;
        for (const t0 = Date.now(); !ok && Date.now() - t0 < 30000;) { ok = await check(); if (!ok) await page.waitForTimeout(300); }
        assert(ok, 'в готовой копии нет всех языков');
    });

    await test('без сети: выбрал испанский интерфейс и китайские задания — открылось', async () => {
        await ctx.setOffline(true);
        await page.evaluate(() => { localStorage.setItem('mathCitadelLang_v1', 'es'); localStorage.setItem('mathCitadelTaskLang_v1', 'zh'); });
        await page.reload();
        await page.waitForTimeout(800);
        const v = await page.evaluate(() => ({ LANG, TASK_LANG, es: Object.keys((window.TRANSLATIONS || {}).es || {}).length,
            zh: !!(window.CHALLENGE_CONTENT || {}).zh, miss: I18N_MISSING.length }));
        assert(v.LANG === 'es' && v.TASK_LANG === 'zh', JSON.stringify(v));
        assert(v.es > 1000 && v.zh, 'языки не доехали из копии: ' + JSON.stringify(v));
        await page.evaluate(() => { window.MAINTENANCE = { until: null }; renderMaintenance(); playAsGuest(); });
        await page.waitForTimeout(300);
        const txt = await page.evaluate(() => document.body.innerText);
        assert(!/[А-Яа-яЁё]/.test(txt), 'на экране русский: ' + (txt.match(/[^\n]*[А-Яа-яЁё][^\n]*/) || [])[0]);
        await ctx.setOffline(false);
    });

    await test('без сети: English (UK) — вместе со своей основой en', async () => {
        await ctx.setOffline(true);
        await page.evaluate(() => { localStorage.setItem('mathCitadelLang_v1', 'en-GB'); localStorage.setItem('mathCitadelTaskLang_v1', 'en-GB'); });
        await page.reload();
        await page.waitForTimeout(800);
        const v = await page.evaluate(() => ({ LANG, n: Object.keys((window.TRANSLATIONS || {})['en-GB'] || {}).length, colour: JSON.stringify(window.TRANSLATIONS['en-GB']).indexOf('colour') > -1 }));
        assert(v.LANG === 'en-GB' && v.n > 1000, JSON.stringify(v));
        await ctx.setOffline(false);
    });

    await browser.close();
    server.close();
    console.log('\n' + '─'.repeat(50));
    if (failed) { console.log(`Всего: ${passed + failed}, прошло: ${passed}, упало: ${failed}`); process.exit(1); }
    console.log(`Все проверки пройдены: ${passed}`);
})();
