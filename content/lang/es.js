// Español (España) — тексты игры на этом языке. Содержимое, а не код.
//
// Устройство файлов языков и правила — в content/lang/ru.js и js/i18n.js. Страница грузит только
// выбранные языки (интерфейса и заданий), остальные докачивает sw.js в фоне для работы без сети.

MX_ADD_LANG('es', {
    ui: {
        "💡 С подсказками": "💡 Con pistas",
        "не идёт в статистику": "no cuenta para las estadísticas",
        "Считать нечего. На 1 — число не меняется, на 10 — дописываем ноль: 8 × 10 = 80. На 0 всегда ноль.": "No hay nada que calcular. Por 1, el número no cambia; por 10, se añade un cero: 8 × 10 = 80. Por 0, siempre da cero.",
        "Удвоить — это прибавить число само к себе: 7 × 2 — это 7 + 7 = 14.": "Doblar es sumar el número consigo mismo: 7 × 2 es 7 + 7 = 14.",
        "Умножь на 10 и возьми половину: 6 × 5 — это 60 пополам, то есть 30.": "Multiplica por 10 y toma la mitad: 6 × 5 es la mitad de 60, o sea, 30.",
        "На 4 — удвой дважды: 7 × 4 — это 14, а потом 28. На 3 — удвой и прибавь число ещё раз: 7 + 7 = 14, и ещё 7 — будет 21.": "Por 4, dobla dos veces: 7 × 4 es 14 y luego 28. Por 3, dobla y suma el número una vez más: 7 + 7 = 14, y 7 más son 21.",
        "Умножь на 10 и отними одно число: 7 × 9 — это 70 без 7, то есть 63.": "Multiplica por 10 y quita el número una vez: 7 × 9 es 70 menos 7, o sea, 63.",
        "Приёма тут нет, эти шесть учат наизусть. Но можно опереться на соседа: 7 × 8 — это 7 × 7 и ещё одна семёрка, 49 + 7 = 56.": "Aquí no hay truco: estas seis se aprenden de memoria. Pero puedes apoyarte en una vecina: 7 × 8 es 7 × 7 y un siete más, 49 + 7 = 56.",
        "✏️ Работа над ошибками": "✏️ Corregir los errores",
        "Все исправлены": "Todos corregidos",
        "Исправлено: %1 из %2": "Corregidos: %1 de %2",
        "мимо": "no es",
        "Это тренировка: ответы здесь в статистику не идут.": "Esto es práctica: las respuestas de aquí no cuentan para las estadísticas.",
        "◀ Вернуться к разбору": "◀ Volver a la revisión",
        "✏️ Прорешать заново": "✏️ Resolverlos otra vez",
        "без счёта": "sin calcular",
        "шестёрки, семёрки, восьмёрки": "del seis, del siete, del ocho",
        "ещё не считали": "aún sin datos",
        "Умножение ещё не решалось — клетки покрасятся, когда порешаешь.": "Aún no has resuelto multiplicaciones: las casillas se colorearán cuando practiques.",
        "Разных примеров тут 55, а трудных — шесть": "Aquí hay 55 ejercicios distintos, y seis son difíciles",
        "знаю": "me la sé",
        "почти": "casi",
        "сбиваюсь": "me equivoco",
        "в копилке": "en la hucha",
        " и другие": " y otros",
        "Потренировать трудные": "Practicar los difíciles",
        "бледная — пока по группе": "clara: de momento, por grupo",
        "ошибка ждёт повтора": "error esperando repaso",
        "Яркая клетка — твои ответы именно на этот пример (от %1 раз). Бледная — ответов на него ещё мало, и цвет пока взят от всей группы.": "Una casilla viva muestra tus respuestas a ese mismo ejercicio (a partir de %1 veces). Una clara aún tiene pocas respuestas, así que su color sale de todo el grupo.",
        "этот пример: верно %1 из %2": "este ejercicio: %1 bien de %2",
        "вся группа: %1% верных из %2": "todo el grupo: %1% bien de %2",
        "● этот пример ждёт в копилке ошибок": "● este ejercicio te espera en la hucha de errores",
        "💪 %1 из %2": "💪 %1 de %2",
        "Тренировка трудных": "Práctica de los difíciles",
        "верно": "bien",
        "Клетки таблицы перекрашиваются по твоим ответам: открой таблицу и посмотри, что изменилось.": "Las casillas de la tabla cambian de color con tus respuestas: abre la tabla y mira qué ha cambiado.",
        "Нажми на клетку — покажу, каким приёмом она берётся.": "Toca una casilla y te enseño con qué truco se saca.",
        "Таблица умножения": "Tabla de multiplicar",
        "✖️ Таблица умножения": "✖️ Tabla de multiplicar",
        "Приёмы": "Trucos",
        "Как у меня": "Cómo voy",
        "2️⃣ Какое действие": "2️⃣ Qué operación",
        "Ответ": "Respuesta",
        "%1 Задача за мастерство": "%1 Problema de maestría",
        "Задача для этой темы ещё не написана — она появится в обновлении. Медаль уже твоя, её никто не отнимет.": "El problema de este tema aún no está escrito: llegará en una actualización. La medalla ya es tuya y nadie te la quitará.",
        "%1 Задача за легенду": "%1 Problema de leyenda",
        "Остальные — %1/%2": "Los demás: %1/%2",
        "🏆 Собрана снова: всего %1": "🏆 Completado otra vez: %1 en total",
        "Ноль в примере не учтён": "No has tenido en cuenta el cero",
        "ноль": "cero",
        "выбрано: %1": "elegiste %1",
        "%1 от %2 = %3": "%1 de %2 = %3",
        "Время остановлено": "El tiempo está parado",
        "Нажми, чтобы продолжить": "Toca para seguir",
        "Самая частая ошибка": "El error más frecuente",
        "Десятки верные, ошибка в единицах": "Decenas bien, error en las unidades",
        "мимо в единицах": "fallo en unidades",
        "Не сошлись ни десятки, ни единицы": "No coinciden ni las decenas ni las unidades",
        "оба разряда": "las dos cifras",
        "Ответ рядом, но не тот": "Cerca de la respuesta, pero no es",
        "мимо рядом": "fallo por poco",
        "Умножено только на единицы": "Solo se ha multiplicado por las unidades",
        "без десятков": "sin las decenas",
        "Решение есть, а выбрано «нет решения»": "Hay solución, pero se eligió «sin solución»",
        "зря «нет решения»": "«sin solución» por error",
        "Сегодня %1 из %2": "Hoy %1 de %2",
        "🎯 Задания": "🎯 Retos",
        "Реши верно %1 — и медаль %2 твоя": "Acierta %1 y la medalla de %2 será tuya",
        "Реши верно %1 — до медали %2 останется %3": "Acierta %1 y te quedarán %3 para la medalla de %2",
        "Здесь нужна практика — реши %1": "Aquí hace falta práctica: resuelve %1",
        "Новая тема — реши %1": "Tema nuevo: resuelve %1",
        "Реши верно %1 — по домашке останется %2": "Acierta %1 y te quedarán %2 de los deberes",
        "Реши верно %1 — и домашка сделана": "Acierta %1 y habrás terminado los deberes",
        "Реши верно %1 — до %2★ останется %3": "Acierta %1 y te quedarán %3 para %2★",
        "Реши верно %1 — и верных для %2★ хватит": "Acierta %1 y tendrás aciertos suficientes para %2★",
        "Для %1★ нужна точность %2%, сейчас %3% — реши %4 подряд без ошибки": "Para %1★ hace falta un %2% de precisión, ahora tienes un %3%: resuelve %4 seguidas sin fallar",
        "Точность здесь просела до %1% — реши %2 подряд без ошибки": "Aquí la precisión ha bajado al %1%: resuelve %2 seguidas sin fallar",
        "Давно не было — повтори %1": "Hace tiempo que no practicas: repasa %1",
        "До медали %1 — ещё %2 верных": "Para la medalla de %1 te faltan %2 aciertos",
        "Все медали за количество здесь уже твои": "Ya tienes todas las medallas de cantidad de aquí",
        "%1 %2": "%1 %2",
        "готово ✅": "hecho ✅",
        "🎓 Экзамен": "🎓 Examen",
        "🎓 Экзамены": "🎓 Exámenes",
        "%1 — открыто до %2★, %3": "%1: abierto hasta %2★, %3",
        "Экзамен не идёт в статистику и не портит медали.": "El examen no cuenta para las estadísticas ni estropea tus medallas.",
        "%1★ · пример %2 из %3": "%1★ · ejercicio %2 de %3",
        "%1★ пока закрыта": "%1★ aún está cerrada",
        " · заявлено %1★": " · solicitado %1★",
        "Не сейчас": "Ahora no",
        "Нет связи — результат не сохранён.": "Sin conexión: el resultado no se ha guardado.",
        "Сегодня экзамен уже был. Приходи завтра.": "Hoy ya has hecho el examen. Vuelve mañana.",
        "Результат не сохранился. Попробуй ещё раз позже.": "El resultado no se ha guardado. Inténtalo de nuevo más tarde.",
        "Проверяем связь…": "Comprobando la conexión…",
        "Экзамен нужен со связью": "El examen necesita conexión",
        "Результат экзамена открывает звёзды, а для этого нужен интернет. Сейчас связи нет — попробуй, когда она появится. Попытка не потрачена.": "El resultado del examen abre estrellas, y para eso hace falta internet. Ahora no hay conexión: inténtalo cuando vuelva. No has gastado el intento.",
        "Считаем результат…": "Calculando el resultado…",
        "Результат не сохранён": "Resultado no guardado",
        "Записать результат не вышло. Попробуй ещё раз позже.": "No se ha podido guardar el resultado. Inténtalo de nuevo más tarde.",
        "Обновляюсь": "Actualizando",
        "🏆 Пока посмотри коллекцию": "🏆 Mientras, mira tu colección",
        "Идут технические работы": "Mantenimiento en curso",
        "Приходи примерно через %1 %2": "Vuelve dentro de unos %1 %2",
        "Приходи через %1 %2": "Vuelve dentro de %1 %2",
        "Осталась минута": "Queda un minuto",
        "Загляни попозже": "Vuelve un poco más tarde",
        "минуту": "minuto",
        "минуты": "minutos",
        "минут": "minutos",
        "На неделю": "Para la semana",
        "Играть": "Jugar",
        "Реши %1 примеров": "Resuelve %1 ejercicios",
        "где угодно": "donde quieras",
        "Реши верно %1 за неделю": "Acierta %1 esta semana",
        "Позанимайся в %1 разных темах": "Practica %1 temas distintos",
        "Позанимайся %1 дней за неделю": "Practica %1 días esta semana",
        "%1 из %2": "%1 de %2",
        "❄️ Вчера сработала заморозка — серия цела": "❄️ Ayer se usó una congelación: tu racha sigue intacta",
        "🔥 Ударный режим": "🔥 Racha",
        "Заморозка тратится сама за пропущенный день, — серия не обрывается.\n": "La congelación se gasta sola por un día que no juegas, y la racha no se rompe.\n",
        "Ударный режим: %1 %2.\n": "Racha: %1 %2.\n",
        "Заморозки: %1 из %2.\n\n": "Congelaciones: %1 de %2.\n\n",
        "Новая даётся за каждые %1 дней с выполненной целью.": "Ganas una nueva por cada %1 días con el objetivo cumplido.",
        "Проверь: ": "Compruébalo: ",
        "Нажми, чтобы увидеть ответ": "Toca para ver la respuesta",
        "Скрыть ответ": "Ocultar la respuesta",
        "Значки считаются иначе: скорость и точность — по последним %1 примерам, количество — за всё время.": "Las marcas se cuentan de forma distinta: velocidad y precisión, con los últimos %1 ejercicios; cantidad, con todo el tiempo.",
        "доля верных за выбранный период": "porcentaje de aciertos en el periodo elegido",
        "сколько примеров решено за тот же период": "cuántos ejercicios se han resuelto en ese periodo",
        " Пока примеров меньше %1, вместо доли стоит их число: считать рано.": " Hasta tener %1 ejercicios se muestra su número en vez del porcentaje: aún es pronto para juzgar.",
        "звёзд %1 из %2": "%1 de %2 estrellas",
        "раздел закрыт": "sección cerrada",
        "Клетка — действие на своей сложности. Цвет по точности: зелёный от %1%, жёлтый от %2%, красный ниже. Пока решено меньше %3 примеров, в клетке стоит их число, а цвета нет.": "Una casilla es una operación en una dificultad. El color va según la precisión: verde desde el %1%, amarillo desde el %2%, rojo por debajo. Mientras haya menos de %3 ejercicios resueltos, la casilla muestra su número y no tiene color.",
        "%1 — решено %2, точность появится с %3": "%1: %2 resueltos, la precisión aparece a partir de %3",
        "Вход": "Entrar",
        "Логин": "Usuario",
        "Пароль": "Contraseña",
        "Войти": "Entrar",
        "Проверяю…": "Comprobando…",
        "Введите код и пароль.": "Escribe tu usuario y tu contraseña.",
        "Неверный код или пароль.": "Usuario o contraseña incorrectos.",
        "Выйти из профиля": "Cerrar sesión",
        "Выйти?": "¿Cerrar sesión?",
        "Вернёшься по своему логину и паролю — всё будет на месте.": "Vuelve a entrar con tu usuario y tu contraseña y todo seguirá ahí.",
        "Выйти": "Salir",
        "Остаться": "Quedarme",
        "Нет интернета": "Sin internet",
        "Последние ответы не сохранились. Выйдешь сейчас — они пропадут.": "Tus últimas respuestas no se han guardado. Si sales ahora, se perderán.",
        "Всё равно выйти": "Salir de todos modos",
        "Прогресс пропадёт": "Perderás tu progreso",
        "Ты играешь без аккаунта — всё собранное есть только здесь.": "Estás jugando sin cuenta: todo lo que has conseguido está solo aquí.",
        "Точно?": "¿Seguro?",
        "Пазлы и прогресс исчезнут насовсем.": "Los puzles y tu progreso desaparecerán para siempre.",
        "Выйти и стереть": "Salir y borrar",
        "Скопировать логин": "Copiar mi usuario",
        "Твой логин": "Tu usuario",
        "Пароль посмотреть нельзя — только задать новый.": "La contraseña no se puede ver: solo puedes poner una nueva.",
        "Сменить пароль": "Cambiar contraseña",
        "После смены придётся войти заново.": "Después del cambio tendrás que volver a entrar.",
        "Старый пароль": "Contraseña antigua",
        "Минимум %1 символов": "Mínimo %1 caracteres",
        "Старый пароль не подошёл.": "La contraseña antigua no es correcta.",
        "Пароль ученика меняет репетитор.": "La contraseña de un alumno la cambia su profesor.",
        "Не получилось сменить пароль. Попробуй позже.": "No se ha podido cambiar la contraseña. Inténtalo más tarde.",
        "Готово! Запомни новый пароль.": "¡Listo! Recuerda la nueva contraseña.",
        "Пароль изменён. Войди с новым паролем.": "Contraseña cambiada. Entra con la nueva.",
        "Логин от 3 букв, пароль от 8": "Usuario de 3 letras o más, contraseña de 8 o más",
        "В логине можно буквы, цифры, дефис и подчёркивание. Пробелов и точек быть не должно.": "El usuario puede tener letras, números, guion y guion bajo. Sin espacios ni puntos.",
        "Логин пока короткий: нужно хотя бы %1 буквы.": "El usuario aún es corto: necesita al menos %1 letras.",
        "Пароль пока короткий: нужно хотя бы %1 знаков.": "La contraseña aún es corta: necesita al menos %1 caracteres.",
        "Сохранить прогресс?": "¿Guardar tu progreso?",
        "Собрано пазлов: %1. Заведи аккаунт — и они не потеряются.": "Puzles completados: %1. Crea una cuenta y no se perderán.",
        "Создать аккаунт": "Crear una cuenta",
        "Играть без регистрации": "Jugar sin cuenta",
        "Новый игрок": "Cuenta nueva",
        "Придумай логин": "Elige un usuario",
        "Придумай пароль": "Elige una contraseña",
        "Создать и играть": "Crear y jugar",
        "Создаю…": "Creando…",
        "У меня уже есть аккаунт": "Ya tengo una cuenta",
        "Показать пароль": "Mostrar contraseña",
        "Скрыть пароль": "Ocultar contraseña",
        "Такой логин уже занят — придумай другой.": "Ese usuario ya existe: elige otro.",
        "Логин должен быть от %1 знаков.": "El usuario debe tener al menos %1 caracteres.",
        "Пароль должен быть от %1 знаков.": "La contraseña debe tener al menos %1 caracteres.",
        "Не получилось создать аккаунт. Попробуй позже.": "No se ha podido crear la cuenta. Inténtalo más tarde.",
        "Готово! Запомни пароль — его не восстановить.": "¡Listo! Recuerda la contraseña: no se puede recuperar.",
        "Потом": "Luego",
        "Гость": "Invitado",
        "Игра без аккаунта": "Jugando sin cuenta",
        "Прогресс только на этом устройстве": "El progreso está solo en este dispositivo",
        "Сохранить прогресс": "Guardar mi progreso",
        "Всё собранное переедет с тобой.": "Todo lo que has conseguido vendrá contigo.",
        "Вход в профиль": "Entrar en el perfil",
        "Сначала войди под своим логином.": "Primero entra con tu usuario.",
        "Профиль": "Perfil",
        "👤 Профиль": "👤 Perfil",
        "Имя (необязательно)": "Nombre (opcional)",
        "Сохранить имя": "Guardar nombre",
        "Без имени": "Sin nombre",
        "Изменить имя": "Cambiar nombre",
        "Открыто репетитором:": "Abierto por tu profesor:",
        "Текущий аккаунт": "Cuenta actual",
        "Личный аккаунт": "Cuenta personal",
        "🎓 Личный аккаунт": "🎓 Cuenta personal",
        "📚 Ученик": "📚 Alumno",
        "Мой логин": "Mi usuario",
        "Код": "Usuario",
        "Для входа на другом устройстве — вместе с паролем": "Para entrar en otro dispositivo, junto con tu contraseña",
        "Скопировать": "Copiar",
        "Скопировано": "Copiado",
        "Готово": "Listo",
        "Понятно": "Entendido",
        "Закрыть": "Cerrar",
        "Отмена": "Cancelar",
        "Да": "Sí",
        "Подтверждение": "Confirmación",
        "Показать": "Mostrar",
        "Назад": "Atrás",
        "🏠 На главную": "🏠 Inicio",
        "▶️ Продолжить игру": "▶️ Seguir jugando",
        "Нет соединения с сервером.": "Sin conexión con el servidor.",
        "Нет соединения с сервером. Попробуйте позже.": "Sin conexión con el servidor. Inténtalo más tarde.",
        "Не удалось подключиться. Проверь интернет.": "No se ha podido conectar. Revisa tu internet.",
        "Не удалось подтвердить твой пароль — попробуй войти заново.": "No se ha podido comprobar tu contraseña: vuelve a entrar.",
        "Пароль слишком короткий — минимум 8 символов.": "La contraseña es demasiado corta: mínimo 8 caracteres.",
        "Введи пароль.": "Escribe tu contraseña.",
        "Введи пароль, чтобы подтвердить": "Escribe tu contraseña para confirmar",
        "Минимум 8 символов": "Mínimo 8 caracteres",
        "Новый пароль": "Contraseña nueva",
        "Сменить": "Cambiar",
        "Управление аккаунтом": "Cuenta",
        "Опасная зона": "Zona peligrosa",
        "пока никого": "aún nadie",
        "Сбросить": "Reiniciar",
        "Удалить": "Borrar",
        "Сбросить прогресс (новая игра)": "Reiniciar el progreso (empezar de cero)",
        "Сбросить весь прогресс?": "¿Reiniciar todo el progreso?",
        "Решённые примеры, пазл, коллекция и достижения обнулятся. Логин останется тот же. Отменить это нельзя.": "Los ejercicios resueltos, el puzle, la colección y los logros se pondrán a cero. Tu usuario seguirá siendo el mismo. Esto no se puede deshacer.",
        "Удалить профиль полностью": "Borrar el perfil por completo",
        "Удалить профиль насовсем?": "¿Borrar el perfil para siempre?",
        "Не удалось удалить профиль.": "No se ha podido borrar el perfil.",
        "Неверный пароль — профиль не тронут.": "Contraseña incorrecta: no se ha borrado nada.",
        "🧭 Выбор миссии": "🧭 Elige una misión",
        "Выбор миссии": "Elige una misión",
        "1️⃣ Что тренируем": "1️⃣ Qué practicar",
        "3️⃣ Сложность": "3️⃣ Dificultad",
        "🚀 Начать миссию": "🚀 Empezar la misión",
        "Целые": "Enteros",
        "Дроби": "Fracciones",
        "Десятичные": "Decimales",
        "Положительные": "Positivos",
        "Отрицательные": "Negativos",
        "🔟 Десятичные": "🔟 Decimales",
        "🔴 Отрицательные": "🔴 Negativos",
        "➕ Сложение": "➕ Suma",
        "➖ Вычитание": "➖ Resta",
        "✖️ Умножение": "✖️ Multiplicación",
        "➗ Деление": "➗ División",
        "✂️ Сокращение": "✂️ Simplificar",
        "🔼 В смешанное число": "🔼 A número mixto",
        "🔽 В неправильную дробь": "🔽 A fracción impropia",
        "🍰 Дробь от числа": "🍰 Fracción de un número",
        "✨ Особые задания с дробями — только положительные числа": "✨ Retos especiales con fracciones: solo números positivos",
        "Сменить миссию": "Cambiar de misión",
        "Сменить миссию?": "¿Cambiar de misión?",
        "Пазл и весь накопленный прогресс останутся на месте. Обнулятся только счётчики текущей миссии.": "El puzle y todo tu progreso se quedan como están. Solo se ponen a cero los contadores de esta misión.",
        "Выбрать другую": "Elegir otra",
        "Это действие больше не открыто — выбери другое.": "Esa operación ya no está abierta: elige otra.",
        "Загрузка…": "Cargando…",
        "Верно!": "¡Bien!",
        "Ошибка!": "¡Uy, no!",
        "Почти! Не забудь сократить": "¡Casi! No olvides simplificar",
        "Нет решения": "Sin solución",
        "✅ Верно:": "✅ Bien:",
        "❌ Ошибки:": "❌ Fallos:",
        "Подряд: %1": "Seguidas: %1",
        "Подряд: 0": "Seguidas: 0",
        "Пауза": "Pausa",
        "⏸ Пауза": "⏸ En pausa",
        "⏸ Время на паузе": "⏸ Tiempo en pausa",
        "▶️ Продолжить": "▶️ Seguir",
        "⏳ Время:": "⏳ Tiempo:",
        "До конца пазла осталось": "Para terminar el puzle quedan",
        "До следующего пазла": "Para el siguiente puzle",
        "верных ответов в этой клетке": "respuestas correctas en esta casilla",
        "🔁 Ещё раз": "🔁 Otra vez",
        "🎯 Сегодня": "🎯 Hoy",
        "🔥 Серия": "🔥 Racha",
        "Это была тренировка с подсказками — такие ответы в счёт не идут": "Era práctica con pistas: esas respuestas no cuentan.",
        "Эти же ответы дают золото — оно откроет %1": "Estas mismas respuestas dan oro, y el oro abre %1",
        "Количество взято. До %1 осталась точность %2%": "Cantidad conseguida. Para %1 falta una precisión del %2%",
        "Золото откроет %1:\n%2 верных и точность %3%": "El oro abre %1:\n%2 aciertos y un %3% de precisión",
        "%1 из %2 — взято": "%1 de %2: conseguido",
        "⏱️ %1 · ✅ %2 · ❌ %3": "⏱️ %1 · ✅ %2 · ❌ %3",
        "🏁 Завершить миссию": "🏁 Terminar la misión",
        "Завершить миссию": "Terminar la misión",
        "Завершить миссию?": "¿Terminar la misión?",
        "Завершить": "Terminar",
        "Покажу результат и разбор ошибок. Решённое засчитано и никуда не денется.": "Te enseñaré los resultados y repasaremos los errores. Todo lo que has resuelto queda guardado.",
        "Миссия выполнена!": "¡Misión cumplida!",
        "📋 Разбор ошибок": "📋 Repasar errores",
        "📋 Разбор ошибок (%1)": "📋 Repasar errores (%1)",
        "⏱️ Время: %1  |  ✅ %2  |  ❌ %3  |  🧩 Пазлов собрано: %4": "⏱️ Tiempo: %1  |  ✅ %2  |  ❌ %3  |  🧩 Puzles completados: %4",
        "твой ответ": "tu respuesta",
        "✓ верно": "✓ bien",
        "Ошибок не было": "Sin errores",
        "Ошибок: %1": "Errores: %1",
        "Ошибок: %1 · «почти»: %2": "Errores: %1 · «casi»: %2",
        "🎉 Пазл собран полностью!": "🎉 ¡Puzle completado!",
        "🏆 Добавлено в коллекцию!": "🏆 ¡Añadido a tu colección!",
        "🏆 Добавлено в коллекцию! (%1/%2)": "🏆 ¡Añadido a tu colección! (%1/%2)",
        "Собранный пазл": "Puzle completado",
        "👑 ЮБИЛЕЙ: %1 РЕШЕННЫХ ЗАДАЧ! 👑": "👑 ¡HITO: %1 EJERCICIOS RESUELTOS! 👑",
        "🌌 %1 РЕШЕНО! АБСОЛЮТНЫЙ РАЗУМ! 🌌": "🌌 ¡%1 RESUELTOS! ¡GENIO ABSOLUTO! 🌌",
        "Переведи в неправильную дробь:": "Escríbelo como fracción impropia:",
        "Переведи в смешанное число:": "Escríbelo como número mixto:",
        "от числа": "de",
        "сокр.": "simplifica",
        "в см.": "a mixto",
        "в непр.": "a impropia",
        "☰ Меню": "☰ Menú",
        "Меню": "Menú",
        "Разделы": "Secciones",
        "🏆 Коллекция": "🏆 Colección",
        "Коллекция пазлов": "Colección de puzles",
        "Коллекция пазлов:": "Colección de puzles:",
        "✨ Новая рамка!": "✨ ¡Marco nuevo!",
        "Нажми на пазл, чтобы рассмотреть его крупно": "Toca el puzle para verlo en grande",
        "Нажми дважды, чтобы приблизить": "Toca dos veces para ampliar",
        "Предыдущий пазл": "Puzle anterior",
        "Следующий пазл": "Puzle siguiente",
        "Текущий пазл": "Puzle actual",
        "📊 Статистика": "📊 Estadísticas",
        "Статистика": "Estadísticas",
        "🏅 Достижения": "🏅 Logros",
        "Достижения": "Logros",
        "Прогресс": "Progreso",
        "✅ Решено всего": "✅ Resueltos en total",
        "🎯 Точность": "🎯 Precisión",
        "Точность по темам": "Precisión por temas",
        "Темы": "Temas",
        "Решено": "Resueltos",
        "примеров": "ejercicios",
        "Звук включён": "Sonido activado",
        "🔇 <span>Звук выключен</span>": "🔇 <span>Sonido desactivado</span>",
        "← К коллекции": "← A la colección",
        "Нажми на собранный пазл — узнаешь, что это за парадокс": "Toca un puzle completado para descubrir su paradoja",
        "Парадокс": "Paradoja",
        "💎 Задачи за мастерство:": "💎 Problemas de maestría:",
        "🧩 Пазлы": "🧩 Puzles",
        "💎 Задачи": "💎 Problemas",
        "Задача открывается, когда в клетке скорость, точность и количество дошли до 💎. Вторая — когда все три дошли до 👑.": "Un problema se abre cuando la velocidad, la precisión y la cantidad de una casilla llegan a 💎. El segundo, cuando las tres llegan a 👑.",
        "Задачи не загрузились. Проверь интернет и открой коллекцию ещё раз.": "Los problemas no se han cargado. Revisa tu conexión a internet y vuelve a abrir la colección.",
        "Занятия": "Sesiones",
        "Занятия по дням": "Sesiones por día",
        "Занятия по неделям": "Sesiones por semana",
        "Пн": "Lu",
        "Вт": "Ma",
        "Ср": "Mi",
        "Чт": "Ju",
        "Пт": "Vi",
        "Сб": "Sá",
        "Вс": "Do",
        "без пропусков": "sin huecos",
        "%1 — не занимался": "%1: sin práctica",
        "%1 из %2 · самый долгий перерыв %3 · в среднем %4 за занятие": "%1 de %2 · pausa más larga: %3 · %4 por sesión de media",
        "Как меняется": "Cómo evoluciona",
        "Скорость ответа": "Tiempo de respuesta",
        "Точность": "Precisión",
        "Скорость": "Velocidad",
        "Количество": "Cantidad",
        "Сегодня": "Hoy",
        "Вчера": "Ayer",
        "Неделя": "Semana",
        "30 дней": "30 días",
        "90 дней": "90 días",
        "180 дней": "180 días",
        "Всё время": "Todo",
        "Свой период:": "Periodo propio:",
        "за сегодня": "de hoy",
        "за вчера": "de ayer",
        "за период": "del periodo",
        "за всё время": "de siempre",
        "По темам ": "Por temas ",
        "По темам за период": "Por temas en el periodo",
        "Карта разделов": "Mapa de secciones",
        "Карта разделов ": "Mapa de secciones ",
        "Что освоено": "Lo que ya dominas",
        "Над чем работать": "En qué trabajar",
        "Над чем работаем": "En qué trabajamos",
        "Разбор по типам примеров": "Análisis por tipo de ejercicio",
        "Ошибки за период, разобранные по причине.": "Errores del periodo, ordenados por causa.",
        "Дневник занятий ведётся с %1.": "Tu diario de práctica empieza el %1.",
        "Дневник занятий начнётся с первого решённого примера.": "Tu diario de práctica empezará con el primer ejercicio resuelto.",
        "%1 — %2% из %3": "%1 — %2% de %3",
        "%1 — ещё не решал": "%1 — aún sin empezar",
        "Ещё не открыто": "Aún no está abierto",
        "📅 дней:": "📅 días:",
        "⏱️ время:": "⏱️ tiempo:",
        "🔥 ударный режим:": "🔥 racha:",
        "❄️ заморозки:": "❄️ congelaciones:",
        "❌ ошибок:": "❌ errores:",
        "🏅 достижений получено: %1": "🏅 logros conseguidos: %1",
        "примеров решено": "ejercicios resueltos",
        "дней занимался": "días de práctica",
        "дней подряд": "días seguidos",
        "день подряд": "día seguido",
        "звезда": "estrella",
        "звёзд": "estrellas",
        "решено верно": "resueltos bien",
        "всего времени": "tiempo total",
        "времени": "tiempo",
        "Прошедшие эпохи": "Épocas pasadas",
        "Эпоха %1": "Época %1",
        "%1 мин": "%1 min",
        "%1 ч %2 мин": "%1 h %2 min",
        "0 мин": "0 min",
        "%1 с": "%1 s",
        " с": " s",
        "%1 с → %2 с": "%1 s → %2 s",
        "сегодня": "hoy",
        "вчера": "ayer",
        "%1 дн. назад": "hace %1 d",
        "%1 нед. назад": "hace %1 sem",
        "%1 нед": "%1 sem",
        "день": "día",
        "дня": "días",
        "дней": "días",
        "ответ": "respuesta",
        "ответа": "respuestas",
        "ответов": "respuestas",
        "%1 ответов": "%1 respuestas",
        "%1 ответ": "%1 respuesta",
        "%1% · %2 ответ": "%1% · %2 respuesta",
        "%1% · %2 ответов": "%1% · %2 respuestas",
        "нет ответов за период": "no hay respuestas en el periodo",
        "%1 верных": "%1 correctas",
        "Медали по темам": "Medallas por tema",
        "Звёзд взято: %1 из %2 · мастерство: %3": "Estrellas conseguidas: %1 de %2 · maestría: %3",
        "Бронза": "Bronce",
        "Серебро": "Plata",
        "Золото": "Oro",
        "Алмаз": "Diamante",
        "Легенда": "Leyenda",
        "новое достижение": "nuevo logro",
        "звезда не взята": "estrella no conseguida",
        "%1 звезда взята": "%1 estrella conseguida",
        "🔓 %1★ открыта": "🔓 %1★ desbloqueada",
        "🔓 %1 — звезда взята": "🔓 %1 — estrella conseguida",
        "Открыта %1★!": "¡%1★ desbloqueada!",
        "🔓 Открыта %1★!": "🔓 ¡%1★ desbloqueada!",
        "Золото на %1★ взято — примеры стали сложнее.": "Oro en %1★ conseguido: los ejercicios son ahora más difíciles.",
        "🚀 Играть на %1★": "🚀 Jugar en %1★",
        "↩️ Ещё раз на %1★": "↩️ Otra vez en %1★",
        "☰ В меню": "☰ Menú",
        "до медали %1: %2": "para la medalla de %1: %2",
        "Чтобы открыть %1★": "Para desbloquear %1★",
        "%1% — есть ✓": "%1% — hecho ✓",
        "нужно %1%": "hace falta %1%",
        "%1% — хватает ✓": "%1% — suficiente ✓",
        "Точность засчитается, когда верных станет %1.": "La precisión contará cuando tengas %1 respuestas correctas.",
        "сейчас %1%, нужно %2%": "ahora %1%, hace falta %2%",
        "Верных": "Correctas",
        "%1 — есть ✓": "%1 — hecho ✓",
        "%1 из %2 — ещё %3": "%1 de %2 — faltan %3",
        "⚡ Скорость на звезду не влияет — она для медалей и мастерства.": "⚡ La velocidad no cuenta para la estrella: sirve para las medallas y la maestría.",
        "до медали %1: ещё %2 %3": "para la medalla de %1: faltan %2 %3",
        "Дальше %1 — ещё ": "Siguiente: %1 — faltan ",
        "максимум": "al máximo",
        "Нужно золото на %1★: точность %2%": "Necesitas oro en %1★: %2% de precisión",
        " и %1 верных ответов": " y %1 respuestas correctas",
        "Последняя звезда — дальше только мастерство": "Última estrella: ya solo queda la maestría",
        "Последняя звезда, мастерство взято": "Última estrella, maestría conseguida",
        "Уверенно": "Dominado",
        "В работе": "En marcha",
        "ждёт": "en espera",
        "без перехода": "sin llevadas",
        "дополнение до круглого": "completar la decena",
        "полный переход": "con llevadas",
        "через сотню": "pasando la centena",
        "складываем модули": "sumamos los valores absolutos",
        "не переходим ноль": "sin pasar por el cero",
        "переходим ноль": "pasando por el cero",
        "двойной минус в записи": "doble menos",
        "без заёма": "sin pedir prestado",
        "без займа": "sin pedir prestado",
        "вычитание из круглого": "restar de un número redondo",
        "полный заём": "pidiendo prestado",
        "двойной заём": "pidiendo prestado dos veces",
        "без счёта (×0, ×1, ×10)": "sin calcular (×0, ×1, ×10)",
        "удвоение": "el doble",
        "пятёрки": "el cinco",
        "тройки и четвёрки": "el tres y el cuatro",
        "девятки": "el nueve",
        "ядро 6·7·8": "núcleo: 6, 7, 8",
        "круглые": "números redondos",
        "двузначное × круглое": "de dos cifras × redondo",
        "двузначное без переноса": "de dos cifras sin llevadas",
        "двузначное с переносом": "de dos cifras con llevadas",
        "деление на ноль": "dividir entre cero",
        "без счёта (÷1, ÷10, 0÷n)": "sin calcular (÷1, ÷10, 0÷n)",
        "пополам": "la mitad",
        "деление на круглое": "dividir entre un número redondo",
        "двузначный ответ без сноса": "cociente de dos cifras, sin bajar cifras",
        "двузначный ответ со сносом": "cociente de dos cifras, bajando cifras",
        "раздел\tрежим\tзвезда\tтип\tответов\tточность\tсекунд": "sección\tmodo\testrella\ttipo\trespuestas\tprecisión\tsegundos",
        "Скопировать таблицей": "Copiar como tabla",
        "Таблица скопирована.": "Tabla copiada.",
        "Пока нечего копировать.": "Aún no hay nada que copiar.",
        "Ответ не сокращён": "No simplificaste el resultado",
        "Общий знаменатель тут не нужен": "Buscaste un denominador común sin necesidad",
        "Знаменатели сложены (вычтены) тоже": "También sumaste (restaste) los denominadores",
        "Не то действие": "Operación equivocada",
        "При делении вторая дробь не перевёрнута": "Al dividir no diste la vuelta a la segunda fracción",
        "Целая часть потеряна": "Se perdió la parte entera",
        "Ошибка при переводе дроби": "Fallo al convertir la fracción",
        "Мимо на одну целую": "Fallaste por un entero",
        "Целая часть и остаток поменялись местами": "Se intercambiaron la parte entera y el resto",
        "Целые переведены в доли, а числитель не прибавлен": "Pasaste los enteros a partes, pero no sumaste el numerador",
        "Целая часть не умножена на знаменатель": "No multiplicaste la parte entera por el denominador",
        "Сокращено не до конца": "No simplificaste del todo",
        "Ошибка в сокращении": "Fallo al simplificar",
        "Ошибка в знаке": "Signo equivocado",
        "Мимо и знаком, и числом": "Fallo en el signo y en el número",
        "Модули сложены, а надо вычесть — или наоборот": "Sumaste los valores absolutos y había que restarlos, o al revés",
        "Двойной минус не замечен": "No viste el doble menos",
        "Минус в скобках не замечен": "No viste el menos del paréntesis",
        "Мимо на единицу": "Fallaste por uno",
        "Ошибка в таблице умножения": "Fallo en la tabla de multiplicar",
        "В примере деление на ноль": "En el ejercicio hay una división entre cero",
        "Запятая не на месте": "La coma no está en su sitio",
        "Единицы верные, ошибка в десятках": "Las unidades bien, el fallo está en las decenas",
        "Десяток не перенесён": "No te llevaste la decena",
        "Десяток при вычитании не занят": "Al restar no pediste prestada la decena",
        "Числа поменялись местами": "Los números cambiaron de lugar",
        "Это одно из чисел примера": "Es uno de los números del ejercicio",
        "Сложение вместо умножения": "Suma en vez de multiplicación",
        "Сложены или вычтены не те разряды": "Sumaste o restaste las cifras que no eran",
        "Цифры вычтены наоборот: заём пропущен": "Restaste las cifras al revés: faltó pedir prestado",
        "Перенос в соседний разряд потерян": "Se perdió la llevada a la cifra siguiente",
        "Другая ошибка": "Otro error",
        "Перевёрнута первая дробь вместо второй": "Diste la vuelta a la primera fracción en vez de a la segunda",
        "Числители перемножены, знаменатели нет": "Multiplicaste los numeradores, pero no los denominadores",
        "Умножено, но не поделено на знаменатель": "Multiplicaste, pero no dividiste entre el denominador",
        "Найдена одна доля, но не умножена": "Encontraste una parte, pero no multiplicaste",
        "Это остаток, а не сама доля": "Es lo que sobra, no la parte",
        "Мимо на одну долю": "Fallaste por una parte",
        "К общему знаменателю приведена только одна дробь": "Solo una fracción pasó al denominador común",
        "знак": "signo",
        "знак и число": "signo y número",
        "модули": "valores absolutos",
        "двойной минус": "doble menos",
        "минус в скобках": "menos en paréntesis",
        "мимо на 1": "fallo de 1",
        "таблица": "tabla",
        "деление на 0": "dividir entre 0",
        "запятая": "coma",
        "числа местами": "números cambiados",
        "число из примера": "número del ejercicio",
        "сложение вместо ×": "suma en vez de ×",
        "не те разряды": "cifras equivocadas",
        "вычтено наоборот": "resta al revés",
        "не сократил": "sin simplificar",
        "не до конца": "no del todo",
        "сокращение": "simplificación",
        "без деления": "sin dividir",
        "знаменатели тоже": "denominadores también",
        "не сокращено": "no simplificada",
        "без переворота": "sin dar la vuelta",
        "перевод дроби": "conversión",
        "мимо на целую": "fallo de un entero",
        "поменялись местами": "cambiados de lugar",
        "без числителя": "sin numerador",
        "без умножения": "sin multiplicar",
        "без целой части": "sin parte entera",
        "без знаменателей": "sin denominadores",
        "лишнее приведение": "conversión de más",
        "другое действие": "otra operación",
        "одна доля": "una parte",
        "остаток": "lo que sobra",
        "мимо на долю": "fallo de una parte",
        "приведена одна": "solo una convertida",
        "не та дробь": "fracción equivocada",
        "ошибка": "error",
        "мимо на десяток": "fallo de una decena",
        "Раздел закрыт": "Sección cerrada",
        "Этот раздел пока закрыт. Его открывает репетитор.": "Esta sección está cerrada por ahora. La abre tu profesor.",
        "В этом разделе тебе открыто: %1. Остальное открывает репетитор.": "En esta sección tienes abierto: %1. Lo demás lo abre tu profesor.",
        "весь раздел": "toda la sección",
        "открыт полностью": "abierta del todo",
        "Эту звезду репетитор ещё не открыл": "Tu profesor aún no ha abierto esta estrella",
        "%1★ откроет репетитор": "%1★ la abrirá tu profesor",
        "всё": "todo",
        "<div class=\"menu-empty\">Загружаю…</div>": "<div class=\"menu-empty\">Cargando…</div>",
        "<div class=\"menu-empty\">Ни одной ошибки за миссию.<br>Так держать!</div>": "<div class=\"menu-empty\">Ni un solo error en esta misión.<br>¡Sigue así!</div>",
        "<div class=\"menu-empty\">Пока мало данных.<br>Реши несколько примеров — здесь появится разбор по темам.</div>": "<div class=\"menu-empty\">Aún hay pocos datos.<br>Resuelve unos cuantos ejercicios y aquí verás tus temas.</div>",
        "<div class=\"menu-empty\">Пока пусто.<br>Реши несколько примеров — здесь появится карта.</div>": "<div class=\"menu-empty\">Aún está vacío.<br>Resuelve unos cuantos ejercicios y aparecerá el mapa.</div>",
        "<div class=\"trend-empty\">Мало данных<br>для кривой</div>": "<div class=\"trend-empty\">Pocos datos<br>para la gráfica</div>",
        "<span class=\"compound-question\"><span class=\"task-label\">Найди дробь от числа:</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">от %2</span></span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Calcula la fracción de un número:</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">de %2</span></span></span>",
        "<span class=\"compound-question\"><span class=\"task-label\">Сократи дробь:</span><span class=\"frac-row\">%1</span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Simplifica la fracción:</span><span class=\"frac-row\">%1</span></span>",
        "Динамика за период": "Evolución en el periodo",
        "Итоги за сегодня": "Resumen de hoy",
        "Достижения за период": "Logros del periodo",
        "За этот период занятий не было.": "En este periodo no hubo práctica.",
        "За один день сравнивать не с чем — здесь средние за этот день.": "Con un solo día no hay con qué comparar: aquí están las medias de ese día.",
        "Для сравнения половин периода данных пока мало — здесь показаны средние за весь период.": "Aún hay pocos datos para comparar las dos mitades del periodo: aquí están las medias de todo el periodo.",
        "Где именно ошибается": "Dónde están exactamente los errores",
        "Ударный режим": "Racha",
        "За выбранный период: %1": "En el periodo elegido: %1",
        "За всё время: %1": "Desde siempre: %1",
        "В среднем за день занятий: %1": "De media por día de práctica: %1",
        "Сегодня: %1 из %2": "Hoy: %1 de %2",
        "Цель — %1 примеров в день": "El objetivo es %1 ejercicios al día",
        "Верно %1 из %2 за период": "%1 de %2 correctas en el periodo",
        "%1 на пример за период": "%1 por ejercicio en el periodo",
        "Это примерно %1 в минуту": "Son unos %1 por minuto",
        "Ближайшая цель — %1 в теме %2: %3, сейчас %4": "Próximo objetivo: %1 en %2: %3, ahora %4",
        "%1 — решено %2": "%1 — %2 resueltos",
        "Пазлов": "Puzles",
        "Те же ошибки, но разложенные по клеткам: раздел, действие, звезда.\n                    Отвечает на вопрос, которого не задать общему списку, — ошибается\n                    вразнобой или дыра в одном конкретном месте.": "Los mismos errores, pero repartidos por casillas: sección, operación, estrella. Responde a lo que la lista de arriba no puede: si los errores están dispersos o hay una laguna en un sitio concreto.",
        "Две оговорки, без которых эти доли врут. Вид ошибки определяется по тому,\n                    какой из показанных вариантов нажали: если нужного неверного ответа на\n                    экране не было, ошибка и не запишется. Поэтому доли сравнимы внутри одного\n                    раздела, но не между разделами. И отдельно: большая доля «другой ошибки» —\n                    это обычно не дыра в знании, а спешка и случайные нажатия.": "Dos advertencias, sin las cuales estos porcentajes engañan. El tipo de error se decide según la opción que se pulsó: si la respuesta equivocada correspondiente no estaba en pantalla, el error no se registra. Por eso los porcentajes se pueden comparar dentro de una sección, pero no entre secciones. Además: un porcentaje alto de «otro error» no suele ser una laguna de conocimiento, sino prisa y toques al azar.",
        "ошибки": "errores",
        "ошибок": "errores",
        "Точность на общих темах": "Precisión en los temas comunes",
        "Скорость на общих темах": "Velocidad en los temas comunes",
        "%1★ против %2★": "%1★ frente a %2★",
        "Во второй половине примеры стали сложнее: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "En la segunda mitad los ejercicios fueron más difíciles: de media, %1. Por eso comparamos solo los temas que aparecen en las dos mitades.",
        "Во второй половине примеры стали проще: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "En la segunda mitad los ejercicios fueron más fáciles: de media, %1. Por eso comparamos solo los temas que aparecen en las dos mitades.",
        "Во второй половине примеры стали сложнее: в среднем %1. Половины напрямую не сравниваются — это переход на новое, а не спад.": "En la segunda mitad los ejercicios fueron más difíciles: de media, %1. Las mitades no se comparan directamente: es un paso a algo nuevo, no un bajón.",
        "Во второй половине примеры стали проще: в среднем %1. Половины напрямую не сравниваются.": "En la segunda mitad los ejercicios fueron más fáciles: de media, %1. Las mitades no se comparan directamente.",
        "точность": "precisión",
        "скорость": "velocidad",
        "без переноса": "sin llevadas",
        "⚡ Скорость": "⚡ Velocidad",
        "сейчас %1": "ahora %1",
        "Взято: %1": "Conseguido: %1",
        "ниже взятой медали": "por debajo de tu medalla",
        "%1 ещё %2": "%1: faltan %2",
        "%1: закрыто полностью.": "%1: cerrado del todo.",
        "📈 Новых медалей за темы: %1": "📈 Medallas nuevas en los temas: %1",
        "Каждые 180 дней занятия сворачиваются в карточку — подробности за те дни\n                        уже не хранятся, а итоги остаются навсегда.": "Cada 180 días tu práctica se guarda en una tarjeta: los detalles de esos días se borran, pero los resultados se quedan para siempre.",
        "Строки — действия, столбцы — уровни сложности. Зелёный значит уверенно\n                    (85% верных и выше), жёлтый — есть над чем поработать, красный — тема\n                    только началась. Если решено меньше 25 примеров, в клетке стоит их число,\n                    а цвета нет: судить о точности по такой горстке рано. Пустая клетка:\n                    до неё ещё не дошли.": "Las filas son operaciones y las columnas, niveles de dificultad. Verde significa dominado (85% de aciertos o más), amarillo: hay que trabajarlo, rojo: el tema acaba de empezar. Si hay menos de 25 ejercicios resueltos, la casilla muestra su número y no tiene color: con tan pocos aún es pronto para juzgar la precisión. Casilla vacía: aún no has llegado ahí.",
        "🧩 Текущий пазл": "🧩 Puzle actual",
        "🧩 Пазл собирается:": "🧩 Puzle en marcha:",
        "🧩 Пазл собран! Покажу в конце миссии.": "🧩 ¡Puzle completo! Te lo enseño al final de la misión.",
        "🧩 пазлов:": "🧩 puzles:",
        "🔵 Положительные": "🔵 Positivos",
        "🟢 Положительные": "🟢 Positivos",
        "🧮 Дроби": "🧮 Fracciones",
        "Раздел": "Sección",
        "Язык: Русский": "Idioma: Español",
        "Профили на этом устройстве": "Perfiles en este dispositivo",
        "Добавить профиль": "Añadir perfil",
        "Добавить по логину": "Añadir por usuario",
        "Профиль появится в списке на этом устройстве — переключаться можно будет без пароля.": "El perfil aparecerá en la lista de este dispositivo y podrás cambiar a él sin contraseña.",
        "Профилей пока нет.": "Aún no hay perfiles.",
        "<div class=\"menu-empty\">Профилей пока нет.</div>": "<div class=\"menu-empty\">Aún no hay perfiles.</div>",
        "Как показывать в списке": "Cómo se ve en la lista",
        "Сохранить": "Guardar",
        "Создать": "Crear",
        "Применить": "Aplicar",
        "Логин — от 6 до 20 символов.": "El usuario debe tener de 6 a 20 caracteres.",
        "6–20 символов, можно имя + число": "6–20 caracteres, vale un nombre + un número",
        "Пароль — минимум 8 символов.": "La contraseña debe tener al menos 8 caracteres.",
        "Пароль для «%1».": "Contraseña de «%1».",
        "Пароль изменён": "Contraseña cambiada",
        "Не удалось сменить пароль.": "No se pudo cambiar la contraseña.",
        "Этот код уже занят, придумай другой.": "Ese usuario ya está ocupado, elige otro.",
        "Пропадёт всё: прогресс, пазл, коллекция, достижения и сам логин «%1». Восстановить будет нельзя.": "Se borrará todo: progreso, puzle, colección, logros y el propio usuario «%1». No se podrá recuperar.",
        "Ничего не изменилось.": "No ha cambiado nada.",
        "Доступ обновлён: %1.": "Acceso actualizado: %1.",
        "Не удалось изменить «%1».": "No se pudo cambiar «%1».",
        "Такой набор режимов сервер не принял.": "El servidor no aceptó esa combinación de modos.",
        "Этот раздел так не открывается.": "Esta sección no se abre así.",
        "<1 мин": "<1 min",
        "🔊 <span>Звук включён</span>": "🔊 <span>Sonido activado</span>",
        "<span class=\"lang-toggle-flag\">🇷🇺</span> <span>Язык: Русский</span>": "<span class=\"lang-toggle-flag\">🇪🇸</span> <span>Idioma: Español</span>",
        "отозван": "revocado",
        "Итоги за вчера": "Resumen de ayer",
        "В этот день занятий не было.": "Ese día no hubo práctica.",
        "Введи логин.": "Escribe tu usuario.",
        "<span class=\"list-row-badge\">Сейчас</span>": "<span class=\"list-row-badge\">Ahora</span>",
        " и ": " y ",
        "Эта часть ещё не включена на сервере.": "Esta parte aún no está activada en el servidor.",
        "Не удалось прочитать доступ ученика.": "No se pudo cargar el acceso del alumno.",
        "Что открыто ученику": "Qué tiene abierto el alumno",
        "Ученик: %1. Меняется сразу, без кода.": "Alumno: %1. Los cambios se aplican al momento, sin código.",
        "Это не твой ученик.": "Este alumno no es tuyo.",
        "; и ещё %1": "; y %1 más",
        "%1 занятий не было.": "%1 no hubo práctica.",
        "%1 решено %2, %3% верных.": "%1: %2 resueltos, %3% de aciertos.",
        "%1 — %2, решено %3, %4% верных.": "%1: %2, %3 resueltos, %4% de aciertos.",
        "Последнюю неделю занятий не было.": "La última semana no hubo práctica.",
        "Открыта новая звезда: %1.": "Nueva estrella desbloqueada: %1.",
        "Открыты новые звёзды: %1.": "Nuevas estrellas desbloqueadas: %1.",
        "; и ещё в одной теме": "; y en un tema más",
        "Новые награды: %1.": "Nuevos premios: %1.",
        "Начали новое: %1.": "Ha empezado algo nuevo: %1.",
        "Во второй половине перешли на более сложные примеры — сравнивать с началом периода пока рано.": "En la segunda mitad pasó a ejercicios más difíciles: aún es pronto para comparar con el inicio del periodo.",
        "Во второй половине примеры были проще, чем в начале периода.": "En la segunda mitad los ejercicios fueron más fáciles que al inicio del periodo.",
        "Во второй половине добавились более сложные примеры.": "En la segunda mitad se añadieron ejercicios más difíciles.",
        "Во второй половине примеры стали проще.": "En la segunda mitad los ejercicios fueron más fáciles.",
        "Ученик: %1": "Alumno: %1",
        "«Почти» (счёт верный, но ответ не сокращён): %1": "«Casi» (el cálculo está bien, pero el resultado no está simplificado): %1",
        "Пробный · ": "Prueba · ",
        "Это проверка: ничего не открыто и не записано. У ученика здесь был бы такой же результат.": "Esto es una comprobación: no se ha desbloqueado ni guardado nada. Un alumno obtendría aquí el mismo resultado.",
        "За всё время": "Desde siempre",
        "За неделю": "En la última semana",
        "За месяц": "En el último mes",
        "За три месяца": "En los últimos tres meses",
        "За полгода": "En los últimos seis meses",
        "Сообщение скопировано.": "Mensaje copiado.",
        "Родителям": "Para las familias",
        "Не удалось загрузить данные ученика.": "No se pudieron cargar los datos del alumno.",
        "Комментарий для родителей": "Comentario para las familias",
        "Идёт первой строкой сообщения — здесь имя, обращение и всё личное. Цифры ниже подставятся сами.": "Va en la primera línea del mensaje: aquí el nombre, el saludo y todo lo personal. Las cifras de abajo se añaden solas.",
        "Например: Здравствуйте! Маша уверенно считает в уме до 20, дроби беру помедленнее.": "Por ejemplo: ¡Hola! Lucía calcula de cabeza hasta 20 con seguridad; las fracciones las vamos llevando más despacio.",
        " <span class=\"arrow %1\">%2%3 с</span>": " <span class=\"arrow %1\">%2%3 s</span>",
        "<div class=\"report-empty\">За этот период данных по темам пока мало.</div>": "<div class=\"report-empty\">En este periodo aún hay pocos datos por temas.</div>",
        "<div class=\"report-empty\">В этот период новых достижений не было.</div>": "<div class=\"report-empty\">En este periodo no hubo logros nuevos.</div>",
        "%1%2": "%1%2",
        "<div class=\"menu-empty\">Пока нет учеников.<br>Добавь первого кнопкой ниже.</div>": "<div class=\"menu-empty\">Aún no hay alumnos.<br>Añade el primero con el botón de abajo.</div>",
        " Проверь, занимается ли и доходит ли прогресс.": " Comprueba si practica y si su progreso se está sincronizando.",
        "⚠️ на связи ещё не было ни разу": "⚠️ aún no se ha conectado nunca",
        "📄 Без папки": "📄 Sin carpeta",
        "Папка ученика": "Carpeta del alumno",
        "Название папки": "Nombre de la carpeta",
        "например: 5 класс": "por ejemplo: 5.º de Primaria",
        "Пустое поле — убрать из папки.": "Déjalo vacío para sacarlo de la carpeta.",
        "Не удалось загрузить статистику ученика.": "No se pudieron cargar las estadísticas del alumno.",
        "Новый ученик": "Nuevo alumno",
        "Логин и пароль нужно будет передать ученику — под ними он войдёт со своего устройства.": "Tendrás que darle al alumno el usuario y la contraseña: con ellos entrará desde su dispositivo.",
        "Логин ученика": "Usuario del alumno",
        "Добавлять учеников может только репетитор.": "Solo un profesor puede añadir alumnos.",
        "Не удалось создать ученика.": "No se pudo crear el alumno.",
        "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">Код и пароль ученика — передай их, чтобы он вошёл</div>": "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">Usuario y contraseña del alumno: dáselos para que pueda entrar</div>",
        "Не удалось создать ученика. Проверь интернет.": "No se pudo crear el alumno. Comprueba la conexión a internet.",
        "Пароль для ученика «%1». Старый перестанет работать сразу.": "Contraseña para el alumno «%1». La antigua dejará de funcionar al instante.",
        "Ученик: %1\nНовый пароль: %2\n\nПередай его — старый больше не работает,": "Alumno: %1\nNueva contraseña: %2\n\nPásasela: la antigua ya no funciona,",
        "\nа устройства, где он уже был введён, попросят войти заново.": "\ny los dispositivos donde ya estaba escrita pedirán iniciar sesión de nuevo.",
        "Удалить ученика?": "¿Eliminar al alumno?",
        "Ученик «%1» пропадёт насовсем — весь прогресс и сам логин, без возможности восстановить.": "El alumno «%1» desaparecerá para siempre: todo el progreso y el propio usuario, sin posibilidad de recuperarlos.",
        "Не удалось удалить ученика.": "No se ha podido eliminar al alumno.",
        "Ученик «%1» удалён.": "El alumno «%1» se ha eliminado.",
        "Выйти на других устройствах?": "¿Cerrar sesión en otros dispositivos?",
        "На всех остальных устройствах попросят войти заново — прогресс там останется на месте. Здесь ты продолжишь работать как ни в чём не бывало.": "Todos los demás dispositivos pedirán iniciar sesión de nuevo; el progreso que hay allí se queda donde está. Aquí sigues como si nada.",
        "Выйти везде": "Cerrar sesión en todas partes",
        "Не удалось связаться с сервером. Проверь интернет.": "No se ha podido conectar con el servidor. Comprueba tu conexión a internet.",
        "Сначала войди заново — на этом устройстве нет действующего входа.": "Primero vuelve a iniciar sesión: en este dispositivo no hay ninguna sesión activa.",
        "Не удалось закрыть входы. Попробуй ещё раз.": "No se han podido cerrar las sesiones. Inténtalo de nuevo.",
        "Других входов и не было.": "No había otras sesiones.",
        "Это не файл копии: не разобрать.": "Esto no es un archivo de copia: no se puede leer.",
        "Это не файл копии: нет списка профилей.": "Esto no es un archivo de copia: no tiene lista de perfiles.",
        "Копия другого формата (%1), эта версия читает %2.": "La copia tiene otro formato (%1); esta versión lee %2.",
        "В копии нет ни одного профиля с данными.": "La copia no tiene ningún perfil con datos.",
        "Восстановить из копии": "Restaurar desde una copia",
        "Вставь сюда содержимое файла копии целиком.": "Pega aquí todo el contenido del archivo de copia.",
        "Копия": "Copia",
        "Тот самый текст, который выдаёт «Выгрузить прогресс»": "El texto que te da «Exportar progreso»",
        "Разобрать": "Leer",
        "Твой профиль": "Tu perfil",
        "Ни один профиль из копии не найден: ни твой, ни ученики.": "No se ha encontrado ninguno de los perfiles de la copia: ni el tuyo ni los de tus alumnos.",
        "%1: сейчас %2 верных → станет %3": "%1: ahora %2 correctas → serán %3",
        "Не найдены и тронуты не будут: %1.": "No encontrados, no se tocarán: %1.",
        "Заменить прогресс?": "¿Reemplazar el progreso?",
        "Прогресс будет заменён содержимым копии. Отменить это нельзя.": "El progreso se reemplazará por el contenido de la copia. No se puede deshacer.",
        "Заменить": "Reemplazar",
        "Восстанавливаю…": "Restaurando…",
        "Восстановлено не всё": "No se ha restaurado todo",
        "Получилось: %1. Не получилось: %2.": "Restaurados: %1. Fallidos: %2.",
        "Проверь интернет и попробуй ещё раз — уже восстановленное повторной попыткой не испортится.": "Comprueba tu conexión a internet e inténtalo de nuevo: lo que ya se ha restaurado no se estropeará con otro intento.",
        "Восстановлено профилей: %1. Приложение сейчас перезапустится.": "Perfiles restaurados: %1. La aplicación se reiniciará ahora.",
        "Собираю данные…": "Reuniendo los datos…",
        "Не получилось": "No ha funcionado",
        "Не удалось собрать копию. Проверь интернет и попробуй ещё раз.": "No se ha podido preparar la copia. Comprueba tu conexión a internet e inténtalo de nuevo.",
        " До сервера достучаться не удалось, учеников в копии нет — проверь интернет и сделай копию ещё раз.": " No se ha podido conectar con el servidor, así que la copia no tiene alumnos: comprueba tu conexión a internet y vuelve a hacer la copia.",
        " Не удалось получить ещё %1 — попробуй позже.": " No se han podido obtener %1 más; inténtalo más tarde.",
        "Резервная копия": "Copia de seguridad",
        "Текст выделен — скопируй его сам.": "El texto está seleccionado: cópialo tú.",
        "Скачать файл": "Descargar el archivo",
        "Скачать не вышло — скопируй текст.": "No se ha podido descargar: copia el texto.",
        "сложение": "suma",
        "вычитание": "resta",
        "умножение": "multiplicación",
        "деление": "división",
        "сокращение дробей": "simplificar fracciones",
        "перевод дробей": "convertir fracciones",
        "дробь от числа": "fracción de un número",
        "положительных чисел": "de números positivos",
        "отрицательных чисел": "de números negativos",
        "десятичных дробей": "de números decimales",
        "дробей": "de fracciones",
        "бронза": "bronce",
        "серебро": "plata",
        "золото": "oro",
        "алмаз": "diamante",
        "легенда": "leyenda",
        "по скорости": "por velocidad",
        "по точности": "por precisión",
        "по количеству": "por cantidad",
        "%1 пример": "%1 ejercicio",
        "%1 примеров": "%1 ejercicios",
        "%1 занятие": "%1 día de práctica",
        "%1 занятий": "%1 días de práctica",
        "Последние %1 неделю занятий не было.": "Lleva %1 semana sin practicar.",
        "Последние %1 недель занятий не было.": "Lleva %1 semanas sin practicar.",
        "; и ещё в %1 теме": "; y en %1 tema más",
        "; и ещё в %1 темах": "; y en %1 temas más",
        "За %1 день": "En el último %1 día",
        "За %1 дней": "En los últimos %1 días",
        "%1 ученик не выходит на связь больше недели.": "%1 alumno lleva más de una semana sin conectarse.",
        "%1 учеников не выходят на связь больше недели.": "%1 alumnos llevan más de una semana sin conectarse.",
        "⚠️ молчит %1 день": "⚠️ sin noticias desde hace %1 día",
        "⚠️ молчит %1 дней": "⚠️ sin noticias desde hace %1 días",
        "⏳ не было %1 день": "⏳ ausente desde hace %1 día",
        "⏳ не было %1 дней": "⏳ ausente desde hace %1 días",
        "%1 ученик": "%1 alumno",
        "%1 учеников": "%1 alumnos",
        "Закрыт %1 вход.": "%1 sesión cerrada.",
        "Закрыто %1 входов.": "%1 sesiones cerradas.",
        "В копии %1 профиль.": "La copia tiene %1 perfil.",
        "В копии %1 профилей.": "La copia tiene %1 perfiles.",
        "📄 Отчёт": "📄 Informe",
        "Для родителей": "Para las familias",
        "Мои ученики": "Mis alumnos",
        "Добавить ученика": "Añadir alumno",
        "Вход на устройствах": "Sesiones en dispositivos",
        "Каждый вход с нового устройства или из нового окна живёт 90 дней и остаётся действующим ключом от аккаунта. Если какое-то устройство больше не твоё — закрой на нём вход.": "Cada inicio de sesión desde un dispositivo o una ventana nuevos dura 90 días y sigue siendo una llave válida de la cuenta. Si un dispositivo ya no es tuyo, cierra la sesión en él.",
        "Выйти на других устройствах": "Cerrar sesión en otros dispositivos",
        "Копия прогресса — твоего и всех учеников. Сервер один, и если с ним что-то случится, взять данные будет больше неоткуда. Сохраняй копию хотя бы иногда.": "Una copia del progreso: el tuyo y el de todos tus alumnos. Solo hay un servidor, y si le pasa algo, no habrá otro sitio de donde sacar los datos. Guarda una copia al menos de vez en cuando.",
        "Выгрузить прогресс": "Exportar progreso",
        "🎓 Пробный экзамен": "🎓 Examen de prueba",
        "🎓 Пробный экзамен на %1★": "🎓 Examen de prueba de %1★",
        "Или пройди экзамен на %1★ по действию «%2»: %3 примеров по %4 секунд, нужно %5 верных. Сдашь — звезда откроется сразу, вместе со всеми, что ниже.": "O haz el examen de %1★ de %2: %3 ejercicios, %4 segundos cada uno, necesitas %5 respuestas correctas. Si apruebas, la estrella se abre al momento, junto con todas las de debajo.",
        "Пройти экзамен на %1★": "Hacer el examen de %1★",
        "%1 — экзамен не сдан, %2": "%1 — examen no aprobado, %2",
        "Верных: %1 · нужно %2 из %3": "Correctas: %1 · necesitas %2 de %3",
        "✓ Верно": "✓ Correcto",
        "✗ Неверно. Правильный ответ: %1": "✗ Incorrecto. La respuesta correcta: %1",
        "⏱ Время вышло. Правильный ответ: %1": "⏱ Se acabó el tiempo. La respuesta correcta: %1",
        "Где были ошибки": "Dónde hubo errores",
        "%1 · верно: %2 · время вышло": "%1 · correcta: %2 · se acabó el tiempo",
        "%1 · верно: %2 · твой ответ: %3": "%1 · correcta: %2 · tu respuesta: %3",
        "Верных: %1 из %2": "Correctas: %1 de %2",
        "🎓 Пробный: %1★ сдана": "🎓 Prueba: %1★ aprobada",
        "🎓 Пробный: %1★ не сдана": "🎓 Prueba: %1★ no aprobada",
        "Экзамен на %1★ сдан, но записать результат не вышло. Пройди экзамен ещё раз, когда будет связь.": "Has aprobado el examen de %1★, pero no se ha podido guardar el resultado. Vuelve a hacer el examen cuando haya conexión.",
        "🔓 %1★ открыта!": "🔓 ¡%1★ abierta!",
        "%1 — экзамен сдан. Звёзды до %2★ открыты: проходи их, когда захочешь, ради пазлов и задач.": "%1 — examen aprobado. Todas las estrellas hasta %2★ están abiertas: juégalas cuando quieras, por los puzles y los problemas.",
        "%1, а нужно %2. Потренируйся на %3★ и пересдай завтра.": "%1, pero necesitas %2. Practica en %3★ y vuelve a intentarlo mañana.",
        "Комментарий": "Nota",
        "Комментарий: имя, обращение, всё личное": "Nota: nombre, saludo, cualquier cosa personal",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">Смотреть</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"К уроку\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Отчёт родителям\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"Что открыто\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Папка\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Сменить пароль\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Отпустить\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Удалить\">🗑️</button>\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">Ver</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"Para la clase\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Informe para la familia\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"Qué está abierto\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Carpeta\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Cambiar contraseña\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Liberar\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Eliminar\">🗑️</button>\n                ",
        "Только положительные, сложение и вычитание. Три класса не пересекаются\n                        и в сумме дают всю клетку. «Через сотню» — подмножество, а не четвёртый\n                        класс, поэтому его строка считается отдельно. Клетки, где ответов меньше\n                        двадцати, показаны приглушённо: считать по ним рано.": "Solo números positivos, suma y resta. Las tres clases no se solapan y juntas cubren toda la casilla. «Pasando de la centena» es un subconjunto, no una cuarta clase, por eso su fila se cuenta aparte. Las casillas con menos de veinte respuestas se ven atenuadas: aún es pronto para juzgarlas.",
        "✓ Прогресс сохранён": "✓ Progreso guardado",
        "Сохраняю…": "Guardando…",
        "☁️ Нет связи — сохранится позже": "☁️ Sin conexión: se guardará más tarde",
        "⚠️ Войди заново — пока прогресс сохраняется только на этом устройстве": "⚠️ Vuelve a iniciar sesión: de momento tu progreso solo se guarda en este dispositivo",
        "👁 Показать": "👁 Mostrar",
        "🙈 Спрятать": "🙈 Ocultar",
        "📚 Ученик · репетитор %1": "📚 Alumno · profesor %1",
        "Логин скопирован.": "Usuario copiado.",
        "Открыть нескольким": "Abrir a varios",
        "Пока нет учеников.": "Aún no hay alumnos.",
        "Кому открыть": "A quién abrir",
        "Отметь учеников. Что открыть — на следующем шаге.": "Marca los alumnos. Qué abrir, en el siguiente paso.",
        "Дальше": "Siguiente",
        "Отметь хотя бы одного ученика.": "Marca al menos un alumno.",
        "Все ученики · %1": "Todos los alumnos · %1",
        "Что открыть": "Qué abrir",
        "Отмеченное откроется %1 ученику и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "Lo que marques se abrirá a %1 alumno y se sumará a lo que ya está abierto. Aquí no se puede cerrar nada.",
        "Отмеченное откроется %1 ученикам и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "Lo que marques se abrirá a %1 alumnos y se sumará a lo que ya está abierto. Aquí no se puede cerrar nada.",
        "Открыть": "Abrir",
        "%1: ничего не отмечено.": "%1: no hay nada marcado.",
        "Отметь, что открыть.": "Marca qué abrir.",
        "Открываю": "Abriendo",
        "%1 из %2…": "%1 de %2…",
        "Открыто %1 ученику.": "Abierto a %1 alumno.",
        "Открыто %1 ученикам.": "Abierto a %1 alumnos.",
        "У %1 ученика всё это уже было открыто.": "%1 alumno ya tenía todo esto abierto.",
        "У %1 учеников всё это уже было открыто.": "%1 alumnos ya tenían todo esto abierto.",
        "Не тронуто, чтобы ничего не закрыть: там звёзды уже открыты в обход золота — %1.": "Se ha dejado igual para no cerrar nada: allí ya hay estrellas abiertas sin el oro — %1.",
        "Уже открыто целиком, звёзды за золото, — в обход золота не добавлено: %1.": "Ya está todo abierto, con estrellas que se ganan con el oro; no se ha añadido nada sin el oro: %1.",
        "Поправить можно через ⭐ у ученика.": "Puedes ajustarlo con la ⭐ junto al alumno.",
        "Не получилось: %1. Можно повторить — уже открытое не задвоится.": "No ha funcionado: %1. Puedes repetirlo: lo que ya está abierto no se duplicará.",
        "У меня есть код репетитора": "Tengo un código de mi profesor",
        "Пригласить ученика": "Invitar a un alumno",
        "%1 минуту": "%1 minuto",
        "%1 минут": "%1 minutos",
        "Слишком много неверных попыток. Попробуй через %1.": "Demasiados intentos fallidos. Inténtalo dentro de %1.",
        "Неверный код или пароль. Следующая попытка — через %1.": "Usuario o contraseña incorrectos. Siguiente intento dentro de %1.",
        "Слишком много неверных кодов. Попробуй через %1.": "Demasiados códigos incorrectos. Inténtalo dentro de %1.",
        "Такого кода нет или он уже не действует. Следующая попытка — через %1.": "Este código no existe o ya no es válido. Siguiente intento dentro de %1.",
        "Такого кода нет или он уже не действует. Проверь буквы или попроси у репетитора новый.": "Este código no existe o ya no es válido. Revisa las letras o pide uno nuevo a tu profesor.",
        "Этот аккаунт уже привязан к репетитору.": "Esta cuenta ya está vinculada a un profesor.",
        "Не получилось. Попробуй ещё раз.": "No ha funcionado. Inténtalo de nuevo.",
        "Приглашать учеников может только репетитор.": "Solo un profesor puede invitar a alumnos.",
        "Неиспользованных приглашений уже тридцать. Подожди, пока часть из них истечёт.": "Ya hay treinta invitaciones sin usar. Espera a que caduquen algunas.",
        "Не удалось создать приглашение.": "No se ha podido crear la invitación.",
        "Код приглашения. Действует 7 дней и только один раз. Ученик вводит его у себя: Профиль → «У меня есть код репетитора». Весь его прогресс сохранится.": "Código de invitación. Vale durante 7 días y solo una vez. El alumno lo escribe en su dispositivo: Perfil → «Tengo un código de mi profesor». Todo su progreso se conserva.",
        "📋 Скопировать код": "📋 Copiar el código",
        "Код скопирован.": "Código copiado.",
        "Код приглашения": "Código de invitación",
        "Код репетитора": "Código del profesor",
        "Введи код, который дал тебе репетитор. Весь твой прогресс сохранится.": "Escribe el código que te ha dado tu profesor. Todo tu progreso se conservará.",
        "Введи код.": "Escribe el código.",
        "Репетитор: %1": "Profesor: %1",
        "Привязать к репетитору?": "¿Vincular a un profesor?",
        "Репетитор будет видеть твой прогресс, открывать новые разделы и сможет сбросить пароль, если ты его забудешь. Весь прогресс сохранится. Отвязать аккаунт может только репетитор.": "Tu profesor verá tu progreso, abrirá secciones nuevas y podrá restablecer tu contraseña si la olvidas. Todo tu progreso se conserva. Solo el profesor puede desvincular la cuenta.",
        "Привязать": "Vincular",
        "Готово! Твой репетитор — %1.": "¡Listo! Tu profesor es %1.",
        "Готово! Аккаунт привязан к репетитору.": "¡Listo! La cuenta está vinculada a tu profesor.",
        "Отпустить ученика?": "¿Liberar al alumno?",
        "«%1» станет самостоятельным аккаунтом. Прогресс и открытые разделы останутся у него, а из твоего списка он пропадёт, и пароль ему ты сбросить уже не сможешь. Вернуть — только новым приглашением.": "«%1» pasará a ser una cuenta independiente. El progreso y las secciones abiertas se quedan en ella, pero desaparecerá de tu lista y ya no podrás restablecer su contraseña. Para recuperarla, envía una invitación nueva.",
        "Отпустить": "Liberar",
        "Не удалось отпустить ученика.": "No se ha podido liberar al alumno.",
        "«%1» теперь занимается самостоятельно.": "«%1» ahora practica por su cuenta.",
        "Старый пароль не подошёл. Следующая попытка — через %1.": "La contraseña antigua no coincide. Siguiente intento dentro de %1.",
        "Неверный пароль — профиль не тронут. Следующая попытка — через %1.": "Contraseña incorrecta: el perfil no se ha tocado. Siguiente intento dentro de %1.",
        "Аккаунт ученика удаляет репетитор.": "La cuenta de un alumno la elimina el profesor.",
        "🔁 Повтори ошибки": "🔁 Repasa los errores",
        "%1 пример ждёт": "%1 ejercicio esperando",
        "%1 примеров ждут": "%1 ejercicios esperando",
        "В копилке нет ошибок — повторять нечего.": "La hucha de errores está vacía: no hay nada que repasar.",
        "🔁 %1 из %2": "🔁 %1 de %2",
        "В копилке %1 ошибка": "%1 error en la hucha",
        "В копилке %1 ошибок": "%1 errores en la hucha",
        "Реши каждую ошибку верно в": "Resuelve bien cada error en",
        "2 разных дня": "2 días distintos",
        "— и она уйдёт из копилки.": "— y saldrá de la hucha.",
        "уйдут сегодня, если решить верно": "salen hoy si los resuelves bien",
        "новые — нужно 2 дня": "nuevos: hacen falta 2 días",
        "сегодня уже засчитаны — повтори завтра": "hoy ya contados: repásalos mañana",
        "Показать ошибки ▾": "Mostrar errores ▾",
        "Скрыть ▴": "Ocultar ▴",
        "сегодня уйдёт": "sale hoy",
        "нужно 2 дня": "hacen falta 2 días",
        "повтори завтра": "repásalo mañana",
        "Реши верно — и ошибка уйдёт из копилки": "Resuélvelo bien y el error saldrá de la hucha",
        "Первый день: реши верно сегодня, второй — завтра": "Primer día: resuélvelo bien hoy; segundo día: mañana",
        "Сегодня эта ошибка уже засчитана — завтра ещё раз": "Este error ya cuenta por hoy: otra vez mañana",
        "Похож на твою ошибку %1. ": "Parecido a tu error %1. ",
        "✅ Ушли из копилки": "✅ Han salido de la hucha",
        "●○ Первый день есть — повтори завтра": "●○ Primer día hecho: repásalo mañana",
        "○○ Снова ошибка — дни считаются заново": "○○ Otro error: los días empiezan de cero",
        "Каждую ошибку реши верно в 2 разных дня — и она уйдёт из копилки.": "Resuelve bien cada error en 2 días distintos y saldrá de la hucha.",
        "В копилке ошибок": "En la hucha de errores",
        "пример ждёт повтора": "ejercicio esperando repaso",
        "примеров ждут повтора": "ejercicios esperando repaso",
        "Копилка ошибок пуста": "La hucha de errores está vacía",
        "все ошибки выучены": "todos los errores aprendidos",
        "📚 Домашнее задание": "📚 Deberes",
        "домашнее задание": "deberes",
        "Выполнено!": "¡Hecho!",
        "без срока": "sin fecha límite",
        "⏰ срок был %1": "⏰ era para el %1",
        "⏰ срок — сегодня": "⏰ para hoy",
        "срок — завтра": "para mañana",
        "до %1": "hasta el %1",
        "сделано": "hecho",
        "к завтра": "para mañana",
        "через 3 дня": "en 3 días",
        "через неделю": "en una semana",
        "Действие": "Operación",
        "Звезда": "Estrella",
        "Сколько верных ответов": "Cuántas respuestas correctas",
        "Срок": "Fecha límite",
        "или своё число": "o tu propio número",
        "%1 верный ответ": "%1 respuesta correcta",
        "%1 верных ответов": "%1 respuestas correctas",
        "Засчитываются верные ответы в этой клетке без подсказок — с той минуты, как задание выдано. Если звезда у ученика закрыта, она откроется.": "Cuentan las respuestas correctas en esta casilla sin pistas, desde el momento en que se ponen los deberes. Si el alumno tiene la estrella cerrada, se abrirá.",
        "Задано %1 ученику.": "Puestos a %1 alumno.",
        "Задано %1 ученикам.": "Puestos a %1 alumnos.",
        "Звезда открыта: %1.": "Estrella abierta: %1.",
        "Не задано — уже тридцать заданий: %1.": "No puestos: ya tienen treinta tareas — %1.",
        "Не задано — больше не твои ученики: %1.": "No puestos: ya no son tus alumnos — %1.",
        "Кому задать": "A quién poner",
        "Отметь учеников или папку целиком. Что задать — на следующем шаге.": "Marca alumnos o una carpeta entera. Qué poner, en el siguiente paso.",
        "Что задать": "Qué poner",
        "Задание получит %1 ученик.": "Lo recibirá %1 alumno.",
        "Задание получат %1 ученика.": "Lo recibirán %1 alumnos.",
        "Задание получат %1 учеников.": "Lo recibirán %1 alumnos.",
        "Задать": "Poner",
        "Сколько верных ответов — от 1 до 500.": "Cuántas respuestas correctas: de 1 a 500.",
        "Задавать домашние может только репетитор.": "Solo un profesor puede poner deberes.",
        "Срок не подошёл — выбери другой.": "Esa fecha límite no vale: elige otra.",
        "Не удалось задать.": "No se han podido poner los deberes.",
        "Задание выдано": "Deberes puestos",
        "✅ выполнено": "✅ hecho",
        "Не удалось загрузить задания.": "No se han podido cargar los deberes.",
        "📚 Домашние задания": "📚 Deberes",
        "Домашние задания": "Deberes",
        "Сделанное обновляется, когда ученик выходит на связь.": "Lo hecho se actualiza cuando el alumno se conecta.",
        "Пока ничего не задано.": "Aún no hay deberes.",
        "➕ Задать": "➕ Poner deberes",
        "Снять": "Quitar",
        "Снять задание?": "¿Quitar los deberes?",
        "«%2» больше не будет у %1 ученика. Решённое останется в его статистике.": "%1 alumno ya no tendrá «%2». Lo resuelto se queda en sus estadísticas.",
        "«%2» больше не будет у %1 учеников. Решённое останется в их статистике.": "%1 alumnos ya no tendrán «%2». Lo resuelto se queda en sus estadísticas.",
        "Не удалось снять задание.": "No se han podido quitar los deberes.",
        "%1 — открыто до %2★": "%1 — abierto hasta %2★",
        "🧭 Кому нужна помощь": "🧭 Quién necesita ayuda",
        "Смотрю, кто как занимается…": "Mirando cómo le va a cada uno…",
        "🧱 Застряли": "🧱 Se han atascado",
        "🚀 Готовы к новой звезде": "🚀 A punto para la siguiente estrella",
        "🎓 Сдали экзамен": "🎓 Han aprobado un examen",
        "⏰ Домашнее просрочено": "⏰ Deberes atrasados",
        "✅ Сделали домашнее": "✅ Deberes hechos",
        "%1 — точность %2%, ошибок %3": "%1 — precisión %2%, %3 errores",
        ", чаще всего: %1": ", lo más frecuente: %1",
        "%1 — золото взято, можно на %2★": "%1 — oro conseguido, puede pasar a %2★",
        "За неделю никто не застрял и ничего не ждёт — можно заниматься по плану.": "Esta semana nadie se ha atascado y no hay nada pendiente: se puede seguir con el plan.",
        "нет решения": "sin solución",
        "сократить %1": "simplificar %1",
        "%1 от %2": "%1 de %2",
        "%1 = %2, ответ был %3": "%1 = %2, respondió %3",
        "Подтянуть: %1 — точность %2% за две недели": "Reforzar: %1 — precisión %2% en dos semanas",
        "Продвинуть: %1 — до медали %2 ещё %3": "Avanzar: %1 — faltan %3 para la medalla de %2",
        "Новая звезда: %1 — золото взято, на %2★ ответов ещё нет": "Estrella nueva: %1 — oro conseguido, aún no hay respuestas en %2★",
        "🗒️ К уроку: %1": "🗒️ Para la clase: %1",
        "Занятий не было.": "No ha habido práctica.",
        "Дней с занятиями: %1 из 7": "Días con práctica: %1 de 7",
        "Верно %1, ошибок %2 — точность %3%": "%1 correctas, %2 errores — precisión %3%",
        "Время за игрой: %1": "Tiempo jugando: %1",
        "Частые ошибки за две недели": "Errores frecuentes en dos semanas",
        "Ошибок не было.": "No ha habido errores.",
        "Что взять на уроке": "Qué trabajar en la clase",
        "Пока мало ответов, чтобы что-то советовать.": "Aún hay pocas respuestas para recomendar algo.",
        "Не задано.": "No hay deberes.",
        "Копилка ошибок": "Hucha de errores",
        "Пусто — всё повторено.": "Vacía: todo repasado.",
        "📚 Задать домашнее": "📚 Poner deberes",
        "%1 пример ждёт повтора": "%1 ejercicio esperando repaso",
        "%1 примеров ждут повтора": "%1 ejercicios esperando repaso",
        "Друзья": "Amigos",
        "Друзья в приложении": "Amigos en la aplicación",
        "Не удалось узнать.": "No se ha podido cargar.",
        "Друзей пока нет.": "Aún no tienes amigos aquí.",
        "Имя — хотя бы две буквы.": "El nombre necesita al menos dos letras.",
        "Имя — не длиннее 20 знаков.": "El nombre puede tener como máximo 20 caracteres.",
        "В имени — только буквы, цифры, пробел и дефис.": "En el nombre solo letras, números, espacios y guiones.",
        "Слишком много цифр: телефон в имени писать нельзя.": "Demasiados números: no se puede poner un teléfono en el nombre.",
        "Не удалось загрузить друзей. Проверь интернет.": "No se han podido cargar tus amigos. Comprueba tu conexión a internet.",
        "🔄 Попробовать ещё раз": "🔄 Intentar de nuevo",
        "Загружаю друзей…": "Cargando amigos…",
        "Друзья видят твои звёзды, медали, серию дней и собранные пазлы. Ошибки и точность не видит никто. Подружиться можно только по коду и только если согласны оба.": "Tus amigos ven tus estrellas, medallas, racha de días y puzles completados. Nadie ve tus errores ni tu precisión. Solo podéis haceros amigos con un código y solo si los dos estáis de acuerdo.",
        "🤝 Включить друзей": "🤝 Activar amigos",
        "Мой код дружбы": "Mi código de amistad",
        "📋 Скопировать": "📋 Copiar",
        "🔄 Новый код": "🔄 Código nuevo",
        "Покажи код другу — пусть введёт его у себя. Давай код только тем, кого знаешь. Если код попал к чужим, нажми «Новый код» — старый перестанет работать.": "Enseña el código a un amigo para que lo escriba en su dispositivo. Da tu código solo a personas que conozcas. Si lo ha conseguido alguien desconocido, pulsa «Código nuevo» y el antiguo dejará de funcionar.",
        "Друзья видят тебя как «%1»": "Tus amigos te ven como «%1»",
        "✏️ Изменить": "✏️ Cambiar",
        "➕ Добавить друга": "➕ Añadir amigo",
        "Хотят дружить": "Quieren ser tus amigos",
        "Принять": "Aceptar",
        "Отклонить": "Rechazar",
        "Ждут ответа": "Esperando respuesta",
        "Отменить": "Retirar",
        "Друзья · %1": "Amigos · %1",
        "Пока никого. Обменяйтесь кодами — и увидите успехи друг друга.": "Aún nadie. Intercambiad códigos y veréis los avances del otro.",
        "📊 Участвовать в сравнении": "📊 Participar en la comparación",
        "Сравниваем верные ответы за неделю и серию дней. Видят только друзья, которые тоже включили сравнение. Неделя начинается в понедельник.": "Comparamos las respuestas correctas de esta semana y las rachas de días. Solo lo ven los amigos que también han activado la comparación. La semana empieza el lunes.",
        "Эта неделя": "Esta semana",
        "Пока никто из друзей не включил сравнение.": "Ninguno de tus amigos ha activado todavía la comparación.",
        "%1 (ты)": "%1 (tú)",
        "Имя для друзей": "Nombre para amigos",
        "Так тебя будут видеть друзья. Лучше только имя — без фамилии и телефона.": "Así te verán tus amigos. Mejor solo el nombre: sin apellidos ni teléfono.",
        "Имя": "Nombre",
        "Такое имя не подходит.": "Ese nombre no vale.",
        "Новый код дружбы?": "¿Código de amistad nuevo?",
        "Старый код перестанет работать сразу. Друзья и запросы останутся.": "El código antiguo dejará de funcionar al instante. Tus amigos y solicitudes se quedan.",
        "Сменить код": "Cambiar código",
        "Готово: код новый, старый больше не работает.": "Listo: código nuevo, el antiguo ya no funciona.",
        "Такого кода нет. Следующая попытка — через %1.": "Ese código no existe. Siguiente intento dentro de %1.",
        "Такого кода нет. Проверь буквы и цифры.": "Ese código no existe. Revisa las letras y los números.",
        "Это твой собственный код.": "Ese es tu propio código.",
        "Друзей уже пятьдесят — больше нельзя.": "Ya tienes cincuenta amigos: es el máximo.",
        "Двадцать запросов уже ждут ответа. Подожди, пока на них ответят.": "Ya hay veinte solicitudes esperando respuesta. Espera a que las respondan.",
        "По этому коду сейчас нельзя подружиться — слишком много друзей и запросов.": "Ahora no se puede hacer amistad con este código: demasiados amigos y solicitudes.",
        "Добавить друга": "Añadir amigo",
        "Введи код дружбы, который тебе показал друг.": "Escribe el código de amistad que te ha enseñado tu amigo.",
        "Код дружбы": "Código de amistad",
        "Позвать": "Enviar",
        "В коде шесть знаков.": "El código tiene seis caracteres.",
        "Запрос отправлен. Когда %1 примет его, вы станете друзьями.": "Solicitud enviada. Cuando %1 la acepte, seréis amigos.",
        "Готово! %1 теперь в друзьях.": "¡Listo! %1 ya está entre tus amigos.",
        "Этот запрос уже отправлен и ждёт ответа.": "Esta solicitud ya se ha enviado y está esperando respuesta.",
        "%1 уже в друзьях.": "%1 ya está entre tus amigos.",
        "Готово.": "Listo.",
        "Этот запрос уже не действует.": "Esta solicitud ya no es válida.",
        "🔥 Серия: %1 %2": "🔥 Racha: %1 %2",
        "🔥 Серии сейчас нет": "🔥 Ahora no tienes racha",
        "⭐ Звёзд взято: %1": "⭐ Estrellas conseguidas: %1",
        "Медали: %1": "Medallas: %1",
        "Медалей пока нет.": "Aún no hay medallas.",
        "💎 Задач за мастерство: %1": "💎 Problemas de maestría: %1",
        "🏆 Коллекция: %1 из %2": "🏆 Colección: %1 de %2",
        "Пазлов пока нет.": "Aún no hay puzles.",
        "Удалить из друзей": "Quitar de amigos",
        "Удалить из друзей?": "¿Quitar de amigos?",
        "«%1» пропадёт из твоего списка, а ты — из списка друга. Сообщения об этом никто не получит.": "«%1» desaparecerá de tu lista, y tú de la suya. Nadie recibirá ningún aviso.",
        "В имени нужна хотя бы одна буква.": "El nombre necesita al menos una letra."
    },
    challenges: {
        "integer+:add:1": {
            "diamond": {
                "task": "Se pasó una manzana de la primera cesta a la segunda, y ahora las dos tienen las mismas. ¿Cuántas manzanas más tenía la primera cesta?",
                "answer": "Dos más",
                "why": "La manzana salió de una cesta y entró en la otra, así que la diferencia se redujo en dos de golpe: 5 y 3 pasaron a ser 4 y 4."
            },
            "legend": {
                "task": "Piensa un número cualquiera. Súmale 5, luego otros 5, y luego réstale 10. ¿Qué te sale?",
                "answer": "El número que pensaste",
                "why": "Sumaste 10 y restaste 10: la suma y la resta se anularon y el número volvió a su sitio."
            }
        },
        "integer+:add:2": {
            "diamond": {
                "task": "Dos números suman 20, y uno es 4 mayor que el otro. ¿Qué números son?",
                "answer": "12 y 8",
                "why": "Quita la diferencia y quedan 16: dos mitades iguales de 8. Devuélvele la diferencia al mayor: 8 + 4 = 12."
            },
            "legend": {
                "task": "¿Cómo sumar rápido 68 + 27?",
                "answer": "95",
                "why": "Toma dos del segundo número: 68 + 2 = 70, y quedan 25 por sumar. Con números redondos es más fácil; solo no pierdas los dos que se movieron."
            }
        },
        "integer+:add:3": {
            "diamond": {
                "task": "Una casa tiene cinco plantas, y entre dos plantas seguidas hay un tramo de escalera. ¿Cuántos tramos hay de la primera planta a la quinta?",
                "answer": "Cuatro",
                "why": "Siempre hay un tramo menos que plantas: lo que cuentas son los huecos, no las plantas."
            },
            "legend": {
                "task": "Tres números seguidos suman 33. ¿Qué números son?",
                "answer": "10, 11 y 12",
                "why": "El número del medio es un tercio de la suma: 33 ÷ 3 = 11. Los vecinos están a cada lado, y lo que a uno le sobra al otro le falta, así que se compensan."
            }
        },
        "integer+:add:4": {
            "diamond": {
                "task": "¿Cómo saber la última cifra de 37 + 48 sin hacer toda la suma?",
                "answer": "Sumando 7 y 8",
                "why": "La última cifra solo depende de las unidades: 7 + 8 = 15, así que el resultado acaba en cinco. Las decenas no influyen nada en ella."
            },
            "legend": {
                "task": "¿Cuántas cifras hacen falta para numerar las páginas de un libro de la 1 a la 20?",
                "answer": "31",
                "why": "De la 1 a la 9 hay nueve páginas y nueve cifras. De la 10 a la 20 hay once páginas, y cada una lleva ya dos cifras: otras 22. En total 9 + 22 = 31. Veinte páginas, pero más cifras: las de dos cifras gastan dos cada una."
            }
        },
        "integer+:add:5": {
            "diamond": {
                "task": "Suma todos los números del 1 al 100. ¿Cuánto da?",
                "answer": "5050",
                "why": "Las parejas de los extremos siempre dan lo mismo: 1 + 100 = 101, 2 + 99 = 101. Hay cincuenta parejas así, luego 50 × 101 = 5050."
            },
            "legend": {
                "task": "En una habitación hay 4 personas, y cada una le dio la mano a cada una de las otras exactamente una vez. ¿Cuántos apretones de manos hubo?",
                "answer": "Seis",
                "why": "La primera da la mano a tres, la segunda a las dos que quedan, la tercera a la última: 3 + 2 + 1 = 6. Hay que contar parejas, no personas."
            }
        },
        "integer+:sub:1": {
            "diamond": {
                "task": "En un cuenco había 10 caramelos. Se comieron algunos y quedaron 4. Luego se añadieron caramelos y volvió a haber 10. ¿Cuántos se añadieron?",
                "answer": "Seis",
                "why": "Exactamente los mismos que se comieron: para volver al número de antes hay que añadir lo mismo que se quitó."
            },
            "legend": {
                "task": "A un número le restaron 3, luego otros 3, y salió 4. ¿Qué número había al principio?",
                "answer": "10",
                "why": "Ve hacia atrás: quedan 4, devuelve los dos treses: 4 + 3 + 3 = 10. Al ir hacia atrás, la resta siempre se convierte en suma."
            }
        },
        "integer+:sub:2": {
            "diamond": {
                "task": "Un hermano tiene 10 años y su hermana 6. Dentro de 5 años, ¿cuántos años mayor que su hermana será el hermano?",
                "answer": "Cuatro",
                "why": "La diferencia de edad no cambia nunca: los dos cumplieron cinco años más, así que la diferencia sigue igual."
            },
            "legend": {
                "task": "¿Cómo calcular rápido 63 − 29?",
                "answer": "34",
                "why": "Resta 30, que es fácil: 63 − 30 = 33. Has quitado uno de más, así que devuélvelo: 33 + 1 = 34."
            }
        },
        "integer+:sub:3": {
            "diamond": {
                "task": "A un número le quitaron 10, luego 20, y salió 30. ¿Qué número era?",
                "answer": "60",
                "why": "En total se quitaron 30, así que era 30 + 30 = 60. Dos restas seguidas se pueden juntar en una."
            },
            "legend": {
                "task": "¿Cuánto es 100 − (40 − 10)?",
                "answer": "70",
                "why": "Primero el paréntesis: 40 − 10 = 30, y 100 − 30 = 70. Si quitas el paréntesis sin pensar, te sale 50: al restar un paréntesis, restas todo lo que hay dentro."
            }
        },
        "integer+:sub:4": {
            "diamond": {
                "task": "A 100 le restaron 1, al resultado 2, luego 3 y luego 4. ¿Qué queda?",
                "answer": "90",
                "why": "Restar uno tras otro es lo mismo que restar el total: 1 + 2 + 3 + 4 = 10, y 100 − 10 = 90."
            },
            "legend": {
                "task": "En un autobús iban 20 personas. En una parada bajaron 8 y subieron 5. En la siguiente bajaron 4 y subieron 6. ¿Cuántas paradas hubo?",
                "answer": "Dos",
                "why": "Mientras se cuentan personas, se olvida lo que se ha preguntado. Todos esos ochos, cincos, cuatros y seises no tienen nada que ver con la respuesta: hay exactamente tantas paradas como se han nombrado. Conviene leer la pregunta antes de empezar a contar."
            }
        },
        "integer+:sub:5": {
            "diamond": {
                "task": "¿Cómo calcular rápido 1000 − 387 de cabeza?",
                "answer": "613",
                "why": "Resta por partes: 1000 − 300 = 700, luego − 80 = 620, luego − 7 = 613. Una cifra cada vez es más fácil que todo de golpe."
            },
            "legend": {
                "task": "¿Cuánto es 100 − 99 + 98 − 97 + 96 − 95 + … + 2 − 1?",
                "answer": "50",
                "why": "Agrúpalo en parejas: 100 − 99 = 1, 98 − 97 = 1, y así sucesivamente. Hay exactamente cincuenta parejas, y cada una da uno."
            }
        },
        "integer+:mul:1": {
            "diamond": {
                "task": "¿Cuántas patas tienen en total tres gatos y dos pájaros?",
                "answer": "16",
                "why": "Los gatos tienen cuatro cada uno: 3 × 4 = 12. Los pájaros, dos cada uno: 2 × 2 = 4. En total 16. Hay que contarlos por separado: animales distintos tienen distintas patas."
            },
            "legend": {
                "task": "Una hoja de papel se dobló por la mitad tres veces. ¿Cuántas capas hay?",
                "answer": "Ocho",
                "why": "Un doblez: dos capas. Otro: cuatro. Otro: ocho. Cada vez no se suman dos, sino que se duplica lo que ya hay."
            }
        },
        "integer+:mul:2": {
            "diamond": {
                "task": "¿Cuánto es 2 × 17 × 5?",
                "answer": "170",
                "why": "Cambia el orden: 2 × 5 = 10, y queda 10 × 17. Buscar una pareja cómoda es mejor que multiplicar en orden."
            },
            "legend": {
                "task": "¿Cuánto es 5 × 4 × 2 × 0 × 3?",
                "answer": "Cero",
                "why": "Un solo cero en la cadena lo anula todo, por muchos números grandes que tenga al lado."
            }
        },
        "integer+:mul:3": {
            "diamond": {
                "task": "Cinco personas tienen dos bolsillos cada una, y en cada bolsillo hay tres monedas. ¿Cuántas monedas hay en total?",
                "answer": "30",
                "why": "Bolsillos: 5 × 2 = 10; tres en cada uno: 10 × 3 = 30. Tres números se pueden multiplicar en cualquier orden."
            },
            "legend": {
                "task": "¿Qué es mayor: 18 × 8 o 9 × 16?",
                "answer": "Son iguales",
                "why": "Los dos dan 144. El primer número se hizo la mitad y el segundo el doble, y se compensaron. La mitad de uno por el doble del otro siempre da lo mismo."
            }
        },
        "integer+:mul:4": {
            "diamond": {
                "task": "¿Cuánto es 25 × 4? ¿Y 25 × 8?",
                "answer": "100 y 200",
                "why": "Cuatro veces 25 es exactamente cien. Ocho veces es el doble, 200. Vale la pena recordar la pareja 25 y 4: juntos dan 100."
            },
            "legend": {
                "task": "¿Cómo multiplicar rápido 18 por 5 sin hacerlo en papel?",
                "answer": "90",
                "why": "Multiplica por 10 y haz la mitad: 18 × 10 = 180, y la mitad es 90. Multiplicar por 5 siempre es más fácil pasando por el diez."
            }
        },
        "integer+:mul:5": {
            "diamond": {
                "task": "¿Cómo multiplicar 99 por 7 de cabeza?",
                "answer": "693",
                "why": "Piensa en 99 como cien menos uno: 100 × 7 = 700. Pero así has tomado un siete de más: resta el siete que sobra: 700 − 7 = 693."
            },
            "legend": {
                "task": "¿Cuántos ceros habrá al final de 2 × 5 × 4 × 5 × 6?",
                "answer": "Dos",
                "why": "Los ceros del final salen de parejas: 2 × 5 = 10, el primer cero; 4 × 5 = 20, el segundo. Comprobación: 2 × 5 × 4 × 5 × 6 = 1200."
            }
        },
        "integer+:div:1": {
            "diamond": {
                "task": "Se cortó una cuerda en cuatro trozos. ¿Cuántos cortes se hicieron?",
                "answer": "Tres",
                "why": "Siempre hay un corte menos que trozos: el último trozo se separa con el mismo corte que el penúltimo."
            },
            "legend": {
                "task": "¿Qué es mayor: 100 ÷ 4 o 100 ÷ 5?",
                "answer": "100 ÷ 4",
                "why": "Reparte cien caramelos entre cuatro: 25 para cada uno. Llama a un quinto y a cada uno le tocan menos, 20 caramelos. Los mismos caramelos, más personas: cuanto mayor es el número por el que divides, menos le toca a cada uno."
            }
        },
        "integer+:div:2": {
            "diamond": {
                "task": "Se repartieron doce caramelos a partes iguales entre unos niños, y a cada uno le tocaron tres. ¿Cuántos niños había?",
                "answer": "Cuatro",
                "why": "La división responde a esta pregunta: ¿cuántos treses caben en doce? Cuatro, así que había cuatro niños."
            },
            "legend": {
                "task": "La mitad de un número es 8. ¿Cuánto es su cuarta parte?",
                "answer": "Cuatro",
                "why": "El número es 16, pero no hace falta calcularlo: la cuarta parte es la mitad de la mitad, así que 8 ÷ 2 = 4."
            }
        },
        "integer+:div:3": {
            "diamond": {
                "task": "En una cesta hay 20 manzanas. Se regaló la mitad y luego la mitad de lo que quedaba. ¿Cuántas manzanas quedan?",
                "answer": "Cinco",
                "why": "Tras el primer regalo quedaron 10; tras el segundo, la mitad de diez. Cada vez la mitad se toma de lo que hay en ese momento."
            },
            "legend": {
                "task": "Seis gatos se comen seis peces en seis minutos. ¿Cuántos minutos necesitarán seis gatos para comerse doce peces?",
                "answer": "Doce",
                "why": "Seis gatos y seis peces: a cada uno le tocó uno, y se lo come en seis minutos. Dale a cada uno un segundo pez: tardará otros seis. Podría haber cien gatos: mientras cada uno tenga su propio pez, el tiempo se cuenta como para un solo gato."
            }
        },
        "integer+:div:4": {
            "diamond": {
                "task": "420 ÷ 70 = 6. ¿Y cuánto es 42 ÷ 7?",
                "answer": "También seis",
                "why": "Los dos números se hicieron diez veces más pequeños, y eso no cambia cuántas veces cabe el siete en cuarenta y dos. Con números redondos puedes tachar un cero a cada uno y calcular con los pequeños."
            },
            "legend": {
                "task": "Un número se dividió entre 5 y dio 5. ¿Qué sale si ese mismo número se divide entre 25?",
                "answer": "Uno",
                "why": "Si al dividir entre 5 salió 5, el número es 25. Y 25 entre 25 cabe una vez: es uno."
            }
        },
        "integer+:div:5": {
            "diamond": {
                "task": "Se repartieron caramelos a partes iguales entre unos niños: 8 para cada uno. Llega el doble de caramelos y son los mismos niños. ¿Cuántos le tocan ahora a cada uno?",
                "answer": "16 a cada uno",
                "why": "Los mismos niños y el doble de caramelos: a cada uno le toca el doble, 16."
            },
            "legend": {
                "task": "¿Cómo dividir rápido 300 entre 25?",
                "answer": "Doce",
                "why": "En cien, el 25 cabe cuatro veces. En trescientos, el triple: 4 × 3 = 12."
            }
        },
        "integer-:add:1": {
            "diamond": {
                "task": "Un ascensor subió 5 plantas desde la planta −3 y luego bajó 4. ¿En qué planta está ahora?",
                "answer": "En la planta −2",
                "why": "Arriba, planta a planta: −3 → −2 → −1 → 0 → 1 → 2. Cinco pasos, y el ascensor está en la segunda. Ahora abajo, también de una en una: 2 → 1 → 0 → −1 → −2. Cuatro pasos, y vuelve a estar bajo tierra. Pasó por el cero dos veces y no se paró ninguna: es una planta como las demás."
            },
            "legend": {
                "task": "Una jugada te quitó 6 puntos y te quedaste con −2 puntos. ¿Cuántos puntos tenías antes de la jugada?",
                "answer": "4 puntos",
                "why": "Ir hacia atrás significa subir: −2 → −1 → 0 → 1 → 2 → 3 → 4. Seis pasos, y estamos al principio. Para saber dónde empezó todo, da el paso hacia el otro lado."
            }
        },
        "integer-:add:2": {
            "diamond": {
                "task": "Hacía 8 grados sobre cero, y por la noche bajó la temperatura 15 grados. ¿Qué marca el termómetro por la mañana?",
                "answer": "−7 grados",
                "why": "Bajando ocho llegas a cero, y aún quedan siete por bajar. El cero no es un muro: la cuenta sigue a través de él, solo que ahora en negativo. De ahí el −7, que dicho con palabras es «siete grados bajo cero»."
            },
            "legend": {
                "task": "Una cuenta está en −8 €. ¿Cuánto hay que ingresar para llegar a 8 €?",
                "answer": "16 €",
                "why": "Con ocho no basta: solo pagan la deuda, y la cuenta se queda en cero. Hay que pagar dos veces: ocho euros para saldar la deuda y otros ocho para ahorrar algo. Dieciséis en total."
            }
        },
        "integer-:add:3": {
            "diamond": {
                "task": "Un submarino estaba bajo el agua a 11 metros de profundidad y subió 10 metros. ¿Salió a la superficie?",
                "answer": "No, le faltó un metro",
                "why": "Una profundidad de 11 metros es la marca −11. Diez metros arriba, y marca −1: un metro hasta la superficie. La respuesta es pequeñísima porque los números son casi iguales. Y se quedó bajo el agua porque once es mayor que diez."
            },
            "legend": {
                "task": "Un termómetro marca −30 grados y cada hora sube 7 grados. ¿Marcará alguna vez exactamente cero?",
                "answer": "No, se lo salta",
                "why": "Al cabo de una hora −23, de dos −16, luego −9, luego −2, y después directamente +5. Faltaban dos grados para el cero, y el paso siempre es siete. Con pasos iguales se cae justo en el cero solo si la distancia se divide entre el paso, y treinta no se divide entre siete."
            }
        },
        "integer-:add:4": {
            "diamond": {
                "task": "¿Cómo escribir 24 + (−19) de forma más corta, sin paréntesis?",
                "answer": "24 − 19",
                "why": "Sumar −19 significa bajar diecinueve. Y bajar diecinueve es justo lo que hace restar diecinueve. Un más y un menos juntos siempre se convierten en un solo menos."
            },
            "legend": {
                "task": "¿Qué se le puede sumar a cualquier número para que no cambie?",
                "answer": "Cero",
                "why": "Sumar cero significa no moverse en absoluto. Cualquier otro número te lleva a la derecha o a la izquierda, y ya no puedes coincidir con el número de antes. El cero es el único que puede hacerlo."
            }
        },
        "integer-:add:5": {
            "diamond": {
                "task": "−97 + 95 y −95 + 97. ¿Cuál de las dos acaba por debajo de cero?",
                "answer": "La primera",
                "why": "En la primera, el número más grande es 97, y lleva el menos. Así que la respuesta también lleva el menos: −2. En la segunda, el más grande también es 97, pero sin el menos, y la respuesta es 2. Fíjate en cuál de los dos números lleva el menos: si es el mayor, la respuesta baja."
            },
            "legend": {
                "task": "Un juego empieza en cero. Cada jugada o quita 7 puntos o da 3. ¿Después de cuántas jugadas vuelve a estar el marcador en cero?",
                "answer": "Después de 10 jugadas",
                "why": "Lo que se quita tiene que igualar a lo que se da. Los sietes y los treses se igualan por primera vez en veintiuno: 7 × 3 = 21 y 3 × 7 = 21. Es decir, tres jugadas abajo y siete arriba, diez en total. Con menos no se puede."
            }
        },
        "integer-:sub:1": {
            "diamond": {
                "task": "Lucía tiene −4 € en su cuenta y Pablo 4 €. Los dos gastan 6 €. ¿Cuánto se diferencian ahora sus cuentas?",
                "answer": "En 8 €",
                "why": "Lucía tiene ahora −10 € y Pablo −2 €. La diferencia era de ocho euros y sigue siendo de ocho. Los dos bajaron el mismo número de pasos, y eso no cambia la distancia entre ellos."
            },
            "legend": {
                "task": "Marcos es 6 años mayor que Olivia. ¿Cuántos años mayor es Olivia que Marcos?",
                "answer": "−6 años",
                "why": "Olivia no es mayor: es seis años menor. Para responder de todos modos a la pregunta «cuántos años mayor», se pone un menos delante del seis. Si cambias quién se compara con quién, el signo se da la vuelta."
            }
        },
        "integer-:sub:2": {
            "diamond": {
                "task": "Una gaviota vuela a 5 metros de altura, y un buceador está 13 metros por debajo de ella. ¿Dónde está el buceador?",
                "answer": "A −8 metros",
                "why": "Cinco metros por debajo de la gaviota está la superficie del agua, y aún quedan ocho metros. El cero aquí no es el fondo ni un muro: por debajo, la cuenta sigue con los mismos metros, solo que con un menos."
            },
            "legend": {
                "task": "Un termómetro marcaba −5 grados por la mañana y −12 grados por la tarde. ¿Hizo más calor o más frío?",
                "answer": "Más frío, 7 grados",
                "why": "Parece que «más calor»: al fin y al cabo, doce es más que cinco. Pero en un termómetro, cuanto más bajo es el número, más frío hace. De −5 a −12 hay siete pasos hacia abajo: así que la temperatura bajó siete grados."
            }
        },
        "integer-:sub:3": {
            "diamond": {
                "task": "Pedro tenía −6 puntos. Ganó 14 puntos y luego perdió 20. ¿Cuántos tiene ahora?",
                "answer": "−12 puntos",
                "why": "Primero sube 14: seis pasos hasta el cero y otros ocho por encima: queda en 8. Luego baja 20: ocho pasos hasta el cero y otros doce por debajo: sale −12. Cruzó el cero dos veces, y las dos veces la cuenta simplemente siguió."
            },
            "legend": {
                "task": "Una minera estaba en la marca de −13 metros y bajó otros 14 metros. ¿En qué marca está ahora?",
                "answer": "−27 metros",
                "why": "Las dos veces baja, así que los metros se suman: 13 y 14 dan 27, todos bajo tierra. El cero aquí no pinta nada: no se cruzó nunca, así que el signo se queda igual y solo crece el número."
            }
        },
        "integer-:sub:4": {
            "diamond": {
                "task": "¿En cuánto se diferencia 20 − (−5) de 20 − 5?",
                "answer": "En 10",
                "why": "La primera da 25 y la segunda 15. Parece que deberían diferenciarse en cinco, pero el menos delante del paréntesis le da la vuelta al signo: el cinco no se resta, sino que se suma, y la diferencia sale el doble."
            },
            "legend": {
                "task": "−8 − (−3) y −8 + 3 siempre dan el mismo resultado. ¿Por qué pasa eso?",
                "answer": "Dos menos dan un más",
                "why": "Si te perdonan una deuda, te haces más rico exactamente en esa deuda. El menos de la operación y el menos del número se anulan, y lo que queda es sumar. Las dos dan −5."
            }
        },
        "integer-:sub:5": {
            "diamond": {
                "task": "Sin calcularlo exactamente: ¿−94 − (−86) da cerca de −180 o cerca de −8?",
                "answer": "Cerca de −8",
                "why": "Dos menos juntos se convierten en un más, y queda −94 + 86. Los números son casi iguales y casi se anulan, así que la respuesta es pequeñísima. Cerca de −180 saldría si se sumaran, pero aquí se restan uno al otro."
            },
            "legend": {
                "task": "Tres cuentas tienen −71 €, −30 € y 62 €. ¿Cuál es la mayor diferencia entre dos de ellas?",
                "answer": "133 €",
                "why": "Los más alejados son la cuenta más rica y la más endeudada: de −71 a 62 hay exactamente 133 euros. La mayor deuda resulta ser la más útil: restarla significa sumar."
            }
        },
        "integer-:mul:1": {
            "diamond": {
                "task": "Cada hora la temperatura baja 5 grados. Ahora mismo está exactamente a cero. ¿Qué marcará el termómetro dentro de 4 horas?",
                "answer": "−20 grados",
                "why": "Cinco grados hacia abajo, tomados cuatro veces, es justo lo que significa multiplicar: 5 × 4 = 20, y los veinte van por debajo de cero. Cuando lo mismo se repite muchas veces, la dirección se mantiene y el tamaño crece."
            },
            "legend": {
                "task": "Un juego tiene un botón que convierte el marcador en su opuesto: lo multiplica por −1. La cuenta muestra una deuda de 500 puntos. ¿Qué pasa al pulsarlo?",
                "answer": "500 puntos",
                "why": "El −1 tiene dos partes, y cada una hace su trabajo. El uno deja el número como está: quinientos sigue siendo quinientos. Y el menos lo lleva al otro lado del cero: la deuda se convierte en ahorro."
            }
        },
        "integer-:mul:2": {
            "diamond": {
                "task": "−4 × 8 da negativo. ¿Qué basta con cambiar para que salga positivo?",
                "answer": "Un signo cualquiera",
                "why": "Ahora hay un menos, así que la respuesta también lleva uno. Basta con quitarlo o añadir un segundo: así quedan cero menos o dos, y en los dos casos sale positivo. Lo que importa es cuántos hay, no dónde están."
            },
            "legend": {
                "task": "Un ascensor baja 3 plantas cada vez. ¿Dónde acaba después de 4 bajadas desde la planta 6?",
                "answer": "En la planta −6",
                "why": "Cuatro bajadas de tres plantas son 3 × 4 = 12 plantas hacia abajo. Desde la sexta, doce abajo: seis hasta la calle y otras seis por debajo. El cero en medio no es una parada, solo una planta más del camino."
            }
        },
        "integer-:mul:3": {
            "diamond": {
                "task": "Un número se multiplicó por sí mismo. ¿Puede salir menor que cero?",
                "answer": "No, los signos son iguales",
                "why": "Aquí los números son iguales, así que sus signos también: o dos más o dos menos. Eso da cero menos o dos, y un número par de menos siempre da positivo."
            },
            "legend": {
                "task": "−7 × 8 = −56. ¿Cuánto son 7 × (−8) y −7 × (−8)?",
                "answer": "−56 y 56",
                "why": "Las tres calculan lo mismo: siete por ocho. No hay nada que volver a calcular, solo mirar los menos: uno da −56, dos dan 56. La tabla se aprende una vez, y el signo se añade aparte."
            }
        },
        "integer-:mul:4": {
            "diamond": {
                "task": "3 × 9 = 27. ¿Cuánto es −3 × 90?",
                "answer": "−270",
                "why": "Noventa es nueve con un cero al final, así que la respuesta también tendrá un cero al final: 270. En la operación hay un menos, así que la respuesta lleva un menos. Calcular y poner el signo son dos tareas distintas, y ninguna estorba a la otra."
            },
            "legend": {
                "task": "Un buceador baja 6 metros cada minuto y ahora está en la marca de −42 metros. ¿En qué marca estaba hace 3 minutos?",
                "answer": "−24 metros",
                "why": "En tres minutos recorrió 3 × 6 = 18 metros hacia abajo. Así que antes estaba dieciocho metros más arriba: −42 + 18 = −24. Fíjate en lo que ha salido: un paso atrás en el tiempo por un camino que baja te sube. Eso es menos por menos."
            }
        },
        "integer-:mul:5": {
            "diamond": {
                "task": "Se multiplicaron tres números y el resultado salió menor que cero. ¿Cuántos de ellos eran menores que cero?",
                "answer": "Uno o tres",
                "why": "Cada menos le da la vuelta a la respuesta, así que lo único que importa es si hay un número par o impar de ellos. Un número impar deja el menos; uno par lo quita. De tres, los impares son uno y tres."
            },
            "legend": {
                "task": "Se multiplicaron tres números distintos, todos menores que cero, y dieron −8. ¿Qué números son?",
                "answer": "−1, −2 y −4",
                "why": "Tres menos dan un menos, así que el signo cuadra, y solo queda descomponer el ocho en tres números distintos. Solo sirve un grupo: uno, dos y cuatro. Los doses se repetirían, y el ocho necesitaría el uno dos veces."
            }
        },
        "integer-:div:1": {
            "diamond": {
                "task": "En 4 horas la temperatura bajó 20 grados, lo mismo cada hora. ¿Cuánto cambió el termómetro cada hora?",
                "answer": "−5 grados",
                "why": "Veinte grados hacia abajo se repartieron en cuatro partes iguales: 20 ÷ 4 = 5, y cada parte va hacia abajo. Dividir parte el tamaño, pero cada trozo mantiene la misma dirección que el total."
            },
            "legend": {
                "task": "¿Qué diferencia hay entre −35 ÷ 1 y −35 ÷ 0?",
                "answer": "La segunda no tiene resultado",
                "why": "Dividir entre uno deja el número como está: −35. Dividir entre cero pide un número que multiplicado por cero dé −35, y no lo hay: cero por cualquier cosa es cero."
            }
        },
        "integer-:div:2": {
            "diamond": {
                "task": "−21 ÷ 7 da un número entero. ¿Y 7 ÷ (−21)?",
                "answer": "No es entero",
                "why": "Veintiuno se divide entre siete, pero siete no se divide entre veintiuno. En la división los números no pueden cambiar de sitio: el signo es el mismo en las dos, pero solo una da un número entero."
            },
            "legend": {
                "task": "¿Qué número hay que dividir entre −6 para que dé −6?",
                "answer": "36",
                "why": "Dan ganas de decir «treinta y seis con un menos», pero dos menos darían un más. Hace falta exactamente un menos, y el seis ya lo tiene, así que el primer número se queda sin él."
            }
        },
        "integer-:div:3": {
            "diamond": {
                "task": "−56 ÷ 8 = −7. ¿Cuánto es −56 ÷ (−7)?",
                "answer": "8",
                "why": "El siete y el ocho simplemente se cambiaron los papeles: es el mismo trío de números. La respuesta pasa a ser ocho, y los dos menos dan un más, así que no lleva signo."
            },
            "legend": {
                "task": "Una deuda de 48 € se repartió a partes iguales entre 6 personas. ¿Cómo quedó la cuenta de cada una?",
                "answer": "−8 €",
                "why": "Lo que se reparte es una deuda, no dinero, así que lo que le toca a cada una es una deuda: −48 ÷ 6 = −8. El signo pasa entero a la respuesta: seis personas no le dan la vuelta a nada, solo lo parten."
            }
        },
        "integer-:div:4": {
            "diamond": {
                "task": "−320 se dividió entre un número y dio −80. ¿Entre qué se dividió?",
                "answer": "Entre 4",
                "why": "El menos ya está en el primer número y se quedó en la respuesta: así que el segundo no le dio la vuelta a nada y no llevaba menos. Si hubiera sido −4, dos menos darían un más y saldría 80."
            },
            "legend": {
                "task": "Un cable baja dentro del agua con marcas cada 7 metros. ¿Qué marca queda más cerca de los −50 metros?",
                "answer": "−49 metros",
                "why": "Las marcas están en −7, −14 y siguen hacia abajo con el mismo paso. Cuarenta y nueve es la última antes de cincuenta, y la siguiente, −56, ya queda más lejos. Por debajo de cero los múltiplos van igual que por encima."
            }
        },
        "integer-:div:5": {
            "diamond": {
                "task": "540 ÷ (−30) dio −18. ¿Cómo comprobar este resultado con una sola operación?",
                "answer": "Multiplicando por −30",
                "why": "Dividir y multiplicar se deshacen el uno al otro, así que el resultado por lo que dividiste tiene que dar el número del principio. Los dos menos se anulan y sale 540: cuadra. Esta comprobación pilla tanto un signo equivocado como una cuenta equivocada."
            },
            "legend": {
                "task": "Una deuda de 960 € se reparte entre varias personas. Son más de una pero menos de diez. ¿Cuál es la mayor deuda que le puede tocar a una persona?",
                "answer": "−480 €",
                "why": "Cuantas menos personas, más le toca a cada una, y lo mínimo son dos. Una deuda sigue siendo una deuda: 960 entre dos son 480 en negativo para cada una. Una sola persona quedó descartada: se llevaría toda la deuda."
            }
        },
        "decimal+:add:1": {
            "diamond": {
                "task": "¿Cuánto es 0,5 + 0,5?",
                "answer": "1",
                "why": "Cinco décimas y otras cinco décimas son diez décimas, es decir, una unidad. La respuesta «0,10» es una trampa frecuente: sale si sumas las cifras de después de la coma como si fueran números aparte."
            },
            "legend": {
                "task": "La hoja está a 1 metro. Un caracol avanzó 0,3 metros, descansó y avanzó otros 0,4 metros. ¿Cuánto le falta todavía?",
                "answer": "0,3 metros",
                "why": "0,3 + 0,4 = 0,7: siete décimas de metro. Para el metro entero faltan tres décimas: 0,7 + 0,3 = 1. Le queda exactamente lo mismo que avanzó la primera vez."
            }
        },
        "decimal+:add:2": {
            "diamond": {
                "task": "Al número 1,9 se le sumó 0,1, y luego otra vez 0,1. ¿Cuánto da?",
                "answer": "2,1",
                "why": "1,9 + 0,1 = 2: nueve décimas y una décima forman una unidad. Una décima más, y da 2,1. La respuesta «1,11» es una trampa: sale si cuentas 9 + 1 = 10 justo después de la coma."
            },
            "legend": {
                "task": "Tres jueces le dieron a una gimnasta 9,6, 9,8 y 9,6 puntos. ¿Cuántos puntos son en total?",
                "answer": "29 puntos",
                "why": "A cada nota le falta algo para 10: 0,4, 0,2 y 0,4, justo 1 en total. Así que la suma es uno menos que 10 + 10 + 10: 30 − 1 = 29. Contar lo que falta hasta un número redondo es más rápido que sumarlo todo seguido."
            }
        },
        "decimal+:add:3": {
            "diamond": {
                "task": "¿Qué cifra falta en 0,_7 + 0,26 = 0,63?",
                "answer": "3",
                "why": "Centésimas: 7 + 6 = 13, escribes 3 y te llevas una décima a las décimas. Décimas: la cifra que falta, el 2 y la que te llevabas suman 6, así que falta un tres. Comprobación: 0,37 + 0,26 = 0,63."
            },
            "legend": {
                "task": "¿Cuánto hay que sumarle a 0,75 para que dé 0,8?",
                "answer": "0,05",
                "why": "Añade un cero: 0,8 = 0,80. De 75 centésimas a 80 centésimas faltan 5 centésimas. El 0,75 solo parece mayor que 0,8: después de la coma se compara cifra a cifra, no como si fuera un número grande."
            }
        },
        "decimal+:add:4": {
            "diamond": {
                "task": "¿Qué te sale si sumas 3, 0,3 y 0,03?",
                "answer": "3,33",
                "why": "Cada número ocupa su propio lugar: 3 en las unidades, 0,3 en las décimas, 0,03 en las centésimas. Las cifras simplemente se colocan en su sitio. Si escribes uno de los números bajo el lugar equivocado, te sale 3,6 o 0,36: se han sumado los lugares que no eran."
            },
            "legend": {
                "task": "Un girasol creció 0,15 metros en una semana y otros 0,2 metros la siguiente. ¿Cuántos centímetros creció en las dos semanas?",
                "answer": "35 centímetros",
                "why": "Añade un cero: 0,15 + 0,20 = 0,35 metros. Un metro tiene cien centímetros, así que las centésimas de metro son justo centímetros: 0,35 metros son 35 centímetros. La respuesta «0,17» significa que se han sumado los lugares que no eran."
            }
        },
        "decimal+:add:5": {
            "diamond": {
                "task": "¿Cómo sumar rápido 2,75 + 3,5 + 1,25 + 0,5?",
                "answer": "8",
                "why": "Primero las parejas que forman unidades: 2,75 + 1,25 = 4 y 3,5 + 0,5 = 4. En total 8. Puedes sumar en cualquier orden: elige el que dé números redondos."
            },
            "legend": {
                "task": "Dos números suman exactamente 10. Uno de ellos es 6,37. ¿Cuál es el otro?",
                "answer": "3,63",
                "why": "Completa las unidades y las décimas hasta 9, y la última cifra hasta 10: 6 + 3 = 9, 3 + 6 = 9, 7 + 3 = 10. La decena que sobra de la última cifra se lleva hacia delante y convierte los nueves en un 10 redondo. Comprobación: 6,37 + 3,63 = 10."
            }
        },
        "decimal+:sub:1": {
            "diamond": {
                "task": "¿Cuánto es 3,7 − 3?",
                "answer": "0,7",
                "why": "El 3 son unidades, así que se resta de las unidades: 3 − 3 = 0, y las siete décimas se quedan. La respuesta 3,4 es una trampa: el tres se restó de las décimas, es decir, del lugar equivocado."
            },
            "legend": {
                "task": "Por la mañana el termómetro marcaba 4,5 grados sobre cero, y por la tarde 1,5. ¿Cuántos grados bajó la temperatura?",
                "answer": "3 grados",
                "why": "Los dos números tienen cinco décimas después de la coma: al restar se anulan, y queda la diferencia de las unidades: 4 − 1 = 3. Cuando lo de después de la coma es igual, no hace falta calcularlo."
            }
        },
        "decimal+:sub:2": {
            "diamond": {
                "task": "Alguien calculó que 5,2 − 3,8 = 2,6. ¿Cuánto es en realidad?",
                "answer": "1,4",
                "why": "A 2 décimas no se le pueden quitar 8, así que pides prestada una unidad, que son 10 décimas: 12 − 8 = 4. Quedan 4 unidades, y 4 − 3 = 1. Así que es 1,4. La respuesta 2,6 sale de restar al revés: 8 − 2."
            },
            "legend": {
                "task": "Una corredora hizo los 100 metros en 12,3 segundos, y su rival fue 0,7 segundos más rápida. ¿Cuántos segundos tardó la rival?",
                "answer": "11,6 segundos",
                "why": "Más rápida significa menos tiempo, así que 0,7 no se suma, sino que se resta: 12,3 − 0,7. Quita 0,3 y tienes justo 12; luego 0,4 más, y da 11,6."
            }
        },
        "decimal+:sub:3": {
            "diamond": {
                "task": "¿Cuánto es 0,6 − 0,06?",
                "answer": "0,54",
                "why": "Los seises están en lugares distintos: en 0,6 son seis décimas, en 0,06 seis centésimas. Añade un cero: 0,60 − 0,06 = 0,54. La respuesta «0» es una trampa: se restó un seis de otro seis sin ver que están en lugares distintos."
            },
            "legend": {
                "task": "Un saltador de altura superó 1,85 metros, y el récord del mundo es de 2,45 metros. ¿Cuánto le faltó para el récord?",
                "answer": "0,6 metros",
                "why": "Cuenta hacia arriba desde el número menor: de 1,85 a 2 hay 0,15; de 2 a 2,45, otros 0,45. En total 0,6 metros. Contar pasando por un número redondo es más fácil de cabeza que restar cifra a cifra."
            }
        },
        "decimal+:sub:4": {
            "diamond": {
                "task": "¿Cuánto mayor es 0,50 que 0,5?",
                "answer": "Nada",
                "why": "Un cero al final después de la coma no cambia nada: 0,50 son cincuenta centésimas, 0,5 son cinco décimas, y es lo mismo. Por eso se puede añadir un cero siempre que haya que alinear los lugares."
            },
            "legend": {
                "task": "¿Cuántas veces hay que restar 0,25 de 1 para llegar a cero?",
                "answer": "4 veces",
                "why": "1 − 0,25 = 0,75, luego 0,5, luego 0,25 y por fin 0: cuatro veces. Es una división disfrazada: en una unidad caben cuatro cuartos, 1 ÷ 0,25 = 4."
            }
        },
        "decimal+:sub:5": {
            "diamond": {
                "task": "Sin calcularlo exactamente, di: ¿8,03 − 2,97 es más de 5 o menos?",
                "answer": "Más",
                "why": "8,03 es un poco más que 8, y 2,97 un poco menos que 3. A un número algo mayor que 8 le restas uno algo menor que 3: la diferencia sale mayor que 8 − 3 = 5. El resultado exacto es 5,06."
            },
            "legend": {
                "task": "1 − 0,9 = 0,1 y 1 − 0,99 = 0,01. ¿Cuánto es 1 − 0,999?",
                "answer": "0,001",
                "why": "Cada nueve nuevo acerca el número diez veces más al uno: falta una décima, luego una centésima, luego una milésima. La respuesta tiene tantas cifras después de la coma como nueves hay, y la última es un uno."
            }
        },
        "decimal+:mul:1": {
            "diamond": {
                "task": "¿Cuánto es 0,3 × 0,3?",
                "answer": "0,09",
                "why": "3 × 3 = 9, y el resultado tiene tantas cifras decimales como los dos números juntos: 1 + 1 = 2. Sale 0,09: nueve centésimas. La respuesta 0,9 es una trampa: una décima de tres décimas ya son centésimas."
            },
            "legend": {
                "task": "¿Qué es mayor: 8 × 0,9 o simplemente 8?",
                "answer": "Simplemente 8",
                "why": "Multiplicar por 0,9 es tomar nueve décimas de ocho, y eso es menos que el ocho entero: 7,2. Multiplicar hace un número más grande solo cuando lo multiplicas por un número mayor que uno."
            }
        },
        "decimal+:mul:2": {
            "diamond": {
                "task": "¿Cuánto es 0,07 × 100?",
                "answer": "7",
                "why": "Multiplicar por 100 es mover la coma dos lugares a la derecha: 0,07 → 0,7 → 7. La coma da tantos pasos como ceros tiene el cien."
            },
            "legend": {
                "task": "Una tortuguita avanza 0,3 metros por segundo. ¿Cuántos metros avanzará en 20 segundos?",
                "answer": "6 metros",
                "why": "En 10 segundos avanza diez veces más que en uno: 3 metros. En 20 segundos, el doble: 6 metros. Multiplicar por 20 es fácil en dos pasos: por 10 y por 2."
            }
        },
        "decimal+:mul:3": {
            "diamond": {
                "task": "¿Qué número hay que multiplicar por 0,1 para obtener 7?",
                "answer": "70",
                "why": "Multiplicar por 0,1 es tomar la décima parte, es decir, hacerlo diez veces más pequeño. Para que la décima parte sea 7, el número tiene que ser diez veces mayor: 70."
            },
            "legend": {
                "task": "¿Cómo multiplicar rápido 46 por 0,5?",
                "answer": "23",
                "why": "0,5 es la mitad. Multiplicar por 0,5 es tomar la mitad: 46 ÷ 2 = 23. Así es más rápido que multiplicar y luego buscar dónde va la coma."
            }
        },
        "decimal+:mul:4": {
            "diamond": {
                "task": "23 × 14 = 322. ¿Cuánto es 2,3 × 1,4?",
                "answer": "3,22",
                "why": "Las cifras son las mismas, así que las cifras del resultado también: 322. Solo falta poner la coma: cada número tiene una cifra decimal, así que el resultado tiene dos. No hace falta volver a calcularlo todo."
            },
            "legend": {
                "task": "¿Cuánto es 1,1 × 1,1?",
                "answer": "1,21",
                "why": "1,1 × 1,1 es el 1,1 entero y además una décima de 1,1: 1,1 + 0,11 = 1,21. La respuesta 1,2 es una trampa: es lo que sale si sumas 0,1 en lugar de una décima de 1,1."
            }
        },
        "decimal+:mul:5": {
            "diamond": {
                "task": "La luz recorre unos 300 000 kilómetros por segundo. ¿Cuántos kilómetros recorre en 0,01 segundos?",
                "answer": "3000 kilómetros",
                "why": "Multiplicar por 0,01 es lo mismo que dividir entre 100: 300 000 ÷ 100 = 3000. En una centésima de segundo, la luz recorre lo mismo que un avión de pasajeros en más de tres horas."
            },
            "legend": {
                "task": "¿Qué número multiplicado por sí mismo da 0,49?",
                "answer": "0,7",
                "why": "7 × 7 = 49. Cuando un número se multiplica por sí mismo, las cifras decimales se duplican. 0,49 tiene dos, así que el número que buscamos tiene una: 0,7. Comprobación: 0,7 × 0,7 = 0,49."
            }
        },
        "decimal+:div:1": {
            "diamond": {
                "task": "¿Cuánto es 0,6 ÷ 3?",
                "answer": "0,2",
                "why": "Seis décimas entre 3 son dos décimas, igual que 6 ÷ 3 = 2, solo que en décimas. La respuesta 2 es una trampa: se ha perdido la coma, y el resultado no puede ser mayor que 0,6."
            },
            "legend": {
                "task": "Una tabla de 1,2 metros de largo se cortó en 4 trozos iguales. ¿Cuánto mide cada trozo?",
                "answer": "0,3 metros",
                "why": "1,2 metros son 12 décimas de metro. 12 ÷ 4 = 3, así que cada trozo mide 3 décimas, es decir, 0,3 metros. Con décimas se cuenta igual que con números enteros."
            }
        },
        "decimal+:div:2": {
            "diamond": {
                "task": "Se repartieron tres tabletas de chocolate a partes iguales entre cuatro personas. ¿Cuánta tableta le tocó a cada una?",
                "answer": "0,75 de tableta",
                "why": "Cada tableta se parte en cuatro trozos, y a cada persona le toca un trozo de cada tableta: tres cuartos. 3 ÷ 4 = 0,75: menos de una tableta, pero más de la mitad."
            },
            "legend": {
                "task": "¿Cuántos minutos hay en 90 segundos?",
                "answer": "1,5 minutos",
                "why": "Un minuto tiene 60 segundos: 90 ÷ 60 = 1,5. Minuto y medio es un minuto y otra mitad, 30 segundos. La respuesta «1,30» es una trampa: los segundos no son centésimas de minuto; un minuto tiene sesenta, no cien."
            }
        },
        "decimal+:div:3": {
            "diamond": {
                "task": "¿Cuántas veces es mayor 1 que 0,01?",
                "answer": "100 veces",
                "why": "0,01 es una centésima: en una unidad caben cien partes así. Cada paso de la coma son diez veces, y aquí hay dos pasos: 10 × 10 = 100."
            },
            "legend": {
                "task": "Para 4 raciones de tortitas hacen falta 0,6 kilogramos de harina. ¿Cuánta harina necesita una ración?",
                "answer": "0,15 kilogramos",
                "why": "Seis décimas no se dividen exactamente entre cuatro: pasa a centésimas. 0,6 = 0,60, que son 60 centésimas. 60 ÷ 4 = 15, así que son 0,15 kilogramos. Cuando no sale exacto, añade un cero y sigue dividiendo."
            }
        },
        "decimal+:div:4": {
            "diamond": {
                "task": "¿Cuánto es 6,06 ÷ 6?",
                "answer": "1,01",
                "why": "Divide cifra a cifra: 6 unidades ÷ 6 = 1, 0 décimas ÷ 6 = 0, 6 centésimas ÷ 6 = 1. Sale 1,01. La respuesta 1,1 es una trampa: se ha perdido el cero de las décimas, y es justo el que mantiene el uno en el lugar de las centésimas."
            },
            "legend": {
                "task": "Con una cinta de 2 metros se hacen lazos, y cada lazo necesita 0,3 metros. ¿Cuántos lazos salen?",
                "answer": "6 lazos",
                "why": "2 ÷ 0,3 es lo mismo que 20 ÷ 3: seis lazos gastan 1,8 metros y quedan 0,2 metros, que no llegan para un séptimo. Por eso la respuesta es 6, no 6,7 ni 7: un lazo tiene que estar entero."
            }
        },
        "decimal+:div:5": {
            "diamond": {
                "task": "¿Cuánto es 1 ÷ 8?",
                "answer": "0,125",
                "why": "Dividir entre 8 es partir por la mitad tres veces: 1 → 0,5 → 0,25 → 0,125. Cada vez, el cinco del final se parte por la mitad y añade una cifra decimal más."
            },
            "legend": {
                "task": "¿Qué es mayor: 0,3 ÷ 0,6 o 0,6 ÷ 0,3?",
                "answer": "0,6 ÷ 0,3",
                "why": "0,6 ÷ 0,3 = 2: tres décimas caben dos veces en seis décimas. Y 0,3 ÷ 0,6 = 0,5: tres décimas son solo la mitad de seis. Cambias los números de sitio y el resultado se da la vuelta: 2 y 0,5."
            }
        },
        "fraction+:add:1": {
            "diamond": {
                "task": "Tres amigos se comieron 1/3 de tarta cada uno. ¿Cuánta tarta queda?",
                "answer": "Nada",
                "why": "1/3 + 1/3 + 1/3 = 3/3. La tarta se cortó en tres partes y se comieron las tres, y tres tercios son la tarta entera."
            },
            "legend": {
                "task": "Dos pizzas se cortaron en 8 porciones cada una. De la primera se comieron 5/8 y de la segunda 7/8. ¿Cuántas pizzas se comieron?",
                "answer": "Pizza y media",
                "why": "5/8 + 7/8 = 12/8. Ocho octavos son una pizza entera, y otros 4/8 son media. Ninguna pizza se terminó, pero entre las dos se comieron más de una entera."
            }
        },
        "fraction+:add:2": {
            "diamond": {
                "task": "Un corredor da vueltas a un circuito redondo. Ha corrido 3/10 de vuelta y luego otros 2/10. ¿Dónde está ahora?",
                "answer": "Enfrente de la salida",
                "why": "3/10 + 2/10 = 5/10, y cinco décimos son la mitad. Media vuelta desde la salida es el punto más lejano, justo al otro lado del círculo."
            },
            "legend": {
                "task": "¿Qué dos fracciones iguales suman 1/3?",
                "answer": "1/6 y 1/6",
                "why": "Parte un tercio por la mitad y salen dos sextos: 1/3 = 2/6. Así que 1/6 + 1/6 = 2/6 = 1/3. La mitad de un tercio es un sexto."
            }
        },
        "fraction+:add:3": {
            "diamond": {
                "task": "Un viajero recorrió el primer día la mitad del camino, el segundo un cuarto y el tercero un octavo. ¿Qué parte del camino le queda?",
                "answer": "1/8 del camino",
                "why": "1/2 + 1/4 + 1/8 = 4/8 + 2/8 + 1/8 = 7/8. Queda 1/8: justo lo mismo que recorrió el tercer día. Siempre pasa así: si cada día recorres la mitad que el día anterior, lo que queda es igual a lo del último día."
            },
            "legend": {
                "task": "Un grifo llena una piscina en 3 horas y otro en 6 horas. ¿En cuántas horas la llenan juntos?",
                "answer": "En 2 horas",
                "why": "En una hora, el primer grifo llena 1/3 de la piscina y el segundo 1/6. Juntos: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Media piscina en una hora significa la piscina entera en dos horas. El resultado es menos de tres horas, como debe ser: los dos juntos son más rápidos que el más rápido solo."
            }
        },
        "fraction+:add:4": {
            "diamond": {
                "task": "Dicen que, en un día, un gato durmió la mitad del día y además jugó 2/3 del día. ¿Puede ser verdad?",
                "answer": "No, eso es más de un día",
                "why": "1/2 + 2/3 = 3/6 + 4/6 = 7/6: más que 6/6, un día entero. Y en un día no cabe más de un día."
            },
            "legend": {
                "task": "1/3 + 1/4 = 7/12 y 1/4 + 1/5 = 9/20. ¿Cómo puedes saber al momento cuánto es 1/5 + 1/6?",
                "answer": "11/30",
                "why": "El numerador es la suma de los denominadores: 3 + 4 = 7, 4 + 5 = 9. El denominador son esos mismos multiplicados: 3 × 4 = 12, 4 × 5 = 20. Así que 1/5 + 1/6 = 11/30. No es casualidad: 1/5 = 6/30, 1/6 = 5/30, y cada fracción toma como numerador el denominador de la otra."
            }
        },
        "fraction+:add:5": {
            "diamond": {
                "task": "La clase de dibujo duró 3/4 de hora y la de plastilina 1/6 de hora. ¿Cuántos minutos duraron las dos clases?",
                "answer": "55 minutos",
                "why": "En minutos es más fácil: una hora tiene 60 minutos, 3/4 de hora son 45 minutos, 1/6 de hora son 10 minutos; en total, 55. Con fracciones sale lo mismo: 3/4 + 1/6 = 9/12 + 2/12 = 11/12 de hora, y 11/12 de 60 son 55. Aquí los minutos son un denominador común ya hecho."
            },
            "legend": {
                "task": "¿Cuánto es 1/2 + 1/6 + 1/12 + 1/20?",
                "answer": "4/5",
                "why": "Suma de una en una: 1/2 + 1/6 = 2/3, luego 2/3 + 1/12 = 3/4, luego 3/4 + 1/20 = 4/5. Cada vez el numerador es uno menos que el denominador: 1/2, 2/3, 3/4, 4/5, y el siguiente paso se puede adivinar sin calcular."
            }
        },
        "fraction+:sub:1": {
            "diamond": {
                "task": "Había dos tabletas de chocolate iguales. De una se comieron 1/5. ¿Cuántas tabletas quedan?",
                "answer": "1 4/5 tabletas",
                "why": "La segunda tableta nadie la tocó: está entera. De la primera quedan 5/5 − 1/5 = 4/5. En total: una entera y otros 4/5. Con quintos sale lo mismo, 10/5 − 1/5 = 9/5, pero a ojo es más rápido."
            },
            "legend": {
                "task": "Un escarabajo sube por un tallo de 1 metro de alto. De día sube 3/5 de metro y de noche resbala 1/5 de metro hacia abajo. ¿Qué día llega arriba?",
                "answer": "El segundo día",
                "why": "En un día y una noche, el escarabajo sube 3/5 − 1/5 = 2/5 de metro, así que parece que el metro le llevará dos días y medio. Pero después de la primera noche está a 2/5, y el segundo día sube otros 3/5: 2/5 + 3/5 = 5/5, y eso ya es la cima. No hay última noche resbalando: ya está arriba."
            }
        },
        "fraction+:sub:2": {
            "diamond": {
                "task": "En un reloj de arena, 8/10 de la arena están arriba. Se le da la vuelta al reloj. ¿Qué parte de la arena está arriba ahora?",
                "answer": "1/5 de la arena",
                "why": "Al darle la vuelta, arriba queda la arena que estaba abajo. Y abajo había 10/10 − 8/10 = 2/10, que es 1/5. Esos 8/10 ahora están abajo."
            },
            "legend": {
                "task": "Solo hay dos tazas: una de 5/8 de litro y otra de 3/8 de litro. ¿Cómo puedes servir exactamente 1/4 de litro?",
                "answer": "Llenar 5/8 y quitar 3/8",
                "why": "Llena la taza de 5/8 de litro y vierte de ella en la de 3/8 hasta que esta se llene. En la primera quedarán 5/8 − 3/8 = 2/8 de litro, y 2/8 es 1/4."
            }
        },
        "fraction+:sub:3": {
            "diamond": {
                "task": "Una tabla mide 2 3/4 metros y otra 2 1/2 metros. ¿Cuánto más larga es la primera?",
                "answer": "1/4 de metro",
                "why": "Las dos tablas tienen los mismos metros enteros, 2 cada una, y al restar desaparecen. Queda 3/4 − 1/2 = 3/4 − 2/4 = 1/4 de metro. También puedes pasar las tablas a cuartos (11/4 − 10/4), pero los enteros iguales es mejor dejarlos en paz."
            },
            "legend": {
                "task": "Un tren de 1/3 de kilómetro de largo atraviesa un túnel de 5/6 de kilómetro. ¿Cuántos kilómetros recorre mientras está entero dentro del túnel?",
                "answer": "1/2 kilómetro",
                "why": "El tren está entero dentro desde que entra la cola hasta que la cabeza empieza a salir. La cola entra cuando la cabeza ya ha avanzado 1/3 de kilómetro por el túnel, y la cabeza sale tras recorrer los 5/6 enteros. Entre esos dos momentos: 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2 kilómetro."
            }
        },
        "fraction+:sub:4": {
            "diamond": {
                "task": "Se repartió un huerto: 1/4 para Lucía, 1/5 para Pablo y todo lo demás para mamá. ¿De quién es la parcela más grande?",
                "answer": "De mamá",
                "why": "Lucía y Pablo juntos: 1/4 + 1/5 = 5/20 + 4/20 = 9/20. A mamá le quedan 20/20 − 9/20 = 11/20: más que los dos niños juntos, e incluso más de la mitad del huerto. «Lo demás» a menudo resulta ser el trozo más grande."
            },
            "legend": {
                "task": "¿Qué fracción está más cerca de la unidad: 7/8 u 8/9?",
                "answer": "8/9",
                "why": "A cada una le falta una parte para llegar a la unidad: a 7/8 le falta un octavo y a 8/9, un noveno. Un noveno es más pequeño que un octavo, así que 8/9 está más cerca de 1. Esto sirve para cualquier fracción cuyo numerador sea uno menos que el denominador: cuanto mayor es el denominador, más cerca está la fracción de la unidad."
            }
        },
        "fraction+:sub:5": {
            "diamond": {
                "task": "Lucía se comió 1/6 de una tarta y Pablo 1/8: un trozo menos. Todos los trozos son iguales. ¿Cuántos trozos tenía la tarta?",
                "answer": "24 trozos",
                "why": "1/6 − 1/8 = 4/24 − 3/24 = 1/24 de tarta, y eso es un trozo. Así que la tarta tenía 24 trozos: Lucía se comió 4 y Pablo 3."
            },
            "legend": {
                "task": "¿Qué fracción está justo a medio camino entre 2/3 y 3/4?",
                "answer": "17/24",
                "why": "En doceavos son 8/12 y 9/12: vecinas, sin ningún doceavo entero entre ellas. Así que corta más fino, en veinticuatroavos: 16/24 y 18/24, y en medio está 17/24. Restando sale lo mismo: 3/4 − 2/3 = 1/12, la mitad de eso es 1/24, y 2/3 + 1/24 = 17/24."
            }
        },
        "fraction+:mul:1": {
            "diamond": {
                "task": "Dos tercios de los niños de un campamento saben nadar, y dos tercios de esos también saben bucear. ¿Saben bucear más de la mitad de los niños?",
                "answer": "No, solo 4/9",
                "why": "Los que bucean son 2/3 de 2/3: 2/3 × 2/3 = 4/9. Y eso es menos de la mitad: la mitad son 9/18, y 4/9 = 8/18. «Dos tercios de dos tercios» suena a mucho, pero cada parte se toma de una parte ya más pequeña."
            },
            "legend": {
                "task": "Un precio subió la mitad y luego bajó la mitad. ¿Qué parte del precio inicial es ahora?",
                "answer": "3/4",
                "why": "Subió la mitad: pasó a ser 3/2 del precio inicial. Bajó la mitad del precio nuevo, que es mayor: 3/2 × 1/2 = 3/4. Las dos mitades son distintas: la segunda se toma de un número mayor, así que la bajada es mayor que la subida. Por ejemplo, 100 → 150 → 75."
            }
        },
        "fraction+:mul:2": {
            "diamond": {
                "task": "Un pintor pinta 4/5 de una valla en una hora. ¿Le da tiempo a pintar la valla entera en 1 1/4 horas?",
                "answer": "Sí, justo a tiempo",
                "why": "1 1/4 horas son 5/4 de hora. En ese tiempo el pintor pinta 4/5 × 5/4 = 20/20 = 1, exactamente la valla entera. 4/5 y 5/4 son la misma fracción invertida, y multiplicadas siempre dan 1."
            },
            "legend": {
                "task": "¿Cuánto es 3/5 × 5/7 × 7/9?",
                "answer": "1/3",
                "why": "No hace falta multiplicar hasta 105/315. El 5 de arriba se simplifica con el 5 de abajo, y el 7 con el 7. Queda 3/9 = 1/3."
            }
        },
        "fraction+:mul:3": {
            "diamond": {
                "task": "Duplica la fracción 5/8 sin tocar el 5. ¿Qué sale?",
                "answer": "5/4",
                "why": "Una fracción se puede duplicar de dos maneras: duplicando el numerador, 10/8, o dividiendo el denominador entre dos, 5/4. Es el mismo número: los cuartos son el doble de grandes que los octavos, así que 5 cuartos son lo mismo que 10 octavos."
            },
            "legend": {
                "task": "Una receta es para 6 personas y lleva 3/4 de vaso de azúcar. ¿Cuánto azúcar hace falta para 4 invitados?",
                "answer": "1/2 vaso",
                "why": "4 invitados de 6 son 4/6 = 2/3 de la receta, así que hacen falta 2/3 de 3/4 de azúcar: 3/4 × 2/3 = 6/12 = 1/2 vaso. O pasando por una persona: 3/4 de vaso para seis son 1/8 por persona, y para cuatro, 4/8 = 1/2."
            }
        },
        "fraction+:mul:4": {
            "diamond": {
                "task": "Un ladrillo pesa 2 1/2 kilogramos. ¿Cuánto pesan 4 ladrillos como ese?",
                "answer": "10 kilogramos",
                "why": "Cuatro veces 2 son 8 kilogramos, y cuatro mitades son otros 2 kilogramos. En total, 10. Un error frecuente es multiplicar solo los enteros y escribir 8 1/2: las mitades también se multiplican."
            },
            "legend": {
                "task": "Una lata de comida tiene 6 raciones, y un cachorro come 4 raciones al día. ¿Después de cuántos días no quedará, por primera vez, ninguna lata empezada?",
                "answer": "Después de 3 días",
                "why": "Cada día el cachorro come 4/6 de lata. Dan ganas de decir «después de 6 días», fijándose en el denominador. Pero 4/6 = 2/3, y en 3 días come 2/3 × 3 = 2 latas enteras. Simplifica primero, y el denominador te dará la respuesta al momento."
            }
        },
        "fraction+:mul:5": {
            "diamond": {
                "task": "Una alfombra cuadrada de 1 metro de lado se cambió por dos alfombrillas cuadradas de 1/2 metro de lado. ¿Taparán la misma cantidad de suelo?",
                "answer": "No, solo la mitad",
                "why": "Una alfombrilla es la mitad de ancha y la mitad de larga que la alfombra, así que no es media alfombra, sino 1/2 × 1/2 = 1/4. Dos alfombrillas son 2/4, es decir, la mitad. Para tapar el mismo suelo hacen falta cuatro."
            },
            "legend": {
                "task": "Lucía ha leído 3/4 de un libro fino, y Pablo 2/5 de uno gordo que es el doble de largo. ¿Quién ha leído más páginas?",
                "answer": "Pablo",
                "why": "El libro gordo son dos finos, así que 2/5 del gordo son 2/5 × 2 = 4/5 de uno fino. Compara con 3/4: 4/5 = 16/20 y 3/4 = 15/20. Pablo ha leído más, aunque «dos quintos» suena a menos que «tres cuartos»: las fracciones de enteros distintos no se comparan directamente."
            }
        },
        "fraction+:div:1": {
            "diamond": {
                "task": "Divide 30 entre un medio y suma 10. ¿Qué sale?",
                "answer": "70",
                "why": "Dividir entre un medio no es lo mismo que partir por la mitad. 30 ÷ 1/2 pregunta cuántos medios caben en 30: en cada unidad caben dos, así que 60. Más 10 son 70. La respuesta 25 es la de quien parte por la mitad."
            },
            "legend": {
                "task": "¿Cuántas veces cabe 2/3 en 1?",
                "answer": "Una vez y media",
                "why": "Un 2/3 cabe entero y sobra 1/3, que es la mitad de 2/3. Así que cabe una vez y media: 1 ÷ 2/3 = 3/2. Por eso, al dividir, la fracción se invierte: 1 ÷ 2/3 = 1 × 3/2."
            }
        },
        "fraction+:div:2": {
            "diamond": {
                "task": "Lucía hizo los deberes durante 3/4 de hora: las mates le llevaron el doble de tiempo que la lectura. ¿Cuánto tiempo le llevó la lectura?",
                "answer": "1/4 de hora",
                "why": "La lectura es una parte y las mates dos: tres partes iguales en total. 3/4 ÷ 3 = 1/4 de hora para la lectura y 2/4 = 1/2 hora para las mates. Un error frecuente es partirlo por la mitad: «el doble de tiempo» no son dos partes iguales, sino tres."
            },
            "legend": {
                "task": "Un tarro tiene capacidad para 2 1/2 litros y una jarra para 1 1/4 litros. ¿Cuántas jarras de agua hacen falta para llenar el tarro?",
                "answer": "2 jarras",
                "why": "1 1/4 + 1 1/4 = 2 2/4 = 2 1/2: la jarra es exactamente la mitad del tarro. Dividiendo sale lo mismo: 2 1/2 ÷ 1 1/4 = 5/2 ÷ 5/4 = 5/2 × 4/5 = 2. Cualquier número dividido entre su mitad da 2."
            }
        },
        "fraction+:div:3": {
            "diamond": {
                "task": "En una hora, Lucía monta 3/4 de un puzle, y en media hora, Pablo monta 1/2 del mismo puzle. ¿Quién es más rápido?",
                "answer": "Pablo",
                "why": "Hay que comparar en el mismo tiempo. En una hora, Pablo monta el doble que en media hora: 1/2 ÷ 1/2 = 1, un puzle entero, mientras que Lucía solo monta 3/4. Pablo es más rápido, aunque su «mitad» sea menos que los «tres cuartos» de Lucía."
            },
            "legend": {
                "task": "Divide 8/15 entre 4/5 sin invertir la segunda fracción. ¿Qué sale?",
                "answer": "2/3",
                "why": "Cuando los números se dividen exactamente, se puede dividir piso por piso: arriba, 8 ÷ 4 = 2; abajo, 15 ÷ 5 = 3, y sale 2/3. Comprueba invirtiendo la fracción: 8/15 × 5/4 = 40/60 = 2/3. Es el espejo de la multiplicación: allí los pisos se multiplican y aquí se dividen."
            }
        },
        "fraction+:div:4": {
            "diamond": {
                "task": "Una maleta pesa 4 kilogramos más media maleta. ¿Cuánto pesa la maleta entera?",
                "answer": "8 kilogramos",
                "why": "Si la maleta son 4 kilogramos más la mitad de sí misma, entonces los 4 kilogramos son la otra mitad. La mitad pesa 4 kilogramos, así que la entera pesa 8: 4 ÷ 1/2 = 8. La respuesta 6 no cuadra: la mitad de una maleta así son 3 kilogramos, y 4 + 3 = 7, no 6."
            },
            "legend": {
                "task": "Un reloj se atrasa: en cada hora real solo avanza 3/4 de hora. ¿Cuántas horas reales pasan mientras el reloj cuenta 3 horas?",
                "answer": "4 horas",
                "why": "Cada hora real, el reloj avanza 3/4 de hora. ¿Cuántos trozos de 3/4 caben en 3 horas? 3 ÷ 3/4 = 3 × 4/3 = 4. Un reloj que se atrasa necesita más tiempo real, así que la respuesta es mayor que tres."
            }
        },
        "fraction+:div:5": {
            "diamond": {
                "task": "Tres personas se repartieron una pizza a partes iguales. Llegó una cuarta, y cada una le dio parte de su trozo para que todas tuvieran lo mismo. ¿Qué parte de su trozo dio cada una?",
                "answer": "Un cuarto",
                "why": "Cada una tenía 1/3 y debe quedarse con 1/4. Cada una dio 1/3 − 1/4 = 1/12 de pizza. De su propio trozo, eso es 1/12 ÷ 1/3 = 1/4: un cuarto. Comprobación: tres personas dieron 1/12 cada una, y la cuarta tiene 3/12 = 1/4."
            },
            "legend": {
                "task": "Lucía caminó 1 kilómetro: la primera mitad a 2 kilómetros por hora y la segunda a 6. ¿A qué velocidad constante lo habría recorrido en el mismo tiempo?",
                "answer": "3 kilómetros por hora",
                "why": "La primera mitad le llevó 1/2 ÷ 2 = 1/4 de hora, y la segunda 1/2 ÷ 6 = 1/12 de hora. En total, 1/4 + 1/12 = 4/12 = 1/3 de hora por kilómetro, es decir, 3 kilómetros por hora. No 4, como dan ganas de pensar: Lucía pasó el triple de tiempo en la mitad lenta."
            }
        },
        "fraction+:simplify:1": {
            "diamond": {
                "task": "En un cuadrado de 3 por 3 casillas se colorearon dos filas enteras. ¿Qué parte del cuadrado está coloreada?",
                "answer": "2/3",
                "why": "Hay 6 casillas coloreadas de 9: eso es 6/9. Pero es más fácil mirar las filas: están coloreadas 2 filas de 3, es decir, 2/3. Y en efecto, 6/9 = 2/3: simplificado entre 3, el número de casillas de una fila."
            },
            "legend": {
                "task": "¿Se puede simplificar cualquier fracción cuyo numerador y denominador sean los dos pares?",
                "answer": "Sí, al menos entre 2",
                "why": "Un número par se puede dividir entre 2. Si los dos números son pares, los dos se pueden dividir entre 2, y la fracción se simplifica: 6/8 = 3/4, 10/14 = 5/7. A veces incluso más: 8/12 = 4/6 = 2/3."
            }
        },
        "fraction+:simplify:2": {
            "diamond": {
                "task": "De 500 corredores de una carrera, 300 llegaron a la meta. ¿Qué parte de los corredores terminó?",
                "answer": "3/5",
                "why": "300/500: los dos números terminan en dos ceros, y tacharlos es dividir los dos números entre 100. Queda 3/5. Los ceros solo se pueden tachar en igual cantidad y solo al final: con 305/500 ya no funciona."
            },
            "legend": {
                "task": "¿Cuáles de las fracciones 1/7, 2/7, 3/7, 4/7, 5/7, 6/7 se pueden simplificar?",
                "answer": "Ninguna",
                "why": "Simplificar es dividir el numerador y el denominador entre un mismo número mayor que 1. Pero 7 solo se puede dividir entre 1 y entre 7, y ningún número del 1 al 6 se puede dividir entre 7. Lo mismo pasa con cualquier denominador que solo se puede dividir entre sí mismo y entre 1: 2, 3, 5, 7, 11, 13…"
            }
        },
        "fraction+:simplify:3": {
            "diamond": {
                "task": "¿Cuál es el mayor número entre el que se puede simplificar 24/36 de una sola vez?",
                "answer": "Entre 12",
                "why": "24 = 2 × 12, 36 = 3 × 12: así que entre 12 de una vez, y sale 2/3. También se puede por pasos: entre 2, otra vez entre 2 y luego entre 3: 12/18, 6/9, 2/3. El mismo resultado, pero en tres pasos en lugar de uno."
            },
            "legend": {
                "task": "Lucía simplificó 16/64 tachando sin más los dos seises y obtuvo 1/4. ¿Tiene razón?",
                "answer": "Resultado correcto, método incorrecto",
                "why": "16/64 es igual a 1/4 de verdad: 16 × 4 = 64. Pero es pura suerte. El mismo «método» convierte 12/24 en 1/4, cuando en realidad 12/24 = 1/2. Simplificar es dividir los dos números entre el mismo número. Los ceros del final no son una excepción: tachar un cero de cada uno es justo dividir los dos números entre 10."
            }
        },
        "fraction+:simplify:4": {
            "diamond": {
                "task": "Lucía metió la pelota en la canasta 14 veces de 21, y Pablo 15 veces de 25. ¿Quién tira con más puntería?",
                "answer": "Lucía",
                "why": "Simplifica: 14/21 = 2/3 (entre 7), 15/25 = 3/5 (entre 5). Y 2/3 = 10/15 es más que 3/5 = 9/15. Mientras las fracciones no están simplificadas, cuesta compararlas: los números son grandes y distintos."
            },
            "legend": {
                "task": "En un huerto hay 87 árboles, y 51 de ellos son manzanos. ¿Se puede escribir esta parte de forma más corta?",
                "answer": "Sí, 17/29",
                "why": "Parece que 51 y 87 no se pueden dividir entre nada, pero suma sus cifras: 5 + 1 = 6, 8 + 7 = 15. Las dos sumas se pueden dividir entre 3, así que los números también: 51 = 3 × 17, 87 = 3 × 29. Por tanto, 51/87 = 17/29."
            }
        },
        "fraction+:simplify:5": {
            "diamond": {
                "task": "¿Cuántas fracciones iguales a 1/2 tienen el numerador y el denominador de dos cifras?",
                "answer": "40",
                "why": "El denominador es el doble del numerador. El numerador tiene que ser como mínimo 10 (si no, tiene una sola cifra) y como máximo 49: en 50/100 el denominador ya tiene tres cifras. Del 10 al 49 hay exactamente 40 números: 10/20, 11/22, …, 49/98."
            },
            "legend": {
                "task": "En un álbum hay 104 sellos, y 91 de ellos tienen animales. ¿Qué parte de los sellos tiene animales, en forma de fracción irreducible?",
                "answer": "7/8",
                "why": "Un número que divide a otros dos también divide a su diferencia: 104 − 91 = 13. Prueba con 13: 91 = 7 × 13, 104 = 8 × 13. Así que 91/104 = 7/8. Cuando el factor común está escondido, la diferencia te da una pista de entre qué número probar a simplificar."
            }
        },
        "fraction+:toMixed:1": {
            "diamond": {
                "task": "En una fiesta, las pizzas se cortaron en 6 porciones cada una, y se comieron 17 porciones. ¿Cuántas pizzas son?",
                "answer": "2 5/6 pizzas",
                "why": "Cada 6 porciones son una pizza entera. En 17 porciones caben dos seises completos, es decir, 12 porciones, y 5 más. Salen 2 5/6 pizzas, que es justo 17/6."
            },
            "legend": {
                "task": "17/5 = 3 2/5. ¿Cuánto es 22/5?",
                "answer": "4 2/5",
                "why": "22/5 es 17/5 más otros 5/5, es decir, un entero más. La parte entera creció en 1 y la parte fraccionaria siguió igual: 4 2/5. Sumar el denominador al numerador es sumar 1."
            }
        },
        "fraction+:toMixed:2": {
            "diamond": {
                "task": "¿Cómo se escribe 15/5 como número mixto?",
                "answer": "No se puede: es justo 3",
                "why": "15 se divide entre 5 sin resto: 15/5 = 3. No hay parte fraccionaria, y no hace falta escribir «3 0/5»: un número mixto solo aparece cuando hay resto."
            },
            "legend": {
                "task": "¿Cuál es la mayor parte fraccionaria que puede salir al pasar a número mixto una fracción de denominador 9?",
                "answer": "8/9",
                "why": "La parte fraccionaria es el resto de dividir entre 9, y el resto siempre es menor que 9: si se juntaran 9 novenos, formarían un entero más. Así que lo máximo es 8/9, por ejemplo 17/9 = 1 8/9."
            }
        },
        "fraction+:toMixed:3": {
            "diamond": {
                "task": "¿Entre qué dos números enteros está 47/6?",
                "answer": "Entre 7 y 8",
                "why": "6 × 7 = 42 y 6 × 8 = 48. 47 está entre ellos, así que 47/6 = 7 5/6: más que 7 pero menos que 8. La parte entera es cuántas veces cabe entero el denominador en el numerador."
            },
            "legend": {
                "task": "La aguja de las horas ha recorrido 27 horas. ¿Cuántas vueltas son?",
                "answer": "2 1/4 vueltas",
                "why": "Una vuelta completa de la aguja de las horas son 12 horas. 27/12 = 2 3/12: dos vueltas completas y 3 horas más. Y 3/12 = 1/4: un cuarto de vuelta, como del 12 al 3."
            }
        },
        "fraction+:toMixed:4": {
            "diamond": {
                "task": "Se repartieron 17 hojas de papel de colores a partes iguales entre 5 personas. ¿Cuántas hojas le tocaron a cada una?",
                "answer": "3 2/5 hojas",
                "why": "Primero se reparten las hojas enteras: 3 a cada una, se gastan 15. Quedan 2 hojas: cada una se corta en 5 partes, y a cada persona le tocan 2 de esas partes, 2/5 de hoja. En total, 3 2/5, que es justo 17/5: 17 ÷ 5 = 3, resto 2."
            },
            "legend": {
                "task": "Con las tarjetas 2, 3 y 7 forma una fracción: arriba un número de dos cifras y abajo uno de una cifra. ¿Qué fracción tiene la mayor parte entera?",
                "answer": "73/2",
                "why": "Para tener el máximo de enteros, pon arriba el número más grande y abajo el más pequeño: 73/2 = 36 1/2. Para comparar: 72/3 = 24, 37/2 = 18 1/2, 32/7 = 4 4/7."
            }
        },
        "fraction+:toMixed:5": {
            "diamond": {
                "task": "Un año tiene 365 días. ¿Cuántas semanas son?",
                "answer": "52 1/7 semanas",
                "why": "7 × 52 = 364, y sobra 1 día: 365/7 = 52 1/7. Por eso un cumpleaños se mueve un día de la semana cada año: si este año cae en lunes, el próximo caerá en martes, salvo que el año sea bisiesto."
            },
            "legend": {
                "task": "¿Qué número se esconde detrás del cuadradito si 29/□ = 3 2/□?",
                "answer": "9",
                "why": "3 2/□ significa que el denominador cabe tres veces en 29 y sobran 2. Así que 3 × □ = 29 − 2 = 27, y □ = 9. Comprobación: 29/9 = 3 2/9."
            }
        },
        "fraction+:toImproper:1": {
            "diamond": {
                "task": "Un cacito medidor tiene capacidad para 1/3 de vaso. ¿Cuántas veces hay que llenarlo para medir 2 2/3 vasos de harina?",
                "answer": "8 veces",
                "why": "Cada vaso entero tiene tres tercios: dos vasos son 6 cacitos, y los 2/3 que faltan son 2 más. En total, 8. Eso es justo 2 2/3 = 8/3: ocho tercios."
            },
            "legend": {
                "task": "¿3 2/5 significa 3 + 2/5 o 3 × 2/5?",
                "answer": "3 + 2/5",
                "why": "Un número mixto son enteros más una fracción: 3 2/5 = 3 + 2/5 = 17/5. Y 3 × 2/5 = 6/5: casi tres veces menos. El «+» entre la parte entera y la fracción simplemente no se escribe."
            }
        },
        "fraction+:toImproper:2": {
            "diamond": {
                "task": "¿Cuántos calcetines hay en 3 1/2 pares?",
                "answer": "7 calcetines",
                "why": "Cada par tiene 2 calcetines, y medio par es un calcetín. 3 pares son 6 calcetines, y uno más: 7. Con fracciones es lo mismo: 3 1/2 = 7/2, siete mitades de par."
            },
            "legend": {
                "task": "¿Cómo puedes escribir al momento 1 1/7, 1 1/8 y 1 1/9 como fracciones impropias?",
                "answer": "8/7, 9/8 y 10/9",
                "why": "Un entero son 7/7, y 1/7 más: juntos, 8/7. Pasa lo mismo con los tres: el numerador es 1 más que el denominador. 1 1/8 = 9/8, 1 1/9 = 10/9, sin necesidad de calcular."
            }
        },
        "fraction+:toImproper:3": {
            "diamond": {
                "task": "¿Cuánto es 3 2/7 × 7?",
                "answer": "23",
                "why": "3 2/7 = 23/7, y 23/7 × 7 = 23. Multiplicar un número mixto por su denominador da el numerador de la fracción impropia: 3 × 7 + 2 = 23."
            },
            "legend": {
                "task": "Lucía cortó 2 1/3 cartulinas en tercios, y Pablo cortó 2 1/4 cartulinas en cuartos. ¿Quién tiene más trozos?",
                "answer": "Pablo",
                "why": "Lucía tiene 2 1/3 = 7/3: 7 trozos; Pablo tiene 2 1/4 = 9/4: 9 trozos. Pablo tiene más trozos, aunque tiene menos cartulina: 2 1/4 es menos que 2 1/3. Cuanto más pequeñas son las partes, más hay."
            }
        },
        "fraction+:toImproper:4": {
            "diamond": {
                "task": "Lucía recorrió en bici 4 2/7 kilómetros, y Pablo 31/7 kilómetros. ¿Quién recorrió más?",
                "answer": "Pablo",
                "why": "Pasa el recorrido de Lucía a séptimos: 4 2/7 = 30/7. Pablo tiene 31/7: 1/7 de kilómetro más. Cuando los denominadores son iguales, lo más fácil es comparar fracciones impropias: por sus numeradores."
            },
            "legend": {
                "task": "¿Cuánto es 3 17/5 escrito como es debido, con una parte fraccionaria menor que 1?",
                "answer": "6 2/5",
                "why": "17/5 es más que un entero: 17/5 = 3 2/5. Así que 3 17/5 = 3 + 3 2/5 = 6 2/5. Con una fracción impropia sale lo mismo: 3 17/5 = 15/5 + 17/5 = 32/5 = 6 2/5."
            }
        },
        "fraction+:toImproper:5": {
            "diamond": {
                "task": "Si escribes 6 5/8 como fracción impropia, ¿el numerador será par o impar? Responde sin calcular.",
                "answer": "Impar",
                "why": "6 × 8 es par: el denominador 8 es par. Así que todo depende del numerador de la parte fraccionaria: par más 5 es impar. Comprobación: 6 5/8 = 53/8."
            },
            "legend": {
                "task": "¿Qué numerador tendrá 7 7/9 escrito como fracción impropia?",
                "answer": "70",
                "why": "7 × 9 + 7 son nueve sietes y uno más: diez sietes en total, 70. Funciona con cualquier número como 3 3/9, 5 5/9, 8 8/9: el numerador es la parte entera con un cero al final."
            }
        },
        "fraction+:fracOfNumber:1": {
            "diamond": {
                "task": "En la Luna, el peso es solo 1/6 del que hay en la Tierra. ¿Cuánto pesaría en la Luna una mochila que en la Tierra pesa 12 kilogramos?",
                "answer": "2 kilogramos",
                "why": "1/6 de 12 es 12 ÷ 6 = 2. Por eso los astronautas saltan con tanta facilidad en la Luna: todo lo que les rodea, y ellos mismos, pesa seis veces menos."
            },
            "legend": {
                "task": "Ha pasado exactamente un cuarto del año, contando desde el 1 de enero. ¿Qué mes empieza?",
                "answer": "Abril",
                "why": "Un año tiene 12 meses, y un cuarto son 12 ÷ 4 = 3 meses: enero, febrero y marzo. Ya han pasado, y empieza abril. Es fácil equivocarse y decir marzo, el tercer mes, pero marzo ya ha terminado."
            }
        },
        "fraction+:fracOfNumber:2": {
            "diamond": {
                "task": "Una persona duerme más o menos un tercio de cada día. ¿Cuántos años dormirá en 90 años de vida?",
                "answer": "Unos 30 años",
                "why": "Si un tercio de cada día se va en dormir, el sueño ocupa ese mismo tercio de toda la vida: 1/3 de 90 es 90 ÷ 3 = 30 años. La parte es la misma, cojas los días que cojas."
            },
            "legend": {
                "task": "Un maratón tiene 42 kilómetros. Un corredor ha recorrido 5/6 del camino. ¿Cuántos kilómetros le quedan?",
                "answer": "7 kilómetros",
                "why": "Queda 1/6 del camino, y 1/6 de 42 es 42 ÷ 6 = 7. También puedes ir por el camino largo: 5/6 de 42 = 35, y 42 − 35 = 7. Pero si miras directamente lo que queda, basta con una división."
            }
        },
        "fraction+:fracOfNumber:3": {
            "diamond": {
                "task": "Se echaron 30 litros en un depósito, y se llenó hasta 3/8. ¿Cuántos litros caben en el depósito?",
                "answer": "80 litros",
                "why": "30 litros son tres octavos, así que un octavo son 30 ÷ 3 = 10 litros. El depósito entero son ocho octavos: 8 × 10 = 80 litros. Comprobación: 3/8 de 80 = 30."
            },
            "legend": {
                "task": "Lucía camina desde el poste del kilómetro 10 hasta el poste del kilómetro 30 y ha recorrido 3/5 del camino entre ellos. ¿En qué kilómetro está ahora?",
                "answer": "En el kilómetro 22",
                "why": "El camino entre los postes mide 30 − 10 = 20 kilómetros, y 3/5 de 20 son 12. Hay que contar desde el principio del camino, desde el kilómetro 10: 10 + 12 = 22. La respuesta 18 es 3/5 de 30, como si el camino empezara en cero."
            }
        },
        "fraction+:fracOfNumber:4": {
            "diamond": {
                "task": "Un tren recorre 96 kilómetros por hora. ¿Cuántos kilómetros recorrerá en 5/12 de hora?",
                "answer": "40 kilómetros",
                "why": "En 5/12 de hora el tren recorre 5/12 de 96 kilómetros: 96 ÷ 12 = 8, y 8 × 5 = 40. No hace falta pasar a minutos: la parte del tiempo es la misma parte del camino."
            },
            "legend": {
                "task": "Exactamente 2/3 de los niños de una clase van a natación, y exactamente 1/4 van a dibujo. ¿Cuál es el menor número de niños que puede tener la clase?",
                "answer": "12 niños",
                "why": "Para que 2/3 de la clase sea un número entero de niños, el número tiene que poder dividirse entre 3, y para 1/4, entre 4. El menor número que se puede dividir entre 3 y entre 4 es 12: entonces 8 niños nadan y 3 dibujan."
            }
        },
        "fraction+:fracOfNumber:5": {
            "diamond": {
                "task": "A una fiesta vinieron 36 invitados, y a cada uno le servirán 5/12 de litro de limonada. ¿Cuántos litros de limonada hacen falta?",
                "answer": "15 litros",
                "why": "36 veces 5/12 de litro es lo mismo que 5/12 de 36: 36 ÷ 12 = 3, y 3 × 5 = 15. Tomar una fracción de un número y multiplicar una fracción por un número son la misma operación."
            },
            "legend": {
                "task": "Un padre dejó 11 caballos a sus tres hijos: la mitad al mayor, un cuarto al mediano y un sexto al pequeño. Un vecino les prestó su caballo. ¿Cuántos caballos recibió cada hijo?",
                "answer": "6, 3 y 2 caballos",
                "why": "Ahora había 12 caballos: 1/2 de 12 = 6, 1/4 de 12 = 3, 1/6 de 12 = 2. En total, 11, y el caballo del vecino volvió con el vecino. Funcionó porque 1/2 + 1/4 + 1/6 = 11/12: desde el principio las partes no sumaban un entero."
            }
        }
    },
    hints: {
        "ноль в примере:mul": {
            "game": "Suma %1: sale cero.",
            "review": "%1 × %2 = 0. Multiplicar es sumar el mismo número una y otra vez: sumes los ceros que sumes, sale cero. Por eso un cero en una multiplicación siempre da cero."
        },
        "ноль в примере:div": {
            "game": "Divide el cero entre lo que quieras: sigue siendo cero.",
            "review": "%1 ÷ %2 = 0: repartas el cero en las partes que repartas, cada parte es cero. Dividir el cero sí se puede; lo que no se puede es dividir ENTRE cero, y son cosas distintas."
        },
        "ошибка в десятках:add": {
            "game": "Fallo de una decena justa. Las unidades están bien: vuelve a contar las decenas.",
            "review": "%1 + %2: las unidades dan %3 + %4 = %5, es decir, %6 y una decena entera más. Fallar por una decena justa casi siempre significa que se olvidó esa decena que te llevabas."
        },
        "ошибка в десятках:sub": {
            "game": "Fallo de una decena justa. Las unidades están bien: vuelve a contar las decenas.",
            "review": "%1 − %2: las unidades han salido bien, pero la decena que se pidió prestada se perdió por el camino. Fallar por una decena justa casi siempre significa eso: comprueba cuántas decenas quedan."
        },
        "ошибка в десятках:mul": {
            "game": "Las unidades coinciden, las decenas no: fallo de %1. Repite %2 × %3.",
            "review": "%1 × %2 = %3, y se eligió %4. La última cifra coincide, así que el fallo es de decenas enteras: vuelve a calcularlo y estima más o menos cuánto debería salir."
        },
        "ошибка в десятках:div": {
            "game": "Fallo de una decena justa: %1 × %2 = %3, no %4.",
            "review": "%1 ÷ %2 = %3, porque %3 × %2 = %1. Y %4 × %2 = %5: no coincide. La división siempre se puede comprobar multiplicando."
        },
        "ошибка в единицах:add": {
            "game": "Las decenas están bien. Calcula aparte %1 + %2.",
            "review": "%1 + %2: las últimas cifras dan %3 + %4 = %5, así que el resultado termina en %6. La última cifra se puede hallar enseguida, sin calcular el resto, y es lo más fácil de comprobar."
        },
        "ошибка в единицах:sub": {
            "game": "Las decenas están bien. Comprueba la última cifra.",
            "review": "%1 − %2: el resultado termina en %3. La última cifra se puede hallar aparte de todo lo demás: es la comprobación más rápida."
        },
        "не занял десяток": {
            "game": "A %1 no se le puede restar %2. Pide prestada una decena: %3 − %2.",
            "review": "%1 − %2: a %3 no se le puede restar %4, así que pedimos prestada una decena a la cifra vecina: %5 − %4 = %6, y queda una decena menos."
        },
        "таблица умножения": {
            "game": "Eso es %1 × %2, pero la operación es %3 × %4. La diferencia: nada menos que %5.",
            "review": "%1 × %2 = %3, mientras que %4 × %5 = %6. Las filas vecinas de la tabla no se diferencian en 1, sino en todo un número: por eso la diferencia salió tan grande."
        },
        "сложил вместо умножения": {
            "game": "%1 × %2 es %1 tomado %3, no %1 + %2.",
            "review": "%1 × %2 = %3: es %1 tomado %5. La multiplicación es una forma corta de sumar el mismo número una y otra vez, por eso el resultado es mucho mayor que la suma %1 + %2 = %4."
        },
        "перепутал действие:add": {
            "game": "Eso es una resta, pero la operación es una suma.",
            "review": "Con los mismos números, el signo lo decide todo: %1 + %2 = %3, mientras que %1 − %2 = %4. Mira el signo antes que los números."
        },
        "перепутал действие:sub": {
            "game": "Eso es una suma, pero la operación es una resta.",
            "review": "Con los mismos números, el signo lo decide todo: %1 − %2 = %3, mientras que %1 + %2 = %4. Mira el signo antes que los números."
        },
        "перепутал действие:mul": {
            "game": "Eso es una división, pero la operación es una multiplicación.",
            "review": "Con los mismos números, el signo lo decide todo: %1 × %2 = %3, mientras que %1 ÷ %2 = %4. Mira el signo antes que los números."
        },
        "перепутал действие:div": {
            "game": "Eso es una multiplicación, pero la operación es una división.",
            "review": "Con los mismos números, el signo lo decide todo: %1 ÷ %2 = %3, mientras que %1 × %2 = %4. Mira el signo antes que los números."
        },
        "взял одно из чисел": {
            "game": "%1 ÷ %2: ¿cuántas veces cabe %2 en %1?",
            "review": "La división responde a la pregunta «¿cuántas veces cabe uno en otro?». %1 ÷ %2 = %3: esas son las veces que %2 cabe en %1. El resultado siempre es menor que %1, así que un número de la propia operación no puede ser la respuesta."
        },
        "делил на ноль": {
            "game": "No se puede dividir entre cero: la respuesta correcta es «sin solución».",
            "review": "%1 ÷ 0 pide un número que, multiplicado por 0, dé %1. No existe: cero por cualquier número es cero. Por eso no hay respuesta, y es una regla, no una trampa."
        },
        "ошибся на единицу": {
            "game": "Fallo de solo uno. Vuelve a contar el último paso.",
            "review": "La respuesta estaba muy cerca: %1 en lugar de %2. El último paso se hace a menudo en piloto automático y en él se pierde una unidad. Contarlo aparte lleva medio segundo."
        },
        "ошибся на единицу:div": {
            "game": "Compruébalo multiplicando: %1 × %2 = %3, pero %4 × %2 = %5.",
            "review": "%1 × %2 = %3, pero %4 × %2 = %5. La división se comprueba multiplicando: medio segundo, y un fallo de uno se ve enseguida."
        },
        "промахнулся рядом": {
            "game": "La respuesta está cerca: el método es bueno, falló el último paso.",
            "review": "Has elegido %1 y la respuesta es %2. Fallar por dos o tres no es que no sepas, es un despiste al contar: un paso se perdió o se contó dos veces. Ayuda contar el último paso en voz alta: así no se pierde."
        },
        "оба разряда мимо": {
            "game": "No coincide ninguna cifra. Calcula primero las unidades y luego las decenas.",
            "review": "Has elegido %1 y la respuesta es %2: no coinciden ni las unidades ni las decenas. Hay que ir por partes: primero las unidades, que deben ser %3; luego las decenas, que son %4. Si intentas hacer las dos a la vez, es fácil fallar en las dos."
        },
        "не умножил десятки": {
            "game": "Solo se ha calculado %1 × %2. El segundo número también tiene decenas.",
            "review": "%1 × %2 = %3: eso son solo las unidades. Falta %1 × %4 = %5, y juntos dan %6. Un número de dos cifras se multiplica por partes y luego se suma: si te saltas la segunda parte, la pierdes entera."
        },
        "нет решения зря": {
            "game": "Aquí no se divide entre cero: entre %1 sí se puede dividir.",
            "review": "%1 ÷ %2 = %3. La regla solo prohíbe dividir ENTRE cero, es decir, cuando el cero va en segundo lugar. Aquí el segundo número es %2, así que hay respuesta. Un cero en la operación no prohíbe nada por sí solo: lo que importa es dónde está."
        },
        "ошибся в знаке:addSame": {
            "game": "El número está bien, el signo no. Signos iguales: el signo es el de %1.",
            "review": "El número está bien, el signo no. Los signos son iguales, así que el signo no cambia: es el mismo que el de %1. No hace falta volver a calcular: basta con poner el signo."
        },
        "ошибся в знаке:addDiff": {
            "game": "El número está bien, el signo no. Signos distintos: el de %1, más lejos del cero.",
            "review": "El número está bien, el signo no. Cuando los signos son distintos, el signo es el de %1, que está más lejos del cero. No hace falta volver a calcular: basta con poner el signo."
        },
        "ошибся в знаке:mulSame": {
            "game": "El número está bien, el signo no. Dos signos iguales dan más.",
            "review": "El número está bien, el signo no. Dos signos iguales dan más, ya sean dos más o dos menos. No hace falta volver a calcular: basta con poner el signo."
        },
        "ошибся в знаке:mulDiff": {
            "game": "El número está bien, el signo no. Signos distintos dan menos.",
            "review": "El número está bien, el signo no. Signos distintos dan menos, da igual cuál de los dos números lleve el menos. No hace falta volver a calcular: basta con poner el signo."
        },
        "ошибся в знаке:mulTriple": {
            "game": "El número está bien, el signo no. Cuenta los menos: dos, más; uno o tres, menos.",
            "review": "El número está bien, el signo no. Cuenta los signos menos: dos dan más; uno o tres dan menos. Cada menos le da la vuelta al signo, así que solo importa cuántos hay. No hace falta volver a calcular: basta con poner el signo."
        },
        "знак и число мимо:addSame": {
            "game": "Fallan el signo y el número. Signos iguales: el signo es el de %1.",
            "review": "Fallan el signo y el número. Los signos son iguales, así que el signo no cambia: es el mismo que el de %1. Y vuelve a calcular el número: hay que sumar %2 y %3."
        },
        "знак и число мимо:addDiff": {
            "game": "Fallan el signo y el número. Signos distintos: el de %1, más lejos del cero.",
            "review": "Fallan el signo y el número. Cuando los signos son distintos, el signo es el de %1, que está más lejos del cero. Y vuelve a calcular el número: a %2 réstale %3."
        },
        "знак и число мимо:mulSame": {
            "game": "Fallan el signo y el número. Dos signos iguales dan más.",
            "review": "Fallan el signo y el número. Dos signos iguales dan más. Y vuelve a calcular el número como si no hubiera signos menos."
        },
        "знак и число мимо:mulDiff": {
            "game": "Fallan el signo y el número. Signos distintos dan menos.",
            "review": "Fallan el signo y el número. Signos distintos dan menos. Y vuelve a calcular el número como si no hubiera signos menos."
        },
        "знак и число мимо:mulTriple": {
            "game": "Fallan el signo y el número. Cuenta los menos: dos, más; uno o tres, menos.",
            "review": "Fallan el signo y el número. Cuenta los signos menos: dos dan más; uno o tres dan menos. Y vuelve a calcular el número como si no hubiera signos menos."
        },
        "спутал модули:diffPlus": {
            "game": "Signos distintos: a %1 réstale %2; el signo, el del número de mayor valor absoluto.",
            "review": "Fíjate en los signos. Iguales: se suman los valores absolutos; distintos: al mayor se le resta el menor. En %3 los signos son distintos: a %1 le restamos %2, y el signo es el del número de mayor valor absoluto."
        },
        "спутал модули:diffMinus": {
            "game": "%3 es %4: a %1 réstale %2; el signo, el del número de mayor valor absoluto.",
            "review": "%3 es %4. Fíjate en los signos. Iguales: se suman los valores absolutos; distintos: al mayor se le resta el menor. En %4 los signos son distintos: a %1 le restamos %2, y el signo es el del número de mayor valor absoluto."
        },
        "спутал модули:samePlus": {
            "game": "Signos iguales: suma %1 y %2, y el signo se queda igual.",
            "review": "Fíjate en los signos. Iguales: se suman los valores absolutos; distintos: al mayor se le resta el menor. En %3 los signos son iguales: sumamos %1 y %2, y el signo se queda igual."
        },
        "спутал модули:sameMinus": {
            "game": "%3 es %4: signos iguales, así que suma %1 y %2.",
            "review": "%3 es %4. Fíjate en los signos. Iguales: se suman los valores absolutos; distintos: al mayor se le resta el menor. En %4 los signos son iguales: sumamos %1 y %2, y el signo se queda igual."
        },
        "двойной минус": {
            "game": "Un menos delante del paréntesis y un menos dentro dan más: %1 es %2.",
            "review": "Un menos delante del paréntesis y un menos dentro de él, juntos, dan más: %1 es %2. Restar un número negativo es lo mismo que sumar su valor absoluto."
        },
        "минус в скобках": {
            "game": "Un más delante del paréntesis y un menos dentro dan menos: %1 es %2.",
            "review": "Un más delante del paréntesis y un menos dentro de él, juntos, dan menos: %1 es %2. Sumar un número negativo es lo mismo que restar su valor absoluto."
        },
        "переставил цифры:decTenths": {
            "game": "A %1 no se le puede restar %2; pide prestado a la cifra vecina: %3 − %2.",
            "review": "%1 − %2: a %3 no se le pueden restar %4 décimas, así que pedimos prestada una unidad, que son 10 décimas: %5 − %4 = %6, y queda una unidad menos. Restar al revés, %4 − %7, es un error frecuente: así sale %8."
        },
        "переставил цифры:decHundredths": {
            "game": "A %1 no se le puede restar %2; pide prestado a la cifra vecina: %3 − %2.",
            "review": "%1 − %2: a %3 no se le pueden restar %4 centésimas, así que pedimos prestada una décima, que son 10 centésimas: %5 − %4 = %6, y queda una décima menos. Restar al revés, %4 − %7, es un error frecuente: así sale %8."
        },
        "не перенёс единицу:decTenths": {
            "game": "%1 + %2 = %3: pasa de diez, así que te llevas una a la cifra vecina.",
            "review": "%1 + %2: las décimas dan %3 + %4 = %5 décimas, es decir, una unidad y %6 más. Escribimos %7 y nos llevamos la unidad a las unidades. Es fácil perderla, y entonces el resultado sale una unidad menor."
        },
        "не перенёс единицу:decHundredths": {
            "game": "%1 + %2 = %3: pasa de diez, así que te llevas una a la cifra vecina.",
            "review": "%1 + %2: las centésimas dan %3 + %4 = %5 centésimas, es decir, una décima y %6 más. Escribimos %7 y nos llevamos la décima a las décimas. Es fácil perderla, y entonces el resultado sale una décima menor."
        },
        "не выровнял запятую:decWholeAdd": {
            "game": "%1 son unidades enteras: súmalas a las unidades, no a las décimas.",
            "review": "%1 + %2: el número %3 no tiene cifras después de la coma: son %3 unidades, lo mismo que %4. Por eso %3 se suma a la parte entera: %5 + %3. Si escribes %3 debajo de la última cifra, sale %6: se han sumado cifras de lugares distintos."
        },
        "не выровнял запятую:decWholeSub": {
            "game": "%1 son unidades enteras: réstalas de las unidades, no de las décimas.",
            "review": "%1 − %2: el número %3 no tiene cifras después de la coma: son %3 unidades. Por eso %3 se resta de la parte entera: %4 − %3. Si escribes %3 debajo de la última cifra, sale %5: se han restado cifras de lugares distintos."
        },
        "не выровнял запятую:decPad": {
            "game": "Añade un cero: %1 = %2, y así las cifras quedan bien alineadas.",
            "review": "%1 + %2: los números tienen distinta cantidad de cifras después de la coma. Añade un cero: %3 + %4, y las décimas quedan bajo las décimas y las centésimas bajo las centésimas. Si sumas las cifras tal como están, sale %5: se han sumado %6 décimas a las centésimas."
        },
        "запятая не на месте:decLess": {
            "game": "Las cifras están bien, la coma no. Estima: %1 %2 %3 es más o menos %4.",
            "review": "%1 %2 %3: las cifras del resultado están bien, pero la coma se ha movido: %4 es diez veces menor de lo que debería. Una estimación lo detecta enseguida: %5 %2 %6 es más o menos %7, así que el resultado también ronda %7, no %8."
        },
        "запятая не на месте:decMore": {
            "game": "Las cifras están bien, la coma no. Estima: %1 %2 %3 es más o menos %4.",
            "review": "%1 %2 %3: las cifras del resultado están bien, pero la coma se ha movido: %4 es diez veces mayor de lo que debería. Una estimación lo detecta enseguida: %5 %2 %6 es más o menos %7, así que el resultado también ronda %7, no %8."
        },
        "запятая не на месте:decMul": {
            "game": "Cifras decimales: %1 y %2; el resultado tiene tantas como las dos juntas.",
            "review": "%1 × %2: multiplicamos sin las comas, %3 × %4 = %5, y luego contamos desde la derecha tantas cifras decimales como tienen los dos números juntos: %6 + %7 = %8. Sale %9."
        },
        "запятая не на месте:decDiv": {
            "game": "Mueve la coma en los dos números para que el divisor sea entero: %1 ÷ %2.",
            "review": "%1 ÷ %2: si mueves la coma un lugar en los dos números, el resultado no cambia: es %3 ÷ %4 = %5. Dividir entre %2 es averiguar cuántas veces cabe %2 en %1: %6, no menos de una."
        },
        "сложил вместо умножения:decOneWhole": {
            "game": "%1 × %2 es %3 tomado %4, no %1 + %2.",
            "review": "%1 × %2 es %3 + %3 + … %4: %5 × %6 = %7, es decir, %8. Y %1 + %2 es una operación completamente distinta."
        },
        "сложил вместо умножения:decBothPoint": {
            "game": "Eso es una suma. Multiplica %1 × %2 y cuenta las cifras decimales.",
            "review": "%1 × %2 es %2 de %1, así que es menos que el propio %1. Multiplicamos sin las comas: %3 × %4 = %5, con dos cifras decimales: %6. Y %1 + %2 = %7 es una suma."
        },
        "таблица умножения:decMul": {
            "game": "Sin las comas es %1 × %2, pero la respuesta elegida sale de %3 × %4.",
            "review": "%1 × %2: sin las comas es %3 × %4 = %5, mientras que %6 × %7 = %8 es la fila vecina de la tabla. La coma está bien puesta: el error está en la propia tabla."
        },
        "таблица умножения:decDiv": {
            "game": "Compruébalo multiplicando: %1 × %2 no es %3.",
            "review": "%1 ÷ %2: movemos la coma, %3 ÷ %4 = %5. Comprobación multiplicando: %5 × %4 = %3, mientras que %6 × %4 = %7 es la fila vecina de la tabla."
        },
        "промахнулся рядом:dec": {
            "game": "La respuesta está cerca: el método es bueno, falló el último paso.",
            "review": "Has elegido %1 y la respuesta es %2: muy cerca. No es que no sepas, es un despiste al contar: un paso se perdió o se contó dos veces. Ayuda contar el último paso en voz alta: así no se pierde."
        },
        "сложил знаменатели:fracSameAdd": {
            "game": "El denominador es el tamaño de las partes y no cambia. Suma solo los numeradores: %1 + %2.",
            "review": "%1 + %2: las partes son del mismo tamaño, así que solo se suman los numeradores: %3 + %4 = %5, y el denominador sigue siendo %6: sale %7. El denominador indica en cuántas partes se dividió la unidad, y al sumar no cambia."
        },
        "сложил знаменатели:fracSameSub": {
            "game": "El denominador es el tamaño de las partes y no cambia. Resta solo los numeradores: %1 − %2.",
            "review": "%1 − %2: las partes son del mismo tamaño, así que solo se restan los numeradores: %3 − %4 = %5, y el denominador sigue siendo %6: sale %7. Si restas también los denominadores, %6 − %6 = 0: las partes desaparecen del todo y queda solo %5."
        },
        "сложил знаменатели:fracDiffAdd": {
            "game": "Partes de distinto tamaño no se suman así: primero pásalas al denominador %1.",
            "review": "%1 + %2: los denominadores son distintos, las partes son de distinto tamaño y no se pueden sumar «a lo bruto». Primero, el denominador común %3: %4, y %5 + %6 = %7. Si sumas numeradores y denominadores, sale %8, que es incluso menos que %9, aunque estábamos sumando."
        },
        "сложил знаменатели:fracDiffSub": {
            "game": "Partes de distinto tamaño no se restan así: primero pásalas al denominador %1.",
            "review": "%1 − %2: los denominadores son distintos, las partes son de distinto tamaño y no se pueden restar «a lo bruto». Primero, el denominador común %3: %4, y %5 − %6 = %7."
        },
        "сложил знаменатели:mul": {
            "game": "Las fracciones se multiplican así: numerador por numerador y denominador por denominador.",
            "review": "%1 × %2: multiplicamos los numeradores, %3, y también los denominadores, %4: sale %5. Al multiplicar no hay nada que sumar: %6 es lo que sale si sumas numeradores y denominadores."
        },
        "перевёл не обе дроби": {
            "game": "Hay que pasar las dos fracciones al denominador %1, no solo una.",
            "review": "%1: el denominador común es %2, y hay que pasar a él las dos fracciones: %3, y luego %4. Has elegido %5: eso sale si solo pasas una fracción y de la otra tomas el numerador tal cual."
        },
        "перепутал действие:fracRev": {
            "game": "Eso es una resta, pero la operación es una suma.",
            "review": "Con los mismos números, el signo lo decide todo: %1 + %2 = %3, mientras que %2 − %1 = %4. Mira el signo antes que los números."
        },
        "ошибся на одну долю:fracAddMore": {
            "game": "Fallo de una parte. Vuelve a contar los numeradores: %1.",
            "review": "%1: sumamos los numeradores, %2, y el denominador sigue siendo %3: %4. Has elegido %5: una parte de más. La regla está bien, falló la cuenta: vuelve a contar los numeradores."
        },
        "ошибся на одну долю:fracAddLess": {
            "game": "Fallo de una parte. Vuelve a contar los numeradores: %1.",
            "review": "%1: sumamos los numeradores, %2, y el denominador sigue siendo %3: %4. Has elegido %5: una parte de menos. La regla está bien, falló la cuenta: vuelve a contar los numeradores."
        },
        "ошибся на одну долю:fracSubMore": {
            "game": "Fallo de una parte. Vuelve a contar los numeradores: %1.",
            "review": "%1: restamos los numeradores, %2, y el denominador sigue siendo %3: %4. Has elegido %5: una parte de más. La regla está bien, falló la cuenta: vuelve a contar los numeradores."
        },
        "ошибся на одну долю:fracSubLess": {
            "game": "Fallo de una parte. Vuelve a contar los numeradores: %1.",
            "review": "%1: restamos los numeradores, %2, y el denominador sigue siendo %3: %4. Has elegido %5: una parte de menos. La regla está bien, falló la cuenta: vuelve a contar los numeradores."
        },
        "забыл перемножить знаменатели:mul": {
            "game": "Los denominadores también se multiplican: %1 × %2.",
            "review": "%1 × %2: multiplicamos los numeradores, %3, y también los denominadores, %4: sale %5. Has elegido %6: el denominador se tomó de una sola fracción, sin multiplicar."
        },
        "не перевернул дробь:div": {
            "game": "Al dividir, invierte la segunda fracción: %1 × %2.",
            "review": "%1 ÷ %2: dividir entre una fracción es multiplicar por su inversa: %1 × %3 = %4. Si no la inviertes, sale %5: eso es multiplicar, no dividir."
        },
        "перевернул не ту дробь:div": {
            "game": "Se invierte la segunda fracción, la del divisor: %1 × %2.",
            "review": "%1 ÷ %2: se invierte el divisor, es decir, la segunda fracción: %1 × %3 = %4. Has elegido %5: eso sale si inviertes la primera fracción en lugar de la segunda."
        },
        "сократил не до конца:simplify": {
            "game": "%1 y %2 aún tienen un divisor común: simplifica hasta el final.",
            "review": "%1: el numerador y el denominador se pueden dividir entre %2, y sale %3. Hay que simplificar hasta el final: mientras el numerador y el denominador tengan un divisor común distinto de 1, la fracción se puede simplificar más."
        },
        "ошибся в сокращении:simplify": {
            "game": "El numerador y el denominador se dividen entre el mismo número.",
            "review": "%1: dividimos el numerador y el denominador entre el mismo número, entre %2, y sale %3. Has elegido %4: es otra fracción, que no es igual a %1."
        },
        "забыл целую часть:toMixed": {
            "game": "¿Cuántos enteros hay en %1? También se escriben.",
            "review": "%1: %2 ÷ %3 = %4, resto %5; por tanto, %6. Has elegido %7: solo el resto; la parte entera, %4, se ha perdido."
        },
        "ошибся в целой части:toMixed": {
            "game": "Los enteros: las veces que %1 cabe en %2.",
            "review": "%1: %2 cabe %4 en %3; %5 × %2 = %6, resto %7, y sale %8. Has elegido %9: un entero de diferencia."
        },
        "переставил целую и остаток:toMixed": {
            "game": "Parte entera: las veces que %1 cabe en %2; el resto es el numerador.",
            "review": "%1: %2 ÷ %3 = %4, resto %5. La parte entera es %4 y el resto es el numerador: %6. Has elegido %7: la parte entera y el resto se han intercambiado."
        },
        "не прибавил числитель:toImproper": {
            "game": "Los enteros ya están en partes: ahora suma el numerador %1.",
            "review": "%1: %2 × %3 = %4, pero eso son solo los enteros. Sumamos el numerador: %4 + %5 = %6, y sale %7. Has elegido %8, que es justo %2: la parte fraccionaria %9 se ha perdido."
        },
        "сложил целую и числитель:toImproper": {
            "game": "Primero multiplica la parte entera por el denominador: %1 × %2; luego suma %3.",
            "review": "%1: los enteros se pasan a partes multiplicando, %2 × %3 = %4; luego se suma el numerador: %4 + %5 = %6, y sale %7. Has elegido %8: la parte entera se sumó sin más al numerador: %2 + %5."
        },
        "ошибся в целой части:toImproper": {
            "game": "Enteros a partes: %1 × %2; luego suma el numerador %3.",
            "review": "%1: pasamos los enteros a partes, %2 × %3 = %4; sumamos el numerador, %4 + %5 = %6, y sale %7. Has elegido %8, que es %9: un entero de diferencia."
        },
        "забыл поделить:fracOfNumber": {
            "game": "Primero una parte: %1 ÷ %2; luego multiplica por %3.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hacen falta %5 partes así: %4 × %5 = %6. Has elegido %7, que es %2 × %5: se ha multiplicado, pero se olvidó dividir entre %3."
        },
        "нашёл только одну долю:fracOfNumber": {
            "game": "%1 ÷ %2 es una sola parte, pero hacen falta %3.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hacen falta %5 partes así: %4 × %5 = %6. Has elegido %4: eso es solo una parte."
        },
        "нашёл остаток:fracOfNumber": {
            "game": "Eso es lo que sobra. Lo que se pide es %1 de %2.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hacen falta %5 partes así: %4 × %5 = %6. Has elegido %7: son los otros %8, lo que queda después de %1."
        },
        "ошибся на одну долю:fracOfNumber": {
            "game": "Fallo de una parte: hacen falta exactamente %1.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hacen falta %5 partes así: %4 × %5 = %6. Has elegido %7: una parte de diferencia."
        },
        "ошибся на единицу:fracOfNumber": {
            "game": "Fallo de uno. Repite el último paso: %1 × %2.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hacen falta %5 partes así: %4 × %5 = %6. Has elegido %7: fallo de uno en el último paso."
        },
        "забыл поделить:fracOfNumberOne": {
            "game": "Eso es el número completo. %1 es una parte de %2: divide %3 entre %2.",
            "review": "%1 de %2: el entero se divide en %3 y se toma una: %2 ÷ %4 = %5. Has elegido %6: es el número completo, sin dividir."
        },
        "ошибся на единицу:fracOfNumberOne": {
            "game": "Fallo de uno. Vuelve a calcular: %1 ÷ %2.",
            "review": "%1 de %2 es una parte de %3: %2 ÷ %3 = %4. Has elegido %5: fallo de uno."
        },
        "нашёл остаток:fracOfNumberOne": {
            "game": "Eso es lo que sobra. Lo que se pide es %1 de %2.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4. Has elegido %5: son los otros %6, lo que queda después de %1."
        },
        "ошибся на одну долю:fracOfNumberOne": {
            "game": "Fallo de una parte: hace falta exactamente %1.",
            "review": "%1 de %2: una parte es %2 ÷ %3 = %4, y hace falta exactamente una. Has elegido %5: eso son dos partes."
        }
    },
    tricks: {
        "add:1": "%1 y %2 hacen una decena",
        "add:2": "Para llegar a %1 faltan %2: tómalos de %3",
        "add:h": "Para llegar a %1 faltan %2: tómalos de %3",
        "sub:borrow": "Pide prestada una decena: %1 − %2 = %3",
        "sub:ten": "Quita %1 y llegas a %2. Luego quita %3 más",
        "sub:toAdd": "¿%1 más cuánto da %2?",
        "neg:same": "Signos iguales: suma %1 y %2 y deja el mismo signo",
        "neg:diff": "Signos distintos: a %1 réstale %2 y pon el signo de %3",
        "neg:mulSame": "Signos iguales: el resultado es positivo. Ahora: %1 × %2",
        "neg:mulDiff": "Signos distintos: el resultado es negativo. Ahora: %1 × %2",
        "neg:triple0": "Ningún menos: el resultado es positivo. Ahora: %1 × %2 × %3",
        "neg:triple1": "Un menos: el resultado es negativo. Ahora: %1 × %2 × %3",
        "neg:triple2": "Dos menos: el resultado es positivo. Ahora: %1 × %2 × %3",
        "neg:triple3": "Tres menos: el resultado es negativo. Ahora: %1 × %2 × %3",
        "sub:h": "Quita %1 y llegas a %2. Luego quita %3 más",
        "mul:triv10": "Por diez: añade un cero",
        "mul:two": "Calcula el doble: %1 + %1",
        "mul:five": "Por 10 y luego la mitad: empieza por %1",
        "mul:small4": "El doble del doble: empieza por %1",
        "mul:small3": "El doble y súmalo una vez más: empieza por %1",
        "mul:nine": "Por 10 y luego quita %1: %2 − %3",
        "mul:core6": "Por 3 y luego el doble: %1 × 3 = %2",
        "mul:core8": "Por 10 y luego quita %1 dos veces: %2 − %3",
        "mul:core7": "Por 10 y luego quita %1 tres veces: %2 − %3",
        "mul:round": "Quita el cero y ponlo al final: %1 × %2",
        "mul:twoSplit": "Descompón: %1 × %2 y %3 × %2",
        "div:general": "¿Por cuánto hay que multiplicar %1 para que dé %2?",
        "div:round": "Quita un cero a cada uno: %1 ÷ %2",
        "div:zeroTop": "No hay nada que repartir: cero",
        "div:byZero": "No se puede dividir entre cero",
        "dec:wholeAdd": "%1 es un número entero: súmalo a la parte entera de %2",
        "dec:wholeSub": "%1 es un número entero: réstalo de la parte entera de %2",
        "dec:pad": "Añade un cero: %1 = %2",
        "dec:mul": "Multiplica sin las comas: %1 × %2. Cifras decimales: %3 y %4",
        "dec:div": "Mueve la coma en los dos: %1 ÷ %2",
        "frac:sameAdd": "Con el mismo denominador, suma los numeradores: %1 + %2",
        "frac:sameSub": "Con el mismo denominador, resta los numeradores: %1 − %2",
        "frac:sameAddReduce": "Suma los numeradores: %1 + %2, y no olvides simplificar",
        "frac:sameSubReduce": "Resta los numeradores: %1 − %2, y no olvides simplificar",
        "frac:toBig": "Pasa al denominador %1: %2 = %3",
        "frac:lcd": "Pasa al denominador %1: %2 = %3, %4 = %5",
        "frac:mul": "Numerador por numerador y denominador por denominador: %1 × %2 y %3 × %4",
        "frac:mulCancel1": "Primero simplifica en cruz: %1 y %2 entre %3",
        "frac:mulCancel2": "Primero simplifica en cruz: %1 y %2 entre %3; %4 y %5 entre %6",
        "frac:mulWhole": "Multiplica solo el numerador: %1 × %2; el denominador %3 se queda igual",
        "frac:div": "Invierte la segunda fracción y multiplica: %1 × %2",
        "frac:divWhole": "Dividir entre %1 es multiplicar por 1/%1: %2 × 1/%1",
        "frac:simplify": "Divide %1 y %2 entre %3",
        "frac:toMixed": "Divide %1 entre %2: el cociente son los enteros; el resto, el numerador",
        "frac:toImproper": "Enteros a partes: %1 × %2; luego suma %3",
        "frac:ofNum": "Una parte es %1 ÷ %2; luego multiplica por %3",
        "frac:ofNumOne": "%1 es una parte de %2: %3 ÷ %2"
    },
    paradoxes: [
        {
            "name": "El secreto del dado",
            "era": "Cómo está hecho un dado",
            "hook": "Mira la cara de arriba de un dado y sabrás lo que hay debajo.",
            "body": "En un dado, el seis está enfrente del uno, y el cuatro enfrente del tres. Súmalos y te sale 7.\n\nCasi todos los dados del mundo están hechos así: dos caras opuestas siempre suman 7. Tira un dado, mira la cara de arriba y podrás decir cuántos puntos hay en la de abajo sin darle la vuelta.",
            "probe": "Arriba se ven 5 puntos. ¿Cuántos hay abajo? 5 + ? = 7",
            "answer": "2. El dos siempre está enfrente del cinco."
        },
        {
            "name": "La tortuga del caparazón mágico",
            "era": "El cuadrado Lo Shu, una antigua leyenda china",
            "hook": "Nueve números en un cuadrado, y cada fila suma 15.",
            "body": "Una antigua leyenda china cuenta que del río Lo salió una tortuga con un dibujo de puntos en el caparazón: los números del 1 al 9, colocados en un cuadrado de tres por tres.\n\nSuma cualquier fila, cualquier columna o cualquiera de las dos diagonales: siempre te sale 15. Más tarde, a los cuadrados como este se les llamó cuadrados mágicos.",
            "probe": "La fila de arriba del caparazón: 4, 9 y un número más. 4 + 9 + ? = 15",
            "answer": "2. El caparazón entero es 4 9 2, 3 5 7, 8 1 6: comprueba cualquier fila."
        },
        {
            "name": "El niño que no sumaba de uno en uno",
            "era": "Biografía de Gauss escrita por Sartorius von Waltershausen, 1856",
            "hook": "El maestro mandó sumar todos los números del 1 al 100, y el pequeño Gauss lo hizo en un minuto.",
            "body": "Se cuenta que el maestro quería tener a la clase ocupada mucho rato, pero Carl Friedrich Gauss escribió la respuesta casi enseguida: 5050.\n\nSe dio cuenta de que había parejas: 1 + 100, 2 + 99, 3 + 98… Cada una suma 101, y hay 50 parejas así. Aquel niño llegó a ser uno de los mayores matemáticos de la historia.",
            "probe": "Suma 1 + 2 + … + 10 como Gauss, el primero con el último: 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6. 11 + 11 + 11 + 11 + 11 = ?",
            "answer": "55. Cinco parejas de 11, y ningún número se queda sin pareja, igual que en la suma de Gauss."
        },
        {
            "name": "La sucesión que crece en una piña",
            "era": "Leonardo de Pisa, «Liber Abaci», 1202",
            "hook": "Una sencilla fila de números se esconde en cada piña y en cada girasol.",
            "body": "Empieza con 1 y 1, y luego suma siempre los dos últimos números: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, y después 13, 21, 34… Hace más de 800 años, el italiano Leonardo de Pisa describió esta sucesión en su libro; hoy lo conocemos como Fibonacci.\n\nMás tarde se descubrió que la naturaleza «cuenta» igual. Coge una piña y cuenta las espirales de sus escamas: muchas veces hay 8 en un sentido y 13 en el otro, dos números vecinos de la sucesión. Un girasol tiene espirales de pipas: 34 y 55, y en los más grandes, 55 y 89.",
            "probe": "Continúa la sucesión: 21 + 34 = 55, y 34 + 55 = ?",
            "answer": "89. Y también son espirales: los girasoles grandes tienen 55 en un sentido y 89 en el otro."
        },
        {
            "name": "¿Cuántos cuadrados hay en un tablero de ajedrez?",
            "era": "Un viejo acertijo del tablero de ajedrez",
            "hook": "Un tablero de ajedrez tiene 64 casillas. Pero tiene 204 cuadrados.",
            "body": "Empieza por un tablero pequeño, de 3 por 3. Tiene 9 casillas, pero más cuadrados: 9 pequeños, 4 medianos (cada uno de cuatro casillas, y se solapan) y 1 grande, el tablero entero. En total, 9 + 4 + 1 = 14.\n\nCon un tablero de ajedrez pasa lo mismo, solo que hay más tamaños: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204. Así que dos tercios de los cuadrados del tablero están escondidos a la vista de todos.",
            "probe": "En un tablero de ajedrez hay 64 cuadrados de una casilla y 49 cuadrados de 2 por 2: 64 + 49 = ?",
            "answer": "113. Y eso son solo los dos tamaños más pequeños: en total hay ocho tamaños."
        },
        {
            "name": "La cuenta atrás se inventó para una película",
            "era": "Fritz Lang, la película «La mujer en la Luna», 1929",
            "hook": "«Diez, nueve, ocho… ¡despegue!». Esta forma de contar no la inventó un ingeniero, sino un director de cine.",
            "body": "Se dice que la cuenta atrás antes del lanzamiento de un cohete la inventó el director Fritz Lang para su película «La mujer en la Luna», en 1929.\n\n¿Por qué contar hacia atrás y no hacia delante? Si cuentas hacia delante, «uno, dos, tres…», nadie sabe cuándo será el lanzamiento. En cambio, en una cuenta atrás cada número te dice cuántos segundos quedan, y el lanzamiento llega justo en el cero. A los ingenieros les gustó la idea, y hoy los cohetes de verdad se lanzan así.",
            "probe": "La cuenta atrás empezó en 10 y han pasado 4 segundos: 10 − 4 = ?",
            "answer": "6. Esos son los segundos que faltan para el lanzamiento, y en una cuenta atrás es justo el número que oyes."
        },
        {
            "name": "¿Cuándo deja un montón de ser un montón?",
            "era": "Eubúlides de Mileto, siglo IV a. C.",
            "hook": "Quita un caramelo de un montón: sigue siendo un montón. ¿Y si sigues quitando?",
            "body": "20 caramelos son un montón, seguro. Cómete uno: 19 siguen siendo un montón, porque un caramelo no cambia nada. Y así, paso a paso, hasta que queda un solo caramelo, y a eso nadie lo llamaría montón. Entonces, ¿dónde estaba el límite? No lo hay: la palabra «montón» no tiene un número exacto. Ya los antiguos griegos discutían sobre esto.\n\nPor eso las normas usan números y no «muchos»: «para menores de 12 años», «10 artículos como máximo». Con un número no se puede discutir.",
            "probe": "Cada día te comes 4 de los 20 caramelos. Después de 4 días: 20 − 4 − 4 − 4 − 4 = ? ¿Sigue siendo un montón?",
            "answer": "4 caramelos. Si eso es un montón o no, lo decides tú: no hay una respuesta exacta, y esa es la paradoja."
        },
        {
            "name": "¿Adónde fue la moneda?",
            "era": "Un viejo acertijo con trampa",
            "hook": "Los viajeros pagaron 27 monedas y el mozo se quedó 2. Entonces, ¿dónde está la trigésima?",
            "body": "Tres viajeros pagaron 30 monedas por una habitación. El posadero recordó que la habitación costaba solo 25 y mandó al mozo a devolver 5. Cinco no se puede repartir entre tres, así que el mozo dio una moneda a cada viajero y se quedó dos. Así que cada uno pagó 9, en total 27, más las 2 del mozo: eso hace 29. ¿Dónde está la trigésima?\n\nAveriguemos dónde está cada moneda. De las 27 monedas de los viajeros, 25 las tiene el posadero y 2 el mozo. Y otras 3 volvieron a los bolsillos de los viajeros: 27 + 3 = 30. ¡Están todas! El error es sumar 2 a 27: esas dos monedas ya forman parte de las 27.",
            "probe": "Los viajeros dieron 27 y el posadero tiene 25. ¿Cuántas tiene el mozo? 27 − 25 = ?",
            "answer": "2. Esas 2 monedas forman parte de las 27, así que no se pueden sumar a 27. La cuenta correcta: 25 del posadero + 2 del mozo + 3 devueltas a los viajeros = 30."
        },
        {
            "name": "Los diez días que nunca existieron",
            "era": "La reforma del calendario de 1582",
            "hook": "En 1582, la gente se acostó el 4 de octubre y se despertó el día 15.",
            "body": "En el calendario antiguo, el año era 11 minutos más largo que el de verdad. Una diferencia diminuta, pero en más de mil años se juntaron 10 días, y la primavera empezaba en el calendario cuando no tocaba.\n\nPara arreglarlo, los días sobrantes simplemente se tacharon: en Italia, España, Portugal y Polonia, al jueves 4 de octubre le siguió directamente el viernes 15 de octubre. Otros países cambiaron más tarde: en Gran Bretaña, en 1752, desaparecieron nada menos que 11 días. Hoy casi todo el mundo vive con este calendario.",
            "probe": "Según el calendario antiguo, un año tenía 365 días y 6 horas, pero en realidad tiene 365 días, 5 horas y 49 minutos. De las 5:49 a las 6:00: 60 − 49 = ?",
            "answer": "11. Solo 11 minutos al año, pero con los siglos se juntaron 10 días."
        },
        {
            "name": "El barco de Teseo",
            "era": "Plutarco, «Vidas paralelas», hacia el año 100",
            "hook": "Cambiaron todas las tablas, una a una. ¿Es el mismo barco o es otro?",
            "body": "Un barco tiene 150 tablas, y cada año se cambia una. Después de 150 años no queda ni una tabla del barco viejo, y sin embargo, en todos esos años nadie habría dicho que lo hubieran cambiado por otro.\n\nY si con las tablas viejas construyes un segundo barco, ¿cuál de los dos es el de verdad? No hay una respuesta exacta: la gente lleva dos mil años discutiéndolo.",
            "probe": "De las 150 tablas se han cambiado 120. ¿Cuántas viejas quedan? 150 − 120 = ?",
            "answer": "30. Y si con las 120 tablas que se quitaron construyes un segundo barco, ¿cuál de los dos es el de verdad?"
        },
        {
            "name": "Doblar papel hasta la Luna",
            "era": "Britney Gallivan, enero de 2002",
            "hook": "Dobla una hoja de papel por la mitad 42 veces y el montón llegará a la Luna.",
            "body": "Cada vez que doblas una hoja por la mitad, el número de capas se duplica: 1, 2, 4, 8… Pruébalo: una hoja normal no se deja doblar más de siete u ocho veces. En 2002, una estudiante, Britney Gallivan, dobló una tira larga de papel 12 veces y batió un récord.\n\nEl truco está en lo rápido que crece un número cuando se duplica una y otra vez. Una hoja mide menos de un milímetro de grosor, pero después de 42 dobleces habría más de cuatro billones de capas, y un montón así llegaría hasta la Luna.",
            "probe": "Doblada 3 veces. ¿Cuántas capas? 2 × 2 × 2 = ?",
            "answer": "8. Mira la hoja del dibujo: los pliegues la dividen exactamente en 8 partes."
        },
        {
            "name": "La tabla del 9 con los dedos",
            "era": "Una antigua forma de contar con los dedos",
            "hook": "Toda la tabla del 9 está escondida en tus manos.",
            "body": "Pon las manos sobre la mesa y dobla el dedo que tiene el número por el que multiplicas el nueve. Los dedos a la izquierda del doblado son las decenas, y los de la derecha, las unidades. Para 9 × 3, dobla el tercer dedo: 2 a la izquierda y 7 a la derecha, así que sale 27.\n\nEl secreto es que 9 × 3 es 30 menos 3. Hay una decena menos que el número por el que multiplicas, y tantas unidades como le faltan a ese número para llegar a diez. Los dedos muestran justo eso.",
            "probe": "Dobla el sexto dedo y cuenta los dedos de la izquierda y de la derecha. 9 × 6 = ?",
            "answer": "54. Hay 5 dedos a la izquierda del doblado y 4 a la derecha."
        },
        {
            "name": "¿Cuántas paredes tiene un panal?",
            "era": "Varrón, siglo I a. C.; Papo de Alejandría; Thomas Hales, 1999",
            "hook": "Una celda tiene 6 paredes. Siete celdas tienen muchas menos que siete veces seis.",
            "body": "Las abejas construyen sus panales con hexágonos, y las celdas vecinas comparten pared. Por eso hay menos paredes de lo que parece, y así hace falta menos cera.\n\nYa en la antigua Roma la gente se preguntaba por qué los panales son hexagonales. Pero no fue hasta 1999 cuando el matemático Thomas Hales demostró que las celdas hexagonales son las que gastan menos cera de todas.",
            "probe": "7 celdas: una en el centro y seis alrededor. Si cada una tuviera sus propias paredes, habría 7 × 6 = ?",
            "answer": "42. Pero 12 paredes son compartidas, cada una sirve a dos celdas a la vez, así que en realidad hay 42 − 12 = 30 paredes."
        },
        {
            "name": "El mono y la máquina de escribir",
            "era": "Émile Borel, 1913",
            "hook": "Un mono que pulse teclas al azar acabará escribiendo algún día «Hamlet».",
            "body": "La probabilidad de que unas teclas pulsadas al azar formen una palabra es diminuta, pero no es cero. Y algo cuya probabilidad no es cero acaba pasando sin remedio si lo intentas eternamente.\n\nEso sí, la espera sería inimaginablemente larga: cada letra nueva multiplica el número de intentos. La máquina de escribir del dibujo tiene 10 teclas, y en ella, de media, saldrá una palabra de tres letras después de 10 × 10 × 10 = 1000 intentos. Pero una sola línea de «Hamlet» tardaría más de lo que lleva existiendo el universo.",
            "probe": "Una máquina de escribir de verdad tiene unas 30 letras. De media, una palabra de dos letras saldrá después de 30 × 30 = ? intentos",
            "answer": "900. Y una palabra de tres letras ya necesita 27 000 intentos."
        },
        {
            "name": "La paradoja del cumpleaños",
            "era": "Richard von Mises, 1939",
            "hook": "En un grupo de 23 personas, lo más probable es que dos cumplan años el mismo día.",
            "body": "Parece que harían falta cientos de personas para que coincidieran: al fin y al cabo, un año tiene 365 días. Pero puede coincidir cualquier pareja, y hay muchas más parejas que personas.\n\nCada una de las 23 forma pareja con cada una de las otras 22: 23 × 22 = 506, y cada pareja se ha contado dos veces, así que hay 253 parejas. Eso ya basta para que lo más probable sea que haya una coincidencia. Y en una clase de 30 pasa más o menos siete veces de cada diez.",
            "probe": "En una clase hay 30 niños. Cada uno forma pareja con cada uno de los otros 29: 29 × 30 = ?",
            "answer": "870. Cada pareja se ha contado dos veces, así que hay 435 parejas: no es raro que aparezca una coincidencia tan a menudo."
        },
        {
            "name": "Yo corto, tú eliges",
            "era": "Convención de las Naciones Unidas sobre el Derecho del Mar, 1982",
            "hook": "¿Cómo se reparte una tarta entre dos para que nadie se sienta engañado?",
            "body": "Uno corta la tarta y el otro elige primero su trozo. El que corta intenta hacer dos mitades exactamente iguales, porque si no, el trozo más pequeño será el que le quede a él.\n\nNo solo las tartas se reparten así. Según el Derecho del Mar de la ONU, las zonas del fondo del océano se dividen de la misma manera: una empresa que quiere extraer minerales allí divide la zona que ha encontrado en dos partes de igual valor, y la Autoridad Internacional de los Fondos Marinos elige una de ellas para sí.",
            "probe": "10 caramelos repartidos a partes iguales entre dos: 10 ÷ 2 = ?",
            "answer": "5. Así es justo como están en el dibujo: dos filas de cinco caramelos en el plato."
        },
        {
            "name": "¿Por qué no se puede dividir entre cero?",
            "era": "Bhaskara II, «Bijaganita», hacia 1150",
            "hook": "Doce caramelos para cero amigos: ¿cuántos le tocan a cada uno?",
            "body": "La división se comprueba multiplicando: 15 ÷ 3 = 5, porque 5 × 3 = 15. Probemos con 12 ÷ 0: necesitamos un número que, multiplicado por 0, dé 12. Pero cualquier número multiplicado por 0 da 0. Ese número no existe: esta operación simplemente no tiene respuesta.\n\nLa gente le dio vueltas a esto durante siglos: ya en el siglo XII, el matemático indio Bhaskara llamó infinito a esa respuesta. En cambio, 0 ÷ 12 no tiene ningún problema: cero caramelos para doce amigos, cero para cada uno.",
            "probe": "12 caramelos para cuatro amigos: 12 ÷ 4 = ? Compruébalo multiplicando: la respuesta × 4 tiene que dar 12.",
            "answer": "3. 3 × 4 = 12: cada uno de los cuatro tiene tres caramelos en su plato. Y al banco vacío no hay forma de darle ninguno: allí hay cero amigos."
        },
        {
            "name": "El camello número doce",
            "era": "Un viejo acertijo sobre una herencia",
            "hook": "Un sabio prestó un camello a los hermanos y luego se lo llevó de vuelta.",
            "body": "Un padre dejó a sus tres hijos 11 camellos: la mitad para el mayor, un tercio para el mediano y una doceava parte para el pequeño. Pero 11 no se puede dividir entre 2, ni entre 3, ni entre 12. Un sabio añadió su propio camello, y así hubo 12. El mayor se llevó 6, el mediano 4 y el pequeño 1: 11 en total. El sabio volvió a montar en su camello y se marchó.\n\nEl secreto es que la mitad, un tercio y una doceava parte juntos suman menos que el entero: falta justo una doceava parte. En la versión más conocida de este acertijo hay 17 camellos, y las partes son la mitad, un tercio y un noveno.",
            "probe": "El mismo truco con 41 camellos: la mitad, un tercio y un séptimo. Pide uno prestado: ¿cuántos le tocan al pequeño? 42 ÷ 7 = ?",
            "answer": "6. Al mayor le tocan 21, al mediano 14 y al pequeño 6: 41 en total, y el camello prestado vuelve a sobrar."
        },
        {
            "name": "Aquiles y la tortuga",
            "era": "Zenón de Elea, hacia el 450 a. C.",
            "hook": "El corredor más rápido nunca alcanzará a una tortuga. ¿O sí?",
            "body": "Aquiles corre 5 veces más rápido que la tortuga y le da 100 metros de ventaja. Cuando llega al sitio donde estaba la tortuga, ella ya ha avanzado un poco más. Cuando llega a ese nuevo sitio, ella vuelve a estar un poco por delante. Y así sin fin: parece que nunca podrá alcanzarla.\n\nPero los tramos son cada vez más cortos: cada uno es 5 veces más pequeño que el anterior. Juntos no suman infinito, sino exactamente 125 metros. Ahí es donde Aquiles alcanza a la tortuga.",
            "probe": "Mientras Aquiles corre los primeros 100 m, la tortuga avanza 5 veces menos: 100 ÷ 5 = ?",
            "answer": "20 metros. Igual que en el dibujo: cinco huellas grandes detrás de Aquiles y una sola pequeña detrás de la tortuga."
        },
        {
            "name": "Tres puertas",
            "era": "El problema de Steve Selvin, 1975",
            "hook": "Tres puertas, y detrás de una hay un premio. Si cambias de puerta, tus posibilidades se duplican.",
            "body": "Eliges una de tres puertas. El presentador sabe dónde está el premio y abre una de las otras dos: detrás hay una cabra. Parece que ahora tienes las mismas posibilidades de ganar que de perder.\n\nPero tu puerta acierta solo una vez de cada tres, y dos veces de cada tres el premio está detrás de las otras puertas, y el presentador acaba de quitar de en medio la vacía. Así que, si juegas muchas veces, es mejor cambiar: ganas el doble de veces.",
            "probe": "Has jugado 45 veces y nunca has cambiado de puerta. ¿Más o menos cuántas veces has ganado? 45 ÷ 3 = ?",
            "answer": "15. Si nunca cambias, ganas más o menos una partida de cada tres. Si cambias siempre, unas 30 victorias: el doble."
        },
        {
            "name": "Varillas rojas y negras",
            "era": "Liu Hui, comentario a «Los nueve capítulos», 263",
            "hook": "En la antigua China los números tenían colores: una varilla roja significaba «tengo» y una negra, «debo».",
            "body": "Hace dos mil años, los matemáticos chinos calculaban con varillas sobre un tablero dividido en casillas. Una varilla roja representaba lo que tienes, y una negra, lo que debes. Una varilla roja y una negra se anulaban: si las pones juntas, puedes quitar las dos.\n\nAsí que en China se calculaba con números negativos más de mil años antes que en Europa. Las reglas están escritas en el libro «Los nueve capítulos sobre el arte matemático», y en el año 263 el matemático Liu Hui explicó por qué las varillas eran de dos colores: para no confundir «tengo» con «debo».",
            "probe": "En el tablero hay 5 varillas rojas y 8 negras: 5 + (−8) = ?",
            "answer": "−3. Cinco varillas rojas anulan cinco negras, y en el tablero quedan tres varillas negras: una deuda de tres."
        },
        {
            "name": "Una playa bajo el nivel del mar",
            "era": "El mar Muerto, hoy",
            "hook": "Hay una orilla donde estás a 430 metros por debajo del nivel del mar.",
            "body": "El mar Muerto es el lugar más bajo de tierra firme. Su orilla está unos 430 metros por debajo del nivel del océano y baja cerca de un metro más cada año: el agua del río Jordán, que llena el mar, se usa para los campos y las ciudades.\n\nSu agua es casi diez veces más salada que la del océano, así que puedes tumbarte en ella como en un colchón. Y en la orilla se ven escalones: cada uno es una antigua línea de costa que el agua ya ha abandonado.",
            "probe": "La orilla está a −430 m, y en 15 años bajará otros 15 m: −430 + (−15) = ?",
            "answer": "−445. En el dibujo, la orilla baja hasta el agua en exactamente 15 escalones: uno por cada año."
        },
        {
            "name": "Las deudas de Brahmagupta",
            "era": "Brahmagupta, «Brahmasphutasiddhanta», 628",
            "hook": "Hace 1400 años, las reglas del signo menos se escribieron como reglas sobre deudas.",
            "body": "El matemático indio Brahmagupta llamaba «bienes» a los números positivos y «deudas» a los negativos, y escribió estas reglas: una deuda más una deuda es una deuda, y un bien más una deuda es su diferencia; lo que queda es aquello de lo que había más.\n\nCasi todo es correcto. Casi: decidió que cero dividido entre cero también es cero. Hoy sabemos que esa división no tiene respuesta.",
            "probe": "Un mercader debía 25 monedas y recibió 18: −25 + 18 = ?",
            "answer": "−7. Hay más deuda que dinero: incluso después de devolver las 18 monedas, el mercader seguirá debiendo 7."
        },
        {
            "name": "El ascensor sin planta cero",
            "era": "Cómo se numeran las plantas en China y en Europa",
            "hook": "Entre las plantas −1 y 1 puede haber un solo tramo de escalera.",
            "body": "En China, la primera planta es la que está a ras de suelo, y justo debajo está la menos uno: no hay planta cero. En España, Gran Bretaña y Alemania, la planta a ras de suelo es la 0, la planta baja, y la primera es la que está encima.\n\nAsí que bajar de la 1 a la −1 es un tramo de escalera en Pekín, pero dos en Madrid o en Londres. Antes de contar plantas con un menos, comprueba si el edificio tiene planta cero: la respuesta depende de eso.",
            "probe": "Un ascensor subió 30 plantas desde la planta −8: −8 + 30 = ?",
            "answer": "22, si el edificio tiene planta cero. Si no tiene cero, como en Pekín, el ascensor llegará a la planta 23: una de las plantas del camino simplemente no existe."
        },
        {
            "name": "El año que nunca existió",
            "era": "Dionisio el Exiguo, 525; Jacques Cassini, 1740",
            "hook": "Justo después del año 1 a. C. viene el año 1 d. C.",
            "body": "En el calendario no hay año cero: cuando se inventó nuestra forma de contar los años, en el siglo VI, en Europa todavía no se conocía el cero. Por eso, del 1 de marzo del año 1 a. C. al 1 de marzo del año 1 d. C. pasó un año, no dos.\n\nEsto es incómodo para los astrónomos, así que ellos sí tienen año cero: para ellos, el 1 a. C. es el 0, el 2 a. C. es el −1 y el 50 a. C. es el −49.",
            "probe": "Para los astrónomos, el año 50 a. C. es el −49. Suma 99 años: −49 + 99 = ?",
            "answer": "50. Así que del 50 a. C. al 50 d. C. pasaron 99 años, no 100, igual que en el camino del dibujo: justo después de la última piedra oscura viene la primera clara."
        }
    ],
    preview: {}
});
