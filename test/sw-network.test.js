// Слабая сеть и service worker (12.2026): настоящий браузер, настоящий sw.js, свой сервер.
//
// Что проверяем:
//   • хорошая сеть (и ответ за 1 с) — новая версия сразу;
//   • ответ сети через 3 и 8 с — игра открывается с устройства быстро, прежней версией,
//     новая качается в фоне и включается при следующем запуске;
//   • страница и все её скрипты ВСЕГДА одной версии — и с устройства, и из сети;
//   • обрыв на половине фоновой загрузки — новая версия не собирается, прежняя цела;
//   • без сети совсем — игра открывается;
//   • файл технических работ запрашивается из сети, а при застрявшей сети не держит запуск.
//
// Версии A и B делает сам сервер: в страницу вставляет <meta name="test-ver">, в каждый
// скрипт — строчку, которая записывает свою версию в window.__vers.
//
// Как запускать:  node test/sw-network.test.js   (нужен Playwright и браузер в /opt/pw-browsers/chromium)

const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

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

// ---------- сервер ----------
const S = { ver: 'A', delay: 0, cutJs: false, down: false, hits: {}, jsCount: 0 };
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
    if (S.down) { req.socket.destroy(); return; }
    const u = new URL(req.url, 'http://x');
    let rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html';
    S.hits[rel] = (S.hits[rel] || 0) + 1;
    const file = path.join(ROOT, rel);
    const ext = path.extname(file);
    const ver = S.ver;
    const send = () => {
        if (S.down) { req.socket.destroy(); return; }
        fs.readFile(file, (err, buf) => {
            if (err) { res.writeHead(404); res.end(); return; }
            let body = buf;
            if (rel === 'index.html') body = Buffer.from(buf.toString('utf8').replace('<head>', `<head><meta name="test-ver" content="${ver}">`));
            else if (ext === '.js' && rel !== 'sw.js') {
                // Обрыв на середине: каждый второй скрипт рвётся, пока режим включён.
                if (S.cutJs && (++S.jsCount % 2 === 0)) { req.socket.destroy(); return; }
                body = Buffer.concat([buf, Buffer.from(`\n;(window.__vers = window.__vers || []).push(${JSON.stringify(ver + ':' + rel)});\n`)]);
            }
            res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
            res.end(body);
        });
    };
    if (S.delay && rel !== 'sw.js') setTimeout(send, S.delay); else send();
});

