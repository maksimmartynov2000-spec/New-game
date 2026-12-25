// Загрузочная заставка «Math X» (12.2026, задача Максима).
//
// Что делает и почему так:
//   • Подключается в <head> ПЕРВОЙ, раньше библиотеки и всех скриптов игры. <body> в этот
//     момент ещё нет, поэтому заставка вешается прямо на <html>: так она видна с первого
//     кадра, а игра под ней спокойно грузится. Переносить её в <body> потом нельзя —
//     перенос узла перезапускает все CSS-анимации.
//   • Держится 15 секунд и до конца загрузки (событие load). Касание «Коснитесь, чтобы
//     начать» — только когда игра загрузилась и не раньше, чем проявилось название
//     (около 7-й секунды). Без касания — сама через 15 секунд.
//   • Шесть сцен из мира игры, каждый запуск — случайная, но не та, что в прошлый раз
//     (номер прошлой — в localStorage). ?scene=1…6 — показать нужную.
//   • Внутренняя перезагрузка (автообновление, смена языка или профиля) ставит флаг
//     mxQuietReload в sessionStorage — тогда заставки нет: длинная пауза после
//     перезагрузки, которую ребёнок не просил, выглядела бы как поломка.
//   • В автотестах (navigator.webdriver) заставки нет, чтобы не ломать существующие
//     проверки; ?splash=1 — показать как обычно, ?splash=3000 — длительность 3 с.
//   • Анимации — только CSS (transform и opacity, кое-где штрих SVG): идут плавно и тогда,
//     когда основной поток занят разбором скриптов. «Уменьшение движения» — без анимации,
//     сцена стоит готовой.
//   • Подписи — на языке игры: тот же ключ хранилища и то же правило, что в js/i18n.js.
(function () {
    'use strict';
    var doc = document, root = doc.documentElement, search = location.search || '';
    var force = /[?&]splash=(\d+)/.exec(search);

    var quiet = false;
    try {
        quiet = sessionStorage.getItem('mxQuietReload') === '1';
        if (quiet) sessionStorage.removeItem('mxQuietReload');
    } catch (e) { /* приватный режим — заставка как обычно */ }
    if (quiet || (!force && navigator.webdriver)) { window.__MXSPLASH = { skip: true, quiet: quiet }; return; }

    var MS = force && +force[1] > 1 ? +force[1] : 15000;
    var TAP_AT = Math.min(7000, MS * 0.47);          // название проявляется к ~7-й секунде
    var NSC = 6, LAST_KEY = 'mathx-splash-scene';

    // ---------- язык (то же правило, что в js/i18n.js: chooseLangs) ----------
    // Заставка грузится раньше js/i18n.js, поэтому правило повторено здесь; что они
    // совпадают, сверяет test/lang7.test.js. Подписи — на языке интерфейса, десятичный
    // знак и знаки действий — по языку заданий (пока его не выбирали — «×» и «÷»).
    var LANG = 'en', TASK = null, OLD_SIGNS = false;
    (function () {
        var known = { ru: 1, 'en-GB': 1, en: 1, de: 1, fr: 1, es: 1, zh: 1 }, saved = null, task = null, old = false, i, k;
        try {
            saved = localStorage.getItem('mathCitadelLang_v1');
            task = localStorage.getItem('mathCitadelTaskLang_v1');
            for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i) || ''; if (/^(mathCitadel|kluch|sb-)/.test(k)) old = true; }
        } catch (e) { /* нет хранилища */ }
        if (known[saved]) LANG = saved;
        else if (old) {
            var c = (navigator.language || 'ru').toLowerCase().slice(0, 2);
            LANG = { ru: 1, en: 1, fr: 1, de: 1 }[c] ? c : 'en';
        } else {
            var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
            LANG = 'en-GB';
            for (i = 0; i < list.length; i++) {
                var l = String(list[i] || '').toLowerCase().replace(/_/g, '-'), b = l.split('-')[0];
                if (b === 'en') { LANG = /^en(-[a-z]{4})?-us\b/.test(l) ? 'en' : 'en-GB'; break; }
                if ({ ru: 1, de: 1, fr: 1, es: 1, zh: 1 }[b]) { LANG = b; break; }
            }
        }
        if (known[task]) TASK = task; else { TASK = LANG; OLD_SIGNS = true; }
    })();
    var SIGNS = OLD_SIGNS || !{ ru: 1, de: 1, es: 1 }[TASK] ? null : ['·', ':'];
    var ops = function (s) { return SIGNS ? String(s).replace(/×/g, SIGNS[0]).replace(/÷/g, SIGNS[1]) : s; };
    var COMMA = { en: 1, 'en-GB': 1, zh: 1 }[TASK] ? '.' : ',';

    var TX = {
        ru: { eyebrow: 'Математические испытания', tap: 'Коснитесь, чтобы начать', aria: 'Math X — загрузка', wait: 'Ещё чуть-чуть',
              s: [['Заправляем ракету примерами', 'Проверка систем: 7 × 8 = 56 ✓', 'Набираем высоту', 'Выходим на орбиту', 'Поехали!'],
                  ['Положительные — на орбите', 'Отрицательные: ниже нуля', 'Десятичные: после запятой', 'Дроби: делим на части', 'Все четыре мира на связи'],
                  ['Чертим числовую прямую', 'Минус пять, минус четыре…', 'Переходим через ноль', '−3 + 5 = 2', 'Прямая готова'],
                  ['1★ — первые шаги', '2★ и 3★ — увереннее и быстрее', '4★ — почти мастер', '5★ — мастер!', 'Алмаз и легенда ждут'],
                  ['Ищем кусочки', 'Сначала — края', 'Собираем середину', 'Последний кусочек', 'Картинка в коллекции'],
                  ['Зажигаем таблицу умножения', 'Квадраты: 1, 4, 9, 16…', '2 × 9, 3 × 8, 4 × 7…', 'Каждая звезда — пример', 'Таблица сияет']] },
        en: { eyebrow: 'Math challenges', tap: 'Tap to start', aria: 'Math X — loading', wait: 'Almost there',
              s: [['Fuelling the rocket with sums', 'Systems check: 7 × 8 = 56 ✓', 'Gaining altitude', 'Entering orbit', 'Lift-off!'],
                  ['Positive numbers in orbit', 'Negative numbers: below zero', 'Decimals: after the point', 'Fractions: sharing in parts', 'All four worlds online'],
                  ['Drawing the number line', 'Minus five, minus four…', 'Crossing zero', '−3 + 5 = 2', 'The line is ready'],
                  ['1★ — first steps', '2★ and 3★ — surer and faster', '4★ — almost a master', '5★ — master!', 'Diamond and legend await'],
                  ['Finding the pieces', 'Edges first', 'Filling the middle', 'The last piece', 'Added to the collection'],
                  ['Lighting up the times table', 'Squares: 1, 4, 9, 16…', '2 × 9, 3 × 8, 4 × 7…', 'Every star is a sum', 'The table shines']] },
        es: { eyebrow: 'Retos de cálculo', tap: 'Toca para empezar', aria: 'Math X — cargando', wait: 'Casi listo',
              s: [['Llenamos el cohete de operaciones', 'Revisión: 7 × 8 = 56 ✓', 'Ganamos altura', 'Entramos en órbita', '¡Despegamos!'],
                  ['Los positivos, en órbita', 'Los negativos: bajo cero', 'Los decimales: tras la coma', 'Las fracciones: en partes', 'Los cuatro mundos, conectados'],
                  ['Trazamos la recta numérica', 'Menos cinco, menos cuatro…', 'Pasamos por el cero', '−3 + 5 = 2', 'La recta está lista'],
                  ['1★: los primeros pasos', '2★ y 3★: más seguro y más rápido', '4★: casi maestría', '5★: ¡maestría!', 'Te esperan el diamante y la leyenda'],
                  ['Buscamos las piezas', 'Primero, los bordes', 'Llenamos el centro', 'La última pieza', 'Ya está en la colección'],
                  ['Encendemos la tabla de multiplicar', 'Cuadrados: 1, 4, 9, 16…', '2 × 9, 3 × 8, 4 × 7…', 'Cada estrella es una operación', 'La tabla brilla']] },
        zh: { eyebrow: '数学挑战', tap: '轻触开始', aria: 'Math X — 正在加载', wait: '马上就好',
              s: [['给火箭加满算式', '系统检查：7 × 8 = 56 ✓', '正在升高', '进入轨道', '出发！'],
                  ['正数进入轨道', '负数：零下', '小数：小数点后面', '分数：平均分成几份', '四个世界全部连通'],
                  ['画出数轴', '负五，负四……', '越过零', '−3 + 5 = 2', '数轴画好了'],
                  ['1★：起步', '2★和3★：更稳更快', '4★：快成高手了', '5★：高手！', '钻石和传奇在等你'],
                  ['寻找拼图块', '先拼边缘', '再拼中间', '最后一块', '已放进收藏'],
                  ['点亮乘法表', '平方数：1、4、9、16……', '2 × 9，3 × 8，4 × 7……', '每颗星都是一道算式', '乘法表闪闪发光']] },
        fr: { eyebrow: 'Défis de calcul', tap: 'Touchez pour commencer', aria: 'Math X — chargement', wait: 'Presque prêt',
              s: [['On remplit la fusée de calculs', 'Vérification : 7 × 8 = 56 ✓', 'On prend de l’altitude', 'Mise en orbite', 'C’est parti !'],
                  ['Les positifs en orbite', 'Les négatifs : sous zéro', 'Les décimaux : après la virgule', 'Les fractions : partager en parts', 'Les quatre mondes sont connectés'],
                  ['On trace la droite graduée', 'Moins cinq, moins quatre…', 'On passe par zéro', '−3 + 5 = 2', 'La droite est prête'],
                  ['1★ — les premiers pas', '2★ et 3★ — plus sûr, plus rapide', '4★ — presque un maître', '5★ — maître !', 'Le diamant et la légende attendent'],
                  ['On cherche les pièces', 'D’abord les bords', 'On remplit le milieu', 'La dernière pièce', 'Ajouté à la collection'],
                  ['On allume la table de multiplication', 'Les carrés : 1, 4, 9, 16…', '2 × 9, 3 × 8, 4 × 7…', 'Chaque étoile est un calcul', 'La table brille']] },
        de: { eyebrow: 'Mathe-Herausforderungen', tap: 'Tippen zum Starten', aria: 'Math X — wird geladen', wait: 'Gleich geht’s los',
              s: [['Die Rakete wird mit Aufgaben betankt', 'Systemcheck: 7 × 8 = 56 ✓', 'Wir gewinnen an Höhe', 'Ab in die Umlaufbahn', 'Los geht’s!'],
                  ['Positive Zahlen im Orbit', 'Negative Zahlen: unter null', 'Dezimalzahlen: nach dem Komma', 'Brüche: in Teile teilen', 'Alle vier Welten verbunden'],
                  ['Wir zeichnen den Zahlenstrahl', 'Minus fünf, minus vier…', 'Über die Null', '−3 + 5 = 2', 'Der Zahlenstrahl ist fertig'],
                  ['1★ — erste Schritte', '2★ und 3★ — sicherer und schneller', '4★ — fast ein Meister', '5★ — Meister!', 'Diamant und Legende warten'],
                  ['Wir suchen die Teile', 'Zuerst die Ränder', 'Die Mitte füllen', 'Das letzte Teil', 'In der Sammlung'],
                  ['Das Einmaleins leuchtet auf', 'Quadrate: 1, 4, 9, 16…', '2 × 9, 3 × 8, 4 × 7…', 'Jeder Stern ist eine Aufgabe', 'Die Tabelle strahlt']] }
    };
    // English (UK) — британская запись: «Fuelling». English (US) — «Fueling».
    TX['en-GB'] = TX.en;
    TX.en = JSON.parse(JSON.stringify(TX.en).replace('Fuelling', 'Fueling'));
    var T = TX[LANG] || TX['en-GB'];

    // ---------- какая сцена ----------
    var k, w = /[?&]scene=(\d+)/.exec(search);
    if (w && +w[1] >= 1) k = (+w[1] - 1) % NSC;
    else {
        var last = -1;
        try { last = parseInt(localStorage.getItem(LAST_KEY), 10); } catch (e) { /* нет хранилища */ }
        if (last >= 0 && last < NSC) { k = Math.floor(Math.random() * (NSC - 1)); if (k >= last) k++; }
        else k = Math.floor(Math.random() * NSC);
        try { localStorage.setItem(LAST_KEY, String(k)); } catch (e) { /* нет хранилища */ }
    }

    // ---------- помощники разметки ----------
    var u = function (x) { return 'calc(var(--s) * ' + (+x.toFixed(4)) + ')'; };   // доля размера сцены
    var sec = function (x) { return (+x.toFixed(3)) + 's'; };
    var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.8 9.2l7.1-.9z"/></svg>';

    // ---------- общий стиль ----------
    var CSS = '' +
