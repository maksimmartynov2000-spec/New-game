// English (US) — тексты игры на этом языке. Содержимое, а не код.
//
// Устройство файлов языков и правила — в content/lang/ru.js и js/i18n.js. Страница грузит только
// выбранные языки (интерфейса и заданий), остальные докачивает sw.js в фоне для работы без сети.

MX_ADD_LANG('en', {
    ui: {
        "💡 С подсказками": "💡 With hints",
        "не идёт в статистику": "doesn't count toward stats",
        "Считать нечего. На 1 — число не меняется, на 10 — дописываем ноль: 8 × 10 = 80. На 0 всегда ноль.": "Nothing to work out. Times 1 leaves the number alone; times 10 adds a zero: 8 × 10 = 80. Times 0 is always zero.",
        "Удвоить — это прибавить число само к себе: 7 × 2 — это 7 + 7 = 14.": "Doubling is adding the number to itself: 7 × 2 is 7 + 7 = 14.",
        "Умножь на 10 и возьми половину: 6 × 5 — это 60 пополам, то есть 30.": "Times 10, then halve it: 6 × 5 is 60 halved, so 30.",
        "На 4 — удвой дважды: 7 × 4 — это 14, а потом 28. На 3 — удвой и прибавь число ещё раз: 7 + 7 = 14, и ещё 7 — будет 21.": "Times 4 — double it twice: 7 × 4 is 14, then 28. Times 3 — double it and add the number once more: 7 + 7 = 14, plus 7 makes 21.",
        "Умножь на 10 и отними одно число: 7 × 9 — это 70 без 7, то есть 63.": "Times 10, then take one of the number away: 7 × 9 is 70 without 7, so 63.",
        "Приёма тут нет, эти шесть учат наизусть. Но можно опереться на соседа: 7 × 8 — это 7 × 7 и ещё одна семёрка, 49 + 7 = 56.": "There's no trick here — these six you learn by heart. But you can lean on a neighbor: 7 × 8 is 7 × 7 and one more seven, 49 + 7 = 56.",
        "✏️ Работа над ошибками": "✏️ Fixing the mistakes",
        "Все исправлены": "All fixed",
        "Исправлено: %1 из %2": "Fixed: %1 of %2",
        "мимо": "not it",
        "Это тренировка: ответы здесь в статистику не идут.": "This is practice — answers here don't count toward your stats.",
        "◀ Вернуться к разбору": "◀ Back to the review",
        "✏️ Прорешать заново": "✏️ Solve them again",
        "без счёта": "no counting",
        "шестёрки, семёрки, восьмёрки": "sixes, sevens, eights",
        "ещё не считали": "not counted yet",
        "Умножение ещё не решалось — клетки покрасятся, когда порешаешь.": "No multiplication solved yet — the cells will get their colors once you practice.",
        "Разных примеров тут 55, а трудных — шесть": "55 different problems here, six of them hard",
        "знаю": "I know it",
        "почти": "almost",
        "сбиваюсь": "I slip up",
        "в копилке": "in the bank",
        " и другие": " and others",
        "Потренировать трудные": "Practice the hard ones",
        "бледная — пока по группе": "faded — by group for now",
        "ошибка ждёт повтора": "mistake waiting for a retry",
        "Яркая клетка — твои ответы именно на этот пример (от %1 раз). Бледная — ответов на него ещё мало, и цвет пока взят от всей группы.": "A bright cell shows your answers to that very problem (from %1 times). A faded one has too few answers yet, so its color comes from the whole group.",
        "этот пример: верно %1 из %2": "this problem: %1 right out of %2",
        "вся группа: %1% верных из %2": "whole group: %1% right out of %2",
        "● этот пример ждёт в копилке ошибок": "● this problem is waiting in the mistake bank",
        "💪 %1 из %2": "💪 %1 of %2",
        "Тренировка трудных": "Hard ones practice",
        "верно": "correct",
        "Клетки таблицы перекрашиваются по твоим ответам: открой таблицу и посмотри, что изменилось.": "The table cells recolor with your answers: open the table and see what changed.",
        "Нажми на клетку — покажу, каким приёмом она берётся.": "Tap a cell — I'll show you which trick it takes.",
        "Таблица умножения": "Multiplication table",
        "✖️ Таблица умножения": "✖️ Multiplication table",
        "Приёмы": "Tricks",
        "Как у меня": "How I'm doing",
        "2️⃣ Какое действие": "2️⃣ Which operation",
        "Ответ": "Answer",
        "%1 Задача за мастерство": "%1 Mastery problem",
        "Задача для этой темы ещё не написана — она появится в обновлении. Медаль уже твоя, её никто не отнимет.": "A problem for this topic hasn't been written yet — it will come in an update. The medal is already yours, nobody is taking it away.",
        "%1 Задача за легенду": "%1 Legend problem",
        "Остальные — %1/%2": "Others — %1/%2",
        "🏆 Собрана снова: всего %1": "🏆 Collected again — %1 in total",
        "Ноль в примере не учтён": "Missed the zero in the problem",
        "ноль": "zero",
        "выбрано: %1": "you chose %1",
        "%1 от %2 = %3": "%1 of %2 = %3",
        "Время остановлено": "Time is frozen",
        "Нажми, чтобы продолжить": "Tap to continue",
        "Самая частая ошибка": "Most common mistake",
        "Десятки верные, ошибка в единицах": "Tens right, units wrong",
        "мимо в единицах": "units off",
        "Не сошлись ни десятки, ни единицы": "Neither tens nor units matched",
        "оба разряда": "both places",
        "Ответ рядом, но не тот": "Close to the answer, but not it",
        "мимо рядом": "just off",
        "Умножено только на единицы": "Multiplied by the units only",
        "без десятков": "tens left out",
        "Решение есть, а выбрано «нет решения»": "There is an answer, but “no solution” was picked",
        "зря «нет решения»": "“no solution” by mistake",
        "Сегодня %1 из %2": "Today %1 of %2",
        "🎯 Задания": "🎯 Tasks",
        "Реши верно %1 — и медаль %2 твоя": "Get %1 right — and the %2 medal is yours",
        "Реши верно %1 — до медали %2 останется %3": "Get %1 right — then %3 left to the %2 medal",
        "Здесь нужна практика — реши %1": "This one needs practice — solve %1",
        "Новая тема — реши %1": "New topic — solve %1",
        "Реши верно %1 — по домашке останется %2": "Get %1 right — then %2 left of your homework",
        "Реши верно %1 — и домашка сделана": "Get %1 right — and your homework is done",
        "Реши верно %1 — до %2★ останется %3": "Get %1 right — then %3 left to %2★",
        "Реши верно %1 — и верных для %2★ хватит": "Get %1 right — and that's enough right answers for %2★",
        "Для %1★ нужна точность %2%, сейчас %3% — реши %4 подряд без ошибки": "%1★ needs %2% accuracy, now %3% — solve %4 in a row without a mistake",
        "Точность здесь просела до %1% — реши %2 подряд без ошибки": "Accuracy here has dropped to %1% — solve %2 in a row without a mistake",
        "Давно не было — повтори %1": "It's been a while — review %1",
        "До медали %1 — ещё %2 верных": "%2 more right to the %1 medal",
        "Все медали за количество здесь уже твои": "Every count medal here is already yours",
        "%1 %2": "%1 %2",
        "готово ✅": "done ✅",
        "🎓 Экзамен": "🎓 Exam",
        "🎓 Экзамены": "🎓 Exams",
        "%1 — открыто до %2★, %3": "%1 — opened up to %2★, %3",
        "Экзамен не идёт в статистику и не портит медали.": "The exam is not recorded and cannot spoil your medals.",
        "%1★ · пример %2 из %3": "%1★ · problem %2 of %3",
        "%1★ пока закрыта": "%1★ is still closed",
        " · заявлено %1★": " · claimed %1★",
        "Не сейчас": "Not now",
        "Нет связи — результат не сохранён.": "No connection — the result was not saved.",
        "Сегодня экзамен уже был. Приходи завтра.": "You already took the exam today. Come back tomorrow.",
        "Результат не сохранился. Попробуй ещё раз позже.": "The result wasn't saved. Try again later.",
        "Проверяем связь…": "Checking the connection…",
        "Экзамен нужен со связью": "The exam needs a connection",
        "Результат экзамена открывает звёзды, а для этого нужен интернет. Сейчас связи нет — попробуй, когда она появится. Попытка не потрачена.": "The exam result opens stars, and that needs the internet. There is no connection right now — try again when it is back. Your attempt has not been used up.",
        "Считаем результат…": "Counting the result…",
        "Результат не сохранён": "Result not saved",
        "Записать результат не вышло. Попробуй ещё раз позже.": "Saving the result did not work. Try again later.",
        "Обновляюсь": "Updating",
        "🏆 Пока посмотри коллекцию": "🏆 Look at your collection meanwhile",
        "Идут технические работы": "Maintenance in progress",
        "Приходи примерно через %1 %2": "Come back in about %1 %2",
        "Приходи через %1 %2": "Come back in %1 %2",
        "Осталась минута": "About a minute left",
        "Загляни попозже": "Look in a bit later",
        "минуту": "minute",
        "минуты": "minutes",
        "минут": "minutes",
        "На неделю": "For the week",
        "Играть": "Play",
        "Реши %1 примеров": "Solve %1 problems",
        "где угодно": "anywhere",
        "Реши верно %1 за неделю": "Get %1 right this week",
        "Позанимайся в %1 разных темах": "Practice in %1 different topics",
        "Позанимайся %1 дней за неделю": "Practice on %1 days this week",
        "%1 из %2": "%1 of %2",
        "❄️ Вчера сработала заморозка — серия цела": "❄️ A freeze was used yesterday — your streak is safe",
        "🔥 Ударный режим": "🔥 Streak",
        "Заморозка тратится сама за пропущенный день, — серия не обрывается.\n": "A freeze is spent automatically for a missed day, and the streak holds.\n",
        "Ударный режим: %1 %2.\n": "Streak: %1 %2.\n",
        "Заморозки: %1 из %2.\n\n": "Freezes: %1 of %2.\n\n",
        "Новая даётся за каждые %1 дней с выполненной целью.": "A new one comes for every %1 days with the goal met.",
        "Проверь: ": "Try it: ",
        "Нажми, чтобы увидеть ответ": "Tap to see the answer",
        "Скрыть ответ": "Hide the answer",
        "Значки считаются иначе: скорость и точность — по последним %1 примерам, количество — за всё время.": "Marks are counted differently: speed and accuracy over the last %1 problems, count over all time.",
        "доля верных за выбранный период": "share correct over the chosen period",
        "сколько примеров решено за тот же период": "how many problems were solved in that period",
        " Пока примеров меньше %1, вместо доли стоит их число: считать рано.": " Until there are %1 problems, their number is shown instead of a share: it is too early to judge.",
        "звёзд %1 из %2": "%1 of %2 stars",
        "раздел закрыт": "section locked",
        "Клетка — действие на своей сложности. Цвет по точности: зелёный от %1%, жёлтый от %2%, красный ниже. Пока решено меньше %3 примеров, в клетке стоит их число, а цвета нет.": "A cell is one operation at one difficulty. Color follows accuracy: green from %1%, amber from %2%, red below. While fewer than %3 problems are solved, the cell shows their number and no color.",
        "%1 — решено %2, точность появится с %3": "%1 — %2 solved, accuracy appears from %3",
        "Вход": "Sign in",
        "Логин": "Username",
        "Пароль": "Password",
        "Войти": "Log in",
        "Проверяю…": "Checking…",
        "Введите код и пароль.": "Enter your username and password.",
        "Неверный код или пароль.": "Wrong username or password.",
        "Выйти из профиля": "Sign out",
        "Выйти?": "Sign out?",
        "Вернёшься по своему логину и паролю — всё будет на месте.": "Sign back in with your name and password and everything is there.",
        "Выйти": "Sign out",
        "Остаться": "Stay",
        "Нет интернета": "No internet",
        "Последние ответы не сохранились. Выйдешь сейчас — они пропадут.": "The latest answers are not saved. Sign out now and they are gone.",
        "Всё равно выйти": "Sign out anyway",
        "Прогресс пропадёт": "Your progress will be lost",
        "Ты играешь без аккаунта — всё собранное есть только здесь.": "You are playing without an account — everything you collected is only here.",
        "Точно?": "Are you sure?",
        "Пазлы и прогресс исчезнут насовсем.": "The puzzles and your progress will be gone for good.",
        "Выйти и стереть": "Sign out and erase",
        "Скопировать логин": "Copy my name",
        "Твой логин": "Your name",
        "Пароль посмотреть нельзя — только задать новый.": "The password cannot be shown — only set anew.",
        "Сменить пароль": "Change password",
        "После смены придётся войти заново.": "After the change you will need to sign in again.",
        "Старый пароль": "Old password",
        "Минимум %1 символов": "At least %1 characters",
        "Старый пароль не подошёл.": "The old password did not match.",
        "Пароль ученика меняет репетитор.": "A student’s password is changed by the tutor.",
        "Не получилось сменить пароль. Попробуй позже.": "The password could not be changed. Try again later.",
        "Готово! Запомни новый пароль.": "Done! Remember the new password.",
        "Пароль изменён. Войди с новым паролем.": "Password changed. Sign in with the new one.",
        "Логин от 3 букв, пароль от 8": "Name from 3 letters, password from 8",
        "В логине можно буквы, цифры, дефис и подчёркивание. Пробелов и точек быть не должно.": "A name can use letters, digits, a hyphen and an underscore. No spaces or dots.",
        "Логин пока короткий: нужно хотя бы %1 буквы.": "The name is still short: %1 letters at least.",
        "Пароль пока короткий: нужно хотя бы %1 знаков.": "The password is still short: %1 characters at least.",
        "Сохранить прогресс?": "Keep your progress?",
        "Собрано пазлов: %1. Заведи аккаунт — и они не потеряются.": "Puzzles finished: %1. Make an account and they stay with you.",
        "Создать аккаунт": "Create an account",
        "Играть без регистрации": "Play without an account",
        "Новый игрок": "New player",
        "Придумай логин": "Pick a name",
        "Придумай пароль": "Pick a password",
        "Создать и играть": "Create and play",
        "Создаю…": "Creating…",
        "У меня уже есть аккаунт": "I already have an account",
        "Показать пароль": "Show password",
        "Скрыть пароль": "Hide password",
        "Такой логин уже занят — придумай другой.": "That name is taken — pick another one.",
        "Логин должен быть от %1 знаков.": "The name needs at least %1 characters.",
        "Пароль должен быть от %1 знаков.": "The password needs at least %1 characters.",
        "Не получилось создать аккаунт. Попробуй позже.": "The account could not be created. Try again later.",
        "Готово! Запомни пароль — его не восстановить.": "Done! Remember the password — it cannot be recovered.",
        "Потом": "Later",
        "Гость": "Guest",
        "Игра без аккаунта": "Playing without an account",
        "Прогресс только на этом устройстве": "Progress lives on this device only",
        "Сохранить прогресс": "Keep my progress",
        "Всё собранное переедет с тобой.": "Everything you collected comes with you.",
        "Вход в профиль": "Sign in",
        "Сначала войди под своим логином.": "Sign in with your own username first.",
        "Профиль": "Profile",
        "👤 Профиль": "👤 Profile",
        "Имя (необязательно)": "Name (optional)",
        "Сохранить имя": "Save name",
        "Без имени": "No name",
        "Изменить имя": "Change name",
        "Открыто репетитором:": "Opened by your tutor:",
        "Текущий аккаунт": "Current account",
        "Личный аккаунт": "Personal account",
        "🎓 Личный аккаунт": "🎓 Personal account",
        "📚 Ученик": "📚 Student",
        "Мой логин": "My username",
        "Код": "Username",
        "Для входа на другом устройстве — вместе с паролем": "For signing in on another device — together with your password",
        "Скопировать": "Copy",
        "Скопировано": "Copied",
        "Готово": "Done",
        "Понятно": "Got it",
        "Закрыть": "Close",
        "Отмена": "Cancel",
        "Да": "Yes",
        "Подтверждение": "Confirm",
        "Показать": "Show",
        "Назад": "Back",
        "🏠 На главную": "🏠 Home",
        "▶️ Продолжить игру": "▶️ Keep playing",
        "Нет соединения с сервером.": "No connection to the server.",
        "Нет соединения с сервером. Попробуйте позже.": "No connection to the server. Try again later.",
        "Не удалось подключиться. Проверь интернет.": "Couldn't connect. Check your internet.",
        "Не удалось подтвердить твой пароль — попробуй войти заново.": "Couldn't verify your password — try signing in again.",
        "Пароль слишком короткий — минимум 8 символов.": "Password is too short — at least 8 characters.",
        "Введи пароль.": "Enter your password.",
        "Введи пароль, чтобы подтвердить": "Enter your password to confirm",
        "Минимум 8 символов": "At least 8 characters",
        "Новый пароль": "New password",
        "Сменить": "Change",
        "Управление аккаунтом": "Account",
        "Опасная зона": "Danger zone",
        "пока никого": "nobody yet",
        "Сбросить": "Reset",
        "Удалить": "Delete",
        "Сбросить прогресс (новая игра)": "Reset progress (start over)",
        "Сбросить весь прогресс?": "Reset all progress?",
        "Решённые примеры, пазл, коллекция и достижения обнулятся. Логин останется тот же. Отменить это нельзя.": "Solved problems, your puzzle, collection and achievements will all reset. Your username stays the same. This can't be undone.",
        "Удалить профиль полностью": "Delete profile completely",
        "Удалить профиль насовсем?": "Delete this profile for good?",
        "Не удалось удалить профиль.": "Couldn't delete the profile.",
        "Неверный пароль — профиль не тронут.": "Wrong password — nothing was deleted.",
        "🧭 Выбор миссии": "🧭 Choose a mission",
        "Выбор миссии": "Choose a mission",
        "1️⃣ Что тренируем": "1️⃣ What to practice",
        "3️⃣ Сложность": "3️⃣ Difficulty",
        "🚀 Начать миссию": "🚀 Start the mission",
        "Целые": "Whole numbers",
        "Дроби": "Fractions",
        "Десятичные": "Decimals",
        "Положительные": "Positive",
        "Отрицательные": "Negative",
        "🔟 Десятичные": "🔟 Decimals",
        "🔴 Отрицательные": "🔴 Negative",
        "➕ Сложение": "➕ Addition",
        "➖ Вычитание": "➖ Subtraction",
        "✖️ Умножение": "✖️ Multiplication",
        "➗ Деление": "➗ Division",
        "✂️ Сокращение": "✂️ Simplifying",
        "🔼 В смешанное число": "🔼 To a mixed number",
        "🔽 В неправильную дробь": "🔽 To an improper fraction",
        "🍰 Дробь от числа": "🍰 Fraction of a number",
        "✨ Особые задания с дробями — только положительные числа": "✨ Special fraction tasks — positive numbers only",
        "Сменить миссию": "Switch mission",
        "Сменить миссию?": "Switch mission?",
        "Пазл и весь накопленный прогресс останутся на месте. Обнулятся только счётчики текущей миссии.": "Your puzzle and all saved progress stay put. Only this mission's counters reset.",
        "Выбрать другую": "Pick another one",
        "Это действие больше не открыто — выбери другое.": "That operation isn't open anymore — pick another one.",
        "Загрузка…": "Loading…",
        "Верно!": "Correct!",
        "Ошибка!": "Not quite!",
        "Почти! Не забудь сократить": "So close! Simplify it",
        "Нет решения": "No answer",
        "✅ Верно:": "✅ Correct:",
        "❌ Ошибки:": "❌ Wrong:",
        "Подряд: %1": "Streak: %1",
        "Подряд: 0": "Streak: 0",
        "Пауза": "Pause",
        "⏸ Пауза": "⏸ Paused",
        "⏸ Время на паузе": "⏸ Time is paused",
        "▶️ Продолжить": "▶️ Carry on",
        "⏳ Время:": "⏳ Time:",
        "До конца пазла осталось": "Pieces left to finish the puzzle",
        "До следующего пазла": "To the next puzzle",
        "верных ответов в этой клетке": "correct answers in this cell",
        "🔁 Ещё раз": "🔁 Again",
        "🎯 Сегодня": "🎯 Today",
        "🔥 Серия": "🔥 Streak",
        "Это была тренировка с подсказками — такие ответы в счёт не идут": "That was practice with hints — those answers don't count.",
        "Эти же ответы дают золото — оно откроет %1": "The same answers earn gold — and gold opens %1",
        "Количество взято. До %1 осталась точность %2%": "Count is done. %1 now needs %2% accuracy",
        "Золото откроет %1:\n%2 верных и точность %3%": "Gold opens %1:\n%2 correct and %3% accuracy",
        "%1 из %2 — взято": "%1 of %2 — done",
        "⏱️ %1 · ✅ %2 · ❌ %3": "⏱️ %1 · ✅ %2 · ❌ %3",
        "🏁 Завершить миссию": "🏁 Finish the mission",
        "Завершить миссию": "Finish the mission",
        "Завершить миссию?": "Finish the mission?",
        "Завершить": "Finish",
        "Покажу результат и разбор ошибок. Решённое засчитано и никуда не денется.": "I'll show your results and go over the mistakes. Everything you solved is saved.",
        "Миссия выполнена!": "Mission complete!",
        "📋 Разбор ошибок": "📋 Review mistakes",
        "📋 Разбор ошибок (%1)": "📋 Review mistakes (%1)",
        "⏱️ Время: %1  |  ✅ %2  |  ❌ %3  |  🧩 Пазлов собрано: %4": "⏱️ Time: %1  |  ✅ %2  |  ❌ %3  |  🧩 Puzzles finished: %4",
        "твой ответ": "your answer",
        "✓ верно": "✓ correct",
        "Ошибок не было": "No mistakes",
        "Ошибок: %1": "Wrong: %1",
        "Ошибок: %1 · «почти»: %2": "Wrong: %1 · almost: %2",
        "🎉 Пазл собран полностью!": "🎉 Puzzle complete!",
        "🏆 Добавлено в коллекцию!": "🏆 Added to your collection!",
        "🏆 Добавлено в коллекцию! (%1/%2)": "🏆 Added to your collection! (%1/%2)",
        "Собранный пазл": "Finished puzzle",
        "👑 ЮБИЛЕЙ: %1 РЕШЕННЫХ ЗАДАЧ! 👑": "👑 MILESTONE: %1 PROBLEMS SOLVED! 👑",
        "🌌 %1 РЕШЕНО! АБСОЛЮТНЫЙ РАЗУМ! 🌌": "🌌 %1 SOLVED! ABSOLUTE GENIUS! 🌌",
        "Переведи в неправильную дробь:": "Write as an improper fraction:",
        "Переведи в смешанное число:": "Write as a mixed number:",
        "от числа": "of",
        "сокр.": "simplify",
        "в см.": "to mixed",
        "в непр.": "to improper",
        "☰ Меню": "☰ Menu",
        "Меню": "Menu",
        "Разделы": "Sections",
        "🏆 Коллекция": "🏆 Collection",
        "Коллекция пазлов": "Puzzle collection",
        "Коллекция пазлов:": "Puzzle collection:",
        "✨ Новая рамка!": "✨ New frame!",
        "Нажми на пазл, чтобы рассмотреть его крупно": "Tap the puzzle to see it up close",
        "Нажми дважды, чтобы приблизить": "Tap twice to zoom in",
        "Предыдущий пазл": "Previous puzzle",
        "Следующий пазл": "Next puzzle",
        "Текущий пазл": "Current puzzle",
        "📊 Статистика": "📊 Stats",
        "Статистика": "Stats",
        "🏅 Достижения": "🏅 Achievements",
        "Достижения": "Achievements",
        "Прогресс": "Progress",
        "✅ Решено всего": "✅ Solved in total",
        "🎯 Точность": "🎯 Accuracy",
        "Точность по темам": "Accuracy by topic",
        "Темы": "Topics",
        "Решено": "Solved",
        "примеров": "problems",
        "Звук включён": "Sound on",
        "🔇 <span>Звук выключен</span>": "🔇 <span>Sound off</span>",
        "← К коллекции": "← To collection",
        "Нажми на собранный пазл — узнаешь, что это за парадокс": "Tap a finished puzzle to read about its paradox",
        "Парадокс": "Paradox",
        "💎 Задачи за мастерство:": "💎 Mastery problems:",
        "🧩 Пазлы": "🧩 Puzzles",
        "💎 Задачи": "💎 Problems",
        "Задача открывается, когда в клетке скорость, точность и количество дошли до 💎. Вторая — когда все три дошли до 👑.": "A problem opens when speed, accuracy and count in a cell all reach 💎. The second one — when all three reach 👑.",
        "Задачи не загрузились. Проверь интернет и открой коллекцию ещё раз.": "The problems didn’t load. Check your internet connection and open the collection again.",
        "Занятия": "Sessions",
        "Занятия по дням": "Sessions by day",
        "Занятия по неделям": "Sessions by week",
        "Пн": "Mo",
        "Вт": "Tu",
        "Ср": "We",
        "Чт": "Th",
        "Пт": "Fr",
        "Сб": "Sa",
        "Вс": "Su",
        "без пропусков": "no gaps",
        "%1 — не занимался": "%1 — no practice",
        "%1 из %2 · самый долгий перерыв %3 · в среднем %4 за занятие": "%1 of %2 · longest gap %3 · %4 per session on average",
        "Как меняется": "How it's changing",
        "Скорость ответа": "Answer time",
        "Точность": "Accuracy",
        "Скорость": "Speed",
        "Количество": "Count",
        "Сегодня": "Today",
        "Вчера": "Yesterday",
        "Неделя": "Week",
        "30 дней": "30 days",
        "90 дней": "90 days",
        "180 дней": "180 days",
        "Всё время": "All time",
        "Свой период:": "Custom range:",
        "за сегодня": "today",
        "за вчера": "yesterday",
        "за период": "for this range",
        "за всё время": "all time",
        "По темам ": "Topics ",
        "По темам за период": "Topics for this range",
        "Карта разделов": "Section map",
        "Карта разделов ": "Section map ",
        "Что освоено": "What's mastered",
        "Над чем работать": "What to work on",
        "Над чем работаем": "What to work on",
        "Разбор по типам примеров": "Breakdown by problem type",
        "Ошибки за период, разобранные по причине.": "Mistakes in this range, sorted by cause.",
        "Дневник занятий ведётся с %1.": "Your session log starts on %1.",
        "Дневник занятий начнётся с первого решённого примера.": "Your session log starts with your first solved problem.",
        "%1 — %2% из %3": "%1 — %2% of %3",
        "%1 — ещё не решал": "%1 — not started yet",
        "Ещё не открыто": "Not open yet",
        "📅 дней:": "📅 days:",
        "⏱️ время:": "⏱️ time:",
        "🔥 ударный режим:": "🔥 streak:",
        "❄️ заморозки:": "❄️ freezes:",
        "❌ ошибок:": "❌ wrong:",
        "🏅 достижений получено: %1": "🏅 achievements earned: %1",
        "примеров решено": "problems solved",
        "дней занимался": "days practiced",
        "дней подряд": "days in a row",
        "день подряд": "day in a row",
        "звезда": "star",
        "звёзд": "stars",
        "решено верно": "solved correctly",
        "всего времени": "total time",
        "времени": "time",
        "Прошедшие эпохи": "Past eras",
        "Эпоха %1": "Era %1",
        "%1 мин": "%1 min",
        "%1 ч %2 мин": "%1 h %2 min",
        "0 мин": "0 min",
        "%1 с": "%1 s",
        " с": " s",
        "%1 с → %2 с": "%1 s → %2 s",
        "сегодня": "today",
        "вчера": "yesterday",
        "%1 дн. назад": "%1 d ago",
        "%1 нед. назад": "%1 wk ago",
        "%1 нед": "%1 wk",
        "день": "day",
        "дня": "days",
        "дней": "days",
        "ответ": "answer",
        "ответа": "answers",
        "ответов": "answers",
        "%1 ответов": "%1 answers",
        "%1 ответ": "%1 answer",
        "%1% · %2 ответ": "%1% · %2 answer",
        "%1% · %2 ответов": "%1% · %2 answers",
        "нет ответов за период": "no answers in this range",
        "%1 верных": "%1 correct",
        "Медали по темам": "Medals by topic",
        "Звёзд взято: %1 из %2 · мастерство: %3": "Stars earned: %1 of %2 · mastery: %3",
        "Бронза": "Bronze",
        "Серебро": "Silver",
        "Золото": "Gold",
        "Алмаз": "Diamond",
        "Легенда": "Legend",
        "новое достижение": "new achievement",
        "звезда не взята": "star not earned",
        "%1 звезда взята": "%1 star earned",
        "🔓 %1★ открыта": "🔓 %1★ unlocked",
        "🔓 %1 — звезда взята": "🔓 %1 — star earned",
        "Открыта %1★!": "%1★ unlocked!",
        "🔓 Открыта %1★!": "🔓 %1★ unlocked!",
        "Золото на %1★ взято — примеры стали сложнее.": "Gold on %1★ earned — the problems got harder.",
        "🚀 Играть на %1★": "🚀 Play on %1★",
        "↩️ Ещё раз на %1★": "↩️ Again on %1★",
        "☰ В меню": "☰ Menu",
        "до медали %1: %2": "to the %1 medal: %2",
        "Чтобы открыть %1★": "To unlock %1★",
        "%1% — есть ✓": "%1% — done ✓",
        "нужно %1%": "need %1%",
        "%1% — хватает ✓": "%1% — enough ✓",
        "Точность засчитается, когда верных станет %1.": "Accuracy will count once you have %1 correct answers.",
        "сейчас %1%, нужно %2%": "now %1%, need %2%",
        "Верных": "Correct",
        "%1 — есть ✓": "%1 — done ✓",
        "%1 из %2 — ещё %3": "%1 of %2 — %3 to go",
        "⚡ Скорость на звезду не влияет — она для медалей и мастерства.": "⚡ Speed doesn't affect the star — it's for medals and mastery.",
        "до медали %1: ещё %2 %3": "to the %1 medal: %2 more %3",
        "Дальше %1 — ещё ": "Next up: %1 — ",
        "максимум": "maxed out",
        "Нужно золото на %1★: точность %2%": "You need gold on %1★: %2% accuracy",
        " и %1 верных ответов": " and %1 correct answers",
        "Последняя звезда — дальше только мастерство": "Last star — only mastery left",
        "Последняя звезда, мастерство взято": "Last star, mastery earned",
        "Уверенно": "Confident",
        "В работе": "In progress",
        "ждёт": "waiting",
        "без перехода": "no carrying",
        "дополнение до круглого": "making ten",
        "полный переход": "carrying",
        "через сотню": "past a hundred",
        "складываем модули": "adding the sizes",
        "не переходим ноль": "not crossing zero",
        "переходим ноль": "crossing zero",
        "двойной минус в записи": "minus of a minus",
        "без заёма": "no borrowing",
        "без займа": "no borrowing",
        "вычитание из круглого": "from a round number",
        "полный заём": "borrowing",
        "двойной заём": "double borrowing",
        "без счёта (×0, ×1, ×10)": "no thinking (×0, ×1, ×10)",
        "удвоение": "doubling",
        "пятёрки": "fives",
        "тройки и четвёрки": "threes and fours",
        "девятки": "nines",
        "ядро 6·7·8": "core: 6, 7, 8",
        "круглые": "round numbers",
        "двузначное × круглое": "two-digit × round",
        "двузначное без переноса": "two-digit, no carrying",
        "двузначное с переносом": "two-digit with carrying",
        "деление на ноль": "dividing by zero",
        "без счёта (÷1, ÷10, 0÷n)": "no thinking (÷1, ÷10, 0÷n)",
        "пополам": "halving",
        "деление на круглое": "dividing by a round number",
        "двузначный ответ без сноса": "two-digit answer, no carrying",
        "двузначный ответ со сносом": "two-digit answer with carrying",
        "раздел\tрежим\tзвезда\tтип\tответов\tточность\tсекунд": "section\tmode\tstar\ttype\tanswers\taccuracy\tseconds",
        "Скопировать таблицей": "Copy as a table",
        "Таблица скопирована.": "Table copied.",
        "Пока нечего копировать.": "Nothing to copy yet.",
        "Ответ не сокращён": "Didn't simplify the answer",
        "Общий знаменатель тут не нужен": "Found a common denominator for no reason",
        "Знаменатели сложены (вычтены) тоже": "Added (subtracted) both numerators and denominators",
        "Не то действие": "Used the wrong operation",
        "При делении вторая дробь не перевёрнута": "Didn't flip the second fraction when dividing",
        "Целая часть потеряна": "Lost the whole number part",
        "Ошибка при переводе дроби": "Slipped converting the fraction",
        "Мимо на одну целую": "Off by one whole",
        "Целая часть и остаток поменялись местами": "Swapped the whole number and the remainder",
        "Целые переведены в доли, а числитель не прибавлен": "Turned the wholes into parts but didn't add the numerator",
        "Целая часть не умножена на знаменатель": "Didn't multiply the whole number by the denominator",
        "Сокращено не до конца": "Didn't simplify all the way",
        "Ошибка в сокращении": "Slipped while simplifying",
        "Ошибка в знаке": "Wrong sign",
        "Мимо и знаком, и числом": "Wrong sign and wrong number",
        "Модули сложены, а надо вычесть — или наоборот": "Absolute values added instead of subtracted — or the other way round",
        "Двойной минус не замечен": "Double minus not noticed",
        "Минус в скобках не замечен": "Minus in the brackets not noticed",
        "Мимо на единицу": "Off by one",
        "Ошибка в таблице умножения": "Multiplication table slip",
        "В примере деление на ноль": "Missed a division by zero",
        "Запятая не на месте": "Decimal point in the wrong place",
        "Единицы верные, ошибка в десятках": "Ones are right, tens are off",
        "Десяток не перенесён": "Didn't carry the ten",
        "Десяток при вычитании не занят": "Didn't borrow a ten",
        "Числа поменялись местами": "Swapped the numbers",
        "Это одно из чисел примера": "Picked a number from the problem",
        "Сложение вместо умножения": "Added instead of multiplying",
        "Сложены или вычтены не те разряды": "Added or subtracted the wrong places",
        "Цифры вычтены наоборот: заём пропущен": "Subtracted the digits backwards: didn't borrow",
        "Перенос в соседний разряд потерян": "Didn't carry to the next place",
        "Другая ошибка": "Something else",
        "Перевёрнута первая дробь вместо второй": "Flipped the first fraction instead of the second",
        "Числители перемножены, знаменатели нет": "Multiplied numerators but not denominators",
        "Умножено, но не поделено на знаменатель": "Multiplied but forgot to divide by the denominator",
        "Найдена одна доля, но не умножена": "Found one part but didn't multiply",
        "Это остаток, а не сама доля": "Found the leftover instead of the part",
        "Мимо на одну долю": "Off by one part",
        "К общему знаменателю приведена только одна дробь": "Converted only one of the fractions",
        "знак": "sign",
        "знак и число": "sign and number",
        "модули": "absolute values",
        "двойной минус": "double minus",
        "минус в скобках": "minus in brackets",
        "мимо на 1": "off by one",
        "таблица": "table",
        "деление на 0": "divide by 0",
        "запятая": "decimal point",
        "числа местами": "swapped",
        "число из примера": "a given number",
        "сложение вместо ×": "added, not ×",
        "не те разряды": "wrong places",
        "вычтено наоборот": "subtracted backwards",
        "не сократил": "not simplified",
        "не до конца": "not all the way",
        "сокращение": "simplifying",
        "без деления": "no division",
        "знаменатели тоже": "denominators too",
        "не сокращено": "not reduced",
        "без переворота": "didn't flip",
        "перевод дроби": "converting",
        "мимо на целую": "off by a whole",
        "поменялись местами": "swapped",
        "без числителя": "no numerator",
        "без умножения": "no multiplying",
        "без целой части": "lost whole part",
        "без знаменателей": "no denominators",
        "лишнее приведение": "extra conversion",
        "другое действие": "wrong operation",
        "одна доля": "one part",
        "остаток": "leftover",
        "мимо на долю": "off by a part",
        "приведена одна": "converted one",
        "не та дробь": "wrong fraction",
        "ошибка": "mistake",
        "мимо на десяток": "off by ten",
        "Раздел закрыт": "Section locked",
        "Этот раздел пока закрыт. Его открывает репетитор.": "This section is closed for now. Your tutor opens it.",
        "В этом разделе тебе открыто: %1. Остальное открывает репетитор.": "In this section you have: %1. Your tutor opens the rest.",
        "весь раздел": "the whole section",
        "открыт полностью": "fully open",
        "Эту звезду репетитор ещё не открыл": "Your tutor hasn't opened this star yet",
        "%1★ откроет репетитор": "%1★ is opened by your tutor",
        "всё": "all",
        "<div class=\"menu-empty\">Загружаю…</div>": "<div class=\"menu-empty\">Loading…</div>",
        "<div class=\"menu-empty\">Ни одной ошибки за миссию.<br>Так держать!</div>": "<div class=\"menu-empty\">Not a single mistake this mission.<br>Keep it up!</div>",
        "<div class=\"menu-empty\">Пока мало данных.<br>Реши несколько примеров — здесь появится разбор по темам.</div>": "<div class=\"menu-empty\">Not enough data yet.<br>Solve a few problems and your topics will show up here.</div>",
        "<div class=\"menu-empty\">Пока пусто.<br>Реши несколько примеров — здесь появится карта.</div>": "<div class=\"menu-empty\">Nothing here yet.<br>Solve a few problems and the map will appear.</div>",
        "<div class=\"trend-empty\">Мало данных<br>для кривой</div>": "<div class=\"trend-empty\">Not enough data<br>for a chart</div>",
        "<span class=\"compound-question\"><span class=\"task-label\">Найди дробь от числа:</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">от %2</span></span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Find the fraction of a number:</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">of %2</span></span></span>",
        "<span class=\"compound-question\"><span class=\"task-label\">Сократи дробь:</span><span class=\"frac-row\">%1</span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Simplify the fraction:</span><span class=\"frac-row\">%1</span></span>",
        "Динамика за период": "How it changed",
        "Итоги за сегодня": "Today's totals",
        "Достижения за период": "Achievements in this range",
        "За этот период занятий не было.": "No sessions in this range.",
        "За один день сравнивать не с чем — здесь средние за этот день.": "One day has nothing to compare against — these are the averages for that day.",
        "Для сравнения половин периода данных пока мало — здесь показаны средние за весь период.": "Not enough data to compare the two halves — these are the averages for the whole range.",
        "Где именно ошибается": "Where exactly the mistakes are",
        "Ударный режим": "Streak",
        "За выбранный период: %1": "Over the chosen period: %1",
        "За всё время: %1": "All time: %1",
        "В среднем за день занятий: %1": "Average per day of practice: %1",
        "Сегодня: %1 из %2": "Today: %1 of %2",
        "Цель — %1 примеров в день": "The goal is %1 problems a day",
        "Верно %1 из %2 за период": "%1 of %2 correct over the period",
        "%1 на пример за период": "%1 per problem over the period",
        "Это примерно %1 в минуту": "That is about %1 a minute",
        "Ближайшая цель — %1 в теме %2: %3, сейчас %4": "Nearest goal — %1 in %2: %3, now %4",
        "%1 — решено %2": "%1 — %2 solved",
        "Пазлов": "Puzzles",
        "Те же ошибки, но разложенные по клеткам: раздел, действие, звезда.\n                    Отвечает на вопрос, которого не задать общему списку, — ошибается\n                    вразнобой или дыра в одном конкретном месте.": "The same mistakes, broken down by cell: section, operation, star. It answers what the list above cannot — whether the mistakes are scattered or there is a hole in one specific place.",
        "Две оговорки, без которых эти доли врут. Вид ошибки определяется по тому,\n                    какой из показанных вариантов нажали: если нужного неверного ответа на\n                    экране не было, ошибка и не запишется. Поэтому доли сравнимы внутри одного\n                    раздела, но не между разделами. И отдельно: большая доля «другой ошибки» —\n                    это обычно не дыра в знании, а спешка и случайные нажатия.": "Two caveats, without which these shares lie. A mistake is classified by which of the shown options was tapped: if the matching wrong answer was never on screen, the mistake is never recorded. So the shares are comparable within one section, but not between sections. Separately: a large share of «other mistake» usually means haste and random taps, not a gap in knowledge.",
        "ошибки": "mistakes",
        "ошибок": "mistakes",
        "Точность на общих темах": "Accuracy on shared topics",
        "Скорость на общих темах": "Speed on shared topics",
        "%1★ против %2★": "%1★ against %2★",
        "Во второй половине примеры стали сложнее: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "In the second half the problems got harder: %1 on average. So the comparison uses only the topics that appear in both halves.",
        "Во второй половине примеры стали проще: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "In the second half the problems got easier: %1 on average. So the comparison uses only the topics that appear in both halves.",
        "Во второй половине примеры стали сложнее: в среднем %1. Половины напрямую не сравниваются — это переход на новое, а не спад.": "In the second half the problems got harder: %1 on average. The two halves are not directly comparable — this is a move to something new, not a decline.",
        "Во второй половине примеры стали проще: в среднем %1. Половины напрямую не сравниваются.": "In the second half the problems got easier: %1 on average. The two halves are not directly comparable.",
        "точность": "accuracy",
        "скорость": "speed",
        "без переноса": "no carrying",
        "⚡ Скорость": "⚡ Speed",
        "сейчас %1": "now %1",
        "Взято: %1": "Earned: %1",
        "ниже взятой медали": "below your earned medal",
        "%1 ещё %2": "%1 %2 to go",
        "%1: закрыто полностью.": "%1: fully locked.",
        "📈 Новых медалей за темы: %1": "📈 New medals across topics: %1",
        "Каждые 180 дней занятия сворачиваются в карточку — подробности за те дни\n                        уже не хранятся, а итоги остаются навсегда.": "Every 180 days your sessions fold into a card — the daily details are dropped, but the totals stay forever.",
        "Строки — действия, столбцы — уровни сложности. Зелёный значит уверенно\n                    (85% верных и выше), жёлтый — есть над чем поработать, красный — тема\n                    только началась. Если решено меньше 25 примеров, в клетке стоит их число,\n                    а цвета нет: судить о точности по такой горстке рано. Пустая клетка:\n                    до неё ещё не дошли.": "Rows are operations, columns are difficulty levels. Green means solid (85% correct or better), yellow means there's work to do, red means the topic just started. If fewer than 25 problems have been solved, the cell shows their number and no color: it is too early to judge accuracy from a handful. An empty cell means you haven't gotten there yet.",
        "🧩 Текущий пазл": "🧩 Current puzzle",
        "🧩 Пазл собирается:": "🧩 Puzzle in progress:",
        "🧩 Пазл собран! Покажу в конце миссии.": "🧩 Puzzle complete! I'll show it at the end of the mission.",
        "🧩 пазлов:": "🧩 puzzles:",
        "🔵 Положительные": "🔵 Positive",
        "🟢 Положительные": "🟢 Positive",
        "🧮 Дроби": "🧮 Fractions",
        "Раздел": "Section",
        "Язык: Русский": "Language: English",
        "Профили на этом устройстве": "Profiles on this device",
        "Добавить профиль": "Add a profile",
        "Добавить по логину": "Add by username",
        "Профиль появится в списке на этом устройстве — переключаться можно будет без пароля.": "The profile shows up in the list on this device — you'll be able to switch without a password.",
        "Профилей пока нет.": "No profiles yet.",
        "<div class=\"menu-empty\">Профилей пока нет.</div>": "<div class=\"menu-empty\">No profiles yet.</div>",
        "Как показывать в списке": "How it shows in the list",
        "Сохранить": "Save",
        "Создать": "Create",
        "Применить": "Apply",
        "Логин — от 6 до 20 символов.": "Username must be 6 to 20 characters.",
        "6–20 символов, можно имя + число": "6–20 characters, a name plus a number works",
        "Пароль — минимум 8 символов.": "Password must be at least 8 characters.",
        "Пароль для «%1».": "Password for “%1”.",
        "Пароль изменён": "Password changed",
        "Не удалось сменить пароль.": "Couldn't change the password.",
        "Этот код уже занят, придумай другой.": "That username is taken — pick another one.",
        "Пропадёт всё: прогресс, пазл, коллекция, достижения и сам логин «%1». Восстановить будет нельзя.": "Everything goes: progress, puzzle, collection, achievements and the username “%1” itself. There's no getting it back.",
        "Ничего не изменилось.": "Nothing changed.",
        "Доступ обновлён: %1.": "Access updated: %1.",
        "Не удалось изменить «%1».": "Couldn't change “%1”.",
        "Такой набор режимов сервер не принял.": "The server didn't accept that set of modes.",
        "Этот раздел так не открывается.": "That section doesn't open this way.",
        "<1 мин": "<1 min",
        "🔊 <span>Звук включён</span>": "🔊 <span>Sound on</span>",
        "<span class=\"lang-toggle-flag\">🇷🇺</span> <span>Язык: Русский</span>": "<span class=\"lang-toggle-flag\">🇺🇸</span> <span>Language: English</span>",
        "отозван": "revoked",
        "Итоги за вчера": "Yesterday's totals",
        "В этот день занятий не было.": "No sessions that day.",
        "Введи логин.": "Enter your username.",
        "<span class=\"list-row-badge\">Сейчас</span>": "<span class=\"list-row-badge\">Now</span>",
        " и ": " and ",
        "Эта часть ещё не включена на сервере.": "This part is not switched on on the server yet.",
        "Не удалось прочитать доступ ученика.": "Couldn't load the student's access.",
        "Что открыто ученику": "What the student can open",
        "Ученик: %1. Меняется сразу, без кода.": "Student: %1. Changes apply at once, no code needed.",
        "Это не твой ученик.": "This is not your student.",
        "; и ещё %1": "; and %1 more",
        "%1 занятий не было.": "%1 there was no practice.",
        "%1 решено %2, %3% верных.": "%1: %2 solved, %3% correct.",
        "%1 — %2, решено %3, %4% верных.": "%1: %2, %3 solved, %4% correct.",
        "Последнюю неделю занятий не было.": "There was no practice in the last week.",
        "Открыта новая звезда: %1.": "New star unlocked: %1.",
        "Открыты новые звёзды: %1.": "New stars unlocked: %1.",
        "; и ещё в одной теме": "; and in one more topic",
        "Новые награды: %1.": "New awards: %1.",
        "Начали новое: %1.": "Started something new: %1.",
        "Во второй половине перешли на более сложные примеры — сравнивать с началом периода пока рано.": "In the second half the problems got harder, so it is too early to compare with the start of the period.",
        "Во второй половине примеры были проще, чем в начале периода.": "In the second half the problems were easier than at the start of the period.",
        "Во второй половине добавились более сложные примеры.": "Harder problems were added in the second half.",
        "Во второй половине примеры стали проще.": "The problems got easier in the second half.",
        "Ученик: %1": "Student: %1",
        "«Почти» (счёт верный, но ответ не сокращён): %1": "“Almost” (the working is right, but the answer isn't simplified): %1",
        "Пробный · ": "Trial · ",
        "Это проверка: ничего не открыто и не записано. У ученика здесь был бы такой же результат.": "This is a check: nothing was unlocked or saved. A student would get the same result here.",
        "За всё время": "Over all time",
        "За неделю": "Over the past week",
        "За месяц": "Over the past month",
        "За три месяца": "Over the past three months",
        "За полгода": "Over the past six months",
        "Сообщение скопировано.": "Message copied.",
        "Родителям": "For parents",
        "Не удалось загрузить данные ученика.": "Couldn't load the student's data.",
        "Комментарий для родителей": "Note for parents",
        "Идёт первой строкой сообщения — здесь имя, обращение и всё личное. Цифры ниже подставятся сами.": "It goes at the top of the message: the name, the greeting and anything personal. The numbers below are filled in automatically.",
        "Например: Здравствуйте! Маша уверенно считает в уме до 20, дроби беру помедленнее.": "For example: Hello! Masha is confident with mental math up to 20, we're taking fractions more slowly.",
        " <span class=\"arrow %1\">%2%3 с</span>": " <span class=\"arrow %1\">%2%3 s</span>",
        "<div class=\"report-empty\">За этот период данных по темам пока мало.</div>": "<div class=\"report-empty\">Not enough topic data for this period yet.</div>",
        "<div class=\"report-empty\">В этот период новых достижений не было.</div>": "<div class=\"report-empty\">No new achievements in this period.</div>",
        "%1%2": "%1%2",
        "<div class=\"menu-empty\">Пока нет учеников.<br>Добавь первого кнопкой ниже.</div>": "<div class=\"menu-empty\">No students yet.<br>Add the first one with the button below.</div>",
        " Проверь, занимается ли и доходит ли прогресс.": " Check that they are practicing and that their progress is coming through.",
        "⚠️ на связи ещё не было ни разу": "⚠️ has never synced yet",
        "📄 Без папки": "📄 No folder",
        "Папка ученика": "Student's folder",
        "Название папки": "Folder name",
        "например: 5 класс": "for example: 5th grade",
        "Пустое поле — убрать из папки.": "Leave it empty to take the student out of the folder.",
        "Не удалось загрузить статистику ученика.": "Couldn't load the student's statistics.",
        "Новый ученик": "New student",
        "Логин и пароль нужно будет передать ученику — под ними он войдёт со своего устройства.": "You'll need to give the username and password to the student, to sign in on their own device.",
        "Логин ученика": "Student's username",
        "Добавлять учеников может только репетитор.": "Only a tutor can add students.",
        "Не удалось создать ученика.": "Couldn't create the student.",
        "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">Код и пароль ученика — передай их, чтобы он вошёл</div>": "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">The student's username and password: pass them on so they can sign in</div>",
        "Не удалось создать ученика. Проверь интернет.": "Couldn't create the student. Check your internet connection.",
        "Пароль для ученика «%1». Старый перестанет работать сразу.": "Password for the student “%1”. The old one stops working at once.",
        "Ученик: %1\nНовый пароль: %2\n\nПередай его — старый больше не работает,": "Student: %1\nNew password: %2\n\nPass it on: the old one no longer works,",
        "\nа устройства, где он уже был введён, попросят войти заново.": "\nand devices where it was already entered will ask to sign in again.",
        "Удалить ученика?": "Delete the student?",
        "Ученик «%1» пропадёт насовсем — весь прогресс и сам логин, без возможности восстановить.": "The student “%1” will be gone for good: all progress and the username itself, with no way to restore them.",
        "Не удалось удалить ученика.": "Couldn't delete the student.",
        "Ученик «%1» удалён.": "The student “%1” was deleted.",
        "Выйти на других устройствах?": "Sign out on other devices?",
        "На всех остальных устройствах попросят войти заново — прогресс там останется на месте. Здесь ты продолжишь работать как ни в чём не бывало.": "All other devices will ask to sign in again; the progress there stays where it is. Here you carry on as if nothing happened.",
        "Выйти везде": "Sign out everywhere",
        "Не удалось связаться с сервером. Проверь интернет.": "Couldn't reach the server. Check your internet connection.",
        "Сначала войди заново — на этом устройстве нет действующего входа.": "Sign in again first: this device has no active sign-in.",
        "Не удалось закрыть входы. Попробуй ещё раз.": "Couldn't sign out the other devices. Try again.",
        "Других входов и не было.": "There were no other sign-ins.",
        "Это не файл копии: не разобрать.": "This isn't a backup file: it can't be read.",
        "Это не файл копии: нет списка профилей.": "This isn't a backup file: there is no list of profiles.",
        "Копия другого формата (%1), эта версия читает %2.": "The backup is in a different format (%1); this version reads %2.",
        "В копии нет ни одного профиля с данными.": "The backup has no profile with any data.",
        "Восстановить из копии": "Restore from backup",
        "Вставь сюда содержимое файла копии целиком.": "Paste the whole content of the backup file here.",
        "Копия": "Backup",
        "Тот самый текст, который выдаёт «Выгрузить прогресс»": "The text that “Export progress” gives you",
        "Разобрать": "Read it",
        "Твой профиль": "Your profile",
        "Ни один профиль из копии не найден: ни твой, ни ученики.": "None of the profiles in the backup were found: neither yours nor your students'.",
        "%1: сейчас %2 верных → станет %3": "%1: %2 correct now → will be %3",
        "Не найдены и тронуты не будут: %1.": "Not found and won't be touched: %1.",
        "Заменить прогресс?": "Replace the progress?",
        "Прогресс будет заменён содержимым копии. Отменить это нельзя.": "The progress will be replaced with the content of the backup. This can't be undone.",
        "Заменить": "Replace",
        "Восстанавливаю…": "Restoring…",
        "Восстановлено не всё": "Not everything was restored",
        "Получилось: %1. Не получилось: %2.": "Restored: %1. Failed: %2.",
        "Проверь интернет и попробуй ещё раз — уже восстановленное повторной попыткой не испортится.": "Check your internet connection and try again: what was already restored won't be harmed by another attempt.",
        "Восстановлено профилей: %1. Приложение сейчас перезапустится.": "Profiles restored: %1. The app will restart now.",
        "Собираю данные…": "Collecting the data…",
        "Не получилось": "That didn't work",
        "Не удалось собрать копию. Проверь интернет и попробуй ещё раз.": "Couldn't put the backup together. Check your internet connection and try again.",
        " До сервера достучаться не удалось, учеников в копии нет — проверь интернет и сделай копию ещё раз.": " The server couldn't be reached, so the backup has no students: check your internet connection and make the backup again.",
        " Не удалось получить ещё %1 — попробуй позже.": " %1 more couldn't be fetched; try again later.",
        "Резервная копия": "Backup",
        "Текст выделен — скопируй его сам.": "The text is selected: copy it yourself.",
        "Скачать файл": "Download the file",
        "Скачать не вышло — скопируй текст.": "The download didn't work: copy the text instead.",
        "сложение": "addition",
        "вычитание": "subtraction",
        "умножение": "multiplication",
        "деление": "division",
        "сокращение дробей": "simplifying fractions",
        "перевод дробей": "converting fractions",
        "дробь от числа": "fraction of a number",
        "положительных чисел": "of positive numbers",
        "отрицательных чисел": "of negative numbers",
        "десятичных дробей": "of decimals",
        "дробей": "of fractions",
        "бронза": "bronze",
        "серебро": "silver",
        "золото": "gold",
        "алмаз": "diamond",
        "легенда": "legend",
        "по скорости": "for speed",
        "по точности": "for accuracy",
        "по количеству": "for problems solved",
        "%1 пример": "%1 problem",
        "%1 примеров": "%1 problems",
        "%1 занятие": "%1 day of practice",
        "%1 занятий": "%1 days of practice",
        "Последние %1 неделю занятий не было.": "There was no practice in the last %1 week.",
        "Последние %1 недель занятий не было.": "There was no practice in the last %1 weeks.",
        "; и ещё в %1 теме": "; and in %1 more topic",
        "; и ещё в %1 темах": "; and in %1 more topics",
        "За %1 день": "Over the past %1 day",
        "За %1 дней": "Over the past %1 days",
        "%1 ученик не выходит на связь больше недели.": "%1 student hasn't synced for more than a week.",
        "%1 учеников не выходят на связь больше недели.": "%1 students haven't synced for more than a week.",
        "⚠️ молчит %1 день": "⚠️ silent for %1 day",
        "⚠️ молчит %1 дней": "⚠️ silent for %1 days",
        "⏳ не было %1 день": "⏳ away for %1 day",
        "⏳ не было %1 дней": "⏳ away for %1 days",
        "%1 ученик": "%1 student",
        "%1 учеников": "%1 students",
        "Закрыт %1 вход.": "%1 sign-in closed.",
        "Закрыто %1 входов.": "%1 sign-ins closed.",
        "В копии %1 профиль.": "The backup has %1 profile.",
        "В копии %1 профилей.": "The backup has %1 profiles.",
        "📄 Отчёт": "📄 Report",
        "Для родителей": "For parents",
        "Мои ученики": "My students",
        "Добавить ученика": "Add a student",
        "Вход на устройствах": "Sign-ins on devices",
        "Каждый вход с нового устройства или из нового окна живёт 90 дней и остаётся действующим ключом от аккаунта. Если какое-то устройство больше не твоё — закрой на нём вход.": "Each sign-in from a new device or a new window lasts 90 days and stays a working key to the account. If a device is no longer yours, close the sign-in on it.",
        "Выйти на других устройствах": "Sign out on other devices",
        "Копия прогресса — твоего и всех учеников. Сервер один, и если с ним что-то случится, взять данные будет больше неоткуда. Сохраняй копию хотя бы иногда.": "A copy of the progress: yours and all your students'. There is only one server, and if something happens to it, there is nowhere else to get the data. Save a copy at least now and then.",
        "Выгрузить прогресс": "Export progress",
        "🎓 Пробный экзамен": "🎓 Trial exam",
        "🎓 Пробный экзамен на %1★": "🎓 Trial exam on %1★",
        "Или пройди экзамен на %1★ по действию «%2»: %3 примеров по %4 секунд, нужно %5 верных. Сдашь — звезда откроется сразу, вместе со всеми, что ниже.": "Or take the %1★ exam on %2: %3 problems, %4 seconds each, %5 right answers needed. Pass it and the star opens right away, along with every star below it.",
        "Пройти экзамен на %1★": "Take the %1★ exam",
        "%1 — экзамен не сдан, %2": "%1 — exam not passed, %2",
        "Верных: %1 · нужно %2 из %3": "Correct: %1 · you need %2 of %3",
        "✓ Верно": "✓ Right",
        "✗ Неверно. Правильный ответ: %1": "✗ Wrong. The right answer: %1",
        "⏱ Время вышло. Правильный ответ: %1": "⏱ Time’s up. The right answer: %1",
        "Где были ошибки": "Where the mistakes were",
        "%1 · верно: %2 · время вышло": "%1 · right: %2 · time ran out",
        "%1 · верно: %2 · твой ответ: %3": "%1 · right: %2 · your answer: %3",
        "Верных: %1 из %2": "Correct: %1 of %2",
        "🎓 Пробный: %1★ сдана": "🎓 Trial: %1★ passed",
        "🎓 Пробный: %1★ не сдана": "🎓 Trial: %1★ not passed",
        "Экзамен на %1★ сдан, но записать результат не вышло. Пройди экзамен ещё раз, когда будет связь.": "The %1★ exam is passed, but saving the result did not work. Take the exam again when there is a connection.",
        "🔓 %1★ открыта!": "🔓 %1★ is open!",
        "%1 — экзамен сдан. Звёзды до %2★ открыты: проходи их, когда захочешь, ради пазлов и задач.": "%1 — exam passed. Every star up to %2★ is open: play them whenever you like, for the puzzles and the problems.",
        "%1, а нужно %2. Потренируйся на %3★ и пересдай завтра.": "%1, but you need %2. Practice on %3★ and retake it tomorrow.",
        "Комментарий": "Note",
        "Комментарий: имя, обращение, всё личное": "Note: name, greeting, anything personal",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">Смотреть</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"К уроку\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Отчёт родителям\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"Что открыто\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Папка\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Сменить пароль\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Отпустить\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Удалить\">🗑️</button>\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">View</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"For the lesson\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Report for parents\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"What is open\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Folder\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Change password\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Release\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Delete\">🗑️</button>\n                ",
        "Только положительные, сложение и вычитание. Три класса не пересекаются\n                        и в сумме дают всю клетку. «Через сотню» — подмножество, а не четвёртый\n                        класс, поэтому его строка считается отдельно. Клетки, где ответов меньше\n                        двадцати, показаны приглушённо: считать по ним рано.": "Positive numbers only, addition and subtraction. The three classes don't overlap and together cover the whole cell. “Through a hundred” is a subset, not a fourth class, so its row is counted separately. Cells with fewer than twenty answers are dimmed: it is too early to judge them.",
        "✓ Прогресс сохранён": "✓ Progress saved",
        "Сохраняю…": "Saving…",
        "☁️ Нет связи — сохранится позже": "☁️ No connection — it will be saved later",
        "⚠️ Войди заново — пока прогресс сохраняется только на этом устройстве": "⚠️ Sign in again — for now your progress is saved only on this device",
        "👁 Показать": "👁 Show",
        "🙈 Спрятать": "🙈 Hide",
        "📚 Ученик · репетитор %1": "📚 Student · tutor %1",
        "Логин скопирован.": "Username copied.",
        "Открыть нескольким": "Open for several",
        "Пока нет учеников.": "No students yet.",
        "Кому открыть": "Who gets it",
        "Отметь учеников. Что открыть — на следующем шаге.": "Check the students. What to open comes next.",
        "Дальше": "Next",
        "Отметь хотя бы одного ученика.": "Check at least one student.",
        "Все ученики · %1": "All students · %1",
        "Что открыть": "What to open",
        "Отмеченное откроется %1 ученику и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "What you check will open for %1 student and be added to what is already open. Nothing can be closed here.",
        "Отмеченное откроется %1 ученикам и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "What you check will open for %1 students and be added to what is already open. Nothing can be closed here.",
        "Открыть": "Open",
        "%1: ничего не отмечено.": "%1: nothing checked.",
        "Отметь, что открыть.": "Check what to open.",
        "Открываю": "Opening",
        "%1 из %2…": "%1 of %2…",
        "Открыто %1 ученику.": "Opened for %1 student.",
        "Открыто %1 ученикам.": "Opened for %1 students.",
        "У %1 ученика всё это уже было открыто.": "%1 student already had all of this open.",
        "У %1 учеников всё это уже было открыто.": "%1 students already had all of this open.",
        "Не тронуто, чтобы ничего не закрыть: там звёзды уже открыты в обход золота — %1.": "Left as it was so that nothing closes — stars there are already open without gold: %1.",
        "Уже открыто целиком, звёзды за золото, — в обход золота не добавлено: %1.": "Already fully open with stars earned by gold — nothing added without gold: %1.",
        "Поправить можно через ⭐ у ученика.": "You can adjust it with ⭐ next to the student.",
        "Не получилось: %1. Можно повторить — уже открытое не задвоится.": "Didn't work: %1. You can try again — what is already open won't be doubled.",
        "У меня есть код репетитора": "I have a code from my tutor",
        "Пригласить ученика": "Invite a student",
        "%1 минуту": "%1 minute",
        "%1 минут": "%1 minutes",
        "Слишком много неверных попыток. Попробуй через %1.": "Too many wrong attempts. Try again in %1.",
        "Неверный код или пароль. Следующая попытка — через %1.": "Wrong username or password. Next attempt in %1.",
        "Слишком много неверных кодов. Попробуй через %1.": "Too many wrong codes. Try again in %1.",
        "Такого кода нет или он уже не действует. Следующая попытка — через %1.": "This code doesn't exist or no longer works. Next attempt in %1.",
        "Такого кода нет или он уже не действует. Проверь буквы или попроси у репетитора новый.": "This code doesn't exist or no longer works. Check the letters or ask your tutor for a new one.",
        "Этот аккаунт уже привязан к репетитору.": "This account is already linked to a tutor.",
        "Не получилось. Попробуй ещё раз.": "That didn't work. Try again.",
        "Приглашать учеников может только репетитор.": "Only a tutor can invite students.",
        "Неиспользованных приглашений уже тридцать. Подожди, пока часть из них истечёт.": "There are already thirty unused invitations. Wait until some of them expire.",
        "Не удалось создать приглашение.": "Couldn't create the invitation.",
        "Код приглашения. Действует 7 дней и только один раз. Ученик вводит его у себя: Профиль → «У меня есть код репетитора». Весь его прогресс сохранится.": "Invitation code. Valid for 7 days and only once. The student enters it on their side: Profile → “I have a code from my tutor”. All their progress is kept.",
        "📋 Скопировать код": "📋 Copy the code",
        "Код скопирован.": "Code copied.",
        "Код приглашения": "Invitation code",
        "Код репетитора": "Tutor's code",
        "Введи код, который дал тебе репетитор. Весь твой прогресс сохранится.": "Enter the code your tutor gave you. All your progress will be kept.",
        "Введи код.": "Enter the code.",
        "Репетитор: %1": "Tutor: %1",
        "Привязать к репетитору?": "Link to a tutor?",
        "Репетитор будет видеть твой прогресс, открывать новые разделы и сможет сбросить пароль, если ты его забудешь. Весь прогресс сохранится. Отвязать аккаунт может только репетитор.": "Your tutor will see your progress, open new sections and be able to reset your password if you forget it. All your progress is kept. Only the tutor can unlink the account.",
        "Привязать": "Link",
        "Готово! Твой репетитор — %1.": "Done! Your tutor is %1.",
        "Готово! Аккаунт привязан к репетитору.": "Done! The account is linked to your tutor.",
        "Отпустить ученика?": "Release the student?",
        "«%1» станет самостоятельным аккаунтом. Прогресс и открытые разделы останутся у него, а из твоего списка он пропадёт, и пароль ему ты сбросить уже не сможешь. Вернуть — только новым приглашением.": "“%1” becomes an independent account. Progress and open sections stay with it, but it disappears from your list and you can no longer reset its password. To bring it back, send a new invitation.",
        "Отпустить": "Release",
        "Не удалось отпустить ученика.": "Couldn't release the student.",
        "«%1» теперь занимается самостоятельно.": "“%1” now practices on their own.",
        "Старый пароль не подошёл. Следующая попытка — через %1.": "The old password didn't match. Next attempt in %1.",
        "Неверный пароль — профиль не тронут. Следующая попытка — через %1.": "Wrong password — the profile is untouched. Next attempt in %1.",
        "Аккаунт ученика удаляет репетитор.": "A student's account is deleted by the tutor.",
        "🔁 Повтори ошибки": "🔁 Retry mistakes",
        "%1 пример ждёт": "%1 problem waiting",
        "%1 примеров ждут": "%1 problems waiting",
        "В копилке нет ошибок — повторять нечего.": "The mistake bank is empty — nothing to retry.",
        "🔁 %1 из %2": "🔁 %1 of %2",
        "В копилке %1 ошибка": "%1 mistake in the bank",
        "В копилке %1 ошибок": "%1 mistakes in the bank",
        "Реши каждую ошибку верно в": "Solve each mistake right on",
        "2 разных дня": "2 different days",
        "— и она уйдёт из копилки.": "— and it leaves the bank.",
        "уйдут сегодня, если решить верно": "leave today if solved right",
        "новые — нужно 2 дня": "new — need 2 days",
        "сегодня уже засчитаны — повтори завтра": "already counted today — retry tomorrow",
        "Показать ошибки ▾": "Show mistakes ▾",
        "Скрыть ▴": "Hide ▴",
        "сегодня уйдёт": "leaves today",
        "нужно 2 дня": "needs 2 days",
        "повтори завтра": "retry tomorrow",
        "Реши верно — и ошибка уйдёт из копилки": "Solve it right — and the mistake leaves the bank",
        "Первый день: реши верно сегодня, второй — завтра": "Day one: solve it right today, day two — tomorrow",
        "Сегодня эта ошибка уже засчитана — завтра ещё раз": "This mistake already counts today — once more tomorrow",
        "Похож на твою ошибку %1. ": "Similar to your mistake %1. ",
        "✅ Ушли из копилки": "✅ Left the bank",
        "●○ Первый день есть — повтори завтра": "●○ Day one done — retry tomorrow",
        "○○ Снова ошибка — дни считаются заново": "○○ Wrong again — the days start over",
        "Каждую ошибку реши верно в 2 разных дня — и она уйдёт из копилки.": "Solve each mistake right on 2 different days — and it leaves the bank.",
        "В копилке ошибок": "In the mistake bank",
        "пример ждёт повтора": "problem waiting for a retry",
        "примеров ждут повтора": "problems waiting for a retry",
        "Копилка ошибок пуста": "The mistake bank is empty",
        "все ошибки выучены": "all mistakes learned",
        "📚 Домашнее задание": "📚 Homework",
        "домашнее задание": "homework",
        "Выполнено!": "Done!",
        "без срока": "no deadline",
        "⏰ срок был %1": "⏰ was due %1",
        "⏰ срок — сегодня": "⏰ due today",
        "срок — завтра": "due tomorrow",
        "до %1": "due %1",
        "сделано": "done",
        "к завтра": "by tomorrow",
        "через 3 дня": "in 3 days",
        "через неделю": "in a week",
        "Действие": "Operation",
        "Звезда": "Star",
        "Сколько верных ответов": "How many correct answers",
        "Срок": "Deadline",
        "или своё число": "or your own number",
        "%1 верный ответ": "%1 correct answer",
        "%1 верных ответов": "%1 correct answers",
        "Засчитываются верные ответы в этой клетке без подсказок — с той минуты, как задание выдано. Если звезда у ученика закрыта, она откроется.": "Correct answers in this cell without hints count, from the moment the homework is set. If the star is locked for the student, it will be unlocked.",
        "Задано %1 ученику.": "Set for %1 student.",
        "Задано %1 ученикам.": "Set for %1 students.",
        "Звезда открыта: %1.": "Star unlocked: %1.",
        "Не задано — уже тридцать заданий: %1.": "Not set — already thirty homework tasks: %1.",
        "Не задано — больше не твои ученики: %1.": "Not set — no longer your students: %1.",
        "Кому задать": "Who gets it",
        "Отметь учеников или папку целиком. Что задать — на следующем шаге.": "Check students or a whole folder. What to set comes next.",
        "Что задать": "What to set",
        "Задание получит %1 ученик.": "%1 student will get it.",
        "Задание получат %1 ученика.": "%1 students will get it.",
        "Задание получат %1 учеников.": "%1 students will get it.",
        "Задать": "Set",
        "Сколько верных ответов — от 1 до 500.": "Number of correct answers — from 1 to 500.",
        "Задавать домашние может только репетитор.": "Only a tutor can set homework.",
        "Срок не подошёл — выбери другой.": "That deadline doesn't work — pick another one.",
        "Не удалось задать.": "Couldn't set the homework.",
        "Задание выдано": "Homework set",
        "✅ выполнено": "✅ done",
        "Не удалось загрузить задания.": "Couldn't load homework.",
        "📚 Домашние задания": "📚 Homework",
        "Домашние задания": "Homework",
        "Сделанное обновляется, когда ученик выходит на связь.": "Progress updates when the student goes online.",
        "Пока ничего не задано.": "Nothing set yet.",
        "➕ Задать": "➕ Set homework",
        "Снять": "Remove",
        "Снять задание?": "Remove the homework?",
        "«%2» больше не будет у %1 ученика. Решённое останется в его статистике.": "%1 student will no longer have “%2”. What was solved stays in the stats.",
        "«%2» больше не будет у %1 учеников. Решённое останется в их статистике.": "%1 students will no longer have “%2”. What was solved stays in their stats.",
        "Не удалось снять задание.": "Couldn't remove the homework.",
        "%1 — открыто до %2★": "%1 — unlocked up to %2★",
        "🧭 Кому нужна помощь": "🧭 Who needs help",
        "Смотрю, кто как занимается…": "Checking how everyone is doing…",
        "🧱 Застряли": "🧱 Stuck",
        "🚀 Готовы к новой звезде": "🚀 Ready for the next star",
        "🎓 Сдали экзамен": "🎓 Passed an exam",
        "⏰ Домашнее просрочено": "⏰ Homework overdue",
        "✅ Сделали домашнее": "✅ Homework done",
        "%1 — точность %2%, ошибок %3": "%1 — accuracy %2%, %3 mistakes",
        ", чаще всего: %1": ", most often: %1",
        "%1 — золото взято, можно на %2★": "%1 — gold earned, ready for %2★",
        "За неделю никто не застрял и ничего не ждёт — можно заниматься по плану.": "Nobody got stuck this week and nothing is waiting — carry on with the plan.",
        "нет решения": "no solution",
        "сократить %1": "simplify %1",
        "%1 от %2": "%1 of %2",
        "%1 = %2, ответ был %3": "%1 = %2, answered %3",
        "Подтянуть: %1 — точность %2% за две недели": "Strengthen: %1 — accuracy %2% over two weeks",
        "Продвинуть: %1 — до медали %2 ещё %3": "Move forward: %1 — %3 more to the %2 medal",
        "Новая звезда: %1 — золото взято, на %2★ ответов ещё нет": "New star: %1 — gold earned, no answers on %2★ yet",
        "🗒️ К уроку: %1": "🗒️ For the lesson: %1",
        "Занятий не было.": "No practice.",
        "Дней с занятиями: %1 из 7": "Days with practice: %1 of 7",
        "Верно %1, ошибок %2 — точность %3%": "%1 correct, %2 mistakes — accuracy %3%",
        "Время за игрой: %1": "Time playing: %1",
        "Частые ошибки за две недели": "Common mistakes over two weeks",
        "Ошибок не было.": "No mistakes.",
        "Что взять на уроке": "What to work on in the lesson",
        "Пока мало ответов, чтобы что-то советовать.": "Too few answers yet to suggest anything.",
        "Не задано.": "None set.",
        "Копилка ошибок": "Mistake bank",
        "Пусто — всё повторено.": "Empty — everything has been practiced.",
        "📚 Задать домашнее": "📚 Set homework",
        "%1 пример ждёт повтора": "%1 problem waiting for a retry",
        "%1 примеров ждут повтора": "%1 problems waiting for a retry",
        "Друзья": "Friends",
        "Друзья в приложении": "Friends in the app",
        "Не удалось узнать.": "Couldn’t load.",
        "Друзей пока нет.": "No friends yet.",
        "Имя — хотя бы две буквы.": "The name needs at least two letters.",
        "Имя — не длиннее 20 знаков.": "The name can be at most 20 characters long.",
        "В имени — только буквы, цифры, пробел и дефис.": "Only letters, digits, spaces and hyphens in the name.",
        "Слишком много цифр: телефон в имени писать нельзя.": "Too many digits: no phone numbers in the name.",
        "Не удалось загрузить друзей. Проверь интернет.": "Couldn’t load your friends. Check your internet connection.",
        "🔄 Попробовать ещё раз": "🔄 Try again",
        "Загружаю друзей…": "Loading friends…",
        "Друзья видят твои звёзды, медали, серию дней и собранные пазлы. Ошибки и точность не видит никто. Подружиться можно только по коду и только если согласны оба.": "Friends see your stars, medals, day streak and finished puzzles. Nobody sees your mistakes or accuracy. You can only become friends with a code, and only if both of you agree.",
        "🤝 Включить друзей": "🤝 Turn on friends",
        "Мой код дружбы": "My friend code",
        "📋 Скопировать": "📋 Copy",
        "🔄 Новый код": "🔄 New code",
        "Покажи код другу — пусть введёт его у себя. Давай код только тем, кого знаешь. Если код попал к чужим, нажми «Новый код» — старый перестанет работать.": "Show the code to a friend so they can enter it on their device. Only give your code to people you know. If strangers got it, tap “New code” and the old one will stop working.",
        "Друзья видят тебя как «%1»": "Friends see you as “%1”",
        "✏️ Изменить": "✏️ Change",
        "➕ Добавить друга": "➕ Add a friend",
        "Хотят дружить": "Want to be friends",
        "Принять": "Accept",
        "Отклонить": "Decline",
        "Ждут ответа": "Waiting for an answer",
        "Отменить": "Withdraw",
        "Друзья · %1": "Friends · %1",
        "Пока никого. Обменяйтесь кодами — и увидите успехи друг друга.": "Nobody yet. Swap codes and you’ll see each other’s progress.",
        "📊 Участвовать в сравнении": "📊 Take part in the comparison",
        "Сравниваем верные ответы за неделю и серию дней. Видят только друзья, которые тоже включили сравнение. Неделя начинается в понедельник.": "We compare correct answers this week and day streaks. Only friends who also turned on the comparison can see it. The week starts on Monday.",
        "Эта неделя": "This week",
        "Пока никто из друзей не включил сравнение.": "None of your friends has turned on the comparison yet.",
        "%1 (ты)": "%1 (you)",
        "Имя для друзей": "Name for friends",
        "Так тебя будут видеть друзья. Лучше только имя — без фамилии и телефона.": "This is how friends will see you. Best just a first name — no surname, no phone number.",
        "Имя": "Name",
        "Такое имя не подходит.": "This name won’t work.",
        "Новый код дружбы?": "New friend code?",
        "Старый код перестанет работать сразу. Друзья и запросы останутся.": "The old code will stop working right away. Your friends and requests stay.",
        "Сменить код": "Change code",
        "Готово: код новый, старый больше не работает.": "Done: new code, the old one no longer works.",
        "Такого кода нет. Следующая попытка — через %1.": "There’s no such code. Next try in %1.",
        "Такого кода нет. Проверь буквы и цифры.": "There’s no such code. Check the letters and digits.",
        "Это твой собственный код.": "That’s your own code.",
        "Друзей уже пятьдесят — больше нельзя.": "You already have fifty friends — that’s the limit.",
        "Двадцать запросов уже ждут ответа. Подожди, пока на них ответят.": "Twenty requests are already waiting for an answer. Wait until they’re answered.",
        "По этому коду сейчас нельзя подружиться — слишком много друзей и запросов.": "You can’t become friends with this code right now — too many friends and requests.",
        "Добавить друга": "Add a friend",
        "Введи код дружбы, который тебе показал друг.": "Enter the friend code your friend showed you.",
        "Код дружбы": "Friend code",
        "Позвать": "Send",
        "В коде шесть знаков.": "The code has six characters.",
        "Запрос отправлен. Когда %1 примет его, вы станете друзьями.": "Request sent. When %1 accepts it, you’ll be friends.",
        "Готово! %1 теперь в друзьях.": "Done! %1 is now among your friends.",
        "Этот запрос уже отправлен и ждёт ответа.": "This request has already been sent and is waiting for an answer.",
        "%1 уже в друзьях.": "%1 is already among your friends.",
        "Готово.": "Done.",
        "Этот запрос уже не действует.": "This request is no longer valid.",
        "🔥 Серия: %1 %2": "🔥 Streak: %1 %2",
        "🔥 Серии сейчас нет": "🔥 No streak right now",
        "⭐ Звёзд взято: %1": "⭐ Stars earned: %1",
        "Медали: %1": "Medals: %1",
        "Медалей пока нет.": "No medals yet.",
        "💎 Задач за мастерство: %1": "💎 Mastery problems: %1",
        "🏆 Коллекция: %1 из %2": "🏆 Collection: %1 of %2",
        "Пазлов пока нет.": "No puzzles yet.",
        "Удалить из друзей": "Remove from friends",
        "Удалить из друзей?": "Remove from friends?",
        "«%1» пропадёт из твоего списка, а ты — из списка друга. Сообщения об этом никто не получит.": "“%1” will disappear from your list, and you from theirs. Nobody gets a message about it.",
        "В имени нужна хотя бы одна буква.": "The name needs at least one letter."
    },
    challenges: {
        "integer+:add:1": {
            "diamond": {
                "task": "One apple was moved from the first basket to the second — and now both have the same number. How many more apples did the first basket have?",
                "answer": "Two",
                "why": "The apple left one basket and joined the other, so the gap closed by two at once: 5 and 3 became 4 and 4."
            },
            "legend": {
                "task": "Think of any number. Add 5, then another 5, then subtract 10. What do you get?",
                "answer": "The number you thought of",
                "why": "You added 10 and took 10 away — adding and subtracting canceled each other out, and the number came back."
            }
        },
        "integer+:add:2": {
            "diamond": {
                "task": "Two numbers add up to 20, and one is 4 bigger than the other. What are they?",
                "answer": "12 and 8",
                "why": "Take the gap away and 16 is left — two equal halves of 8. Give the gap back to the bigger one: 8 + 4 = 12."
            },
            "legend": {
                "task": "What is a fast way to add 68 + 27?",
                "answer": "95",
                "why": "Borrow two from the second number: 68 + 2 = 70, and 25 is left to add. Round numbers are easier — just don’t lose the two that moved."
            }
        },
        "integer+:add:3": {
            "diamond": {
                "task": "A house has five floors, with one flight of stairs between neighboring floors. How many flights from the first floor to the fifth?",
                "answer": "Four",
                "why": "There is always one flight fewer than floors: what you count are the gaps, not the floors themselves."
            },
            "legend": {
                "task": "Three numbers in a row add up to 33. What are they?",
                "answer": "10, 11 and 12",
                "why": "The middle number is a third of the sum: 33 ÷ 3 = 11. The neighbors sit on either side, and their extra and their shortfall cancel out."
            }
        },
        "integer+:add:4": {
            "diamond": {
                "task": "How can you tell the last digit of 37 + 48 without adding it all up?",
                "answer": "Add 7 and 8",
                "why": "Only the ones set the last digit: 7 + 8 = 15, so the answer ends in five. The tens have no effect on it at all."
            },
            "legend": {
                "task": "How many digits does it take to number a book from 1 to 20?",
                "answer": "31",
                "why": "From 1 to 9 there are nine pages and nine digits. From 10 to 20 there are eleven pages, and each already takes two digits — another 22. Together 9 + 22 = 31. Twenty pages, but more digits: the two-digit ones take two apiece."
            }
        },
        "integer+:add:5": {
            "diamond": {
                "task": "Add up every number from 1 to 100. What do you get?",
                "answer": "5050",
                "why": "Pairs from the ends always give the same: 1 + 100 = 101, 2 + 99 = 101. There are fifty such pairs, so 50 × 101 = 5050."
            },
            "legend": {
                "task": "Four people are in a room, and each shook hands with each other exactly once. How many handshakes were there?",
                "answer": "Six",
                "why": "The first shakes three hands, the second the remaining two, the third the last one: 3 + 2 + 1 = 6. Count pairs, not people."
            }
        },
        "integer+:sub:1": {
            "diamond": {
                "task": "A bowl had 10 candies. Some were eaten and 4 were left. Then candies were added and there were 10 again. How many were added?",
                "answer": "Six",
                "why": "Exactly as many as were eaten: to get back to the old number you have to add back what was taken away."
            },
            "legend": {
                "task": "3 was subtracted from a number, then 3 again — and 4 came out. What was the number at the start?",
                "answer": "10",
                "why": "Go backwards: 4 is left, put both threes back — 4 + 3 + 3 = 10. Running back always turns subtraction into addition."
            }
        },
        "integer+:sub:2": {
            "diamond": {
                "task": "A brother is 10 and a sister is 6. In 5 years, by how many years will the brother be older?",
                "answer": "By four",
                "why": "An age gap never changes: both grew five years older, so the gap stayed exactly as it was."
            },
            "legend": {
                "task": "What is a fast way to work out 63 − 29?",
                "answer": "34",
                "why": "Subtract 30 — that is easy: 63 − 30 = 33. That took away one too many, so give it back: 33 + 1 = 34."
            }
        },
        "integer+:sub:3": {
            "diamond": {
                "task": "A number was made 10 smaller, then 20 smaller — and 30 came out. What was it?",
                "answer": "60",
                "why": "Altogether 30 was taken away, so it was 30 + 30 = 60. Two subtractions in a row can be added into one."
            },
            "legend": {
                "task": "What is 100 − (40 − 10)?",
                "answer": "70",
                "why": "Brackets first: 40 − 10 = 30, and 100 − 30 = 70. Drop the brackets carelessly and you get 50 — subtracting a bracket subtracts everything inside it."
            }
        },
        "integer+:sub:4": {
            "diamond": {
                "task": "1 was subtracted from 100, then 2 from the result, then 3, then 4. What is left?",
                "answer": "90",
                "why": "Subtracting one after another is the same as subtracting the total: 1 + 2 + 3 + 4 = 10, and 100 − 10 = 90."
            },
            "legend": {
                "task": "A bus carried 20 people. At a stop 8 got off and 5 got on. At the next one 4 got off and 6 got on. How many stops were there?",
                "answer": "Two",
                "why": "While counting people, one forgets what was asked. All those eights, fives, fours and sixes have nothing to do with the answer — there are exactly as many stops as were named. Reading the question is worth doing before starting to count."
            }
        },
        "integer+:sub:5": {
            "diamond": {
                "task": "How do you work out 1000 − 387 quickly in your head?",
                "answer": "613",
                "why": "Subtract in parts: 1000 − 300 = 700, then − 80 = 620, then − 7 = 613. One place at a time is easier than all at once."
            },
            "legend": {
                "task": "How much is 100 − 99 + 98 − 97 + 96 − 95 + … + 2 − 1?",
                "answer": "50",
                "why": "Break it into pairs: 100 − 99 = 1, 98 − 97 = 1, and so on. There are exactly fifty pairs, each giving one."
            }
        },
        "integer+:mul:1": {
            "diamond": {
                "task": "How many legs do three cats and two birds have altogether?",
                "answer": "16",
                "why": "Cats have four each: 3 × 4 = 12. Birds have two each: 2 × 2 = 4. Together 16 — count them apart, different animals have different legs."
            },
            "legend": {
                "task": "A sheet of paper was folded in half three times. How many layers are there?",
                "answer": "Eight",
                "why": "One fold — two layers. A second — four. A third — eight. Each time it does not gain two, it doubles what is already there."
            }
        },
        "integer+:mul:2": {
            "diamond": {
                "task": "What is 2 × 17 × 5?",
                "answer": "170",
                "why": "Reorder the numbers: 2 × 5 = 10, and 10 × 17 is left. Looking for a handy pair beats counting in order."
            },
            "legend": {
                "task": "How much is 5 × 4 × 2 × 0 × 3?",
                "answer": "Zero",
                "why": "A single zero in the chain wipes everything out, however many big numbers stand beside it."
            }
        },
        "integer+:mul:3": {
            "diamond": {
                "task": "Five people each have two pockets, and each pocket holds three coins. How many coins are there in all?",
                "answer": "30",
                "why": "Pockets: 5 × 2 = 10, three in each: 10 × 3 = 30. Three numbers can be multiplied in any order."
            },
            "legend": {
                "task": "Which is bigger: 18 × 8 or 9 × 16?",
                "answer": "Equal",
                "why": "Both make 144. The first number was halved, the second was doubled — and they canceled each other out. Half of one times double the other always gives the same."
            }
        },
        "integer+:mul:4": {
            "diamond": {
                "task": "How much is 25 × 4? And 25 × 8?",
                "answer": "100 and 200",
                "why": "Four times 25 is exactly a hundred. Eight times is twice that, 200. The pair 25 and 4 is worth remembering: together they give 100."
            },
            "legend": {
                "task": "How do you multiply 18 by 5 quickly, without doing it on paper?",
                "answer": "90",
                "why": "Multiply by 10 and halve: 18 × 10 = 180, half of that is 90. Multiplying by 5 is always easier through ten."
            }
        },
        "integer+:mul:5": {
            "diamond": {
                "task": "How do you multiply 99 by 7 in your head?",
                "answer": "693",
                "why": "Treat 99 as a hundred minus one: 100 × 7 = 700. But that took one seven more than needed — subtract the extra seven: 700 − 7 = 693."
            },
            "legend": {
                "task": "How many zeros will there be at the end of 2 × 5 × 4 × 5 × 6?",
                "answer": "Two",
                "why": "The zeros at the end come from pairs: 2 × 5 = 10 — the first zero, 4 × 5 = 20 — the second. Check: 2 × 5 × 4 × 5 × 6 = 1200."
            }
        },
        "integer+:div:1": {
            "diamond": {
                "task": "A rope was cut into four pieces. How many cuts were made?",
                "answer": "Three",
                "why": "There is always one cut fewer than pieces: the last piece falls away with the same cut as the one before it."
            },
            "legend": {
                "task": "Which is bigger: 100 ÷ 4 or 100 ÷ 5?",
                "answer": "100 ÷ 4",
                "why": "Share a hundred candies among four — 25 each. Call a fifth one over, and each gets less, 20 candies. The same candies, more people: the bigger the number you divide by, the less each one gets."
            }
        },
        "integer+:div:2": {
            "diamond": {
                "task": "Twelve candies were shared equally among children, and each got three. How many children were there?",
                "answer": "Four",
                "why": "Division answers this question: how many threes fit into twelve? Four — so there were four children."
            },
            "legend": {
                "task": "Half of a number is 8. What is a quarter of it?",
                "answer": "Four",
                "why": "The number itself is 16, but you do not need it: a quarter is half of a half, so 8 ÷ 2 = 4."
            }
        },
        "integer+:div:3": {
            "diamond": {
                "task": "There are 20 apples in a basket. Half were given away, then half of what was left. How many apples remain?",
                "answer": "Five",
                "why": "After the first giving 10 were left, after the second half of ten. Each time the half is taken from what is there now."
            },
            "legend": {
                "task": "Six cats eat six fish in six minutes. How many minutes will six cats need to eat twelve fish?",
                "answer": "Twelve",
                "why": "Six cats and six fish — so each got one, and eats it in six minutes. Give each a second fish: that takes six more. There could be a hundred cats — as long as each has a fish of its own, the time is counted for one cat."
            }
        },
        "integer+:div:4": {
            "diamond": {
                "task": "420 ÷ 70 = 6. And how much is 42 ÷ 7?",
                "answer": "Six as well",
                "why": "Both numbers were made ten times smaller — and how many times seven fits into forty-two did not change from that. With round numbers you can cross off a zero from each and count the small ones."
            },
            "legend": {
                "task": "A number was divided by 5 and gave 5. What comes out if the same number is divided by 25?",
                "answer": "One",
                "why": "If dividing by 5 gave 5, the number itself is 25. And 25 divided by 25 goes once — that is one."
            }
        },
        "integer+:div:5": {
            "diamond": {
                "task": "Candies were shared evenly among some children, 8 each. Twice as many candies arrive, the same children. How many does each get now?",
                "answer": "16 each",
                "why": "The same children, twice as many candies — so each one gets twice as much: 16 each."
            },
            "legend": {
                "task": "How do you divide 300 by 25 quickly?",
                "answer": "Twelve",
                "why": "25 fits into a hundred four times. Into three hundred — three times as often: 4 × 3 = 12."
            }
        },
        "integer-:add:1": {
            "diamond": {
                "task": "A lift went up 5 floors from floor −3, then down 4. Which floor is it on now?",
                "answer": "Floor −2",
                "why": "Up one floor at a time: −3 → −2 → −1 → 0 → 1 → 2. Five steps, and the lift is on the second floor. Now down, one at a time: 2 → 1 → 0 → −1 → −2. Four steps, and it is underground again. Zero was passed twice and nothing stopped either time: it is a floor like all the others."
            },
            "legend": {
                "task": "A move in a game took away 6 points, leaving −2 points. How many points were there before the move?",
                "answer": "4 points",
                "why": "Going back means going up: −2 → −1 → 0 → 1 → 2 → 3 → 4. Six steps, and we are at the start. To find where it all began, take the step the other way."
            }
        },
        "integer-:add:2": {
            "diamond": {
                "task": "It was 8 degrees above zero, and overnight it got 15 degrees colder. What does the thermometer read in the morning?",
                "answer": "−7 degrees",
                "why": "Eight down is zero, and there are still seven left to fall. Zero is not a wall: the count goes straight through it, only now into the minus. Hence −7, which in words is «seven degrees of frost»."
            },
            "legend": {
                "task": "An account is at −8 dollars. How much has to be paid in to reach 8 dollars?",
                "answer": "16 dollars",
                "why": "Eight will not do — it only clears the debt, leaving zero in the account. The paying happens twice over: eight dollars to clear the debt and eight more to build something up. Sixteen in all."
            }
        },
        "integer-:add:3": {
            "diamond": {
                "task": "A craft was under water at a depth of 11 meters and rose 10 meters. Did it surface?",
                "answer": "No, a meter short",
                "why": "A depth of 11 meters is the mark −11. Ten meters up, and it reads −1: one meter to the surface. The answer is tiny because the numbers are nearly equal. And it stayed under water because eleven is bigger than ten."
            },
            "legend": {
                "task": "A thermometer reads −30 degrees and gets 7 degrees warmer every hour. Will it ever read exactly zero?",
                "answer": "No, it jumps over",
                "why": "After an hour −23, after two −16, then −9, then −2 — and then straight to +5. Two degrees short of zero, and the step is always seven. Equal steps land exactly on zero only when the distance divides by the step, and thirty does not divide by seven."
            }
        },
        "integer-:add:4": {
            "diamond": {
                "task": "How can 24 + (−19) be written more briefly, without brackets?",
                "answer": "24 − 19",
                "why": "Adding −19 means going down nineteen. And going down nineteen is exactly what subtracting nineteen does. A plus and a minus standing side by side always collapse into one minus."
            },
            "legend": {
                "task": "What can be added to any number and leave it unchanged?",
                "answer": "Zero",
                "why": "Adding zero means not moving at all. Any other number is bound to pull left or right, and matching the original is then impossible. Zero is the only one that can do this."
            }
        },
        "integer-:add:5": {
            "diamond": {
                "task": "−97 + 95 and −95 + 97. Which of the two ends up below zero?",
                "answer": "The first one",
                "why": "In the first one the biggest number is 97, and it carries the minus. So the answer carries the minus too: −2. In the second the biggest is also 97, but without the minus, and the answer is 2. Look at which of the two numbers has the minus: if it is the bigger one, the answer goes down."
            },
            "legend": {
                "task": "A game starts from zero. Each move either takes away 7 points or gives 3. After how many moves is the score back to zero?",
                "answer": "After 10 moves",
                "why": "What was taken away has to match what was given. Sevens and threes first level out at twenty-one: 7 × 3 = 21 and 3 × 7 = 21. That means three moves down and seven up, ten in all. Fewer will not do."
            }
        },
        "integer-:sub:1": {
            "diamond": {
                "task": "Anya is at −4 dollars and Boris at 4 dollars. Both spend 6 dollars. How far apart are their accounts now?",
                "answer": "By 8 dollars",
                "why": "Anya is now at −10 dollars, Boris at −2. The gap was eight dollars and stayed eight. Both moved down by the same number of steps, and that leaves the distance between them untouched."
            },
            "legend": {
                "task": "Kostya is 6 years older than Olya. By how many years is Olya older than Kostya?",
                "answer": "By −6 years",
                "why": "Olya is not older — she is six years younger. To answer the question «by how much older» all the same, a minus is put in front of the six. Swap who is compared with whom, and the sign flips over."
            }
        },
        "integer-:sub:2": {
            "diamond": {
                "task": "A gull flies 5 meters up, and a diver is 13 meters below it. Where is the diver?",
                "answer": "−8 meters",
                "why": "Five meters down from the gull is the surface of the water, with eight meters still to go. Zero here is neither the bottom nor a wall: below it the count continues in the same meters, only with a minus."
            },
            "legend": {
                "task": "A thermometer read −5 degrees in the morning and −12 degrees in the evening. Did it get warmer or colder?",
                "answer": "Colder by 7 degrees",
                "why": "It feels like «warmer»: twelve is more than five, after all. But on a thermometer the lower the number, the colder it is. From −5 to −12 is seven steps down — so it got seven degrees colder."
            }
        },
        "integer-:sub:3": {
            "diamond": {
                "task": "Petya had −6 points. He won 14 points, then lost 20. How many has he now?",
                "answer": "−12 points",
                "why": "First up 14: six steps to zero and eight more above it — that makes 8. Then down 20: eight steps to zero and twelve more below it — that makes −12. Zero was crossed twice, and both times the score simply carried on."
            },
            "legend": {
                "task": "A miner was at the −13 meter mark and went down another 14 meters. Which mark is he at now?",
                "answer": "−27 meters",
                "why": "Both moves go down, so the meters add up: 13 and 14 make 27, all of them underground. Zero plays no part here — it was never crossed, so the sign stays and only the number grows."
            }
        },
        "integer-:sub:4": {
            "diamond": {
                "task": "By how much does 20 − (−5) differ from 20 − 5?",
                "answer": "By 10",
                "why": "The first gives 25, the second 15. It looks as though they should differ by five, but the minus in front of the bracket turns the sign around: the five is not taken away but added, so the gap comes out twice as wide."
            },
            "legend": {
                "task": "−8 − (−3) and −8 + 3 always give the same answer. Why does that happen?",
                "answer": "Two minuses make a plus",
                "why": "Writing off a debt makes you richer by exactly that debt. The minus of the operation and the minus of the number cancel each other, and adding is what is left. Both give −5."
            }
        },
        "integer-:sub:5": {
            "diamond": {
                "task": "Without working it out exactly: is −94 − (−86) around −180 or around −8?",
                "answer": "Around −8",
                "why": "Two minuses side by side collapse into a plus, giving −94 + 86. The numbers are nearly equal and nearly cancel out, so the answer is tiny. Around −180 would happen if they added up, but here they take from each other."
            },
            "legend": {
                "task": "Three accounts hold −71, −30 and 62 dollars. What is the biggest gap between any two of them?",
                "answer": "133 dollars",
                "why": "The furthest apart are the richest and the deepest in debt: from −71 to 62 is exactly 133 dollars. The biggest debt turns out to be the most useful one — subtracting it means adding."
            }
        },
        "integer-:mul:1": {
            "diamond": {
                "task": "It gets 5 degrees colder every hour. Right now it is exactly zero. What will the thermometer read in 4 hours?",
                "answer": "−20 degrees",
                "why": "Five degrees down, taken four times, is exactly what multiplying means: 5 × 4 = 20, and all twenty go below zero. When the same thing repeats many times the direction stays and the size grows."
            },
            "legend": {
                "task": "A game has a button that turns the score into its opposite — it multiplies the score by −1. The account shows a debt of 500 points. What happens after the press?",
                "answer": "500 points",
                "why": "−1 has two parts, and each does its own job. The one leaves the number as it is: five hundred stays five hundred. And the minus carries it to the other side of zero — a debt becomes a store."
            }
        },
        "integer-:mul:2": {
            "diamond": {
                "task": "−4 × 8 gives a minus. What is enough to change so that it comes out a plus?",
                "answer": "Any single sign",
                "why": "There is one minus now, so the answer carries one too. It is enough to remove it or add a second — that gives either no minuses or two, and both cases come out a plus. What matters is how many, not where."
            },
            "legend": {
                "task": "A lift goes down 3 floors at a time. Where does it end up after 4 trips from floor 6?",
                "answer": "On floor −6",
                "why": "Four trips of three floors is 3 × 4 = 12 floors down. From the sixth, twelve down: six to the ground and six more below it. Zero in between is not a stop, just another floor along the way."
            }
        },
        "integer-:mul:3": {
            "diamond": {
                "task": "A number was multiplied by itself. Can the result come out below zero?",
                "answer": "No, the signs match",
                "why": "The numbers here are the same, so their signs are the same too: either two pluses or two minuses. That makes zero minuses or two, and an even number of them always gives a plus."
            },
            "legend": {
                "task": "−7 × 8 = −56. What are 7 × (−8) and −7 × (−8)?",
                "answer": "−56 and 56",
                "why": "All three work out the same thing — seven eights. There is nothing to count again, only the minuses to look at: one gives −56, two give 56. The table is learned once, the sign is added separately."
            }
        },
        "integer-:mul:4": {
            "diamond": {
                "task": "3 × 9 = 27. What is −3 × 90?",
                "answer": "−270",
                "why": "Ninety is nine with a zero on the end, so the answer will have a zero on the end too: 270. There is one minus in the example, so the answer carries a minus. Working it out and putting the sign on are two separate jobs, and neither gets in the way of the other."
            },
            "legend": {
                "task": "A diver goes down 6 meters every minute and is now at the −42 meter mark. Which mark was he at 3 minutes ago?",
                "answer": "−24 meters",
                "why": "In three minutes he covered 3 × 6 = 18 meters downwards. So earlier he was eighteen meters higher: −42 + 18 = −24. Look at what came out: a step back in time along a downward path lifts you up. That is minus times minus."
            }
        },
        "integer-:mul:5": {
            "diamond": {
                "task": "Three numbers were multiplied and the result came out below zero. How many of them were below zero?",
                "answer": "One or three",
                "why": "Every minus flips the answer, so all that matters is whether their count is even. An odd count leaves the minus, an even one removes it. Out of three, the odd counts are one and three."
            },
            "legend": {
                "task": "Three different numbers, all below zero, were multiplied and gave −8. What are they?",
                "answer": "−1, −2 and −4",
                "why": "Three minuses give a minus, so the sign works out, and eight only has to be split into three different pieces. Only one set fits: one, two and four. Twos would repeat, and eight would need the one twice."
            }
        },
        "integer-:div:1": {
            "diamond": {
                "task": "Over 4 hours it got 20 degrees colder, the same amount each hour. How much did the thermometer change per hour?",
                "answer": "By −5 degrees",
                "why": "Twenty degrees downwards were split into four equal parts: 20 ÷ 4 = 5, and every part goes down. Dividing breaks up the size, while the direction of each piece stays the same as the whole."
            },
            "legend": {
                "task": "What is the difference between −35 ÷ 1 and −35 ÷ 0?",
                "answer": "The second has none",
                "why": "Dividing by one leaves the number as it is: −35. Dividing by zero asks for a number that multiplied by zero gives −35, and there is none — zero times anything is zero."
            }
        },
        "integer-:div:2": {
            "diamond": {
                "task": "−21 ÷ 7 comes out whole. What about 7 ÷ (−21)?",
                "answer": "Not whole",
                "why": "Twenty-one divides by seven, but seven does not divide by twenty-one. In division the numbers cannot swap places: the sign is the same for both, but only one comes out whole."
            },
            "legend": {
                "task": "What number has to be divided by −6 to give −6?",
                "answer": "36",
                "why": "It is tempting to say «thirty-six with a minus», but two minuses would give a plus. Exactly one minus is needed, and the six already has it, so the first number stays without one."
            }
        },
        "integer-:div:3": {
            "diamond": {
                "task": "−56 ÷ 8 = −7. What is −56 ÷ (−7)?",
                "answer": "8",
                "why": "The seven and the eight simply swapped roles — it is the same trio of numbers. The answer becomes eight, and the two minuses give a plus, so it carries no sign."
            },
            "legend": {
                "task": "A debt of 48 dollars was split evenly between 6 people. What did each account become?",
                "answer": "−8 dollars",
                "why": "What is being split is a debt, not money, so a debt is what each one gets: −48 ÷ 6 = −8. The sign passes into the answer whole — six people flip nothing, they only break things up."
            }
        },
        "integer-:div:4": {
            "diamond": {
                "task": "−320 was divided by some number and gave −80. What was it divided by?",
                "answer": "By 4",
                "why": "The minus is already on the first number and it stayed in the answer — so the second flipped nothing and had no minus. Had it been −4, two minuses would give a plus and the answer would be 80."
            },
            "legend": {
                "task": "A cable runs down into the water with marks every 7 meters. Which mark is closest to the −50 meter mark?",
                "answer": "−49 meters",
                "why": "The marks sit at −7, −14 and onwards with the same step. Forty-nine is the last one before fifty, and the next, −56, is further away again. Below zero the multiples run just as they do above."
            }
        },
        "integer-:div:5": {
            "diamond": {
                "task": "540 ÷ (−30) gave −18. How can this answer be checked in one step?",
                "answer": "Multiply by −30",
                "why": "Dividing and multiplying undo each other, so the answer times what you divided by must give the starting number. The two minuses cancel and 540 comes out — it fits. Such a check catches both a wrong sign and a wrong count."
            },
            "legend": {
                "task": "A debt of 960 dollars is split between people. There are more than one but fewer than ten. What is the largest debt one person can end up with?",
                "answer": "−480 dollars",
                "why": "The fewer the people, the more each one gets, and the fewest is two. A debt stays a debt: 960 between two is 480 of minus each. One person was ruled out — they would simply take the whole debt."
            }
        },
        "decimal+:add:1": {
            "diamond": {
                "task": "What is 0.5 + 0.5?",
                "answer": "1",
                "why": "Five tenths and five more tenths make ten tenths, that is, one whole. The answer \"0.10\" is a common trap: it comes out when the digits after the point are added as if they were separate numbers."
            },
            "legend": {
                "task": "The leaf is 1 meter away. A snail crawled 0.3 meters, rested, and crawled another 0.4 meters. How far does it still have to go?",
                "answer": "0.3 meters",
                "why": "0.3 + 0.4 = 0.7 — seven tenths of a meter. Three tenths are still missing to make a whole meter: 0.7 + 0.3 = 1. What is left is exactly as much as the snail crawled the first time."
            }
        },
        "decimal+:add:2": {
            "diamond": {
                "task": "The number 1.9 was increased by 0.1, and then by 0.1 again. What is the result?",
                "answer": "2.1",
                "why": "1.9 + 0.1 = 2: nine tenths and one tenth make a whole. One more tenth, and it comes to 2.1. The answer \"1.11\" is a trap: it comes from counting 9 + 1 = 10 right after the point."
            },
            "legend": {
                "task": "Three judges gave a gymnast 9.6, 9.8 and 9.6 points. How many points is that altogether?",
                "answer": "29 points",
                "why": "Each score is short of 10: by 0.4, 0.2 and 0.4 — exactly 1 altogether. So the total is one less than 10 + 10 + 10: 30 − 1 = 29. Counting what is missing up to a round number is faster than adding everything in a row."
            }
        },
        "decimal+:add:3": {
            "diamond": {
                "task": "Which digit is missing in 0._7 + 0.26 = 0.63?",
                "answer": "3",
                "why": "Hundredths: 7 + 6 = 13, so write 3, and one tenth moves over to the tenths. Tenths: the missing digit, the 2 and the carried one make 6 together, so a three is missing. Check: 0.37 + 0.26 = 0.63."
            },
            "legend": {
                "task": "What must be added to 0.75 to make 0.8?",
                "answer": "0.05",
                "why": "Add a zero: 0.8 = 0.80. From 75 hundredths to 80 hundredths, 5 hundredths are missing. The number 0.75 only looks bigger than 0.8: after the point you compare place by place, not the digits as one big number."
            }
        },
        "decimal+:add:4": {
            "diamond": {
                "task": "What do you get if you add 3, 0.3 and 0.03?",
                "answer": "3.33",
                "why": "Each number sits in its own place: 3 in the ones, 0.3 in the tenths, 0.03 in the hundredths. The digits simply fall into place. If one of the numbers is written under the wrong place, you get 3.6 or 0.36 — the wrong places were added."
            },
            "legend": {
                "task": "A sunflower grew 0.15 meters in one week and another 0.2 meters the next. How many centimeters did it grow in the two weeks?",
                "answer": "35 centimeters",
                "why": "Add a zero: 0.15 + 0.20 = 0.35 meters. A meter has a hundred centimeters, so hundredths of a meter are exactly centimeters: 0.35 meters is 35 centimeters. The answer \"0.17\" means the wrong places were added."
            }
        },
        "decimal+:add:5": {
            "diamond": {
                "task": "How can you quickly add 2.75 + 3.5 + 1.25 + 0.5?",
                "answer": "8",
                "why": "First take the pairs that make wholes: 2.75 + 1.25 = 4 and 3.5 + 0.5 = 4. Together that is 8. You can add in any order — choose the one where round numbers come out."
            },
            "legend": {
                "task": "Two numbers add up to exactly 10. One of them is 6.37. What is the other?",
                "answer": "3.63",
                "why": "Make the ones and the tenths up to 9, and the last digit up to 10: 6 + 3 = 9, 3 + 6 = 9, 7 + 3 = 10. The extra ten from the last digit is carried on and turns the nines into a round 10. Check: 6.37 + 3.63 = 10."
            }
        },
        "decimal+:sub:1": {
            "diamond": {
                "task": "What is 3.7 − 3?",
                "answer": "0.7",
                "why": "The 3 is ones, so it is taken from the ones: 3 − 3 = 0, while the seven tenths stay. The answer 3.4 is a trap: the three was taken from the tenths, that is, from the wrong place."
            },
            "legend": {
                "task": "In the morning the thermometer showed 4.5 degrees above zero, and in the evening 1.5. By how many degrees did it get colder?",
                "answer": "By 3 degrees",
                "why": "Both numbers have five tenths after the point — they cancel out in the subtraction, and what is left is the difference of the ones: 4 − 1 = 3. When the parts after the point are the same, there is no need to work them out."
            }
        },
        "decimal+:sub:2": {
            "diamond": {
                "task": "Someone worked out that 5.2 − 3.8 = 2.6. What is it really?",
                "answer": "1.4",
                "why": "You can’t take 8 tenths from 2 tenths, so borrow one whole, which is 10 tenths: 12 − 8 = 4. That leaves 4 wholes, and 4 − 3 = 1. So it is 1.4. The answer 2.6 comes from subtracting the wrong way round: 8 − 2."
            },
            "legend": {
                "task": "A runner ran 100 meters in 12.3 seconds, and a rival was 0.7 seconds faster. How many seconds did the rival take?",
                "answer": "11.6 seconds",
                "why": "Faster means less time, so 0.7 is not added but subtracted: 12.3 − 0.7. Take away 0.3 to get exactly 12, then 0.4 more — that makes 11.6."
            }
        },
        "decimal+:sub:3": {
            "diamond": {
                "task": "What is 0.6 − 0.06?",
                "answer": "0.54",
                "why": "The sixes stand in different places: in 0.6 it is six tenths, in 0.06 six hundredths. Add a zero: 0.60 − 0.06 = 0.54. The answer \"0\" is a trap: a six was taken from a six without noticing that they stand in different places."
            },
            "legend": {
                "task": "A high jumper cleared 1.85 meters, and the world record is 2.45 meters. How far short of the record was the jump?",
                "answer": "0.6 meters",
                "why": "Count up from the smaller number: from 1.85 to 2 is 0.15, from 2 to 2.45 another 0.45. Together that is 0.6 meters. Counting through a round number is easier in your head than subtracting place by place."
            }
        },
        "decimal+:sub:4": {
            "diamond": {
                "task": "How much bigger is 0.50 than 0.5?",
                "answer": "Not at all",
                "why": "A zero at the end after the point changes nothing: 0.50 is fifty hundredths, 0.5 is five tenths, and that is the same thing. That is why a zero can be added whenever the places need to line up."
            },
            "legend": {
                "task": "How many times must 0.25 be subtracted from 1 to get zero?",
                "answer": "4 times",
                "why": "1 − 0.25 = 0.75, then 0.5, then 0.25 and finally 0 — four times. That is division in disguise: one whole holds four quarters, 1 ÷ 0.25 = 4."
            }
        },
        "decimal+:sub:5": {
            "diamond": {
                "task": "Without working it out exactly, say: is 8.03 − 2.97 more than 5 or less?",
                "answer": "More",
                "why": "8.03 is a little more than 8, and 2.97 a little less than 3. A bit more minus a bit less — the difference comes out bigger than 8 − 3 = 5. The exact answer is 5.06."
            },
            "legend": {
                "task": "1 − 0.9 = 0.1 and 1 − 0.99 = 0.01. What is 1 − 0.999?",
                "answer": "0.001",
                "why": "Each new nine brings the number ten times closer to one: a tenth is missing, then a hundredth, then a thousandth. The answer has as many places after the point as there are nines, and the last of them is a one."
            }
        },
        "decimal+:mul:1": {
            "diamond": {
                "task": "What is 0.3 × 0.3?",
                "answer": "0.09",
                "why": "3 × 3 = 9, and the answer has as many places after the point as both numbers together: 1 + 1 = 2. That gives 0.09 — nine hundredths. The answer 0.9 is a trap: a tenth of three tenths is already hundredths."
            },
            "legend": {
                "task": "Which is bigger: 8 × 0.9 or just 8?",
                "answer": "Just 8",
                "why": "Multiplying by 0.9 means taking nine tenths of eight, and that is less than the whole eight: 7.2. Multiplying makes a number bigger only when you multiply by a number bigger than one."
            }
        },
        "decimal+:mul:2": {
            "diamond": {
                "task": "What is 0.07 × 100?",
                "answer": "7",
                "why": "Multiplying by 100 means moving the point two places to the right: 0.07 → 0.7 → 7. The point takes as many steps as a hundred has zeros."
            },
            "legend": {
                "task": "A little turtle crawls 0.3 meters a second. How many meters will it crawl in 20 seconds?",
                "answer": "6 meters",
                "why": "In 10 seconds it covers ten times as much as in one: 3 meters. In 20 seconds, twice that: 6 meters. Multiplying by 20 is easy in two steps: by 10 and by 2."
            }
        },
        "decimal+:mul:3": {
            "diamond": {
                "task": "Which number must be multiplied by 0.1 to get 7?",
                "answer": "70",
                "why": "Multiplying by 0.1 means taking a tenth, that is, making it ten times smaller. For a tenth to be 7, the number itself must be ten times bigger: 70."
            },
            "legend": {
                "task": "How can you quickly multiply 46 by 0.5?",
                "answer": "23",
                "why": "0.5 is a half. Multiplying by 0.5 means taking half: 46 ÷ 2 = 23. That is faster than multiplying and then hunting for the right place for the point."
            }
        },
        "decimal+:mul:4": {
            "diamond": {
                "task": "23 × 14 = 322. What is 2.3 × 1.4?",
                "answer": "3.22",
                "why": "The digits are the same, so the digits of the answer are the same too — 322. All that is left is the point: each number has one place after it, so the answer has two. No need to work it all out again."
            },
            "legend": {
                "task": "What is 1.1 × 1.1?",
                "answer": "1.21",
                "why": "1.1 × 1.1 is the whole 1.1 plus one tenth of 1.1: 1.1 + 0.11 = 1.21. The answer 1.2 is a trap: that is what you get by adding 0.1 instead of a tenth of 1.1."
            }
        },
        "decimal+:mul:5": {
            "diamond": {
                "task": "Light travels about 300,000 kilometers a second. How many kilometers does it travel in 0.01 seconds?",
                "answer": "3,000 kilometers",
                "why": "Multiplying by 0.01 is the same as dividing by 100: 300,000 ÷ 100 = 3,000. In a hundredth of a second, light covers as much as a passenger plane does in more than three hours."
            },
            "legend": {
                "task": "Which number multiplied by itself gives 0.49?",
                "answer": "0.7",
                "why": "7 × 7 = 49. When a number is multiplied by itself, the places after the point double. 0.49 has two of them, so the number we want has one: 0.7. Check: 0.7 × 0.7 = 0.49."
            }
        },
        "decimal+:div:1": {
            "diamond": {
                "task": "What is 0.6 ÷ 3?",
                "answer": "0.2",
                "why": "Six tenths divided by 3 is two tenths, just like 6 ÷ 3 = 2, only in tenths. The answer 2 is a trap: the point got lost, and the answer cannot be bigger than 0.6."
            },
            "legend": {
                "task": "A board 1.2 meters long was sawn into 4 equal pieces. How long is each piece?",
                "answer": "0.3 meters",
                "why": "1.2 meters is 12 tenths of a meter. 12 ÷ 4 = 3, so each piece is 3 tenths, that is, 0.3 meters. Tenths are counted just like whole numbers."
            }
        },
        "decimal+:div:2": {
            "diamond": {
                "task": "Three chocolate bars were shared equally among four people. How much of a bar did each one get?",
                "answer": "0.75 of a bar",
                "why": "Each bar is split into four parts, and everyone gets one part of every bar — three quarters. 3 ÷ 4 = 0.75: less than one bar, but more than half."
            },
            "legend": {
                "task": "How many minutes are there in 90 seconds?",
                "answer": "1.5 minutes",
                "why": "A minute has 60 seconds: 90 ÷ 60 = 1.5. One and a half minutes is one minute and another half, 30 seconds. The answer \"1.30\" is a trap: seconds are not hundredths of a minute — a minute has sixty of them, not a hundred."
            }
        },
        "decimal+:div:3": {
            "diamond": {
                "task": "How many times bigger is 1 than 0.01?",
                "answer": "100 times",
                "why": "0.01 is one hundredth: one whole holds a hundred such parts. Each step of the point means ten times, and here there are two steps: 10 × 10 = 100."
            },
            "legend": {
                "task": "For 4 servings of pancakes you need 0.6 kilograms of flour. How much flour does one serving need?",
                "answer": "0.15 kilograms",
                "why": "Six tenths will not divide by four exactly — switch to hundredths: 0.6 = 0.60, which is 60 hundredths. 60 ÷ 4 = 15, so it is 0.15 kilograms. When it does not divide, add a zero and keep dividing."
            }
        },
        "decimal+:div:4": {
            "diamond": {
                "task": "What is 6.06 ÷ 6?",
                "answer": "1.01",
                "why": "Divide place by place: 6 ones ÷ 6 = 1, 0 tenths ÷ 6 = 0, 6 hundredths ÷ 6 = 1. That gives 1.01. The answer 1.1 is a trap: the zero in the tenths got lost, and it is what holds the one in the hundredths place."
            },
            "legend": {
                "task": "Bows are made from a ribbon 2 meters long, and each bow needs 0.3 meters. How many bows can be made?",
                "answer": "6 bows",
                "why": "2 ÷ 0.3 is the same as 20 ÷ 3: six bows use up 1.8 meters, and 0.2 meters is left — not enough for a seventh. So the answer is 6, not 6.7 and not 7: a bow has to be whole."
            }
        },
        "decimal+:div:5": {
            "diamond": {
                "task": "What is 1 ÷ 8?",
                "answer": "0.125",
                "why": "Dividing by 8 means halving three times: 1 → 0.5 → 0.25 → 0.125. Each time the five at the end is halved and adds one more place after the point."
            },
            "legend": {
                "task": "Which is bigger: 0.3 ÷ 0.6 or 0.6 ÷ 0.3?",
                "answer": "0.6 ÷ 0.3",
                "why": "0.6 ÷ 0.3 = 2: three tenths fit into six tenths twice. And 0.3 ÷ 0.6 = 0.5: three tenths are only half of six. Swap the numbers, and the answer flips over: 2 and 0.5."
            }
        },
        "fraction+:add:1": {
            "diamond": {
                "task": "Three friends each ate 1/3 of a pie. How much of the pie is left?",
                "answer": "Nothing",
                "why": "1/3 + 1/3 + 1/3 = 3/3. The pie was cut into three parts and all three were eaten — and three thirds make the whole pie."
            },
            "legend": {
                "task": "Two pizzas were each cut into 8 slices. 5/8 of the first was eaten and 7/8 of the second. How many pizzas were eaten?",
                "answer": "One and a half pizzas",
                "why": "5/8 + 7/8 = 12/8. Eight eighths make a whole pizza, and another 4/8 is a half. Neither pizza was finished, yet together more than a whole one was eaten."
            }
        },
        "fraction+:add:2": {
            "diamond": {
                "task": "A runner is running around a circle. He has run 3/10 of a lap, then another 2/10. Where is he now?",
                "answer": "Opposite the start",
                "why": "3/10 + 2/10 = 5/10, and five tenths is a half. Half a lap from the start is the farthest point, right on the other side of the circle."
            },
            "legend": {
                "task": "Which two equal fractions add up to 1/3?",
                "answer": "1/6 and 1/6",
                "why": "Cut a third in half and you get two sixths: 1/3 = 2/6. So 1/6 + 1/6 = 2/6 = 1/3. Half of a third is a sixth."
            }
        },
        "fraction+:add:3": {
            "diamond": {
                "task": "On the first day a traveler covered half the way, on the second a quarter, on the third an eighth. What part of the way is left?",
                "answer": "1/8 of the way",
                "why": "1/2 + 1/4 + 1/8 = 4/8 + 2/8 + 1/8 = 7/8. What is left is 1/8 — exactly as much as on the third day. It always works like this: if each day covers half of the day before, what is left equals the last day."
            },
            "legend": {
                "task": "One pipe fills a pool in 3 hours, another in 6 hours. In how many hours will they fill it together?",
                "answer": "In 2 hours",
                "why": "In one hour the first pipe fills 1/3 of the pool, the second 1/6. Together: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Half a pool in an hour means the whole pool in two hours. The answer is under three hours, as it should be: the two pipes together are faster than the faster one alone."
            }
        },
        "fraction+:add:4": {
            "diamond": {
                "task": "They say that in one day a cat slept for half the day and played for another 2/3 of the day. Can that be true?",
                "answer": "No, that is over a day",
                "why": "1/2 + 2/3 = 3/6 + 4/6 = 7/6 — more than 6/6, a whole day. And more than a day will not fit into one day."
            },
            "legend": {
                "task": "1/3 + 1/4 = 7/12 and 1/4 + 1/5 = 9/20. How can you tell straight away what 1/5 + 1/6 is?",
                "answer": "11/30",
                "why": "The numerator is the sum of the denominators: 3 + 4 = 7, 4 + 5 = 9. The denominator is the same two multiplied: 3 × 4 = 12, 4 × 5 = 20. So 1/5 + 1/6 = 11/30. It is no coincidence: 1/5 = 6/30, 1/6 = 5/30, and each fraction takes the other’s denominator as its numerator."
            }
        },
        "fraction+:add:5": {
            "diamond": {
                "task": "A drawing class lasted 3/4 of an hour, and a modelling class 1/6 of an hour. How many minutes did both classes last?",
                "answer": "55 minutes",
                "why": "Minutes make it easier: an hour has 60 minutes, 3/4 of an hour is 45 minutes, 1/6 of an hour is 10 minutes, 55 in all. With fractions it is the same: 3/4 + 1/6 = 9/12 + 2/12 = 11/12 of an hour, and 11/12 of 60 is 55. Minutes are a ready-made common denominator here."
            },
            "legend": {
                "task": "What is 1/2 + 1/6 + 1/12 + 1/20?",
                "answer": "4/5",
                "why": "Add them one at a time: 1/2 + 1/6 = 2/3, then 2/3 + 1/12 = 3/4, then 3/4 + 1/20 = 4/5. Each time the numerator is one less than the denominator: 1/2, 2/3, 3/4, 4/5 — and the next step can be guessed without counting."
            }
        },
        "fraction+:sub:1": {
            "diamond": {
                "task": "There were two identical chocolate bars. 1/5 of one of them was eaten. How many bars are left?",
                "answer": "1 4/5 bars",
                "why": "Nobody touched the second bar — it is whole. Of the first, 5/5 − 1/5 = 4/5 is left. Together: one whole and another 4/5. Working in fifths gives the same, 10/5 − 1/5 = 9/5, but by eye is quicker."
            },
            "legend": {
                "task": "A beetle is climbing a stem 1 meter tall. By day it climbs 3/5 of a meter, by night it slides down 1/5 of a meter. On which day does it reach the top?",
                "answer": "On the second day",
                "why": "Over a day and a night the beetle rises 3/5 − 1/5 = 2/5 of a meter, so it seems a meter will take two and a half days. But after the first night it is at 2/5, and on the second day it climbs another 3/5: 2/5 + 3/5 = 5/5 — that is the top. There is no last night of sliding: it is already up there."
            }
        },
        "fraction+:sub:2": {
            "diamond": {
                "task": "In an hourglass, 8/10 of the sand is at the top. The hourglass is turned over. What part of the sand is at the top now?",
                "answer": "1/5 of the sand",
                "why": "Once it is turned over, the top holds the sand that was at the bottom. And at the bottom there was 10/10 − 8/10 = 2/10, which is 1/5. Those 8/10 are now at the bottom."
            },
            "legend": {
                "task": "There are only two mugs: one holds 5/8 of a liter, the other 3/8 of a liter. How can you pour exactly 1/4 of a liter?",
                "answer": "Fill 5/8, pour off 3/8",
                "why": "Fill the 5/8-liter mug and pour from it into the 3/8-liter mug until that one is full. The first will hold 5/8 − 3/8 = 2/8 of a liter, and 2/8 is 1/4."
            }
        },
        "fraction+:sub:3": {
            "diamond": {
                "task": "One board is 2 3/4 meters long, another 2 1/2 meters. How much longer is the first?",
                "answer": "By 1/4 of a meter",
                "why": "Both boards have the same whole meters, 2 each, and they vanish when you subtract. What is left is 3/4 − 1/2 = 3/4 − 2/4 = 1/4 of a meter. Turning the boards into quarters (11/4 − 10/4) works too, but equal wholes are easier left alone."
            },
            "legend": {
                "task": "A train 1/3 of a kilometer long goes through a tunnel 5/6 of a kilometer long. How many kilometers does it travel while entirely inside the tunnel?",
                "answer": "1/2 of a kilometer",
                "why": "The train is entirely inside from the moment its tail enters until its front starts to come out. The tail enters when the front has already gone 1/3 of a kilometer into the tunnel, and the front comes out after covering all 5/6. Between those moments: 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2 of a kilometer."
            }
        },
        "fraction+:sub:4": {
            "diamond": {
                "task": "A garden was shared out: 1/4 to Anya, 1/5 to Boris, and all the rest to Mom. Whose plot is the biggest?",
                "answer": "Mom’s",
                "why": "Anya and Boris together: 1/4 + 1/5 = 5/20 + 4/20 = 9/20. Mom is left with 20/20 − 9/20 = 11/20 — more than both children together, and even more than half the garden. \"The rest\" often turns out to be the biggest piece."
            },
            "legend": {
                "task": "Which fraction is closer to a whole: 7/8 or 8/9?",
                "answer": "8/9",
                "why": "Each is one part short of a whole: 7/8 is short by an eighth, 8/9 by a ninth. A ninth is smaller than an eighth, so 8/9 is closer to 1. This works for any fractions whose numerator is one less than the denominator: the bigger the denominator, the closer the fraction is to a whole."
            }
        },
        "fraction+:sub:5": {
            "diamond": {
                "task": "Anya ate 1/6 of a cake and Boris 1/8 — one slice fewer. All the slices are the same. How many slices were in the cake?",
                "answer": "24 slices",
                "why": "1/6 − 1/8 = 4/24 − 3/24 = 1/24 of the cake — and that is one slice. So the cake had 24 slices: Anya ate 4, Boris 3."
            },
            "legend": {
                "task": "Which fraction lies exactly halfway between 2/3 and 3/4?",
                "answer": "17/24",
                "why": "In twelfths they are 8/12 and 9/12 — neighbors, with no whole twelfth between them. So cut finer, into twenty-fourths: 16/24 and 18/24, and in the middle is 17/24. Subtraction gives the same: 3/4 − 2/3 = 1/12, half of that is 1/24, and 2/3 + 1/24 = 17/24."
            }
        },
        "fraction+:mul:1": {
            "diamond": {
                "task": "Two thirds of the children at a camp can swim, and two thirds of those can also dive. Can more than half the children dive?",
                "answer": "No, only 4/9",
                "why": "Divers are 2/3 of 2/3: 2/3 × 2/3 = 4/9. And that is less than half: half is 9/18, while 4/9 = 8/18. \"Two thirds of two thirds\" sounds like a lot, but each share is taken from an already smaller part."
            },
            "legend": {
                "task": "A price went up by half, then went down by half. What part of the old price is it now?",
                "answer": "3/4",
                "why": "Up by half — it became 3/2 of the old price. Down by half of the new, bigger price: 3/2 × 1/2 = 3/4. The two halves are different: the second is taken from a bigger number, so the drop is bigger than the rise. For example, 100 → 150 → 75."
            }
        },
        "fraction+:mul:2": {
            "diamond": {
                "task": "A painter paints 4/5 of a fence in an hour. Will he manage the whole fence in 1 1/4 hours?",
                "answer": "Yes, just in time",
                "why": "1 1/4 hours is 5/4 of an hour. In that time the painter paints 4/5 × 5/4 = 20/20 = 1, exactly the whole fence. 4/5 and 5/4 are the same fraction flipped over, and multiplied together they always make 1."
            },
            "legend": {
                "task": "What is 3/5 × 5/7 × 7/9?",
                "answer": "1/3",
                "why": "No need to multiply all the way to 105/315. The 5 on top cancels with the 5 below, the 7 with the 7. What is left is 3/9 = 1/3."
            }
        },
        "fraction+:mul:3": {
            "diamond": {
                "task": "Double the fraction 5/8 without touching the 5. What do you get?",
                "answer": "5/4",
                "why": "A fraction can be doubled in two ways: double the numerator — 10/8, or halve the denominator — 5/4. It is the same number: quarters are twice as big as eighths, so 5 quarters are the same as 10 eighths."
            },
            "legend": {
                "task": "A recipe is for 6 people and uses 3/4 of a cup of sugar. How much sugar is needed for 4 guests?",
                "answer": "1/2 of a cup",
                "why": "4 guests out of 6 is 4/6 = 2/3 of the recipe, so the sugar needed is 2/3 of 3/4: 3/4 × 2/3 = 6/12 = 1/2 of a cup. Or go through one person: 3/4 of a cup for six is 1/8 each, and for four it is 4/8 = 1/2."
            }
        },
        "fraction+:mul:4": {
            "diamond": {
                "task": "A brick weighs 2 1/2 kilograms. How much do 4 such bricks weigh?",
                "answer": "10 kilograms",
                "why": "Four times 2 is 8 kilograms, and four halves are another 2 kilograms. 10 in all. A common mistake is to multiply only the wholes and write 8 1/2: the halves get multiplied too."
            },
            "legend": {
                "task": "A tin of food holds 6 portions, and a puppy eats 4 portions a day. After how many days will there first be no opened tin left?",
                "answer": "After 3 days",
                "why": "Each day the puppy eats 4/6 of a tin. It is tempting to say \"after 6 days\", going by the denominator. But 4/6 = 2/3, and in 3 days it eats 2/3 × 3 = 2 whole tins. Simplify first — then the denominator shows the answer straight away."
            }
        },
        "fraction+:mul:5": {
            "diamond": {
                "task": "A square rug with 1-meter sides was replaced by two square mats with sides of 1/2 a meter. Will the mats cover as much floor?",
                "answer": "No, only half",
                "why": "A mat is half as wide and half as long as the rug, so it is not half the rug but 1/2 × 1/2 = 1/4. Two of them make 2/4, which is a half. To cover the same floor you need four mats."
            },
            "legend": {
                "task": "Anya has read 3/4 of a thin book, and Boris 2/5 of a thick one that is twice as long. Who has read more pages?",
                "answer": "Boris",
                "why": "The thick book is two thin ones, so 2/5 of the thick one is 2/5 × 2 = 4/5 of a thin one. Compare with 3/4: 4/5 = 16/20 and 3/4 = 15/20. Boris has read more, even though \"two fifths\" sounds smaller than \"three quarters\": fractions of different wholes are not compared directly."
            }
        },
        "fraction+:div:1": {
            "diamond": {
                "task": "Divide 30 by a half and add 10. What do you get?",
                "answer": "70",
                "why": "Dividing by a half is not the same as dividing in half. 30 ÷ 1/2 asks how many halves fit into 30: each one holds two, so 60. Plus 10 makes 70. The answer 25 is what you get by dividing in half."
            },
            "legend": {
                "task": "How many times does 2/3 fit into 1?",
                "answer": "One and a half times",
                "why": "One 2/3 fits in whole, leaving 1/3 — which is half of 2/3. So it fits one and a half times: 1 ÷ 2/3 = 3/2. That is why a fraction is flipped when you divide: 1 ÷ 2/3 = 1 × 3/2."
            }
        },
        "fraction+:div:2": {
            "diamond": {
                "task": "Anya did homework for 3/4 of an hour: math took twice as long as reading. How much time did reading take?",
                "answer": "1/4 of an hour",
                "why": "Reading is one part, math two, three equal parts in all. 3/4 ÷ 3 = 1/4 of an hour for reading and 2/4 = 1/2 an hour for math. A common mistake is to split it in half: \"twice as long\" means not two equal parts but three."
            },
            "legend": {
                "task": "A jar holds 2 1/2 liters and a jug 1 1/4 liters. How many jugs of water does it take to fill the jar?",
                "answer": "2 jugs",
                "why": "1 1/4 + 1 1/4 = 2 2/4 = 2 1/2 — the jug is exactly half the jar. Division gives the same: 2 1/2 ÷ 1 1/4 = 5/2 ÷ 5/4 = 5/2 × 4/5 = 2. Any number divided by its own half gives 2."
            }
        },
        "fraction+:div:3": {
            "diamond": {
                "task": "In an hour Anya puts together 3/4 of a puzzle, and in half an hour Boris puts together 1/2 of the same puzzle. Who is faster?",
                "answer": "Boris",
                "why": "Compare over the same time. In an hour Boris does twice as much as in half an hour: 1/2 ÷ 1/2 = 1 — a whole puzzle, while Anya does only 3/4. Boris is faster, even though his \"half\" is less than Anya’s \"three quarters\"."
            },
            "legend": {
                "task": "Divide 8/15 by 4/5 without flipping the second fraction. What do you get?",
                "answer": "2/3",
                "why": "When the numbers divide exactly, you can divide floor by floor: on top 8 ÷ 4 = 2, below 15 ÷ 5 = 3 — giving 2/3. Check by flipping: 8/15 × 5/4 = 40/60 = 2/3. It mirrors multiplication: there the floors are multiplied, here they are divided."
            }
        },
        "fraction+:div:4": {
            "diamond": {
                "task": "A suitcase weighs 4 kilograms plus half a suitcase. How much does the whole suitcase weigh?",
                "answer": "8 kilograms",
                "why": "If the suitcase is 4 kilograms plus half of itself, then the 4 kilograms are the other half. Half weighs 4 kilograms, so the whole weighs 8: 4 ÷ 1/2 = 8. The answer 6 does not work: half of such a suitcase is 3 kilograms, and 4 + 3 = 7, not 6."
            },
            "legend": {
                "task": "A clock runs slow: in every real hour it moves on only 3/4 of an hour. How many real hours pass while the clock counts 3 hours?",
                "answer": "4 hours",
                "why": "Each real hour the clock adds 3/4 of an hour. How many such pieces of 3/4 fit into 3 hours? 3 ÷ 3/4 = 3 × 4/3 = 4. A slow clock needs more real time, so the answer is more than three."
            }
        },
        "fraction+:div:5": {
            "diamond": {
                "task": "Three people shared a pizza equally. A fourth person arrived, and each gave the newcomer part of their slice so that everyone had the same. What part of their slice did each give?",
                "answer": "A quarter",
                "why": "Each had 1/3 and should end up with 1/4. Each gave 1/3 − 1/4 = 1/12 of the pizza. Out of their own slice that is 1/12 ÷ 1/3 = 1/4 — a quarter. Check: three people gave 1/12 each, and the fourth has 3/12 = 1/4."
            },
            "legend": {
                "task": "Anya walked 1 kilometer: the first half at 2 kilometers an hour, the second at 6. At what steady speed would she cover it in the same time?",
                "answer": "3 kilometers an hour",
                "why": "The first half took 1/2 ÷ 2 = 1/4 of an hour, the second 1/2 ÷ 6 = 1/12 of an hour. In all 1/4 + 1/12 = 4/12 = 1/3 of an hour per kilometer, which is 3 kilometers an hour. Not 4, as it is tempting to think: Anya spent three times as long on the slow half."
            }
        },
        "fraction+:simplify:1": {
            "diamond": {
                "task": "In a 3 by 3 square of cells, two whole rows were shaded. What part of the square is shaded?",
                "answer": "2/3",
                "why": "6 cells out of 9 are shaded — that is 6/9. But it is easier to look at the rows: 2 rows out of 3 are shaded, so 2/3. And indeed 6/9 = 2/3 — simplified by 3, the number of cells in a row."
            },
            "legend": {
                "task": "Can any fraction whose numerator and denominator are both even be simplified?",
                "answer": "Yes, at least by 2",
                "why": "An even number divides by 2. If both numbers are even, both can be divided by 2, and the fraction simplifies: 6/8 = 3/4, 10/14 = 5/7. Sometimes even further: 8/12 = 4/6 = 2/3."
            }
        },
        "fraction+:simplify:2": {
            "diamond": {
                "task": "Of 500 runners in a race, 300 reached the finish. What part of the runners finished?",
                "answer": "3/5",
                "why": "300/500: both numbers end in two zeros, and crossing them out means dividing both numbers by 100. That leaves 3/5. Zeros may be crossed out only in equal numbers and only at the end: with 305/500 it no longer works."
            },
            "legend": {
                "task": "Which of the fractions 1/7, 2/7, 3/7, 4/7, 5/7, 6/7 can be simplified?",
                "answer": "None of them",
                "why": "To simplify means to divide the numerator and the denominator by the same number greater than 1. But 7 divides only by 1 and by 7, and no number from 1 to 6 divides by 7. The same goes for any denominator that divides only by itself and by 1: 2, 3, 5, 7, 11, 13…"
            }
        },
        "fraction+:simplify:3": {
            "diamond": {
                "task": "What is the biggest number 24/36 can be simplified by in one go?",
                "answer": "By 12",
                "why": "24 = 2 × 12, 36 = 3 × 12 — so by 12 at once, giving 2/3. It can be done in steps too: by 2, by 2 again, then by 3 — 12/18, 6/9, 2/3. Same answer, but three steps instead of one."
            },
            "legend": {
                "task": "Anya simplified 16/64 by simply crossing out both sixes and got 1/4. Is she right?",
                "answer": "Right answer, wrong method",
                "why": "16/64 really does equal 1/4: 16 × 4 = 64. But that is luck. The same \"method\" turns 12/24 into 1/4, while in fact 12/24 = 1/2. To simplify means to divide both numbers by the same number. Zeros at the end are no exception: crossing out one zero from each is exactly dividing both numbers by 10."
            }
        },
        "fraction+:simplify:4": {
            "diamond": {
                "task": "Anya got the ball through the hoop 14 times out of 21, and Boris 15 times out of 25. Who shoots more accurately?",
                "answer": "Anya",
                "why": "Simplify: 14/21 = 2/3 (by 7), 15/25 = 3/5 (by 5). And 2/3 = 10/15 is more than 3/5 = 9/15. Before the fractions are simplified, they are hard to compare: the numbers are big and different."
            },
            "legend": {
                "task": "An orchard has 87 trees, and 51 of them are apple trees. Can this share be written more simply?",
                "answer": "Yes, 17/29",
                "why": "51 and 87 seem not to divide by anything, but add up their digits: 5 + 1 = 6, 8 + 7 = 15. Both sums divide by 3, so the numbers themselves divide by 3: 51 = 3 × 17, 87 = 3 × 29. So 51/87 = 17/29."
            }
        },
        "fraction+:simplify:5": {
            "diamond": {
                "task": "How many fractions equal to 1/2 have both a two-digit numerator and a two-digit denominator?",
                "answer": "40",
                "why": "The denominator is twice the numerator. The numerator must be at least 10 — otherwise it has one digit — and at most 49: in 50/100 the denominator already has three digits. From 10 to 49 there are exactly 40 numbers: 10/20, 11/22, …, 49/98."
            },
            "legend": {
                "task": "An album holds 104 stamps, and 91 of them show animals. What part of the stamps show animals, in simplest form?",
                "answer": "7/8",
                "why": "A number that divides two numbers also divides their difference: 104 − 91 = 13. Try 13: 91 = 7 × 13, 104 = 8 × 13. So 91/104 = 7/8. When the common factor is hidden, the difference hints at what to try simplifying by."
            }
        },
        "fraction+:toMixed:1": {
            "diamond": {
                "task": "At a party the pizzas were cut into 6 slices each, and 17 slices were eaten. How many pizzas is that?",
                "answer": "2 5/6 pizzas",
                "why": "Every 6 slices make a whole pizza. 17 slices hold two full sixes, that is 12 slices, plus 5 more. That makes 2 5/6 pizzas — which is exactly 17/6."
            },
            "legend": {
                "task": "17/5 = 3 2/5. What does 22/5 equal?",
                "answer": "4 2/5",
                "why": "22/5 is 17/5 plus another 5/5, which is one more whole. The whole part grew by 1 and the fraction part stayed the same: 4 2/5. Adding the denominator to the numerator means adding 1."
            }
        },
        "fraction+:toMixed:2": {
            "diamond": {
                "task": "How do you write 15/5 as a mixed number?",
                "answer": "You don’t — it is just 3",
                "why": "15 divides by 5 with no remainder: 15/5 = 3. There is no fraction part, and there is no need to write \"3 0/5\": a mixed number only appears when there is a remainder."
            },
            "legend": {
                "task": "What is the biggest fraction part you can get when turning a fraction with denominator 9 into a mixed number?",
                "answer": "8/9",
                "why": "The fraction part is the remainder from dividing by 9, and the remainder is always less than 9: if 9 ninths gathered, they would make one more whole. So the most is 8/9, for example 17/9 = 1 8/9."
            }
        },
        "fraction+:toMixed:3": {
            "diamond": {
                "task": "Between which two whole numbers does 47/6 lie?",
                "answer": "Between 7 and 8",
                "why": "6 × 7 = 42 and 6 × 8 = 48. 47 is between them, so 47/6 = 7 5/6: more than 7 but less than 8. The whole part is how many times the denominator fits completely into the numerator."
            },
            "legend": {
                "task": "The hour hand has moved through 27 hours. How many turns is that?",
                "answer": "2 1/4 turns",
                "why": "A full turn of the hour hand is 12 hours. 27/12 = 2 3/12: two full turns and 3 more hours. And 3/12 = 1/4 — a quarter of a turn, like from 12 to 3."
            }
        },
        "fraction+:toMixed:4": {
            "diamond": {
                "task": "17 sheets of colored paper were shared equally among 5 people. How many sheets did each get?",
                "answer": "3 2/5 sheets",
                "why": "First the whole sheets are handed out: 3 each, 15 used. 2 sheets are left — each is cut into 5 parts, and everyone gets 2 such parts, 2/5 of a sheet. Together 3 2/5 — which is exactly 17/5: 17 ÷ 5 = 3, remainder 2."
            },
            "legend": {
                "task": "Use the cards 2, 3 and 7 to make a fraction: a two-digit number on top, a one-digit number below. Which fraction has the biggest whole part?",
                "answer": "73/2",
                "why": "To get the most wholes, put the biggest number on top and the smallest below: 73/2 = 36 1/2. For comparison: 72/3 = 24, 37/2 = 18 1/2, 32/7 = 4 4/7."
            }
        },
        "fraction+:toMixed:5": {
            "diamond": {
                "task": "A year has 365 days. How many weeks is that?",
                "answer": "52 1/7 weeks",
                "why": "7 × 52 = 364, with 1 day left over: 365/7 = 52 1/7. That is why a birthday moves one weekday later each year: on a Monday this year, on a Tuesday next year — unless it is a leap year."
            },
            "legend": {
                "task": "What number is hidden behind the square if 29/□ = 3 2/□?",
                "answer": "9",
                "why": "3 2/□ means the denominator fits into 29 three times with 2 left over. So 3 × □ = 29 − 2 = 27, and □ = 9. Check: 29/9 = 3 2/9."
            }
        },
        "fraction+:toImproper:1": {
            "diamond": {
                "task": "A measuring scoop holds 1/3 of a cup. How many times must it be filled to measure out 2 2/3 cups of flour?",
                "answer": "8 times",
                "why": "Each whole cup holds three thirds: two cups are 6 scoops, and the extra 2/3 is 2 more. 8 in all. That is exactly 2 2/3 = 8/3: eight thirds."
            },
            "legend": {
                "task": "Does 3 2/5 mean 3 + 2/5 or 3 × 2/5?",
                "answer": "3 + 2/5",
                "why": "A mixed number is wholes plus a fraction: 3 2/5 = 3 + 2/5 = 17/5. And 3 × 2/5 = 6/5 — almost three times smaller. The \"+\" between the whole part and the fraction is simply not written."
            }
        },
        "fraction+:toImproper:2": {
            "diamond": {
                "task": "How many socks are there in 3 1/2 pairs?",
                "answer": "7 socks",
                "why": "Each pair has 2 socks, and half a pair is one sock. 3 pairs are 6 socks, plus one more: 7. As a fraction it is the same: 3 1/2 = 7/2 — seven halves of a pair."
            },
            "legend": {
                "task": "How can you write 1 1/7, 1 1/8 and 1 1/9 as improper fractions straight away?",
                "answer": "8/7, 9/8 and 10/9",
                "why": "One whole is 7/7, plus 1/7 more: 8/7 together. It is the same for all three: the numerator is 1 more than the denominator. 1 1/8 = 9/8, 1 1/9 = 10/9 — no calculation needed."
            }
        },
        "fraction+:toImproper:3": {
            "diamond": {
                "task": "What is 3 2/7 × 7?",
                "answer": "23",
                "why": "3 2/7 = 23/7, and 23/7 × 7 = 23. Multiplying a mixed number by its denominator gives the numerator of the improper fraction: 3 × 7 + 2 = 23."
            },
            "legend": {
                "task": "Anya cut 2 1/3 sheets of card into thirds, and Boris cut 2 1/4 sheets into quarters. Who has more pieces?",
                "answer": "Boris",
                "why": "Anya has 2 1/3 = 7/3 — 7 pieces, Boris has 2 1/4 = 9/4 — 9 pieces. Boris has more pieces, even though he has less card: 2 1/4 is less than 2 1/3. The smaller the parts, the more of them there are."
            }
        },
        "fraction+:toImproper:4": {
            "diamond": {
                "task": "Anya cycled 4 2/7 kilometers, and Boris 31/7 kilometers. Who rode further?",
                "answer": "Boris",
                "why": "Turn Anya’s ride into sevenths: 4 2/7 = 30/7. Boris has 31/7 — 1/7 of a kilometer more. When the denominators are the same, improper fractions are the easiest to compare: by their numerators."
            },
            "legend": {
                "task": "What is 3 17/5 when written properly — with a fraction part less than 1?",
                "answer": "6 2/5",
                "why": "17/5 is more than a whole: 17/5 = 3 2/5. So 3 17/5 = 3 + 3 2/5 = 6 2/5. Via an improper fraction it is the same: 3 17/5 = 15/5 + 17/5 = 32/5 = 6 2/5."
            }
        },
        "fraction+:toImproper:5": {
            "diamond": {
                "task": "If 6 5/8 is written as an improper fraction, will the numerator be even or odd? Answer without calculating.",
                "answer": "Odd",
                "why": "6 × 8 is even: the denominator 8 is even. So everything depends on the numerator of the fraction part: even plus 5 is odd. Check: 6 5/8 = 53/8."
            },
            "legend": {
                "task": "What will the numerator of 7 7/9 be when it is written as an improper fraction?",
                "answer": "70",
                "why": "7 × 9 + 7 is nine sevens plus one more, ten sevens in all: 70. It works for any number like 3 3/9, 5 5/9, 8 8/9: the numerator is the whole part with a zero on the end."
            }
        },
        "fraction+:fracOfNumber:1": {
            "diamond": {
                "task": "On the Moon, weight is only 1/6 of what it is on Earth. How much would a backpack that weighs 12 kilograms on Earth weigh on the Moon?",
                "answer": "2 kilograms",
                "why": "1/6 of 12 is 12 ÷ 6 = 2. That is why astronauts jump so easily on the Moon: everything around them, and they themselves, weigh six times less."
            },
            "legend": {
                "task": "Exactly a quarter of the year has passed, counting from 1 January. Which month is beginning?",
                "answer": "April",
                "why": "A year has 12 months, and a quarter is 12 ÷ 4 = 3 months: January, February and March. They are over, and April is beginning. It is easy to slip and say March — the third month — but March has already ended."
            }
        },
        "fraction+:fracOfNumber:2": {
            "diamond": {
                "task": "A person sleeps for about a third of each day. How many years will they sleep in 90 years of life?",
                "answer": "About 30 years",
                "why": "If a third of every day goes on sleep, then sleep takes the same third of a whole life: 1/3 of 90 is 90 ÷ 3 = 30 years. The share stays the same however many days you take."
            },
            "legend": {
                "task": "A marathon is 42 kilometers. A runner has covered 5/6 of the way. How many kilometers are left?",
                "answer": "7 kilometers",
                "why": "1/6 of the way is left, and 1/6 of 42 is 42 ÷ 6 = 7. You can also go the long way: 5/6 of 42 = 35, and 42 − 35 = 7. But looking straight at what is left takes just one division."
            }
        },
        "fraction+:fracOfNumber:3": {
            "diamond": {
                "task": "30 liters were poured into a tank, and it became 3/8 full. How many liters does the tank hold?",
                "answer": "80 liters",
                "why": "30 liters are three eighths, so one eighth is 30 ÷ 3 = 10 liters. The whole tank is eight eighths: 8 × 10 = 80 liters. Check: 3/8 of 80 = 30."
            },
            "legend": {
                "task": "Anya is walking from the post marked 10 kilometers to the post marked 30 kilometers and has covered 3/5 of the way between them. Which mark is she at?",
                "answer": "The 22-kilometer mark",
                "why": "The way between the posts is 30 − 10 = 20 kilometers, and 3/5 of 20 is 12. Count from the start of the way, from the 10 mark: 10 + 12 = 22. The answer 18 is 3/5 of 30, as if the way began at zero."
            }
        },
        "fraction+:fracOfNumber:4": {
            "diamond": {
                "task": "A train covers 96 kilometers an hour. How many kilometers will it cover in 5/12 of an hour?",
                "answer": "40 kilometers",
                "why": "In 5/12 of an hour the train covers 5/12 of 96 kilometers: 96 ÷ 12 = 8, and 8 × 5 = 40. No need to convert to minutes: the share of the time is the same share of the distance."
            },
            "legend": {
                "task": "Exactly 2/3 of the children in a class go swimming, and exactly 1/4 go to art club. What is the smallest number of children the class can have?",
                "answer": "12 children",
                "why": "For 2/3 of the class to be a whole number of children, the number must divide by 3, and for 1/4 — by 4. The smallest number that divides by both 3 and 4 is 12: then 8 children swim and 3 draw."
            }
        },
        "fraction+:fracOfNumber:5": {
            "diamond": {
                "task": "36 guests came to a party, and each will get 5/12 of a liter of lemonade. How many liters of lemonade are needed?",
                "answer": "15 liters",
                "why": "36 times 5/12 of a liter is the same as 5/12 of 36: 36 ÷ 12 = 3, and 3 × 5 = 15. Taking a fraction of a number and multiplying a fraction by a number are one and the same thing."
            },
            "legend": {
                "task": "A father left 11 horses to his three sons: half to the eldest, a quarter to the middle one, a sixth to the youngest. A neighbor lent them a horse. How many did each son get?",
                "answer": "6, 3 and 2 horses",
                "why": "Now there were 12 horses: 1/2 of 12 = 6, 1/4 of 12 = 3, 1/6 of 12 = 2. That is 11 together — and the neighbor’s horse went back to the neighbor. It worked because 1/2 + 1/4 + 1/6 = 11/12: from the start the shares did not add up to a whole."
            }
        }
    },
    hints: {
        "ноль в примере:mul": {
            "game": "Add up %1 — you still get zero.",
            "review": "%1 × %2 = 0. Multiplication is adding the same number again and again: however many zeros you add, you get zero. That is why a zero in a multiplication always gives zero."
        },
        "ноль в примере:div": {
            "game": "Divide zero by anything — it stays zero.",
            "review": "%1 ÷ %2 = 0: however many parts you split zero into, each part is zero. Dividing zero is allowed — what you cannot do is divide BY zero, and those are two different things."
        },
        "ошибка в десятках:add": {
            "game": "Off by exactly ten. The units are right — count the tens again.",
            "review": "%1 + %2: the units give %3 + %4 = %5 — that is %6 and a whole ten on top. Being off by exactly ten almost always means that ten was forgotten."
        },
        "ошибка в десятках:sub": {
            "game": "Off by exactly ten. The units are right — count the tens again.",
            "review": "%1 − %2: the units came out right, but the ten that was borrowed got lost on the way. Off by exactly ten almost always means just that — check how many tens are left."
        },
        "ошибка в десятках:mul": {
            "game": "Units match, tens don't: off by %1. Redo %2 × %3.",
            "review": "%1 × %2 = %3, and %4 was chosen. The last digit matches, so the miss is a whole number of tens — count it again and estimate roughly what it should be."
        },
        "ошибка в десятках:div": {
            "game": "Off by exactly ten: %1 × %2 = %3, not %4.",
            "review": "%1 ÷ %2 = %3, because %3 × %2 = %1. And %4 × %2 = %5 — off. Division can always be checked by multiplying."
        },
        "ошибка в единицах:add": {
            "game": "The tens are right. Work out %1 + %2 on its own.",
            "review": "%1 + %2: the last digits give %3 + %4 = %5, so the answer ends in %6. The last digit can be found straight away, without working out the rest, and it is the easiest thing to check."
        },
        "ошибка в единицах:sub": {
            "game": "The tens are right. Check the last digit.",
            "review": "%1 − %2: the answer ends in %3. The last digit can be found on its own, apart from everything else — that is the quickest check."
        },
        "не занял десяток": {
            "game": "You cannot take %2 from %1. Borrow a ten: %3 − %2.",
            "review": "%1 − %2: %4 will not come out of %3, so you borrow a ten from the neighbor — %5 − %4 = %6, and one ten fewer is left."
        },
        "таблица умножения": {
            "game": "You worked out %1 × %2. The problem says %3 × %4 — a whole %5 apart.",
            "review": "%1 × %2 = %3, while %4 × %5 = %6. Neighboring rows of the table are a whole number apart, not one — that is why the gap here came out so big."
        },
        "сложил вместо умножения": {
            "game": "%1 × %2 means %1 taken %3, not %1 + %2.",
            "review": "%1 × %2 = %3: that is %1 taken %5. Multiplication is shorthand for adding the same number again and again, so the answer is far bigger than the sum %1 + %2 = %4."
        },
        "перепутал действие:add": {
            "game": "You subtracted, but the problem is addition.",
            "review": "With the same numbers the sign decides everything: %1 + %2 = %3, while %1 − %2 = %4. Look at the sign before you look at the numbers."
        },
        "перепутал действие:sub": {
            "game": "You added, but the problem is subtraction.",
            "review": "With the same numbers the sign decides everything: %1 − %2 = %3, while %1 + %2 = %4. Look at the sign before you look at the numbers."
        },
        "перепутал действие:mul": {
            "game": "You divided, but the problem is multiplication.",
            "review": "With the same numbers the sign decides everything: %1 × %2 = %3, while %1 ÷ %2 = %4. Look at the sign before you look at the numbers."
        },
        "перепутал действие:div": {
            "game": "You multiplied, but the problem is division.",
            "review": "With the same numbers the sign decides everything: %1 ÷ %2 = %3, while %1 × %2 = %4. Look at the sign before you look at the numbers."
        },
        "взял одно из чисел": {
            "game": "%1 ÷ %2 — how many times does %2 fit into %1?",
            "review": "Division answers the question \"how many times does one fit into the other\". %1 ÷ %2 = %3 — that is how many times %2 fits into %1. The answer is always smaller than %1, so a number from the problem itself cannot be it."
        },
        "делил на ноль": {
            "game": "You cannot divide by zero — the answer is \"no solution\".",
            "review": "%1 ÷ 0 asks for a number that gives %1 when multiplied by 0. There is none: zero times anything is zero. So there is no answer, and that is a rule, not a trap."
        },
        "ошибся на единицу": {
            "game": "Off by just one. Count the last step again.",
            "review": "The answer was right there: %1 instead of %2. The last step often goes on autopilot and loses a one. Counting it separately takes half a second."
        },
        "ошибся на единицу:div": {
            "game": "Check by multiplying: %1 × %2 = %3, but %4 × %2 = %5.",
            "review": "%1 × %2 = %3, but %4 × %2 = %5. Division is checked by multiplying — half a second, and an off-by-one shows up at once."
        },
        "промахнулся рядом": {
            "game": "The answer was close — the method held, the last step slipped.",
            "review": "You picked %1, the answer is %2. Being off by two or three is not missing knowledge, it is a slipped count: one step got lost or counted twice. Counting the last step through to yourself catches it."
        },
        "оба разряда мимо": {
            "game": "Neither digit matched. Work through one place at a time.",
            "review": "You picked %1, the answer is %2 — neither the ones nor the tens matched. Work one place at a time: the ones come to %3, then the tens come to %4. Taking both at once is how you miss both."
        },
        "не умножил десятки": {
            "game": "Only %1 × %2 was counted. The second number still has tens.",
            "review": "%1 × %2 = %3 — that is the ones only. What is left is %1 × %4 = %5, and together they make %6. A two-digit number is multiplied in parts and then added up: skip the second part and you lose all of it."
        },
        "нет решения зря": {
            "game": "Nothing here is divided by zero — dividing by %1 is allowed.",
            "review": "%1 ÷ %2 = %3. The rule forbids dividing BY zero, that is, when the zero stands second. Here the second number is %2, so there is an answer. A zero in the problem forbids nothing on its own — what matters is where it stands."
        },
        "ошибся в знаке:addSame": {
            "game": "Right number, wrong sign. Same signs — the sign is that of %1.",
            "review": "Right number, wrong sign. The signs are the same, so the sign does not change: it is the same as that of %1. No need to recount — just put the sign on."
        },
        "ошибся в знаке:addDiff": {
            "game": "Right number, wrong sign. Signs differ — take the sign of %1, further from zero.",
            "review": "Right number, wrong sign. When the signs differ, the sign comes from %1 — it lies further from zero. No need to recount — just put the sign on."
        },
        "ошибся в знаке:mulSame": {
            "game": "Right number, wrong sign. Two equal signs give a plus.",
            "review": "Right number, wrong sign. Two equal signs give a plus — whether both are pluses or both are minuses. No need to recount — just put the sign on."
        },
        "ошибся в знаке:mulDiff": {
            "game": "Right number, wrong sign. Different signs give a minus.",
            "review": "Right number, wrong sign. Different signs give a minus — no matter which of the two numbers carries it. No need to recount — just put the sign on."
        },
        "ошибся в знаке:mulTriple": {
            "game": "Right number, wrong sign. Count minuses: two is plus, one or three is minus.",
            "review": "Right number, wrong sign. Count the minuses: two give a plus, one or three give a minus. Each minus flips the sign, so only how many there are matters. No need to recount — just put the sign on."
        },
        "знак и число мимо:addSame": {
            "game": "Wrong sign and wrong number. Same signs — the sign is that of %1.",
            "review": "Wrong sign and wrong number. The signs are the same, so the sign does not change: it is the same as that of %1. And recount the number itself: %2 and %3 have to be added."
        },
        "знак и число мимо:addDiff": {
            "game": "Wrong sign and wrong number. Signs differ — sign of %1, further from zero.",
            "review": "Wrong sign and wrong number. When the signs differ, the sign comes from %1 — it lies further from zero. And recount the number itself: take %3 away from %2."
        },
        "знак и число мимо:mulSame": {
            "game": "Wrong sign and wrong number. Two equal signs give a plus.",
            "review": "Wrong sign and wrong number. Two equal signs give a plus. And recount the number itself as if there were no minuses."
        },
        "знак и число мимо:mulDiff": {
            "game": "Wrong sign and wrong number. Different signs give a minus.",
            "review": "Wrong sign and wrong number. Different signs give a minus. And recount the number itself as if there were no minuses."
        },
        "знак и число мимо:mulTriple": {
            "game": "Wrong sign and number. Count minuses: two is plus, one or three is minus.",
            "review": "Wrong sign and wrong number. Count the minuses: two give a plus, one or three give a minus. And recount the number itself as if there were no minuses."
        },
        "спутал модули:diffPlus": {
            "game": "Signs differ: take %2 from %1; the sign is that of the one further from zero.",
            "review": "Look at the signs. Same signs: add the absolute values; different signs: take the smaller from the larger. In %3 the signs differ: take %2 from %1, and the sign is that of the number further from zero."
        },
        "спутал модули:diffMinus": {
            "game": "%3 is %4: take %2 from %1, sign of the number further from zero.",
            "review": "%3 is %4. Look at the signs. Same signs: add the absolute values; different signs: take the smaller from the larger. In %4 the signs differ: take %2 from %1, and the sign is that of the number further from zero."
        },
        "спутал модули:samePlus": {
            "game": "Same signs: add %1 and %2, and the sign stays the same.",
            "review": "Look at the signs. Same signs: add the absolute values; different signs: take the smaller from the larger. In %3 the signs are the same: add %1 and %2, and the sign stays the same."
        },
        "спутал модули:sameMinus": {
            "game": "%3 is %4: same signs, so add %1 and %2.",
            "review": "%3 is %4. Look at the signs. Same signs: add the absolute values; different signs: take the smaller from the larger. In %4 the signs are the same: add %1 and %2, and the sign stays the same."
        },
        "двойной минус": {
            "game": "A minus before the bracket and a minus inside make a plus: %1 is %2.",
            "review": "A minus before the bracket and a minus inside it together make a plus: %1 is %2. Taking away a negative number is the same as adding its absolute value."
        },
        "минус в скобках": {
            "game": "A plus before the bracket and a minus inside make a minus: %1 is %2.",
            "review": "A plus before the bracket and a minus inside it together make a minus: %1 is %2. Adding a negative number is the same as taking away its absolute value."
        },
        "переставил цифры:decTenths": {
            "game": "You cannot take %2 from %1 — borrow from the next place: %3 − %2.",
            "review": "%1 − %2: %4 tenths will not come out of %3, so you borrow one whole — that is 10 tenths: %5 − %4 = %6, and one whole fewer is left. Subtracting the other way round, %4 − %7, is a common mistake: that gives %8."
        },
        "переставил цифры:decHundredths": {
            "game": "You cannot take %2 from %1 — borrow from the next place: %3 − %2.",
            "review": "%1 − %2: %4 hundredths will not come out of %3, so you borrow one tenth — that is 10 hundredths: %5 − %4 = %6, and one tenth fewer is left. Subtracting the other way round, %4 − %7, is a common mistake: that gives %8."
        },
        "не перенёс единицу:decTenths": {
            "game": "%1 + %2 = %3 — more than ten: one carries over to the next place.",
            "review": "%1 + %2: the tenths give %3 + %4 = %5 tenths — that is one whole and %6. Write %7 and carry the whole over to the wholes. It is easy to lose — and then the answer comes out one whole too small."
        },
        "не перенёс единицу:decHundredths": {
            "game": "%1 + %2 = %3 — more than ten: one carries over to the next place.",
            "review": "%1 + %2: the hundredths give %3 + %4 = %5 hundredths — that is one tenth and %6. Write %7 and carry the tenth over to the tenths. It is easy to lose — and then the answer comes out one tenth too small."
        },
        "не выровнял запятую:decWholeAdd": {
            "game": "%1 is a whole number: add it to the wholes, not to the tenths.",
            "review": "%1 + %2: the number %3 has no digits after the point — it is %3 wholes, the same as %4. So %3 is added to the whole part: %5 + %3. If you write %3 under the last digit, you get %6 — the wrong places have been added."
        },
        "не выровнял запятую:decWholeSub": {
            "game": "%1 is a whole number: take it from the wholes, not from the tenths.",
            "review": "%1 − %2: the number %3 has no digits after the point — it is %3 wholes. So %3 is taken from the whole part: %4 − %3. If you write %3 under the last digit, you get %5 — the wrong places have been subtracted."
        },
        "не выровнял запятую:decPad": {
            "game": "Add a zero: %1 = %2 — then the places line up.",
            "review": "%1 + %2: the numbers have a different number of digits after the point. Add a zero: %3 + %4 — and tenths line up under tenths, hundredths under hundredths. If you add the digits as they stand, you get %5: %6 tenths were added to the hundredths."
        },
        "запятая не на месте:decLess": {
            "game": "The digits are right, the point is not. Estimate: %1 %2 %3 is about %4.",
            "review": "%1 %2 %3: the digits of the answer are right, but the point has moved — %4 is ten times too small. An estimate catches this at once: %5 %2 %6 is about %7, so the answer is about %7 too, not about %8."
        },
        "запятая не на месте:decMore": {
            "game": "The digits are right, the point is not. Estimate: %1 %2 %3 is about %4.",
            "review": "%1 %2 %3: the digits of the answer are right, but the point has moved — %4 is ten times too big. An estimate catches this at once: %5 %2 %6 is about %7, so the answer is about %7 too, not about %8."
        },
        "запятая не на месте:decMul": {
            "game": "Digits after the point: %1 and %2 — the answer has as many together.",
            "review": "%1 × %2: multiply without the points — %3 × %4 = %5 — and then count from the right as many digits after the point as both numbers have together: %6 + %7 = %8. That gives %9."
        },
        "запятая не на месте:decDiv": {
            "game": "Move the point in both numbers so you divide by a whole number: %1 ÷ %2.",
            "review": "%1 ÷ %2: if you move the point one place in both numbers, the answer does not change — it is %3 ÷ %4 = %5. Dividing by %2 means finding how many times %2 fits into %1: %6, not less than once."
        },
        "сложил вместо умножения:decOneWhole": {
            "game": "%1 × %2 means %3 taken %4, not %1 + %2.",
            "review": "%1 × %2 is %3 + %3 + … %4: %5 × %6 = %7, that is %8. And %1 + %2 is a different operation altogether."
        },
        "сложил вместо умножения:decBothPoint": {
            "game": "That is addition. Multiply %1 × %2 and count the digits after the point.",
            "review": "%1 × %2 is %2 of %1, so less than %1 itself. Multiply without the points: %3 × %4 = %5, two digits after the point — %6. And %1 + %2 = %7 is addition."
        },
        "таблица умножения:decMul": {
            "game": "Without the points this is %1 × %2, but the answer chosen comes from %3 × %4.",
            "review": "%1 × %2: without the points this is %3 × %4 = %5, while %6 × %7 = %8 is the next row of the table. The point is in the right place — the slip is in the table fact itself."
        },
        "таблица умножения:decDiv": {
            "game": "Check by multiplying: %1 × %2 is not %3.",
            "review": "%1 ÷ %2: move the point — %3 ÷ %4 = %5. Check by multiplying: %5 × %4 = %3, while %6 × %4 = %7 — the next row of the table."
        },
        "промахнулся рядом:dec": {
            "game": "The answer was close — the method held, the last step slipped.",
            "review": "You picked %1, the answer is %2 — very close. It is not missing knowledge, it is a slipped count: one step got lost or counted twice. Counting the last step out loud helps — then it does not get lost."
        },
        "сложил знаменатели:fracSameAdd": {
            "game": "The denominator is the part size; it stays. Add only the numerators: %1 + %2.",
            "review": "%1 + %2: the parts are the same size, so only the numerators are added: %3 + %4 = %5, and the denominator stays %6 — that makes %7. The denominator shows how many parts the whole was cut into, and adding does not change it."
        },
        "сложил знаменатели:fracSameSub": {
            "game": "The denominator is the part size; it stays. Subtract the numerators: %1 − %2.",
            "review": "%1 − %2: the parts are the same size, so only the numerators are subtracted: %3 − %4 = %5, and the denominator stays %6 — that makes %7. Subtract the denominators too and %6 − %6 = 0 — the parts vanish altogether, leaving just %5."
        },
        "сложил знаменатели:fracDiffAdd": {
            "game": "Unequal-sized parts do not add like this — first make the denominators %1.",
            "review": "%1 + %2: the denominators differ — the parts are different sizes, so they cannot be added head-on. First the common denominator %3: %4, and %5 + %6 = %7. Adding numerators and denominators would give %8 — even less than %9, though we were adding."
        },
        "сложил знаменатели:fracDiffSub": {
            "game": "Unequal-sized parts do not subtract like this — first make the denominators %1.",
            "review": "%1 − %2: the denominators differ — the parts are different sizes, so they cannot be subtracted head-on. First the common denominator %3: %4, and %5 − %6 = %7."
        },
        "сложил знаменатели:mul": {
            "game": "Multiply fractions numerator by numerator, denominator by denominator.",
            "review": "%1 × %2: multiply the numerators — %3, and the denominators too — %4, which makes %5. There is nothing to add when multiplying: %6 is what adding numerators and denominators gives."
        },
        "перевёл не обе дроби": {
            "game": "Both fractions get denominator %1, not just one.",
            "review": "%1: the common denominator is %2, and both fractions must be changed to it: %3 — and then %4. You picked %5 — that comes from changing only one fraction and taking the other numerator as it is."
        },
        "перепутал действие:fracRev": {
            "game": "You subtracted, but the problem is addition.",
            "review": "With the same numbers the sign decides everything: %1 + %2 = %3, while %2 − %1 = %4. Look at the sign before you look at the numbers."
        },
        "ошибся на одну долю:fracAddMore": {
            "game": "One part off — recount the numerators: %1.",
            "review": "%1: add the numerators — %2, the denominator stays %3: %4. You picked %5 — one part too many. The rule was right, the count slipped: recount the numerators."
        },
        "ошибся на одну долю:fracAddLess": {
            "game": "One part off — recount the numerators: %1.",
            "review": "%1: add the numerators — %2, the denominator stays %3: %4. You picked %5 — one part too few. The rule was right, the count slipped: recount the numerators."
        },
        "ошибся на одну долю:fracSubMore": {
            "game": "One part off — recount the numerators: %1.",
            "review": "%1: subtract the numerators — %2, the denominator stays %3: %4. You picked %5 — one part too many. The rule was right, the count slipped: recount the numerators."
        },
        "ошибся на одну долю:fracSubLess": {
            "game": "One part off — recount the numerators: %1.",
            "review": "%1: subtract the numerators — %2, the denominator stays %3: %4. You picked %5 — one part too few. The rule was right, the count slipped: recount the numerators."
        },
        "забыл перемножить знаменатели:mul": {
            "game": "The denominators get multiplied too: %1 × %2.",
            "review": "%1 × %2: multiply the numerators — %3, and the denominators too — %4, which makes %5. You picked %6 — the denominator was taken from one fraction, without multiplying."
        },
        "не перевернул дробь:div": {
            "game": "When dividing, flip the second fraction: %1 × %2.",
            "review": "%1 ÷ %2: dividing by a fraction means multiplying by it flipped: %1 × %3 = %4. Without flipping you get %5 — that is multiplication, not division."
        },
        "перевернул не ту дробь:div": {
            "game": "Flip the second fraction — the one you divide by: %1 × %2.",
            "review": "%1 ÷ %2: flip the divisor — the second fraction: %1 × %3 = %4. You picked %5: that comes from flipping the first fraction instead of the second."
        },
        "сократил не до конца:simplify": {
            "game": "%1 and %2 still share a factor — keep simplifying to the end.",
            "review": "%1: numerator and denominator both divide by %2 — that gives %3. Simplify all the way: as long as numerator and denominator share a factor other than 1, the fraction can be simplified further."
        },
        "ошибся в сокращении:simplify": {
            "game": "Numerator and denominator are divided by the same number.",
            "review": "%1: divide numerator and denominator by the same number — by %2: that gives %3. You picked %4 — a different fraction, not equal to %1."
        },
        "забыл целую часть:toMixed": {
            "game": "How many wholes are in %1? Write them down too.",
            "review": "%1: %2 ÷ %3 = %4, remainder %5 — so %6. You picked %7 — only the remainder; the whole part, %4, got lost."
        },
        "ошибся в целой части:toMixed": {
            "game": "The wholes: how many times %1 fits into %2.",
            "review": "%1: %2 fits %4 into %3 — %5 × %2 = %6, remainder %7: that makes %8. You picked %9 — one whole off."
        },
        "переставил целую и остаток:toMixed": {
            "game": "Whole part: how many times %1 fits into %2; the remainder is the numerator.",
            "review": "%1: %2 ÷ %3 = %4, remainder %5. The whole part is %4, the remainder is the numerator: %6. You picked %7 — the whole part and the remainder swapped places."
        },
        "не прибавил числитель:toImproper": {
            "game": "The wholes are in parts now — add the numerator %1.",
            "review": "%1: %2 × %3 = %4 — that is only the wholes. Add the numerator: %4 + %5 = %6, which makes %7. You picked %8 — exactly %2; the fraction part %9 got lost."
        },
        "сложил целую и числитель:toImproper": {
            "game": "First multiply the whole part by the denominator: %1 × %2, then add %3.",
            "review": "%1: turn the wholes into parts by multiplying — %2 × %3 = %4, then add the numerator: %4 + %5 = %6, which makes %7. You picked %8 — the whole part was simply added to the numerator: %2 + %5."
        },
        "ошибся в целой части:toImproper": {
            "game": "Wholes into parts: %1 × %2, then add the numerator %3.",
            "review": "%1: turn the wholes into parts — %2 × %3 = %4, add the numerator — %4 + %5 = %6: that makes %7. You picked %8 — that is %9, one whole off."
        },
        "забыл поделить:fracOfNumber": {
            "game": "First one part: %1 ÷ %2, then multiply by %3.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and %5 such parts are needed: %4 × %5 = %6. You picked %7 — that is %2 × %5: multiplied, but the division by %3 was forgotten."
        },
        "нашёл только одну долю:fracOfNumber": {
            "game": "%1 ÷ %2 is one part, but %3 parts are needed.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and %5 such parts are needed: %4 × %5 = %6. You picked %4 — that is just one part."
        },
        "нашёл остаток:fracOfNumber": {
            "game": "That is what is left over. What is needed is %1 of %2.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and %5 such parts are needed: %4 × %5 = %6. You picked %7 — that is the other %8, what is left after %1."
        },
        "ошибся на одну долю:fracOfNumber": {
            "game": "One part off: the number of parts needed is exactly %1.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and %5 such parts are needed: %4 × %5 = %6. You picked %7 — one part off."
        },
        "ошибся на единицу:fracOfNumber": {
            "game": "Off by one — redo the last step: %1 × %2.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and %5 such parts are needed: %4 × %5 = %6. You picked %7 — off by one in the last step."
        },
        "забыл поделить:fracOfNumberOne": {
            "game": "That is the whole number. %1 is one part out of %2: divide %3 by %2.",
            "review": "%1 of %2: the whole is cut into %3 and one is taken — %2 ÷ %4 = %5. You picked %6 — that is the whole number, not divided."
        },
        "ошибся на единицу:fracOfNumberOne": {
            "game": "Off by one — recount: %1 ÷ %2.",
            "review": "%1 of %2 is one part out of %3: %2 ÷ %3 = %4. You picked %5 — off by one."
        },
        "нашёл остаток:fracOfNumberOne": {
            "game": "That is what is left over. What is needed is %1 of %2.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4. You picked %5 — that is the other %6, what is left after %1."
        },
        "ошибся на одну долю:fracOfNumberOne": {
            "game": "One part off: the number of parts needed is exactly %1.",
            "review": "%1 of %2: one part is %2 ÷ %3 = %4, and exactly one is needed. You picked %5 — that is two parts."
        }
    },
    tricks: {
        "add:1": "%1 and %2 make a ten",
        "add:2": "To reach %1 you need %2 — take them from %3",
        "add:h": "To reach %1 you need %2 — take them from %3",
        "sub:borrow": "Borrow a ten: %1 − %2 = %3",
        "sub:ten": "Take off %1 — that gets you to %2. Then %3 more",
        "sub:toAdd": "%1 plus what makes %2?",
        "neg:same": "Same signs: add %1 and %2, keep the sign",
        "neg:diff": "Different signs: take %2 from %1, and keep the sign of %3",
        "neg:mulSame": "Same signs — the answer is positive. Now: %1 × %2",
        "neg:mulDiff": "Different signs — the answer is negative. Now: %1 × %2",
        "neg:triple0": "No minuses — the answer is positive. Now: %1 × %2 × %3",
        "neg:triple1": "One minus — the answer is negative. Now: %1 × %2 × %3",
        "neg:triple2": "Two minuses — the answer is positive. Now: %1 × %2 × %3",
        "neg:triple3": "Three minuses — the answer is negative. Now: %1 × %2 × %3",
        "sub:h": "Take off %1 — that gets you to %2. Then %3 more",
        "mul:triv10": "Times ten — add a zero",
        "mul:two": "Double it: %1 + %1",
        "mul:five": "Times 10, then halve: start with %1",
        "mul:small4": "Double it twice: start with %1",
        "mul:small3": "Double it and add one more: start with %1",
        "mul:nine": "Times 10, then take away %1: %2 − %3",
        "mul:core6": "Times 3, then double: %1 × 3 = %2",
        "mul:core8": "Times 10, then take away %1 twice: %2 − %3",
        "mul:core7": "Times 10, then take away %1 three times: %2 − %3",
        "mul:round": "Drop the zero, put it back at the end: %1 × %2",
        "mul:twoSplit": "Split it: %1 × %2 and %3 × %2",
        "div:general": "What times %1 makes %2?",
        "div:round": "Drop a zero from each: %1 ÷ %2",
        "div:zeroTop": "Nothing to share — zero",
        "div:byZero": "You can't divide by zero",
        "dec:wholeAdd": "%1 is a whole number: add it to the whole part of %2",
        "dec:wholeSub": "%1 is a whole number: take it from the whole part of %2",
        "dec:pad": "Add a zero: %1 = %2",
        "dec:mul": "Multiply without the points: %1 × %2. Digits after the point: %3 and %4",
        "dec:div": "Move the point in both: %1 ÷ %2",
        "frac:sameAdd": "Same denominator — add the numerators: %1 + %2",
        "frac:sameSub": "Same denominator — subtract the numerators: %1 − %2",
        "frac:sameAddReduce": "Add the numerators: %1 + %2 — and remember to simplify",
        "frac:sameSubReduce": "Subtract the numerators: %1 − %2 — and remember to simplify",
        "frac:toBig": "Rewrite with denominator %1: %2 = %3",
        "frac:lcd": "Rewrite with denominator %1: %2 = %3, %4 = %5",
        "frac:mul": "Multiply the numerators and the denominators: %1 × %2 and %3 × %4",
        "frac:mulCancel1": "First cancel across: %1 and %2 by %3",
        "frac:mulCancel2": "First cancel across: %1 and %2 by %3, %4 and %5 by %6",
        "frac:mulWhole": "Multiply only the numerator: %1 × %2, the denominator %3 stays",
        "frac:div": "Flip the second fraction and multiply: %1 × %2",
        "frac:divWhole": "Dividing by %1 means multiplying by 1/%1: %2 × 1/%1",
        "frac:simplify": "Divide %1 and %2 by %3",
        "frac:toMixed": "Divide %1 by %2: the quotient is the wholes, the remainder the numerator",
        "frac:toImproper": "Wholes into parts: %1 × %2, then add %3",
        "frac:ofNum": "One part is %1 ÷ %2, then multiply by %3",
        "frac:ofNumOne": "%1 is one part out of %2: %3 ÷ %2"
    },
    paradoxes: [
        {
            "name": "The Secret of the Die",
            "era": "How a die is made",
            "hook": "Look at the top of a die and you will know what is underneath.",
            "body": "On a die, the six is opposite the one, and the four is opposite the three. Add them up and you get 7.\n\nAlmost every die in the world is made this way: any two opposite faces add up to 7. Roll a die, look at the top, and you can tell how many dots are on the bottom without turning it over.",
            "probe": "The top shows 5 dots. How many are on the bottom? 5 + ? = 7",
            "answer": "2. The two is always opposite the five."
        },
        {
            "name": "The Turtle with the Magic Shell",
            "era": "The Lo Shu square, an ancient Chinese legend",
            "hook": "Nine numbers in a square — and every row adds up to 15.",
            "body": "An ancient Chinese legend says that a turtle came out of the River Lo, and its shell had a pattern of dots: the numbers from 1 to 9, arranged in a three-by-three square.\n\nAdd up any row, any column or either diagonal — you always get 15. Squares like this were later called magic squares.",
            "probe": "The top row of the shell: 4, 9 and one more number. 4 + 9 + ? = 15",
            "answer": "2. The whole shell is 4 9 2, 3 5 7, 8 1 6 — check any row."
        },
        {
            "name": "The Boy Who Did Not Add One by One",
            "era": "Biography of Gauss by Sartorius von Waltershausen, 1856",
            "hook": "The teacher set a sum of all the numbers from 1 to 100 — little Gauss did it in a minute.",
            "body": "The story goes that the teacher wanted to keep the class busy for a long time, but Carl Friedrich Gauss wrote the answer almost at once: 5050.\n\nHe noticed pairs: 1 + 100, 2 + 99, 3 + 98 — each makes 101, and there are 50 such pairs. The boy grew up to be one of the greatest mathematicians in history.",
            "probe": "Add 1 + 2 + … + 10 the Gauss way — first with last: 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6. 11 + 11 + 11 + 11 + 11 = ?",
            "answer": "55. Five pairs of 11 — and no number is left without a partner, just like in Gauss's sum."
        },
        {
            "name": "The Sequence That Grows in a Pine Cone",
            "era": "Leonardo of Pisa, Liber Abaci, 1202",
            "hook": "A simple row of numbers hides in every pine cone and every sunflower.",
            "body": "Start with 1 and 1, then keep adding the last two numbers: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, then 13, 21, 34… More than 800 years ago the Italian Leonardo of Pisa described this sequence in his book — today we call him Fibonacci.\n\nLater it turned out that nature \"counts\" the same way. Take a pine cone and count the spirals of its scales: often there are 8 one way and 13 the other — two neighboring numbers of the sequence. A sunflower has spirals of seeds: 34 and 55, and in big ones 55 and 89.",
            "probe": "Continue the sequence: 21 + 34 = 55, and 34 + 55 = ?",
            "answer": "89 — and these are spirals too: big sunflowers have 55 one way and 89 the other."
        },
        {
            "name": "How Many Squares Are on a Chessboard?",
            "era": "An old chessboard puzzle",
            "hook": "A chessboard has 64 cells. But it has 204 squares.",
            "body": "Start with a small board, 3 by 3. It has 9 cells but more squares: 9 small ones, 4 medium ones — each made of four cells, and they overlap — and 1 big one, the whole board. That makes 9 + 4 + 1 = 14.\n\nA chessboard works the same way, just with more sizes: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204. So two thirds of the squares on the board are hiding in plain sight.",
            "probe": "On a chessboard there are 64 one-cell squares and 49 squares of 2 by 2: 64 + 49 = ?",
            "answer": "113. And that is only the two smallest sizes — there are eight sizes in all."
        },
        {
            "name": "The Countdown Was Invented for a Film",
            "era": "Fritz Lang, the film \"Woman in the Moon\", 1929",
            "hook": "\"Ten, nine, eight… lift-off!\" — counting like this was invented not by an engineer but by a film director.",
            "body": "It is said that the countdown before a rocket launch was invented by the director Fritz Lang for his film \"Woman in the Moon\" in 1929.\n\nWhy count down instead of up? When you count up — \"one, two, three…\" — nobody knows when the launch will be. But in a countdown every number tells you how many seconds are left, and the launch comes exactly at zero. Engineers liked the idea, and real rockets are launched this way today.",
            "probe": "The countdown started at 10, and 4 seconds have passed: 10 − 4 = ?",
            "answer": "6. That is how many seconds are left before the launch — and in a countdown it is exactly the number you hear."
        },
        {
            "name": "When Does a Heap Stop Being a Heap?",
            "era": "Eubulides of Miletus, 4th century BC",
            "hook": "Take one candy from a heap — it is still a heap. But what if you keep going?",
            "body": "20 candies are definitely a heap. Eat one: 19 is still a heap — one candy makes no difference. And so on, step by step, until only one candy is left — and nobody would call that a heap. So where was the line? There is none: the word \"heap\" has no exact number. The ancient Greeks were already arguing about it.\n\nThat is why rules use numbers, not \"lots\": \"for children under 12\", \"no more than 10 items\". You cannot argue with a number.",
            "probe": "Every day you eat 4 of the 20 candies. After 4 days: 20 − 4 − 4 − 4 − 4 = ? Is it still a heap?",
            "answer": "4 candies. Whether that is a heap is up to you: there is no exact answer — and that is the paradox."
        },
        {
            "name": "Where Did the Coin Go?",
            "era": "An old trick puzzle",
            "hook": "The travelers paid 27 coins, and the porter kept 2. So where is the thirtieth?",
            "body": "Three travelers paid 30 coins for a room. The innkeeper remembered that the room cost only 25 and sent the porter to give back 5. Five does not split three ways, so he gave each traveler one coin and kept two for himself. So each paid 9, together 27, plus the porter's 2 — that makes 29. Where is the thirtieth?\n\nWork out where every coin is. Of the travelers' 27 coins, 25 are with the innkeeper and 2 with the porter. And 3 more went back into the travelers' pockets: 27 + 3 = 30. All the coins are there! The mistake is adding 2 to 27: those two coins are already part of the 27.",
            "probe": "The travelers gave 27, and the innkeeper has 25. How many does the porter have? 27 − 25 = ?",
            "answer": "2. Those 2 coins are part of the 27, so you cannot add them to 27. The right count: 25 with the innkeeper + 2 with the porter + 3 given back to the travelers = 30."
        },
        {
            "name": "The Ten Days That Never Happened",
            "era": "The calendar reform of 1582",
            "hook": "In 1582, people went to bed on 4 October and woke up on the 15th.",
            "body": "In the old calendar the year was 11 minutes longer than the real one. A tiny difference — but over more than a thousand years it added up to 10 days, and spring began on the calendar at the wrong time.\n\nTo put things right, the extra days were simply crossed out: in Italy, Spain, Portugal and Poland, Thursday 4 October was followed straight away by Friday 15 October. Other countries switched later — in Britain, in 1752, as many as 11 days disappeared. Almost the whole world lives by this calendar today.",
            "probe": "By the old calendar a year was 365 days and 6 hours, but in fact it is 365 days, 5 hours and 49 minutes. From 5:49 to 6:00: 60 − 49 = ?",
            "answer": "11. Only 11 minutes a year — but over the centuries they added up to 10 days."
        },
        {
            "name": "The Ship of Theseus",
            "era": "Plutarch, Parallel Lives, around AD 100",
            "hook": "Every plank was replaced, one at a time. Is it the same ship or a different one?",
            "body": "A ship has 150 planks, and one is replaced every year. After 150 years not a single plank of the old ship is left, yet in all those years nobody would have said it had been swapped.\n\nAnd if you build a second ship from the old planks — which of the two is the real one? There is no strict answer — people have been arguing about it for two thousand years.",
            "probe": "Of the 150 planks, 120 have been replaced. How many old ones are left? 150 − 120 = ?",
            "answer": "30. And if you build a second ship from the 120 planks that came off — which of the two is the real one?"
        },
        {
            "name": "Folding Paper to the Moon",
            "era": "Britney Gallivan, January 2002",
            "hook": "Fold a sheet of paper in half 42 times — and the stack will reach the Moon.",
            "body": "Every time you fold a sheet in half, the number of layers doubles: 1, 2, 4, 8… Try it — an ordinary sheet will not fold more than seven or eight times. In 2002 a schoolgirl, Britney Gallivan, folded a long strip of paper 12 times and set a record.\n\nThe catch is how fast doubling grows. A sheet is thinner than a millimeter, but after 42 folds there would be more than four trillion layers — and such a stack would reach all the way to the Moon.",
            "probe": "Folded 3 times. How many layers? 2 × 2 × 2 = ?",
            "answer": "8. Look at the sheet in the picture: the creases divide it into exactly 8 parts."
        },
        {
            "name": "The Nine Times Table on Your Fingers",
            "era": "An old way of counting on your fingers",
            "hook": "The whole nine times table is hidden in your hands.",
            "body": "Put your hands on the table and bend down the finger whose number you are multiplying nine by. The fingers to the left of the bent one are the tens, those to the right are the ones. For 9 × 3, bend the third finger: 2 on the left, 7 on the right — that makes 27.\n\nThe secret is that 9 × 3 is 30 minus 3. There is one ten fewer than the number you multiply by, and as many ones as that number is short of ten. The fingers show exactly that.",
            "probe": "Bend the sixth finger and count the fingers on the left and on the right. 9 × 6 = ?",
            "answer": "54. There are 5 fingers to the left of the bent one and 4 to the right."
        },
        {
            "name": "How Many Walls Does a Honeycomb Have?",
            "era": "Varro, 1st century BC; Pappus of Alexandria; Thomas Hales, 1999",
            "hook": "One cell has 6 walls. Seven cells have far fewer than seven times six.",
            "body": "Bees build their combs out of hexagons, and neighboring cells share a wall. So there are fewer walls than it seems — which means less wax is needed.\n\nPeople were already asking why honeycombs are hexagonal in ancient Rome. But it was only in 1999 that the mathematician Thomas Hales proved that hexagonal cells take the least wax of all.",
            "probe": "7 cells: one in the middle and six around it. If each had its own walls, there would be 7 × 6 = ?",
            "answer": "42. But 12 walls are shared — each one serves two cells at once, so there are really 42 − 12 = 30 walls."
        },
        {
            "name": "The Monkey at the Typewriter",
            "era": "Émile Borel, 1913",
            "hook": "A monkey hitting keys at random will one day type out \"Hamlet\".",
            "body": "The chance that random key presses will make a word is tiny, but it is not zero. And something whose chance is not zero is bound to happen if you keep trying forever.\n\nOnly the wait would be unimaginably long: every new letter multiplies the number of tries. The typewriter in the picture has 10 keys, and on average a three-letter word will come out on it after 10 × 10 × 10 = 1000 tries. But a single line of \"Hamlet\" would take longer than the Universe has existed.",
            "probe": "A real typewriter has about 30 letters. On average a two-letter word will come out after 30 × 30 = ? tries",
            "answer": "900. And a three-letter word already takes 27,000 tries."
        },
        {
            "name": "The Birthday Paradox",
            "era": "Richard von Mises, 1939",
            "hook": "In a group of 23 people, the chance of a shared birthday is better than even.",
            "body": "It seems you would need hundreds of people for a match — a year has 365 days, after all. But any pair can match, and there are far more pairs than people.\n\nEach of the 23 makes a pair with each of the other 22: 23 × 22 = 506, and every pair has been counted twice — so there are 253 pairs. That is already enough for a match to be more likely than not. And in a class of 30 it happens about seven times out of ten.",
            "probe": "There are 30 children in a class. Each makes a pair with each of the other 29: 29 × 30 = ?",
            "answer": "870. Every pair was counted twice, so there are 435 pairs — no wonder a match turns up so often."
        },
        {
            "name": "I Cut, You Choose",
            "era": "UN Convention on the Law of the Sea, 1982",
            "hook": "How do you share a cake between two so that nobody feels cheated?",
            "body": "One person cuts the cake, and the other picks a piece first. The one who cuts tries to make two exactly equal halves — otherwise the smaller piece is the one left for them.\n\nCakes are not the only thing shared this way. Under the UN Law of the Sea, areas of the ocean floor are divided the same way: a company that wants to mine there splits the area it has found into two parts of equal value, and the International Seabed Authority picks one of them for itself.",
            "probe": "10 candies shared fairly between two: 10 ÷ 2 = ?",
            "answer": "5. That is just how they lie in the picture: two rows of five candies on the plate."
        },
        {
            "name": "Why Can’t You Divide by Zero?",
            "era": "Bhaskara II, \"Bijaganita\", around 1150",
            "hook": "Twelve candies for zero friends — how many does each one get?",
            "body": "Division is checked by multiplication: 15 ÷ 3 = 5, because 5 × 3 = 15. Let’s try 12 ÷ 0: we need a number that gives 12 when multiplied by 0. But any number multiplied by 0 gives 0. There is no such number — the problem simply has no answer.\n\nPeople puzzled over this for centuries: back in the 12th century the Indian mathematician Bhaskara called such an answer infinity. But 0 ÷ 12 is fine: zero candies for twelve friends, zero each.",
            "probe": "12 candies for four friends: 12 ÷ 4 = ? Check with multiplication: the answer × 4 must make 12.",
            "answer": "3. 3 × 4 = 12: each of the four has three candies on their plate. And there is no way to hand any out to the empty bench — there are zero friends there."
        },
        {
            "name": "The Twelfth Camel",
            "era": "An old inheritance puzzle",
            "hook": "A wise man lent the brothers a camel — and then took it back.",
            "body": "A father left his three sons 11 camels: half to the eldest, a third to the middle one and a twelfth to the youngest. But 11 cannot be divided by 2, by 3 or by 12. A wise man added his own camel — that made 12. The eldest took 6, the middle one 4, the youngest 1: 11 in all. The wise man got back on his camel and rode away.\n\nThe secret is that a half, a third and a twelfth together make less than a whole: exactly one twelfth is missing. In the best-known version of this puzzle there are 17 camels, and the shares are a half, a third and a ninth.",
            "probe": "The same trick with 41 camels: a half, a third and a seventh. Borrow one — how many does the youngest get? 42 ÷ 7 = ?",
            "answer": "6. The eldest gets 21, the middle one 14, the youngest 6: 41 in all — and the borrowed camel is left over again."
        },
        {
            "name": "Achilles and the Tortoise",
            "era": "Zeno of Elea, around 450 BC",
            "hook": "The fastest runner will never catch a tortoise. Or will he?",
            "body": "Achilles runs 5 times faster than the tortoise and gives it a 100-meter head start. By the time he reaches the spot where the tortoise was, it has crawled a little further. By the time he reaches that new spot, it is a little ahead again. And so on forever: it seems he can never catch up.\n\nBut the stretches keep getting shorter: each one is 5 times smaller than the one before. Together they add up not to infinity but to exactly 125 meters. That is where Achilles catches the tortoise.",
            "probe": "While Achilles runs the first 100 m, the tortoise crawls 5 times less: 100 ÷ 5 = ?",
            "answer": "20 meters. Just like in the picture: five big footprints behind Achilles, and a single small one behind the tortoise."
        },
        {
            "name": "Three Doors",
            "era": "Steve Selvin’s problem, 1975",
            "hook": "Three doors, a prize behind one. Switching your choice doubles your chances.",
            "body": "You pick one of three doors. The host knows where the prize is and opens one of the other two — there is a goat behind it. It seems your chances are now fifty-fifty.\n\nBut your door is right in only one case out of three, and in two cases out of three the prize is behind the other doors — and the host has just removed the empty one among them. So if you play many times, switching is better: you win twice as often.",
            "probe": "You played 45 times and never switched doors. Roughly how many wins? 45 ÷ 3 = ?",
            "answer": "15. If you never switch, you win about one game in three. If you always switch — about 30 wins, twice as many."
        },
        {
            "name": "Red and Black Rods",
            "era": "Liu Hui, commentary on the \"Nine Chapters\", 263",
            "hook": "In ancient China numbers had colors: a red rod meant \"have\", a black one meant \"owe\".",
            "body": "Two thousand years ago, Chinese mathematicians calculated with rods on a board ruled into squares. A red rod stood for what you have, and a black rod for what you owe. A red rod and a black rod canceled each other out: put them side by side, and you can take both away.\n\nSo in China people calculated with negative numbers more than a thousand years before Europe. The rules are written down in the book \"The Nine Chapters on the Mathematical Art\", and in 263 the mathematician Liu Hui explained why the rods came in two colors: so as not to mix up \"have\" and \"owe\".",
            "probe": "There are 5 red rods and 8 black rods on the board: 5 + (−8) = ?",
            "answer": "−3. Five red rods cancel five black ones, and three black rods are left on the board — a debt of three."
        },
        {
            "name": "A Beach Below Sea Level",
            "era": "The Dead Sea, today",
            "hook": "There is a shore where you stand 430 meters below sea level.",
            "body": "The Dead Sea is the lowest place on land. Its shore lies about 430 meters below the level of the ocean and sinks by about another meter every year: the water of the River Jordan, which fills the sea, is taken for fields and cities.\n\nIts water is almost ten times saltier than the ocean, so you can lie on it as if on a mattress. And on the shore you can see steps: each one is an old shoreline that the water has already left.",
            "probe": "The shore is at −430 m, and in 15 years it will sink another 15 m: −430 + (−15) = ?",
            "answer": "−445. In the picture the shore goes down to the water in exactly 15 steps — one for each year."
        },
        {
            "name": "Brahmagupta’s Debts",
            "era": "Brahmagupta, \"Brahmasphutasiddhanta\", 628",
            "hook": "1400 years ago, the rules of minus were written down as rules about debts.",
            "body": "The Indian mathematician Brahmagupta called positive numbers \"fortunes\" and negative numbers \"debts\", and wrote down the rules: a debt plus a debt is a debt, and a fortune plus a debt is their difference — what is left is whichever there was more of.\n\nAlmost everything is right. Almost: he decided that zero divided by zero is also zero. Today we know that such a division has no answer.",
            "probe": "A merchant owed 25 coins and received 18: −25 + 18 = ?",
            "answer": "−7. There is more debt than money: even after paying back all 18 coins, the merchant will still owe 7."
        },
        {
            "name": "The Lift with No Floor Zero",
            "era": "Floor numbering in China and in Europe",
            "hook": "Between floors −1 and 1 there can be just one flight of stairs.",
            "body": "In China the first floor is the one at ground level, and right below it is minus one: there is no floor zero. In Britain and Germany the floor at ground level is 0, and the first floor is the one above it.\n\nSo going down from 1 to −1 takes one flight of stairs in Beijing, but two in London. Before you count floors with a minus, check whether the building has a zero: the answer depends on it.",
            "probe": "A lift went up 30 floors from floor −8: −8 + 30 = ?",
            "answer": "22 — if the building has a floor zero. If there is no zero, as in Beijing, the lift will arrive at floor 23: one floor on the way simply does not exist."
        },
        {
            "name": "The Year That Never Was",
            "era": "Dionysius Exiguus, 525; Jacques Cassini, 1740",
            "hook": "Right after the year 1 BC comes the year AD 1.",
            "body": "There is no year zero in the calendar: when our way of counting years was invented in the 6th century, Europe did not yet know zero. So from 1 March 1 BC to 1 March AD 1, one year passed, not two.\n\nThis is awkward for astronomers, so they do have a year zero: for them 1 BC is 0, 2 BC is −1, and 50 BC is −49.",
            "probe": "For astronomers, 50 BC is −49. Add 99 years: −49 + 99 = ?",
            "answer": "50. So from 50 BC to AD 50, 99 years passed, not 100 — just like the path in the picture: right after the last dark stone comes the first light one."
        }
    ],
    preview: {}
});