(async () => {
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const BASE = `http://127.0.0.1:${server.address().port}/`;
    const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });

    const fresh = async () => {
        S.ver = 'A'; S.delay = 0; S.cutJs = false; S.down = false;
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        await ctx.route(/supabase\.co/, r => r.abort());   // к настоящему серверу не ходим
        const page = await ctx.newPage();
        await page.goto(BASE + 'index.html');
        await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
        // Игра уже лежит на устройстве: новый выпуск A — или (у прежнего service worker'а,
        // для сравнения «до/после») его единый кеш со страницей A.
        await page.waitForFunction(async () => {
            for (const k of await caches.keys()) {
                const c = await caches.open(k);
                const r = await c.match('./index.html');
                if (r && /test-ver" content="A"/.test(await r.text()) && (!/-shell-\d+$/.test(k) || await c.match('./__complete'))) return true;
            }
            return false;
        }, null, { timeout: 20000, polling: 250 });
        await page.reload();
        return { ctx, page };
    };
    // Готовый выпуск с нужной версией страницы.
    const readyVersions = (page) => page.evaluate(async () => {
        const out = [];
        for (const k of await caches.keys()) {
            if (!/-shell-\d+$/.test(k)) continue;
            const c = await caches.open(k);
            if (!(await c.match('./__complete'))) continue;
            const r = await c.match('./index.html');
            const m = r && (await r.text()).match(/name="test-ver" content="(\w)"/);
            out.push(m ? m[1] : '?');
        }
        return out;
    });
    const waitReady = async (page, ver, ms = 20000) => {
        const t0 = Date.now();
        while (Date.now() - t0 < ms) {
            if ((await readyVersions(page)).includes(ver)) return;
            await page.waitForTimeout(250);
        }
        throw new Error(`выпуск ${ver} так и не собрался: ${JSON.stringify(await readyVersions(page))}`);
    };
    // Открыть игру и сказать: за сколько, какой версии страница и какие версии у скриптов.
    const launch = async (page) => {
        const t0 = Date.now();
        await page.goto(BASE + 'index.html', { waitUntil: 'load', timeout: 60000 });
        const ms = Date.now() - t0;
        const r = await page.evaluate(() => ({
            page: (document.querySelector('meta[name="test-ver"]') || {}).content || null,
            // Файл технических работ — данные, а не код игры: он нарочно идёт своей дорогой
            // (из сети, при застрявшей сети — из копии) и в сверку версий не входит.
            js: [...new Set((window.__vers || []).filter(x => !/maintenance\.js$/.test(x)).map(x => x.split(':')[0]))],
            odd: (window.__vers || []).filter(x => !/maintenance\.js$/.test(x) && !x.startsWith(((document.querySelector('meta[name="test-ver"]') || {}).content || '?') + ':')),
            n: (window.__vers || []).length,
            ok: typeof Progress !== 'undefined' && typeof generateProblem === 'function'
        }));
        return Object.assign({ ms }, r);
    };
    const coherent = (r) => r.page && r.js.length === 1 && r.js[0] === r.page && r.n >= 10 && r.ok;

    console.log('\nХорошая сеть и быстрая');
    for (const delay of [0, 1000]) {
        await test(`ответ за ${delay / 1000} с — новая версия сразу, страница и скрипты одной версии`, async () => {
            const { ctx, page } = await fresh();
            S.ver = 'B'; S.delay = delay;
            const r = await launch(page);
            assert(r.page === 'B', 'открылась не новая версия: ' + JSON.stringify(r));
            assert(coherent(r), 'страница и скрипты разных версий: ' + JSON.stringify(r));
            await ctx.close();
        });
    }

    console.log('\nМедленная сеть: 3 и 8 секунд');
    for (const delay of [3000, 8000]) {
        await test(`ответ через ${delay / 1000} с — открывается с устройства, новая версия на следующем запуске`, async () => {
            const { ctx, page } = await fresh();
            S.ver = 'B'; S.delay = delay;
            let r = await launch(page);
            assert(r.ms < 4500, `запуск ${r.ms} мс — ждали сеть`);
            assert(r.page === 'A' && coherent(r), 'с устройства — не прежняя версия целиком: ' + JSON.stringify(r));
            await waitReady(page, 'B', delay * 4 + 15000);
            r = await launch(page);
            assert(r.ms < 4500, `второй запуск ${r.ms} мс`);
            assert(r.page === 'B' && coherent(r), 'на следующем запуске не новая версия целиком: ' + JSON.stringify(r));
            await ctx.close();
        });
    }

    console.log('\nОбрыв и отсутствие сети');
    await test('обрыв на половине фоновой загрузки — новая версия не собирается, прежняя цела', async () => {
        const { ctx, page } = await fresh();
        S.ver = 'B'; S.delay = 3000; S.cutJs = true;
        let r = await launch(page);
        assert(r.page === 'A' && coherent(r), 'с устройства — не прежняя версия целиком: ' + JSON.stringify(r));
        await page.waitForTimeout(9000);   // фоновая загрузка успевает оборваться
        const vers = await readyVersions(page);
        assert(!vers.includes('B'), 'недокачанный выпуск отмечен готовым: ' + JSON.stringify(vers));
        r = await launch(page);
        assert(r.page === 'A' && coherent(r), 'после обрыва — не прежняя версия целиком: ' + JSON.stringify(r));
        // Связь починилась — следующая попытка собирает новую версию.
        S.cutJs = false;
        await waitReady(page, 'B', 30000);
        r = await launch(page);
        assert(r.page === 'B' && coherent(r), 'после починки связи новая версия не приехала целиком: ' + JSON.stringify(r));
        await ctx.close();
    });
    await test('без сети совсем — игра открывается, одной версии', async () => {
        const { ctx, page } = await fresh();
        S.down = true;
        const r = await launch(page);
        assert(r.ms < 4500, `запуск ${r.ms} мс`);
        assert(coherent(r) && r.page === 'A', JSON.stringify(r));
        await ctx.close();
    });

    console.log('\nФайл технических работ');
    await test('из сети на хорошей связи и запрашивается из сети на медленной, не держа запуск', async () => {
        const { ctx, page } = await fresh();
        let before = S.hits['content/maintenance.js'] || 0;
        S.ver = 'B';
        await launch(page);
        assert((S.hits['content/maintenance.js'] || 0) > before, 'на хорошей связи файл работ не запрошен из сети');
        before = S.hits['content/maintenance.js'] || 0;
        S.delay = 8000;
        const r = await launch(page);
        assert(r.ms < 4500, `медленная сеть: запуск ${r.ms} мс — файл работ держал загрузку`);
        // Свежий файл работ всё равно приходит из сети — вскоре после запуска.
        await page.waitForFunction(() => (window.__vers || []).some(x => x === 'B:content/maintenance.js'), null, { timeout: 60000 });
        assert((S.hits['content/maintenance.js'] || 0) > before, 'на медленной связи файл работ не запрошен из сети');
        await ctx.close();
    });

    await browser.close();
    server.close();
    console.log('\n' + '\u2500'.repeat(50));
    if (failed) { console.log(`Упало: ${failed} из ${passed + failed}`); failures.forEach(f => console.log('  \u2717 ' + f)); process.exit(1); }
    console.log(`Все проверки пройдены: ${passed}`);
})().catch(e => { console.error(e); process.exit(1); });