'html.mxs-on{background:#07080e}' +
'#mxs{position:fixed;left:0;top:0;right:0;bottom:0;min-height:100vh;z-index:2147483000;overflow:hidden;display:grid;place-items:center;' +
' background:radial-gradient(130% 95% at 50% 36%,#1c2246 0%,#10142c 42%,#080a17 74%,#05060c 100%);color:#f8fafc;' +
' font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-user-select:none;user-select:none;' +
' -webkit-tap-highlight-color:transparent;transition:opacity .7s ease;touch-action:manipulation}' +
'#mxs.out{opacity:0;pointer-events:none}' +
':where(#mxs) *{box-sizing:border-box;margin:0;padding:0;font-family:inherit}' +   // без веса: стили сцены сильнее, а общий «*» игры — нет
'#mxs::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 85% at 50% 45%,transparent 55%,rgba(0,0,0,.55) 100%)}' +
'.mxs-sky{position:absolute;inset:0;pointer-events:none}' +
'.mxs-sky b{position:absolute;width:var(--z);height:var(--z);border-radius:50%;background:#fff;opacity:.55;box-shadow:0 0 6px rgba(160,200,255,.8);' +
' animation:mxsTw var(--t) ease-in-out var(--d) infinite}' +
'@keyframes mxsTw{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:.9;transform:none}}' +
'.mxs-in{position:relative;z-index:1;display:grid;justify-items:center;gap:1.6vh;width:min(94vw,640px);' +
' padding:calc(env(safe-area-inset-top,0px) + 10px) 0 calc(env(safe-area-inset-bottom,0px) + 70px)}' +
'.mxs-eyebrow{font-weight:700;font-size:11px;line-height:1;letter-spacing:.34em;text-transform:uppercase;color:#67e8f9;opacity:.85;text-align:center}' +
'.mxs-stage{--s:min(86vw,560px,46vh);position:relative;width:var(--s);height:' + u(0.8) + ';margin:0 0 .6vh}' +
'.mxs-title{font-family:Impact,Haettenschweiler,"HelveticaNeue-CondensedBlack","Arial Narrow Bold","Arial Black",sans-serif;font-weight:900;' +
' font-size:clamp(52px,min(16vw,11vh),120px);line-height:.95;letter-spacing:.04em;display:flex;gap:.18em;align-items:baseline;' +
' animation:mxsTitle 1.3s cubic-bezier(.2,.8,.25,1.1) 6s both}' +
'.mxs-title span{background:linear-gradient(180deg,#fff6c4 0%,#ffd700 48%,#c98a06 100%);-webkit-background-clip:text;background-clip:text;color:transparent;' +
' filter:drop-shadow(0 0 18px rgba(255,215,0,.35)) drop-shadow(0 3px 0 rgba(60,30,0,.55))}' +
'.mxs-title .x{background:linear-gradient(160deg,#a5f3fc 0%,#06b6d4 40%,#a855f7 100%);-webkit-background-clip:text;background-clip:text;' +
' filter:drop-shadow(0 0 20px rgba(6,182,212,.5)) drop-shadow(0 3px 0 rgba(30,0,60,.6));animation:mxsX 3.2s ease-in-out 7.4s infinite}' +
'@keyframes mxsTitle{from{opacity:0;transform:scale(1.18) translateY(8px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}' +
'@keyframes mxsX{50%{transform:scale(1.07) rotate(-4deg)}}' +
'.mxs-load{display:grid;justify-items:center;gap:10px;margin-top:1.2vh;width:min(74vw,400px)}' +
'.mxs-bar{position:relative;width:100%;height:7px;border-radius:7px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(103,232,249,.28)}' +
'.mxs-bar>i{position:absolute;inset:0;border-radius:7px;transform-origin:0 50%;transform:scaleX(0);' +
' background:linear-gradient(90deg,#0891b2,#06b6d4 40%,#a855f7 85%,#e9d5ff);box-shadow:0 0 12px rgba(6,182,212,.55);animation:mxsBar var(--dur) linear forwards}' +
'@keyframes mxsBar{to{transform:scaleX(1)}}' +
'#mxs.wait .mxs-bar>i{animation:none;transform:scaleX(1)}' +
'#mxs.wait .mxs-bar::after{content:"";position:absolute;inset:0;border-radius:7px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.65),transparent);' +
' animation:mxsShine 1.2s ease-in-out infinite}' +
'@keyframes mxsShine{from{transform:translateX(-60%)}to{transform:translateX(60%)}}' +
'.mxs-steps{position:relative;height:20px;width:120%;font-weight:600;font-size:14px;line-height:20px;color:#cbd5e1;text-align:center;white-space:nowrap}' +
'.mxs-steps span{position:absolute;inset:0;opacity:0;animation:mxsStep var(--step) ease both}' +
'.mxs-steps span.last{animation-name:mxsStepLast}' +
'.mxs-steps span.rm,.mxs-steps span.wt,#mxs.wait .mxs-steps span{display:none}#mxs.wait .mxs-steps span.wt{display:block;opacity:1;animation:none}' +
'@keyframes mxsStep{0%{opacity:0;transform:translateY(5px)}15%,85%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-5px)}}' +
'@keyframes mxsStepLast{0%{opacity:0;transform:translateY(5px)}15%,100%{opacity:1;transform:none}}' +
'.mxs-tap{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + max(26px,4.5vh));z-index:3;margin:0 auto;width:max-content;max-width:90vw;' +
' padding:9px 22px;border-radius:999px;font-weight:700;font-size:15px;line-height:20px;letter-spacing:.03em;color:#e0f7ff;' +
' background:rgba(6,182,212,.12);box-shadow:inset 0 0 0 1px rgba(103,232,249,.45),0 0 24px rgba(6,182,212,.18);' +
' opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity 1s ease,transform 1s ease,visibility 0s linear 1s;pointer-events:none}' +
'#mxs.ready{cursor:pointer}' +
'#mxs.ready .mxs-tap{opacity:1;visibility:visible;transform:none;transition:opacity 1s ease,transform 1s ease;animation:mxsTap 2.6s ease-in-out 1.2s infinite}' +
'@keyframes mxsTap{50%{opacity:.55}}' +
'.mxs-sc{position:absolute;inset:0}' +
'.mxs-glow{position:absolute;border-radius:50%;pointer-events:none}' +
'@keyframes mxsPulse{50%{opacity:.45;transform:scale(.86)}}' +
'@keyframes mxsBob{50%{transform:translateY(' + u(-0.02) + ')}}' +
'@keyframes mxsPop{from{opacity:0;transform:scale(0)}70%{opacity:1;transform:scale(1.15)}to{opacity:1;transform:none}}' +
'@keyframes mxsFadeIn{from{opacity:0}}' +
'@keyframes mxsSpin{to{transform:rotate(360deg)}}' +
'@media (prefers-reduced-motion:reduce){' +
' #mxs,#mxs *,#mxs *::before,#mxs *::after{animation:none!important;transition:none!important}' +
' .mxs-steps span{opacity:0}.mxs-steps span.rm{display:block;opacity:1}#mxs.wait .mxs-steps span.rm{display:none}' +
' .mxs-bar>i{transform:scaleX(1);opacity:.6}.mxs-tap{transform:none}.mxs-rm-hide{display:none!important}}';

    // ---------- сцены ----------
    var SC = [];

    // 1. Ракета на старте: отсчёт примерами 5…1, зажигание, взлёт; след остаётся светиться.
    SC.push(function () {
        var cnt = ['2 + 3 = 5', '8 ÷ 2 = 4', '6 − 3 = 3', '1 + 1 = 2', '9 − 8 = 1'];
        var lines = cnt.map(function (t, i) {
            return '<span style="animation-delay:' + sec(0.5 + i * 0.75) + '">' + t + '</span>';
        }).join('') + '<span class="ok" style="animation-delay:' + sec(4.25) + '">✓</span>';
        var puffs = '';
        for (var i = 0; i < 9; i++) {
            var x = (i - 4) * 0.055, d = 4.35 + (i % 3) * 0.12;
            puffs += '<b style="left:calc(50% + ' + u(x) + ');--d:' + sec(d) + ';--x:' + u(x * 1.6) + ';--sz:' + u(0.09 + (i % 3) * 0.03) + '"></b>';
        }
        var css = '' +
'.s1-pad{position:absolute;left:50%;bottom:' + u(0.04) + ';width:' + u(0.5) + ';height:' + u(0.05) + ';margin-left:' + u(-0.25) + ';border-radius:' + u(0.01) + ';' +
' background:linear-gradient(180deg,#2a3156,#151a33);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 0 0 1px rgba(103,232,249,.18)}' +
'.s1-tower{position:absolute;left:calc(50% - ' + u(0.2) + ');bottom:' + u(0.09) + ';width:' + u(0.07) + ';height:' + u(0.52) + ';' +
' background:repeating-linear-gradient(135deg,transparent 0 ' + u(0.02) + ',rgba(103,232,249,.35) ' + u(0.02) + ' ' + u(0.026) + '),' +
' linear-gradient(90deg,rgba(103,232,249,.5) 0 2px,transparent 2px calc(100% - 2px),rgba(103,232,249,.5) calc(100% - 2px))}' +
'.s1-arm{position:absolute;left:calc(50% - ' + u(0.13) + ');bottom:' + u(0.45) + ';width:' + u(0.09) + ';height:' + u(0.015) + ';background:rgba(103,232,249,.55);' +
' transform-origin:0 50%;transform:rotate(-70deg);animation:s1Arm .8s ease-in 3.9s both}' +
'@keyframes s1Arm{from{transform:none}}' +
'.s1-rk{position:absolute;left:50%;bottom:' + u(0.09) + ';width:' + u(0.16) + ';height:' + u(0.5) + ';margin-left:' + u(-0.08) + ';' +
' animation:s1Shake .12s linear 4.2s 4,s1Up 6.5s cubic-bezier(.6,0,.85,.5) 4.7s both}' +
'.s1-rk svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 10px rgba(6,182,212,.25))}' +
'@keyframes s1Shake{50%{transform:translateX(' + u(0.004) + ')}}' +
'@keyframes s1Up{from{transform:none}to{transform:translateY(-140vh)}}' +
'.s1-fl{position:absolute;left:50%;top:88%;width:' + u(0.1) + ';height:' + u(0.26) + ';margin-left:' + u(-0.05) + ';border-radius:50% 50% 50% 50%/30% 30% 70% 70%;' +
' background:radial-gradient(60% 45% at 50% 22%,#fffbe6 0%,#ffd700 38%,#f97316 70%,rgba(239,68,68,0) 100%);transform-origin:50% 0;' +
' animation:mxsFadeIn .4s ease 4.3s both,s1Fl .14s ease-in-out 4.3s infinite alternate}' +
'@keyframes s1Fl{to{transform:scaleY(1.22) scaleX(.9)}}' +
'.s1-trail{position:absolute;left:50%;bottom:' + u(0.1) + ';width:' + u(0.05) + ';height:' + u(1.2) + ';margin-left:' + u(-0.025) + ';transform-origin:50% 100%;' +
' background:linear-gradient(0deg,rgba(255,215,0,.0) 0%,rgba(255,215,0,.45) 20%,rgba(6,182,212,.35) 60%,rgba(168,85,247,0) 100%);filter:blur(3px);' +
' animation:s1Trail 4s ease-out 4.9s both}' +
'@keyframes s1Trail{from{transform:scaleY(0);opacity:1}to{transform:none;opacity:.55}}' +
'.s1-puffs b{position:absolute;bottom:' + u(0.05) + ';width:var(--sz);height:var(--sz);margin-left:calc(var(--sz) / -2);border-radius:50%;' +
' background:radial-gradient(circle at 40% 35%,#eef2ff,#94a3b8 70%,rgba(148,163,184,0));opacity:0;animation:s1Puff 3.2s ease-out var(--d) both}' +
'@keyframes s1Puff{0%{opacity:0;transform:scale(.2)}20%{opacity:.85}100%{opacity:0;transform:translate(var(--x),' + u(-0.06) + ') scale(2.6)}}' +
'.s1-cd{position:absolute;right:' + u(0.02) + ';top:' + u(0.1) + ';width:' + u(0.3) + ';height:' + u(0.13) + ';border-radius:' + u(0.025) + ';' +
' background:rgba(8,12,30,.72);box-shadow:inset 0 0 0 1px rgba(103,232,249,.45),0 0 18px rgba(6,182,212,.18);animation:mxsFadeIn .5s ease .2s both}' +
'.s1-cd::before{content:"";position:absolute;left:' + u(0.02) + ';top:' + u(0.02) + ';width:' + u(0.014) + ';height:' + u(0.014) + ';border-radius:50%;background:#ef4444;' +
' box-shadow:0 0 8px #ef4444;animation:mxsPulse 1s ease-in-out infinite}' +
'.s1-cd span{position:absolute;inset:0;display:grid;place-items:center;font:700 ' + u(0.052) + '/1 ui-monospace,Menlo,Consolas,monospace;color:#ffd700;' +
' text-shadow:0 0 10px rgba(255,215,0,.5);opacity:0;animation:s1Cd .75s ease both}' +
'.s1-cd span.ok{color:#4ade80;font-size:' + u(0.08) + ';text-shadow:0 0 12px rgba(74,222,128,.6);opacity:1;animation:mxsPop .5s ease both}' +
'@keyframes s1Cd{0%{opacity:0;transform:translateY(6px)}15%,85%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6px)}}' +
'@media (prefers-reduced-motion:reduce){.s1-rk{transform:none}.s1-fl{opacity:1}.s1-trail{display:none}}';
        var rocket = '<svg viewBox="0 0 40 125"><defs>' +
            '<linearGradient id="s1b" x1="0" x2="1"><stop offset="0" stop-color="#9aa5c7"/><stop offset=".45" stop-color="#f8fafc"/><stop offset="1" stop-color="#8590b5"/></linearGradient>' +
            '<linearGradient id="s1n" x1="0" x2="1"><stop offset="0" stop-color="#b88300"/><stop offset=".45" stop-color="#ffe066"/><stop offset="1" stop-color="#a87500"/></linearGradient>' +
            '<linearGradient id="s1f" x1="0" x2="1"><stop offset="0" stop-color="#6d28d9"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>' +
            '<path d="M20 2C30 14 33 30 33 46v58H7V46C7 30 10 14 20 2z" fill="url(#s1b)" stroke="#1e2448" stroke-width="1.2"/>' +
            '<path d="M20 2C27 10 30.5 20 31.6 30H8.4C9.5 20 13 10 20 2z" fill="url(#s1n)"/>' +
            '<circle cx="20" cy="50" r="7" fill="#0e7490" stroke="#1e2448" stroke-width="1.4"/><circle cx="18" cy="48" r="2.6" fill="#a5f3fc"/>' +
            '<rect x="7" y="72" width="26" height="5" fill="#a855f7" opacity=".85"/>' +
            '<path d="M7 82L-4 104 7 100z" fill="url(#s1f)"/><path d="M33 82l11 22-11-4z" fill="url(#s1f)"/><path d="M17 86h6v18h-6z" fill="url(#s1f)"/>' +
            '<path d="M11 104h18l-3 8H14z" fill="#334155"/></svg>';
        return { css: css, html: '<div class="s1-tower"></div><div class="s1-arm"></div><div class="s1-trail"></div><div class="s1-pad"></div>' +
            '<div class="s1-puffs">' + puffs + '</div><div class="s1-rk">' + rocket + '<div class="s1-fl"></div></div><div class="s1-cd">' + lines + '</div>' };
    });

    // 2. Четыре мира: разделы игры — планеты на орбите вокруг золотого ядра.
    SC.push(function () {
        var P = [
            { c1: '#93c5fd', c2: '#2563eb', c3: '#1e3a8a', sym: '+', glow: '59,130,246' },
            { c1: '#fca5a5', c2: '#dc2626', c3: '#7f1d1d', sym: '−', glow: '239,68,68' },
            { c1: '#a5f3fc', c2: '#0891b2', c3: '#164e63', sym: '0' + COMMA + '5', glow: '6,182,212', small: 1 },
            { c1: '#e9d5ff', c2: '#9333ea', c3: '#4c1d95', sym: '½', glow: '168,85,247', ring: 1 }
        ];
        var K = 0.42;
        var html = '<div class="s2-core"><div class="mxs-glow s2-halo"></div><div class="s2-ball"></div></div><div class="s2-orbit"><div class="s2-path"></div>';
        P.forEach(function (p, i) {
            html += '<div class="s2-arm" style="--a:' + (i * 90 + 30) + 'deg"><div class="s2-off"><div class="s2-cnt" style="--a:' + (i * 90 + 30) + 'deg"><div class="s2-un">' +
                '<div class="s2-pl" style="--d:' + sec(0.6 + i * 0.9) + ';--c1:' + p.c1 + ';--c2:' + p.c2 + ';--c3:' + p.c3 + ';--g:' + p.glow + '">' +
                (p.ring ? '<i class="s2-ring"></i>' : '') + '<b' + (p.small ? ' class="sm"' : '') + '>' + p.sym + '</b></div></div></div></div></div>';
        });
        html += '</div><div class="s2-wave"></div>';
        var R = 0.4, PS = 0.17;
        var css = '' +
'.s2-core{position:absolute;left:50%;top:50%;width:' + u(0.2) + ';height:' + u(0.2) + ';margin:' + u(-0.1) + ' 0 0 ' + u(-0.1) + ';z-index:1;animation:mxsPop 1s ease .1s both}' +
'.s2-ball{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fffbe6,#ffd700 42%,#d97706 80%,#92400e);' +
' box-shadow:0 0 30px rgba(255,215,0,.6),0 0 80px rgba(255,180,0,.3)}' +
'.s2-halo{inset:-70%;background:radial-gradient(closest-side,rgba(255,215,0,.35),rgba(255,215,0,0));animation:mxsPulse 3s ease-in-out 1s infinite}' +
'.s2-orbit{position:absolute;left:50%;top:50%;width:0;height:0;transform:scaleY(' + K + ')}' +
'.s2-path{position:absolute;left:' + u(-R) + ';top:' + u(-R) + ';width:' + u(2 * R) + ';height:' + u(2 * R) + ';border-radius:50%;' +
' box-shadow:0 0 0 1.5px rgba(103,232,249,.28),0 0 22px rgba(6,182,212,.15);animation:mxsFadeIn 1s ease .3s both}' +
'.s2-arm{position:absolute;left:0;top:0;transform:rotate(var(--a));animation:s2Rot 48s linear infinite}' +
'@keyframes s2Rot{from{transform:rotate(var(--a))}to{transform:rotate(calc(var(--a) + 360deg))}}' +
'.s2-off{position:absolute;left:0;top:0;transform:translateX(' + u(R) + ')}' +
'.s2-cnt{position:absolute;left:0;top:0;transform:rotate(calc(var(--a) * -1));animation:s2Cnt 48s linear infinite}' +
'@keyframes s2Cnt{from{transform:rotate(calc(var(--a) * -1))}to{transform:rotate(calc(var(--a) * -1 - 360deg))}}' +
'.s2-un{position:absolute;left:0;top:0;transform:scaleY(' + (+(1 / K).toFixed(4)) + ')}' +
'.s2-pl{position:absolute;width:' + u(PS) + ';height:' + u(PS) + ';margin:' + u(-PS / 2) + ' 0 0 ' + u(-PS / 2) + ';border-radius:50%;display:grid;place-items:center;' +
' background:radial-gradient(circle at 34% 30%,var(--c1),var(--c2) 52%,var(--c3));' +
' box-shadow:inset ' + u(-0.02) + ' ' + u(-0.02) + ' ' + u(0.04) + ' rgba(0,0,0,.45),0 0 18px rgba(var(--g),.65),0 0 44px rgba(var(--g),.3);animation:mxsPop .9s cubic-bezier(.2,.9,.3,1.3) var(--d) both}' +
'.s2-pl b{position:relative;z-index:1;font:900 ' + u(0.09) + '/1 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.45)}' +
'.s2-pl b.sm{font-size:' + u(0.052) + '}' +
'.s2-ring{position:absolute;left:-30%;right:-30%;top:42%;height:16%;border-radius:50%;box-shadow:0 0 0 ' + u(0.008) + ' rgba(233,213,255,.85);transform:rotate(-18deg)}' +
'.s2-wave{position:absolute;left:50%;top:50%;width:' + u(0.2) + ';height:' + u(0.2) + ';margin:' + u(-0.1) + ' 0 0 ' + u(-0.1) + ';border-radius:50%;' +
' box-shadow:0 0 0 2px rgba(255,215,0,.8);opacity:0;animation:s2Wave 1.6s ease-out 4.3s both}' +
'@keyframes s2Wave{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(4.2)}}';
        return { css: css, html: html };
    });

    // 3. Числовая прямая: комета летит от −5 до +5, вспышка на нуле, дуга −3 + 5 = 2.
    SC.push(function () {
        var X0 = 0.06, X1 = 0.94, Y = 0.56, ticks = '';
        var xOf = function (n) { return X0 + (n + 5) / 10 * (X1 - X0); };
        for (var n = -5; n <= 5; n++) {
            var cls = n < 0 ? 'neg' : n > 0 ? 'pos' : 'zero';
            ticks += '<div class="s3-t ' + cls + '" style="left:' + u(xOf(n)) + ';--d:' + sec(0.6 + (n + 5) * 0.4) + '"><i></i><b>' + (n < 0 ? '−' + (-n) : n) + '</b></div>';
        }
        var a = xOf(-3), b = xOf(2), mid = (a + b) / 2, span = b - a;
        var arc = '<svg class="s3-arc" viewBox="0 0 100 40" preserveAspectRatio="none" style="left:' + u(a) + ';width:' + u(span) + ';top:' + u(Y - 0.2) + ';height:' + u(0.2) + '">' +
            '<path d="M0 40 C 20 -8, 80 -8, 100 40" fill="none" stroke="#ffd700" stroke-width="1.8" stroke-linecap="round" pathLength="100"/></svg>';
        var css = '' +
'.s3-line{position:absolute;left:' + u(0.02) + ';right:' + u(0.02) + ';top:' + u(Y) + ';height:3px;margin-top:-1.5px;border-radius:3px;' +
' background:linear-gradient(90deg,rgba(239,68,68,0),#ef4444 12%,#fca5a5 46%,#ffd700 50%,#93c5fd 54%,#3b82f6 88%,rgba(59,130,246,0));' +
' box-shadow:0 0 12px rgba(255,255,255,.18);transform-origin:50% 50%;animation:s3Draw .9s ease-out .1s both}' +
'@keyframes s3Draw{from{transform:scaleX(0)}}' +
'.s3-line::before,.s3-line::after{content:"";position:absolute;top:50%;width:' + u(0.025) + ';height:' + u(0.025) + ';margin-top:' + u(-0.0125) + ';' +
' border-top:2px solid;border-right:2px solid}' +
'.s3-line::before{left:2px;color:#ef4444;border-color:#ef4444;transform:rotate(-135deg)}.s3-line::after{right:2px;border-color:#3b82f6;transform:rotate(45deg)}' +
'.s3-t{position:absolute;top:' + u(Y) + ';width:0;height:0}' +
'.s3-t i{position:absolute;left:-1.5px;top:' + u(-0.025) + ';width:3px;height:' + u(0.05) + ';border-radius:2px;background:var(--c);opacity:.55;animation:s3Hit 1s ease-out var(--d) both}' +
'.s3-t b{position:absolute;left:' + u(-0.05) + ';width:' + u(0.1) + ';top:' + u(0.045) + ';text-align:center;font:800 ' + u(0.048) + '/1 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;' +
' color:var(--c);text-shadow:0 0 8px rgba(0,0,0,.6);animation:s3Num 1s ease-out var(--d) both}' +
'.s3-t.neg{--c:#f87171}.s3-t.pos{--c:#60a5fa}.s3-t.zero{--c:#ffd700}' +
'.s3-t.zero b{font-size:' + u(0.064) + '}' +
'@keyframes s3Hit{0%{opacity:.25;transform:none}20%{opacity:1;transform:scaleY(1.9);box-shadow:0 0 12px var(--c)}100%{opacity:.55;transform:none}}' +
'@keyframes s3Num{0%{opacity:.3;transform:none}20%{opacity:1;transform:translateY(' + u(-0.012) + ') scale(1.35)}100%{opacity:1;transform:none}}' +
'.s3-cm{position:absolute;left:0;top:' + u(Y) + ';width:0;height:0;opacity:0;animation:s3Fly 4s linear .6s both}' +
'@keyframes s3Fly{0%{opacity:0;transform:translateX(' + u(xOf(-5)) + ')}6%{opacity:1}94%{opacity:1}100%{opacity:0;transform:translateX(' + u(xOf(5)) + ')}}' +
'.s3-cm i{position:absolute;right:' + u(-0.012) + ';top:' + u(-0.012) + ';width:' + u(0.024) + ';height:' + u(0.024) + ';border-radius:50%;background:#fff;' +
' box-shadow:0 0 10px 4px rgba(255,255,255,.8),0 0 26px 8px rgba(255,215,0,.55)}' +
'.s3-cm b{position:absolute;right:0;top:' + u(-0.006) + ';width:' + u(0.2) + ';height:' + u(0.012) + ';border-radius:' + u(0.01) + ';' +
' background:linear-gradient(90deg,rgba(255,215,0,0),rgba(255,236,160,.85));filter:blur(1px)}' +
'.s3-flash{position:absolute;left:' + u(xOf(0) - 0.05) + ';top:' + u(Y - 0.05) + ';width:' + u(0.1) + ';height:' + u(0.1) + ';border-radius:50%;' +
' box-shadow:0 0 0 2px rgba(255,215,0,.9),0 0 30px rgba(255,215,0,.6);opacity:0;animation:s3Flash 1.4s ease-out 2.6s both}' +
'@keyframes s3Flash{from{opacity:1;transform:scale(.3)}to{opacity:0;transform:scale(3.4)}}' +
'.s3-arc{position:absolute;overflow:visible;filter:drop-shadow(0 0 6px rgba(255,215,0,.6))}' +
'.s3-arc path{stroke-dasharray:100;stroke-dashoffset:0;animation:s3Arc 1.1s ease-in-out 4.8s both}' +
'@keyframes s3Arc{from{stroke-dashoffset:100}}' +
'.s3-eq{position:absolute;left:' + u(mid - 0.2) + ';width:' + u(0.4) + ';top:' + u(Y - 0.31) + ';text-align:center;font:800 ' + u(0.07) + '/1 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;' +
' color:#fff;text-shadow:0 0 14px rgba(255,215,0,.55);animation:mxsPop .7s ease 5.7s both}' +
'.s3-eq em{font-style:normal;color:#ffd700}' +
'.s3-dot{position:absolute;width:' + u(0.03) + ';height:' + u(0.03) + ';margin:' + u(-0.015) + ' 0 0 ' + u(-0.015) + ';top:' + u(Y) + ';border-radius:50%;' +
' background:#ffd700;box-shadow:0 0 12px #ffd700;animation:mxsPop .5s ease var(--d) both}';
        var html = '<div class="s3-line"></div>' + ticks + '<div class="s3-flash"></div><div class="s3-cm"><b></b><i></i></div>' + arc +
            '<div class="s3-dot" style="left:' + u(a) + ';--d:4.7s"></div><div class="s3-dot" style="left:' + u(b) + ';--d:5.8s"></div>' +
            '<div class="s3-eq">−3 + 5 = <em>2</em></div>';
        return { css: css, html: html };
    });

    // 4. Звёздная лестница: огонёк прыгает со ступени на ступень, звёзды загораются; наверху медаль, алмаз и корона легенды.
    SC.push(function () {
        var SW = 0.17, X0 = 0.07, BASE = 0.79, H = 0.08, steps = '', stops = [];
        for (var i = 0; i < 5; i++) {
            var h = H * (i + 1), x = X0 + i * SW;
            steps += '<div class="s4-st" style="left:' + u(x) + ';width:' + u(SW - 0.01) + ';top:' + u(BASE - h) + ';height:' + u(h) + ';--d:' + sec(0.15 + i * 0.12) + '">' +
                '<div class="s4-lb" style="--d:' + sec(1.05 + i * 0.7) + '"><b>' + (i + 1) + '</b>' + STAR + '</div></div>';
        }
        // прыжки огонька: от земли слева на каждую ступень по очереди
        var pts = [[X0 - 0.04, BASE]];
        for (i = 0; i < 5; i++) pts.push([X0 + i * SW + (SW - 0.01) / 2, BASE - H * (i + 1)]);
        var T0 = 0.5, HOP = 0.7, TOT = HOP * 5, kf = '';
        for (i = 0; i < 5; i++) {
            var p0 = pts[i], p1 = pts[i + 1], s0 = (i * HOP) / TOT * 100, s1 = ((i + 0.5) * HOP) / TOT * 100;
            var top = Math.min(p0[1], p1[1]) - 0.11;
            kf += (+s0.toFixed(2)) + '%{transform:translate(' + u(p0[0]) + ',' + u(p0[1]) + ');animation-timing-function:cubic-bezier(.2,.6,.4,1)}' +
                (+s1.toFixed(2)) + '%{transform:translate(' + u((p0[0] + p1[0]) / 2) + ',' + u(top) + ');animation-timing-function:cubic-bezier(.6,0,.8,.4)}';
        }
        kf += '100%{transform:translate(' + u(pts[5][0]) + ',' + u(pts[5][1]) + ')}';
        var css = '' +
'.s4-st{position:absolute;border-radius:' + u(0.018) + ' ' + u(0.018) + ' 0 0;background:linear-gradient(180deg,rgba(168,85,247,.38),rgba(30,27,75,.75));' +
' box-shadow:inset 0 2px 0 rgba(233,213,255,.55),inset 0 0 0 1px rgba(168,85,247,.55),0 0 18px rgba(168,85,247,.18);transform-origin:50% 100%;animation:s4Rise .6s cubic-bezier(.2,.9,.3,1.2) var(--d) both}' +
'@keyframes s4Rise{from{transform:scaleY(0);opacity:0}}' +
'.s4-lb{position:absolute;left:0;right:0;top:' + u(0.018) + ';display:flex;justify-content:center;align-items:center;gap:' + u(0.006) + ';font:900 ' + u(0.05) + '/1 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#94a3b8}' +
'.s4-lb svg{width:' + u(0.05) + ';height:' + u(0.05) + ';fill:#475569}' +
'.s4-lb b{animation:s4Lit .6s ease var(--d) both}.s4-lb svg{animation:s4Star .7s cubic-bezier(.2,.9,.3,1.5) var(--d) both}' +
'.s4-lb b{color:#ffd700;text-shadow:0 0 10px rgba(255,215,0,.6)}.s4-lb svg{fill:#ffd700;filter:drop-shadow(0 0 6px rgba(255,215,0,.8))}' +
'@keyframes s4Lit{from{color:#94a3b8;text-shadow:none}}' +
'@keyframes s4Star{from{fill:#475569;transform:scale(.6) rotate(-40deg);filter:none}60%{transform:scale(1.5) rotate(10deg)}}' +
'.s4-orb{position:absolute;left:0;top:0;width:0;height:0;transform:translate(' + u(pts[5][0]) + ',' + u(pts[5][1]) + ');animation:s4Hop ' + sec(TOT) + ' linear ' + sec(T0) + ' both}' +
'@keyframes s4Hop{' + kf + '}' +
'.s4-orb i{position:absolute;left:' + u(-0.025) + ';top:' + u(-0.05) + ';width:' + u(0.05) + ';height:' + u(0.05) + ';border-radius:50%;' +
' background:radial-gradient(circle at 38% 32%,#ffffff,#a5f3fc 45%,#06b6d4);box-shadow:0 0 14px 4px rgba(6,182,212,.6)}' +
'.s4-aw{position:absolute;top:' + u(0.02) + ';width:' + u(0.13) + ';height:' + u(0.13) + ';animation:mxsPop .8s cubic-bezier(.2,.9,.3,1.3) var(--d) both}' +
'.s4-aw svg{display:block;width:100%;height:100%;overflow:visible;animation:mxsBob 3s ease-in-out var(--b) infinite}' +
'.s4-aw .mxs-glow{inset:-35%;background:radial-gradient(closest-side,rgba(var(--g),.45),rgba(var(--g),0));animation:mxsPulse 3s ease-in-out var(--b) infinite}';
        var medal = '<svg viewBox="0 0 40 44"><path d="M12 0h7l-3 14h-7zM21 0h7l3 14h-7z" fill="#ef4444"/><circle cx="20" cy="28" r="13" fill="#ffd700" stroke="#b45309" stroke-width="2.4"/>' +
            '<path d="M20 20.5l2.3 4.7 5.2.7-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.8-3.6 5.2-.7z" fill="#fff7cc"/></svg>';
        var gem = '<svg viewBox="0 0 40 40"><path d="M9 6h22l8 10-19 22L1 16z" fill="#22d3ee" stroke="#0e7490" stroke-width="1.8"/><path d="M1 16h38M14 6l-4 10 10 22 10-22-4-10M10 16l10-10 10 10" fill="none" stroke="#cffafe" stroke-width="1.3" opacity=".85"/></svg>';
        var crown = '<svg viewBox="0 0 44 36"><path d="M3 10l9 9 10-15 10 15 9-9-4 22H7z" fill="#a855f7" stroke="#581c87" stroke-width="2"/><path d="M7 28h30" stroke="#ffd700" stroke-width="3"/>' +
            '<circle cx="3" cy="9" r="3" fill="#ffd700"/><circle cx="22" cy="4" r="3" fill="#ffd700"/><circle cx="41" cy="9" r="3" fill="#ffd700"/></svg>';
        var aw = [[0.46, medal, '255,215,0'], [0.63, gem, '6,182,212'], [0.8, crown, '168,85,247']].map(function (a, i) {
            return '<div class="s4-aw" style="left:' + u(a[0] - 0.065) + ';--d:' + sec(4.6 + i * 0.35) + ';--b:' + sec(5.8 + i * 0.4) + ';--g:' + a[2] + '"><div class="mxs-glow"></div>' + a[1] + '</div>';
        }).join('');
        return { css: css, html: steps + '<div class="s4-orb"><i></i></div>' + aw };
    });

    // 5. Пазл собирается: шестнадцать кусочков картинки из коллекции слетаются на место.
    // Черепашка (та, что прячется на каждой картинке) ползёт по полосе загрузки.
    SC.push(function () {
        var N = 4, B = 0.6, PC = B / N, order = [5, 0, 15, 3, 12, 9, 1, 14, 6, 2, 13, 8, 4, 11, 7, 10], html = '<div class="s5-bd">';
        var rnd = function (i, m) { var x = Math.sin(i * 12.9898 + m * 78.233) * 43758.5453; return x - Math.floor(x); };
        order.forEach(function (idx, j) {
            var r = Math.floor(idx / N), c = idx % N, lastOne = j === order.length - 1;
            var dx = (rnd(idx, 1) - 0.5) * 1.6, dy = (rnd(idx, 2) < 0.5 ? -1 : 1) * (0.5 + rnd(idx, 3) * 0.4), rot = Math.round((rnd(idx, 4) - 0.5) * 240);
            html += '<i class="s5-p' + (lastOne ? ' last' : '') + '" style="left:' + u(c * PC) + ';top:' + u(r * PC) + ';background-position:' + (c * 100 / (N - 1)) + '% ' + (r * 100 / (N - 1)) + '%;' +
                '--dx:' + u(dx) + ';--dy:' + u(dy) + ';--r:' + rot + 'deg;--d:' + sec(lastOne ? 4.4 : 0.3 + j * 0.25) + '"></i>';
        });
        html += '<b class="s5-seams"></b><b class="s5-shine"></b></div>';
        var css = '' +
'.s5-bd{position:absolute;left:50%;top:50%;width:' + u(B) + ';height:' + u(B) + ';margin:' + u(-B / 2) + ' 0 0 ' + u(-B / 2) + ';border-radius:' + u(0.02) + ';' +
' box-shadow:0 0 0 2px rgba(255,215,0,.35),0 0 0 ' + u(0.012) + ' rgba(255,215,0,.08),0 18px 40px rgba(0,0,0,.55)}' +
'.s5-bd::before{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}' +
'.s5-p{position:absolute;width:' + u(PC) + ';height:' + u(PC) + ';background-image:url(images/IMG_2454.webp),linear-gradient(135deg,#0e7490,#6d28d9);' +
' background-size:' + (N * 100) + '% ' + (N * 100) + '%,100% 100%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.35);' +
' animation:s5In .9s cubic-bezier(.2,.85,.25,1.1) var(--d) both}' +
'.s5-p.last{animation-duration:1.1s;z-index:1}' +
'@keyframes s5In{from{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.7)}35%{opacity:1}}' +
'.s5-seams{position:absolute;inset:0;border-radius:inherit;pointer-events:none;' +
' background:linear-gradient(90deg,transparent calc(25% - 1px),rgba(0,0,0,.4) calc(25% - 1px) calc(25% + 1px),transparent calc(25% + 1px) calc(50% - 1px),rgba(0,0,0,.4) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px) calc(75% - 1px),rgba(0,0,0,.4) calc(75% - 1px) calc(75% + 1px),transparent calc(75% + 1px)),' +
' linear-gradient(0deg,transparent calc(25% - 1px),rgba(0,0,0,.4) calc(25% - 1px) calc(25% + 1px),transparent calc(25% + 1px) calc(50% - 1px),rgba(0,0,0,.4) calc(50% - 1px) calc(50% + 1px),transparent calc(50% + 1px) calc(75% - 1px),rgba(0,0,0,.4) calc(75% - 1px) calc(75% + 1px),transparent calc(75% + 1px));' +
' opacity:0;animation:s5Seams 1.2s ease 5.5s both}' +
'@keyframes s5Seams{from{opacity:1}}' +
'.s5-shine{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}' +
'.s5-shine::before{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:40%;transform:translateX(0) skewX(-20deg);opacity:0;' +
' background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:s5Shine 1.3s ease-in-out 5.6s both}' +
'@keyframes s5Shine{0%{opacity:1;transform:translateX(0) skewX(-20deg)}100%{opacity:1;transform:translateX(' + u(B * 3.2) + ') skewX(-20deg)}}' +
'.s5-tu{position:absolute;left:0;bottom:6px;width:34px;height:20px;margin-left:-17px;animation:s5Crawl var(--dur) linear forwards}' +
'@keyframes s5Crawl{from{transform:translateX(0)}to{transform:translateX(min(74vw,400px))}}' +
'.s5-tu svg{display:block;width:100%;height:100%;overflow:visible;animation:s5Step .5s ease-in-out infinite alternate}' +
'@keyframes s5Step{to{transform:translateY(-1.5px) rotate(-2deg)}}' +
'#mxs.wait .s5-tu{animation:none;transform:translateX(min(74vw,400px))}' +
'@media (prefers-reduced-motion:reduce){.s5-tu{transform:translateX(min(37vw,200px))}}';
        return { css: css, html: html };
    });

    // 6. Созвездие таблицы умножения: сетка 10 × 10, загораются квадраты и вторая диагональ — выходит X.
    SC.push(function () {
        var G = 0.68, N = 10, step = G / (N - 1), X0 = (1 - G) / 2, Y0 = (0.8 - G) / 2, dots = '';
        for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
            var cls = '', d = 0;
            if (r === c) { cls = ' a'; d = 0.5 + r * 0.2; }
            else if (r + c === N - 1) { cls = ' b'; d = 2.6 + r * 0.14; }
            else { d = 4.9 + ((r * 7 + c * 13) % 23) * 0.13; }
            dots += '<i class="s6-d' + cls + '" style="left:' + u(X0 + c * step) + ';top:' + u(Y0 + r * step) + ';--d:' + sec(d) + ';--t:' + sec(2.4 + ((r * 3 + c * 5) % 7) * 0.35) + '"></i>';
        }
        var L = Math.sqrt(2) * G;
        var line = function (cls, rot, d) {
            return '<b class="s6-l ' + cls + '" style="left:' + u(0.5 - L / 2) + ';top:' + u(0.4) + ';width:' + u(L) + ';--rot:' + rot + 'deg;--d:' + sec(d) + '"></b>';
        };
        var lab = function (txt, x, y, d, col) {
            return '<em class="s6-lb" style="left:' + u(x) + ';top:' + u(y) + ';--d:' + sec(d) + ';color:' + col + '">' + txt + '</em>';
        };
        var css = '' +
'.s6-d{position:absolute;width:' + u(0.018) + ';height:' + u(0.018) + ';margin:' + u(-0.009) + ' 0 0 ' + u(-0.009) + ';border-radius:50%;background:#cbd5e1;opacity:.22;' +
' animation:mxsFadeIn .8s ease .1s both,s6Tw var(--t) ease-in-out var(--d) infinite}' +
'@keyframes s6Tw{50%{opacity:.6;transform:scale(1.25)}}' +
'.s6-d.a,.s6-d.b{opacity:1;animation:s6Lit .7s cubic-bezier(.2,.9,.3,1.4) var(--d) both}' +
'.s6-d.a{background:#ffd700;box-shadow:0 0 10px 3px rgba(255,215,0,.65)}' +
'.s6-d.b{background:#22d3ee;box-shadow:0 0 10px 3px rgba(6,182,212,.65)}' +
'@keyframes s6Lit{from{opacity:.22;transform:scale(.6);background:#cbd5e1;box-shadow:none}55%{transform:scale(2.2)}}' +
'.s6-l{position:absolute;height:2px;margin-top:-1px;border-radius:2px;transform:rotate(var(--rot));opacity:.75;animation:s6Line 1s ease-out var(--d) both}' +
'.s6-l.a{background:linear-gradient(90deg,rgba(255,215,0,0),#ffd700 15%,#ffd700 85%,rgba(255,215,0,0));box-shadow:0 0 10px rgba(255,215,0,.6)}' +
'.s6-l.b{background:linear-gradient(90deg,rgba(6,182,212,0),#22d3ee 15%,#22d3ee 85%,rgba(6,182,212,0));box-shadow:0 0 10px rgba(6,182,212,.6)}' +
'@keyframes s6Line{from{transform:rotate(var(--rot)) scaleX(0);opacity:1}}' +
'.s6-c{position:absolute;left:50%;top:' + u(0.4) + ';width:' + u(0.16) + ';height:' + u(0.16) + ';margin:' + u(-0.08) + ' 0 0 ' + u(-0.08) + ';border-radius:50%;' +
' background:radial-gradient(closest-side,rgba(255,255,255,.75),rgba(168,85,247,.35) 45%,rgba(168,85,247,0));animation:mxsPop 1s ease 4.9s both,mxsPulse 3s ease-in-out 6s infinite}' +
'.s6-lb{position:absolute;font:800 ' + u(0.045) + '/1 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-style:normal;white-space:nowrap;' +
' text-shadow:0 0 10px rgba(0,0,0,.9),0 0 14px currentColor;opacity:0;animation:s6Lb 2.2s ease var(--d) both}' +
'@keyframes s6Lb{0%{opacity:0;transform:translateY(6px)}15%,80%{opacity:1;transform:none}100%{opacity:0}}' +
'@media (prefers-reduced-motion:reduce){.s6-lb{display:none}}';
        var html = dots + line('a', 45, 4.1) + line('b', -45, 4.4) + '<b class="s6-c"></b>' +
            lab('7 × 7 = 49', X0 + 6 * step + 0.03, Y0 + 6 * step - 0.07, 1.7, '#ffd700') +
            lab('4 × 7 = 28', X0 + 6 * step + 0.03, Y0 + 3 * step - 0.05, 3.1, '#22d3ee') +
            lab('3 × 3 = 9', X0 + 2 * step - 0.18, Y0 + 2 * step + 0.02, 1.0, '#ffd700');
        return { css: css, html: html };
    });

    // ---------- сборка ----------
    var scene = SC[k]();
    var stepMs = MS / 5;
    var steps = T.s[k].map(function (t, i) {
        return '<span' + (i === 4 ? ' class="last"' : '') + ' style="animation-delay:' + (stepMs * i).toFixed(0) + 'ms">' + t + '</span>';
    }).join('') + '<span class="rm">' + T.s[k][4] + '</span><span class="wt">' + T.wait + '…</span>';
    var sky = '';
    for (var i = 0; i < 46; i++) {
        var z = 1 + (i % 3) * 0.6;
        sky += '<b style="left:' + ((i * 37 + 11) % 100) + '%;top:' + ((i * 53 + 7) % 100) + '%;--z:' + z + 'px;--t:' + (2.5 + (i * 7) % 5) + 's;--d:' + ((i * 1.7) % 4).toFixed(1) + 's"></b>';
    }
    var turtle = k === 4 ? '<div class="s5-tu"><svg viewBox="0 0 34 20"><ellipse cx="29" cy="12" rx="4.2" ry="3.4" fill="#e3b341"/><circle cx="30.5" cy="11" r=".9" fill="#2b1a10"/>' +
        '<ellipse cx="9" cy="17" rx="3" ry="2" fill="#e3b341"/><ellipse cx="21" cy="17" rx="3" ry="2" fill="#e3b341"/>' +
        '<path d="M3 15C3 6 9 2 15 2s12 4 12 13z" fill="#e8735a" stroke="#5a2a22" stroke-width="1.2"/>' +
        '<circle cx="10" cy="9" r="1.4" fill="#fbe8c8"/><circle cx="16" cy="6" r="1.4" fill="#fbe8c8"/><circle cx="21" cy="10" r="1.4" fill="#fbe8c8"/><circle cx="14" cy="12" r="1.2" fill="#fbe8c8"/></svg></div>' : '';

    var style = doc.createElement('style');
    style.id = 'mxs-style';
    style.textContent = CSS + scene.css;
    (doc.head || root).appendChild(style);

    var el = doc.createElement('div');
    el.id = 'mxs';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', T.aria);
    el.setAttribute('data-scene', String(k + 1));
    el.style.setProperty('--dur', MS + 'ms');
    el.style.setProperty('--step', stepMs.toFixed(0) + 'ms');
    el.innerHTML = ops('<div class="mxs-sky">' + sky + '</div><div class="mxs-in">' +
        '<div class="mxs-eyebrow">' + T.eyebrow + '</div>' +
        '<div class="mxs-stage"><div class="mxs-sc">' + scene.html + '</div></div>' +
        '<div class="mxs-title"><span>MATH</span><span class="x">X</span></div>' +
        '<div class="mxs-load"><div class="mxs-bar"><i></i>' + turtle + '</div><div class="mxs-steps">' + steps + '</div></div>' +
        '</div><div class="mxs-tap">' + T.tap + '</div>');
    root.classList.add('mxs-on');
    root.appendChild(el);

    // ---------- когда убирать ----------
    var t0 = Date.now(), loaded = false, closed = false, timer = null;
    var api = window.__MXSPLASH = { scene: k + 1, ms: MS, lang: LANG, state: 'show' };
    function close() {
        if (closed) return;
        closed = true;
        clearInterval(timer);
        api.state = 'closing';
        el.classList.add('out');
        setTimeout(function () {
            if (el.parentNode) el.parentNode.removeChild(el);
            if (style.parentNode) style.parentNode.removeChild(style);
            root.classList.remove('mxs-on');
            api.state = 'done';
            try { window.dispatchEvent(new Event('mathx-splash-done')); } catch (e) { /* старый браузер */ }
        }, 720);
    }
    function tick() {
        if (closed) return;
        var t = Date.now() - t0;
        if (loaded && t >= TAP_AT && !el.classList.contains('ready')) { el.classList.add('ready'); api.state = 'ready'; }
        if (t >= MS) {
            if (loaded) close();
            else if (!el.classList.contains('wait')) el.classList.add('wait');
        }
        // Страховка: если какой-то файл повис и load не приходит, игру не держим взаперти.
        if (t >= MS + 20000) { loaded = true; close(); }
    }
    api.close = close;
    function onTap(e) {
        if (!el.classList.contains('ready')) return;
        if (e && e.preventDefault) e.preventDefault();
        close();
    }
    el.addEventListener('click', onTap);
    el.addEventListener('touchend', onTap);
    doc.addEventListener('keydown', function (e) { if (!closed && (e.key === 'Enter' || e.key === ' ')) onTap(e); });
    window.addEventListener('load', function () { loaded = true; tick(); });
    timer = setInterval(tick, 200);
})();
