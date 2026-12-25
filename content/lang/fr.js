// Français — тексты игры на этом языке. Содержимое, а не код.
//
// Устройство файлов языков и правила — в content/lang/ru.js и js/i18n.js. Страница грузит только
// выбранные языки (интерфейса и заданий), остальные докачивает sw.js в фоне для работы без сети.

MX_ADD_LANG('fr', {
    ui: {
        "💡 С подсказками": "💡 Avec indices",
        "не идёт в статистику": "ne compte pas dans les stats",
        "Считать нечего. На 1 — число не меняется, на 10 — дописываем ноль: 8 × 10 = 80. На 0 всегда ноль.": "Rien à calculer. Par 1, le nombre ne change pas ; par 10, on ajoute un zéro : 8 × 10 = 80. Par 0, c’est toujours zéro.",
        "Удвоить — это прибавить число само к себе: 7 × 2 — это 7 + 7 = 14.": "Doubler, c’est ajouter le nombre à lui-même : 7 × 2, c’est 7 + 7 = 14.",
        "Умножь на 10 и возьми половину: 6 × 5 — это 60 пополам, то есть 30.": "Multiplie par 10 et prends la moitié : 6 × 5, c’est 60 en deux, donc 30.",
        "На 4 — удвой дважды: 7 × 4 — это 14, а потом 28. На 3 — удвой и прибавь число ещё раз: 7 + 7 = 14, и ещё 7 — будет 21.": "Par 4 — double deux fois : 7 × 4, c’est 14, puis 28. Par 3 — double et ajoute le nombre encore une fois : 7 + 7 = 14, et encore 7 — ça fait 21.",
        "Умножь на 10 и отними одно число: 7 × 9 — это 70 без 7, то есть 63.": "Multiplie par 10 et enlève une fois le nombre : 7 × 9, c’est 70 sans 7, donc 63.",
        "Приёма тут нет, эти шесть учат наизусть. Но можно опереться на соседа: 7 × 8 — это 7 × 7 и ещё одна семёрка, 49 + 7 = 56.": "Ici pas de méthode, ces six-là s’apprennent par cœur. Mais tu peux t’appuyer sur le voisin : 7 × 8, c’est 7 × 7 et encore un sept, 49 + 7 = 56.",
        "✏️ Работа над ошибками": "✏️ Correction des erreurs",
        "Все исправлены": "Tout est corrigé",
        "Исправлено: %1 из %2": "Corrigés : %1 sur %2",
        "мимо": "raté",
        "Это тренировка: ответы здесь в статистику не идут.": "C'est un entraînement : les réponses ici ne comptent pas dans les statistiques.",
        "◀ Вернуться к разбору": "◀ Retour à l'analyse",
        "✏️ Прорешать заново": "✏️ Refaire les exercices",
        "без счёта": "sans calcul",
        "шестёрки, семёрки, восьмёрки": "les six, les sept, les huit",
        "ещё не считали": "pas encore compté",
        "Умножение ещё не решалось — клетки покрасятся, когда порешаешь.": "Aucune multiplication faite pour l'instant — les cases se coloreront quand tu t'entraîneras.",
        "Разных примеров тут 55, а трудных — шесть": "55 problèmes différents ici, six vraiment difficiles",
        "знаю": "je sais",
        "почти": "presque",
        "сбиваюсь": "je me trompe",
        "в копилке": "dans la tirelire",
        " и другие": " et d’autres",
        "Потренировать трудные": "S’entraîner sur les difficiles",
        "бледная — пока по группе": "pâle — d’après le groupe pour l’instant",
        "ошибка ждёт повтора": "erreur à refaire",
        "Яркая клетка — твои ответы именно на этот пример (от %1 раз). Бледная — ответов на него ещё мало, и цвет пока взят от всей группы.": "Une case vive montre tes réponses à ce calcul précis (à partir de %1 fois). Une case pâle a encore trop peu de réponses : sa couleur vient de tout le groupe.",
        "этот пример: верно %1 из %2": "ce calcul : %1 justes sur %2",
        "вся группа: %1% верных из %2": "tout le groupe : %1 % de justes sur %2",
        "● этот пример ждёт в копилке ошибок": "● ce calcul attend dans la tirelire à erreurs",
        "💪 %1 из %2": "💪 %1 sur %2",
        "Тренировка трудных": "Entraînement sur les difficiles",
        "верно": "justes",
        "Клетки таблицы перекрашиваются по твоим ответам: открой таблицу и посмотри, что изменилось.": "Les cases de la table changent de couleur selon tes réponses : ouvre la table et regarde ce qui a changé.",
        "Нажми на клетку — покажу, каким приёмом она берётся.": "Touche une case — je te montre par quelle méthode elle s'obtient.",
        "Таблица умножения": "Table de multiplication",
        "✖️ Таблица умножения": "✖️ Table de multiplication",
        "Приёмы": "Méthodes",
        "Как у меня": "Où j'en suis",
        "2️⃣ Какое действие": "2️⃣ Quelle opération",
        "Ответ": "Réponse",
        "%1 Задача за мастерство": "%1 Défi de maîtrise",
        "Задача для этой темы ещё не написана — она появится в обновлении. Медаль уже твоя, её никто не отнимет.": "Le défi de ce sujet n’est pas encore écrit — il arrivera dans une mise à jour. La médaille est déjà à toi, personne ne te la reprend.",
        "%1 Задача за легенду": "%1 Défi de légende",
        "Остальные — %1/%2": "Autres — %1/%2",
        "🏆 Собрана снова: всего %1": "🏆 Reconstituée : %1 fois en tout",
        "Ноль в примере не учтён": "N’a pas tenu compte du zéro",
        "ноль": "zéro",
        "выбрано: %1": "tu as choisi %1",
        "%1 от %2 = %3": "%1 de %2 = %3",
        "Время остановлено": "Le temps est figé",
        "Нажми, чтобы продолжить": "Touche pour continuer",
        "Самая частая ошибка": "L'erreur la plus fréquente",
        "Десятки верные, ошибка в единицах": "Dizaines justes, unités fausses",
        "мимо в единицах": "unités",
        "Не сошлись ни десятки, ни единицы": "Ni les dizaines ni les unités ne tombent juste",
        "оба разряда": "les deux rangs",
        "Ответ рядом, но не тот": "Tout près de la réponse, mais pas elle",
        "мимо рядом": "tout près",
        "Умножено только на единицы": "Multiplié par les unités seulement",
        "без десятков": "sans les dizaines",
        "Решение есть, а выбрано «нет решения»": "Il y a une réponse, mais « pas de solution » a été choisi",
        "зря «нет решения»": "« pas de solution » à tort",
        "Сегодня %1 из %2": "Aujourd’hui %1 sur %2",
        "🎯 Задания": "🎯 Objectifs",
        "Реши верно %1 — и медаль %2 твоя": "Réussis %1 — et la médaille %2 est à toi",
        "Реши верно %1 — до медали %2 останется %3": "Réussis-en %1 — il restera %3 avant la médaille %2",
        "Здесь нужна практика — реши %1": "Ici il faut s'entraîner — résous-en %1",
        "Новая тема — реши %1": "Nouveau sujet — résous-en %1",
        "Реши верно %1 — по домашке останется %2": "Réussis-en %1 — il restera %2 pour les devoirs",
        "Реши верно %1 — и домашка сделана": "Réussis-en %1 — et les devoirs sont faits",
        "Реши верно %1 — до %2★ останется %3": "Réussis-en %1 — il restera %3 avant %2★",
        "Реши верно %1 — и верных для %2★ хватит": "Réussis-en %1 — et tu auras assez de bonnes réponses pour %2★",
        "Для %1★ нужна точность %2%, сейчас %3% — реши %4 подряд без ошибки": "Pour %1★ il faut %2% de précision, tu en es à %3% — résous-en %4 d'affilée sans erreur",
        "Точность здесь просела до %1% — реши %2 подряд без ошибки": "Ici, la précision est tombée à %1% — résous-en %2 d'affilée sans erreur",
        "Давно не было — повтори %1": "Ça fait longtemps — révise-en %1",
        "До медали %1 — ещё %2 верных": "Encore %2 bonnes réponses avant la médaille %1",
        "Все медали за количество здесь уже твои": "Toutes les médailles de quantité ici sont déjà à toi",
        "%1 %2": "%1 %2",
        "готово ✅": "fait ✅",
        "🎓 Экзамен": "🎓 Examen",
        "🎓 Экзамены": "🎓 Examens",
        "%1 — открыто до %2★, %3": "%1 — ouvert jusqu’à %2★, %3",
        "Экзамен не идёт в статистику и не портит медали.": "L’examen n’entre pas dans les statistiques et ne gâche pas tes médailles.",
        "%1★ · пример %2 из %3": "%1★ · calcul %2 sur %3",
        "%1★ пока закрыта": "%1★ est encore fermée",
        " · заявлено %1★": " · annoncé %1★",
        "Не сейчас": "Pas maintenant",
        "Нет связи — результат не сохранён.": "Pas de connexion — le résultat n’a pas été enregistré.",
        "Сегодня экзамен уже был. Приходи завтра.": "Tu as déjà passé l’examen aujourd’hui. Reviens demain.",
        "Результат не сохранился. Попробуй ещё раз позже.": "Le résultat n'a pas été enregistré. Réessaie plus tard.",
        "Проверяем связь…": "On vérifie la connexion…",
        "Экзамен нужен со связью": "L’examen a besoin d’une connexion",
        "Результат экзамена открывает звёзды, а для этого нужен интернет. Сейчас связи нет — попробуй, когда она появится. Попытка не потрачена.": "Le résultat de l’examen ouvre des étoiles, et cela demande internet. Il n’y a pas de connexion pour le moment — réessaie quand elle revient. Ta tentative n’est pas perdue.",
        "Считаем результат…": "On calcule le résultat…",
        "Результат не сохранён": "Résultat non enregistré",
        "Записать результат не вышло. Попробуй ещё раз позже.": "L’enregistrement du résultat n’a pas marché. Réessaie plus tard.",
        "Обновляюсь": "Mise à jour",
        "🏆 Пока посмотри коллекцию": "🏆 Regarde ta collection en attendant",
        "Идут технические работы": "Maintenance en cours",
        "Приходи примерно через %1 %2": "Reviens dans environ %1 %2",
        "Приходи через %1 %2": "Reviens dans %1 %2",
        "Осталась минута": "Il reste une minute",
        "Загляни попозже": "Repasse un peu plus tard",
        "минуту": "minute",
        "минуты": "minutes",
        "минут": "minutes",
        "На неделю": "Pour la semaine",
        "Играть": "Jouer",
        "Реши %1 примеров": "Fais %1 calculs",
        "где угодно": "n’importe où",
        "Реши верно %1 за неделю": "Réussis-en %1 cette semaine",
        "Позанимайся в %1 разных темах": "Entraîne-toi dans %1 sujets différents",
        "Позанимайся %1 дней за неделю": "Entraîne-toi %1 jours cette semaine",
        "%1 из %2": "%1 sur %2",
        "❄️ Вчера сработала заморозка — серия цела": "❄️ Un gel a servi hier — ta série est sauve",
        "🔥 Ударный режим": "🔥 Série",
        "Заморозка тратится сама за пропущенный день, — серия не обрывается.\n": "Un gel se dépense tout seul pour un jour manqué, et la série tient.\n",
        "Ударный режим: %1 %2.\n": "Série : %1 %2.\n",
        "Заморозки: %1 из %2.\n\n": "Gels : %1 sur %2.\n\n",
        "Новая даётся за каждые %1 дней с выполненной целью.": "Une nouvelle arrive tous les %1 jours où l’objectif est atteint.",
        "Проверь: ": "Vérifie : ",
        "Нажми, чтобы увидеть ответ": "Touche pour voir la réponse",
        "Скрыть ответ": "Masquer la réponse",
        "Значки считаются иначе: скорость и точность — по последним %1 примерам, количество — за всё время.": "Les médailles se comptent autrement : vitesse et précision sur les %1 derniers calculs, quantité depuis le début.",
        "доля верных за выбранный период": "part de bonnes réponses sur la période choisie",
        "сколько примеров решено за тот же период": "combien de calculs ont été faits sur cette période",
        " Пока примеров меньше %1, вместо доли стоит их число: считать рано.": " Tant qu’il y a moins de %1 calculs, c’est leur nombre qui s’affiche : il est trop tôt pour juger.",
        "звёзд %1 из %2": "%1 étoiles sur %2",
        "раздел закрыт": "section fermée",
        "Клетка — действие на своей сложности. Цвет по точности: зелёный от %1%, жёлтый от %2%, красный ниже. Пока решено меньше %3 примеров, в клетке стоит их число, а цвета нет.": "Une case, c'est une opération à une difficulté donnée. La couleur suit la précision : vert à partir de %1 %, orange à partir de %2 %, rouge en dessous. Tant que moins de %3 calculs sont résolus, la case affiche leur nombre et reste sans couleur.",
        "%1 — решено %2, точность появится с %3": "%1 — %2 résolus, la précision apparaît à partir de %3",
        "Вход": "Connexion",
        "Логин": "Identifiant",
        "Пароль": "Mot de passe",
        "Войти": "Se connecter",
        "Проверяю…": "Vérification…",
        "Введите код и пароль.": "Saisis ton identifiant et ton mot de passe.",
        "Неверный код или пароль.": "Identifiant ou mot de passe incorrect.",
        "Выйти из профиля": "Se déconnecter",
        "Выйти?": "Se déconnecter ?",
        "Вернёшься по своему логину и паролю — всё будет на месте.": "Reconnecte-toi avec ton nom et ton mot de passe : tout sera là.",
        "Выйти": "Se déconnecter",
        "Остаться": "Rester",
        "Нет интернета": "Pas d’internet",
        "Последние ответы не сохранились. Выйдешь сейчас — они пропадут.": "Les dernières réponses ne sont pas enregistrées. Pars maintenant et elles sont perdues.",
        "Прогресс пропадёт": "Ta progression sera perdue",
        "Ты играешь без аккаунта — всё собранное есть только здесь.": "Tu joues sans compte — tout ce que tu as collecté n’existe qu’ici.",
        "Всё равно выйти": "Partir quand même",
        "Точно?": "Vraiment ?",
        "Пазлы и прогресс исчезнут насовсем.": "Les puzzles et ta progression disparaîtront pour de bon.",
        "Выйти и стереть": "Partir et tout effacer",
        "Скопировать логин": "Copier mon nom",
        "Твой логин": "Ton nom",
        "Пароль посмотреть нельзя — только задать новый.": "Le mot de passe ne peut pas être affiché, seulement redéfini.",
        "Сменить пароль": "Changer le mot de passe",
        "После смены придётся войти заново.": "Après le changement, il faudra se reconnecter.",
        "Старый пароль": "Ancien mot de passe",
        "Минимум %1 символов": "Au moins %1 caractères",
        "Старый пароль не подошёл.": "L’ancien mot de passe ne correspond pas.",
        "Пароль ученика меняет репетитор.": "Le mot de passe d’un élève est changé par le professeur.",
        "Не получилось сменить пароль. Попробуй позже.": "Le mot de passe n’a pas pu être changé. Réessaie plus tard.",
        "Готово! Запомни новый пароль.": "C’est fait ! Retiens le nouveau mot de passe.",
        "Пароль изменён. Войди с новым паролем.": "Mot de passe changé. Connecte-toi avec le nouveau.",
        "Логин от 3 букв, пароль от 8": "Nom dès 3 lettres, mot de passe dès 8",
        "В логине можно буквы, цифры, дефис и подчёркивание. Пробелов и точек быть не должно.": "Le nom accepte lettres, chiffres, tiret et tiret bas. Ni espaces ni points.",
        "Логин пока короткий: нужно хотя бы %1 буквы.": "Le nom est encore court : %1 lettres au minimum.",
        "Пароль пока короткий: нужно хотя бы %1 знаков.": "Le mot de passe est encore court : %1 caractères au minimum.",
        "Сохранить прогресс?": "Garder ta progression ?",
        "Собрано пазлов: %1. Заведи аккаунт — и они не потеряются.": "Puzzles terminés : %1. Crée un compte et ils resteront.",
        "Создать аккаунт": "Créer un compte",
        "Играть без регистрации": "Jouer sans compte",
        "Новый игрок": "Nouveau joueur",
        "Придумай логин": "Choisis un nom",
        "Придумай пароль": "Choisis un mot de passe",
        "Создать и играть": "Créer et jouer",
        "Создаю…": "Création…",
        "У меня уже есть аккаунт": "J’ai déjà un compte",
        "Показать пароль": "Afficher le mot de passe",
        "Скрыть пароль": "Masquer le mot de passe",
        "Такой логин уже занят — придумай другой.": "Ce nom est déjà pris — choisis-en un autre.",
        "Логин должен быть от %1 знаков.": "Le nom doit faire au moins %1 caractères.",
        "Пароль должен быть от %1 знаков.": "Le mot de passe doit faire au moins %1 caractères.",
        "Не получилось создать аккаунт. Попробуй позже.": "Le compte n’a pas pu être créé. Réessaie plus tard.",
        "Готово! Запомни пароль — его не восстановить.": "C’est fait ! Retiens le mot de passe : il ne peut pas être récupéré.",
        "Потом": "Plus tard",
        "Гость": "Invité",
        "Игра без аккаунта": "Partie sans compte",
        "Прогресс только на этом устройстве": "La progression n’existe que sur cet appareil",
        "Сохранить прогресс": "Garder ma progression",
        "Всё собранное переедет с тобой.": "Tout ce que tu as collecté part avec toi.",
        "Вход в профиль": "Connexion",
        "Сначала войди под своим логином.": "Connecte-toi d'abord avec ton propre identifiant.",
        "Профиль": "Profil",
        "👤 Профиль": "👤 Profil",
        "Имя (необязательно)": "Prénom (facultatif)",
        "Сохранить имя": "Enregistrer le prénom",
        "Без имени": "Sans prénom",
        "Изменить имя": "Modifier le prénom",
        "Открыто репетитором:": "Ouvert par ton professeur :",
        "Текущий аккаунт": "Compte actuel",
        "Личный аккаунт": "Compte personnel",
        "🎓 Личный аккаунт": "🎓 Compte personnel",
        "📚 Ученик": "📚 Élève",
        "Мой логин": "Mon identifiant",
        "Код": "Identifiant",
        "Для входа на другом устройстве — вместе с паролем": "Pour te connecter sur un autre appareil — avec ton mot de passe",
        "Скопировать": "Copier",
        "Скопировано": "Copié",
        "Готово": "Terminé",
        "Понятно": "Compris",
        "Закрыть": "Fermer",
        "Отмена": "Annuler",
        "Да": "Oui",
        "Подтверждение": "Confirmation",
        "Показать": "Afficher",
        "Назад": "Retour",
        "🏠 На главную": "🏠 Accueil",
        "▶️ Продолжить игру": "▶️ Continuer à jouer",
        "Нет соединения с сервером.": "Pas de connexion au serveur.",
        "Нет соединения с сервером. Попробуйте позже.": "Pas de connexion au serveur. Réessaie plus tard.",
        "Не удалось подключиться. Проверь интернет.": "Connexion impossible. Vérifie ton accès à Internet.",
        "Не удалось подтвердить твой пароль — попробуй войти заново.": "Impossible de vérifier ton mot de passe — reconnecte-toi.",
        "Пароль слишком короткий — минимум 8 символов.": "Mot de passe trop court — 8 caractères au minimum.",
        "Введи пароль.": "Saisis ton mot de passe.",
        "Введи пароль, чтобы подтвердить": "Saisis ton mot de passe pour confirmer",
        "Минимум 8 символов": "8 caractères au minimum",
        "Новый пароль": "Nouveau mot de passe",
        "Сменить": "Modifier",
        "Управление аккаунтом": "Gestion du compte",
        "Опасная зона": "Zone sensible",
        "пока никого": "personne pour l’instant",
        "Сбросить": "Réinitialiser",
        "Удалить": "Supprimer",
        "Сбросить прогресс (новая игра)": "Réinitialiser la progression (tout recommencer)",
        "Сбросить весь прогресс?": "Réinitialiser toute la progression ?",
        "Решённые примеры, пазл, коллекция и достижения обнулятся. Логин останется тот же. Отменить это нельзя.": "Les calculs résolus, le puzzle, la collection et les récompenses seront remis à zéro. Ton identifiant ne change pas. C'est irréversible.",
        "Удалить профиль полностью": "Supprimer complètement le profil",
        "Удалить профиль насовсем?": "Supprimer ce profil définitivement ?",
        "Не удалось удалить профиль.": "Impossible de supprimer le profil.",
        "Неверный пароль — профиль не тронут.": "Mot de passe incorrect — rien n'a été supprimé.",
        "🧭 Выбор миссии": "🧭 Choisir une mission",
        "Выбор миссии": "Choisir une mission",
        "1️⃣ Что тренируем": "1️⃣ Ce qu'on travaille",
        "3️⃣ Сложность": "3️⃣ Difficulté",
        "🚀 Начать миссию": "🚀 Commencer la mission",
        "Целые": "Nombres entiers",
        "Дроби": "Fractions",
        "Десятичные": "Nombres décimaux",
        "Положительные": "Positifs",
        "Отрицательные": "Négatifs",
        "🔟 Десятичные": "🔟 Nombres décimaux",
        "🔴 Отрицательные": "🔴 Négatifs",
        "➕ Сложение": "➕ Addition",
        "➖ Вычитание": "➖ Soustraction",
        "✖️ Умножение": "✖️ Multiplication",
        "➗ Деление": "➗ Division",
        "✂️ Сокращение": "✂️ Simplification",
        "🔼 В смешанное число": "🔼 En nombre fractionnaire",
        "🔽 В неправильную дробь": "🔽 En fraction impropre",
        "🍰 Дробь от числа": "🍰 Fraction d'un nombre",
        "✨ Особые задания с дробями — только положительные числа": "✨ Exercices spéciaux sur les fractions — nombres positifs uniquement",
        "Сменить миссию": "Changer de mission",
        "Сменить миссию?": "Changer de mission ?",
        "Пазл и весь накопленный прогресс останутся на месте. Обнулятся только счётчики текущей миссии.": "Le puzzle et toute la progression enregistrée restent en place. Seuls les compteurs de la mission en cours repartent à zéro.",
        "Выбрать другую": "En choisir une autre",
        "Это действие больше не открыто — выбери другое.": "Cette opération n'est plus ouverte — choisis-en une autre.",
        "Загрузка…": "Chargement…",
        "Верно!": "Correct !",
        "Ошибка!": "Raté !",
        "Почти! Не забудь сократить": "Presque ! N'oublie pas de simplifier",
        "Нет решения": "Pas de solution",
        "✅ Верно:": "✅ Correct :",
        "❌ Ошибки:": "❌ Erreurs :",
        "Подряд: %1": "D'affilée : %1",
        "Подряд: 0": "D'affilée : 0",
        "Пауза": "Pause",
        "⏸ Пауза": "⏸ En pause",
        "⏸ Время на паузе": "⏸ Le temps est en pause",
        "▶️ Продолжить": "▶️ Continuer",
        "⏳ Время:": "⏳ Temps :",
        "До конца пазла осталось": "Pièces avant la fin du puzzle",
        "До следующего пазла": "Avant le prochain puzzle",
        "верных ответов в этой клетке": "bonnes réponses dans cette case",
        "🔁 Ещё раз": "🔁 Encore",
        "🎯 Сегодня": "🎯 Aujourd'hui",
        "🔥 Серия": "🔥 Série",
        "Это была тренировка с подсказками — такие ответы в счёт не идут": "C'était un entraînement avec indices — ces réponses ne comptent pas.",
        "Эти же ответы дают золото — оно откроет %1": "Ces mêmes réponses donnent l'or — et l'or ouvre %1",
        "Количество взято. До %1 осталась точность %2%": "Le nombre est atteint. Il reste %2% de précision pour %1",
        "Золото откроет %1:\n%2 верных и точность %3%": "L'or ouvre %1 :\n%2 bonnes réponses et %3% de précision",
        "%1 из %2 — взято": "%1 sur %2 — atteint",
        "⏱️ %1 · ✅ %2 · ❌ %3": "⏱️ %1 · ✅ %2 · ❌ %3",
        "🏁 Завершить миссию": "🏁 Terminer la mission",
        "Завершить миссию": "Terminer la mission",
        "Завершить миссию?": "Terminer la mission ?",
        "Завершить": "Terminer",
        "Покажу результат и разбор ошибок. Решённое засчитано и никуда не денется.": "Je montre le résultat et la revue des erreurs. Tout ce qui est résolu est compté et reste acquis.",
        "Миссия выполнена!": "Mission accomplished!",
        "📋 Разбор ошибок": "📋 Revue des erreurs",
        "📋 Разбор ошибок (%1)": "📋 Revue des erreurs (%1)",
        "⏱️ Время: %1  |  ✅ %2  |  ❌ %3  |  🧩 Пазлов собрано: %4": "⏱️ Temps : %1  |  ✅ %2  |  ❌ %3  |  🧩 Puzzles terminés : %4",
        "твой ответ": "ta réponse",
        "✓ верно": "✓ correct",
        "Ошибок не было": "Aucune erreur",
        "Ошибок: %1": "Erreurs : %1",
        "Ошибок: %1 · «почти»: %2": "Erreurs : %1 · « presque » : %2",
        "🎉 Пазл собран полностью!": "🎉 Puzzle terminé !",
        "🏆 Добавлено в коллекцию!": "🏆 Ajouté à la collection !",
        "🏆 Добавлено в коллекцию! (%1/%2)": "🏆 Ajouté à la collection ! (%1/%2)",
        "Собранный пазл": "Puzzle terminé",
        "👑 ЮБИЛЕЙ: %1 РЕШЕННЫХ ЗАДАЧ! 👑": "👑 CAP FRANCHI : %1 CALCULS RÉSOLUS ! 👑",
        "🌌 %1 РЕШЕНО! АБСОЛЮТНЫЙ РАЗУМ! 🌌": "🌌 %1 RÉSOLUS ! ESPRIT ABSOLU ! 🌌",
        "Переведи в неправильную дробь:": "Écris sous forme de fraction impropre :",
        "Переведи в смешанное число:": "Écris sous forme de nombre fractionnaire :",
        "от числа": "de",
        "сокр.": "simplif.",
        "в см.": "→ fract.",
        "в непр.": "→ impr.",
        "☰ Меню": "☰ Menu",
        "Меню": "Menu",
        "Разделы": "Sections",
        "🏆 Коллекция": "🏆 Collection",
        "Коллекция пазлов": "Collection de puzzles",
        "Коллекция пазлов:": "Collection de puzzles :",
        "✨ Новая рамка!": "✨ Nouveau cadre !",
        "Нажми на пазл, чтобы рассмотреть его крупно": "Touche le puzzle pour le voir de près",
        "Нажми дважды, чтобы приблизить": "Touche deux fois pour zoomer",
        "Предыдущий пазл": "Puzzle précédent",
        "Следующий пазл": "Puzzle suivant",
        "Текущий пазл": "Puzzle en cours",
        "📊 Статистика": "📊 Statistiques",
        "Статистика": "Statistiques",
        "🏅 Достижения": "🏅 Récompenses",
        "Достижения": "Récompenses",
        "Прогресс": "Progression",
        "✅ Решено всего": "✅ Résolus en tout",
        "🎯 Точность": "🎯 Précision",
        "Точность по темам": "Précision par thème",
        "Темы": "Thèmes",
        "Решено": "Résolus",
        "примеров": "calculs",
        "Звук включён": "Son activé",
        "🔇 <span>Звук выключен</span>": "🔇 <span>Son coupé</span>",
        "← К коллекции": "← Vers la collection",
        "Нажми на собранный пазл — узнаешь, что это за парадокс": "Touche un puzzle terminé pour découvrir son paradoxe",
        "Парадокс": "Paradoxe",
        "💎 Задачи за мастерство:": "💎 Défis de maîtrise :",
        "🧩 Пазлы": "🧩 Puzzles",
        "💎 Задачи": "💎 Défis",
        "Задача открывается, когда в клетке скорость, точность и количество дошли до 💎. Вторая — когда все три дошли до 👑.": "Un défi s’ouvre quand la vitesse, la précision et la quantité d’une case atteignent toutes 💎. Le deuxième — quand les trois atteignent 👑.",
        "Задачи не загрузились. Проверь интернет и открой коллекцию ещё раз.": "Les défis ne se sont pas chargés. Vérifie ta connexion internet et rouvre la collection.",
        "Занятия": "Séances",
        "Занятия по дням": "Séances par jour",
        "Занятия по неделям": "Séances par semaine",
        "Пн": "Lu",
        "Вт": "Ma",
        "Ср": "Me",
        "Чт": "Je",
        "Пт": "Ve",
        "Сб": "Sa",
        "Вс": "Di",
        "без пропусков": "sans interruption",
        "%1 — не занимался": "%1 — pas de séance",
        "%1 из %2 · самый долгий перерыв %3 · в среднем %4 за занятие": "%1 sur %2 · plus longue interruption %3 · %4 par séance en moyenne",
        "Как меняется": "Comment ça évolue",
        "Скорость ответа": "Temps de réponse",
        "Точность": "Précision",
        "Скорость": "Vitesse",
        "Количество": "Quantité",
        "Сегодня": "Aujourd'hui",
        "Вчера": "Hier",
        "Неделя": "Semaine",
        "30 дней": "30 jours",
        "90 дней": "90 jours",
        "180 дней": "180 jours",
        "Всё время": "Depuis le début",
        "Свой период:": "Période libre :",
        "за сегодня": "aujourd'hui",
        "за вчера": "hier",
        "за период": "sur la période",
        "за всё время": "depuis le début",
        "По темам ": "Thèmes ",
        "По темам за период": "Thèmes sur la période",
        "Карта разделов": "Carte des sections",
        "Карта разделов ": "Carte des sections ",
        "Что освоено": "Ce qui est acquis",
        "Над чем работать": "Sur quoi travailler",
        "Над чем работаем": "Sur quoi on travaille",
        "Разбор по типам примеров": "Détail par type de calcul",
        "Ошибки за период, разобранные по причине.": "Erreurs de la période, classées par cause.",
        "Дневник занятий ведётся с %1.": "Le journal des séances commence le %1.",
        "Дневник занятий начнётся с первого решённого примера.": "Le journal des séances commencera au premier calcul résolu.",
        "%1 — %2% из %3": "%1 — %2 % sur %3",
        "%1 — ещё не решал": "%1 — pas encore commencé",
        "Ещё не открыто": "Pas encore ouvert",
        "📅 дней:": "📅 jours :",
        "⏱️ время:": "⏱️ temps :",
        "🔥 ударный режим:": "🔥 série :",
        "❄️ заморозки:": "❄️ gels :",
        "❌ ошибок:": "❌ erreurs :",
        "🏅 достижений получено: %1": "🏅 récompenses obtenues : %1",
        "примеров решено": "calculs résolus",
        "дней занимался": "jours travaillés",
        "дней подряд": "jours d'affilée",
        "день подряд": "jour d'affilée",
        "звезда": "étoile",
        "звёзд": "étoiles",
        "решено верно": "bien résolus",
        "всего времени": "temps total",
        "времени": "temps",
        "Прошедшие эпохи": "Ères passées",
        "Эпоха %1": "Ère %1",
        "%1 мин": "%1 min",
        "%1 ч %2 мин": "%1 h %2 min",
        "0 мин": "0 min",
        "%1 с": "%1 s",
        " с": " s",
        "%1 с → %2 с": "%1 s → %2 s",
        "сегодня": "aujourd'hui",
        "вчера": "hier",
        "%1 дн. назад": "il y a %1 j",
        "%1 нед. назад": "il y a %1 sem.",
        "%1 нед": "sem. %1",
        "день": "jour",
        "дня": "jours",
        "дней": "jours",
        "ответ": "réponse",
        "ответа": "réponses",
        "ответов": "réponses",
        "%1 ответов": "%1 réponses",
        "%1 ответ": "%1 réponse",
        "%1% · %2 ответ": "%1 % · %2 réponse",
        "%1% · %2 ответов": "%1 % · %2 réponses",
        "нет ответов за период": "aucune réponse sur la période",
        "%1 верных": "%1 correctes",
        "Медали по темам": "Médailles par thème",
        "Звёзд взято: %1 из %2 · мастерство: %3": "Étoiles obtenues : %1 sur %2 · maîtrise : %3",
        "Бронза": "Bronze",
        "Серебро": "Argent",
        "Золото": "Or",
        "Алмаз": "Diamant",
        "Легенда": "Légende",
        "новое достижение": "nouvelle récompense",
        "звезда не взята": "étoile non obtenue",
        "%1 звезда взята": "%1 étoile obtenue",
        "🔓 %1★ открыта": "🔓 %1★ débloquée",
        "🔓 %1 — звезда взята": "🔓 %1 — étoile obtenue",
        "Открыта %1★!": "%1★ débloquée !",
        "🔓 Открыта %1★!": "🔓 %1★ débloquée !",
        "Золото на %1★ взято — примеры стали сложнее.": "Or obtenu sur %1★ — les exemples sont devenus plus difficiles.",
        "🚀 Играть на %1★": "🚀 Jouer sur %1★",
        "↩️ Ещё раз на %1★": "↩️ Encore sur %1★",
        "☰ В меню": "☰ Menu",
        "до медали %1: %2": "jusqu’à la médaille %1 : %2",
        "Чтобы открыть %1★": "Pour débloquer %1★",
        "%1% — есть ✓": "%1 % — c'est fait ✓",
        "нужно %1%": "il faut %1 %",
        "%1% — хватает ✓": "%1 % — ça suffit ✓",
        "Точность засчитается, когда верных станет %1.": "La précision comptera quand tu auras %1 bonnes réponses.",
        "сейчас %1%, нужно %2%": "actuellement %1 %, il faut %2 %",
        "Верных": "Bonnes réponses",
        "%1 — есть ✓": "%1 — c'est fait ✓",
        "%1 из %2 — ещё %3": "%1 sur %2 — encore %3",
        "⚡ Скорость на звезду не влияет — она для медалей и мастерства.": "⚡ La vitesse ne compte pas pour l'étoile — elle sert aux médailles et à la maîtrise.",
        "до медали %1: ещё %2 %3": "jusqu’à la médaille %1 : encore %2 %3",
        "Дальше %1 — ещё ": "Ensuite %1 — encore ",
        "максимум": "maximum",
        "Нужно золото на %1★: точность %2%": "Il faut l'or sur %1★ : %2 % de précision",
        " и %1 верных ответов": " et %1 réponses correctes",
        "Последняя звезда — дальше только мастерство": "Dernière étoile — il ne reste que la maîtrise",
        "Последняя звезда, мастерство взято": "Dernière étoile, maîtrise obtenue",
        "Уверенно": "Solide",
        "В работе": "En cours",
        "ждёт": "en attente",
        "без перехода": "sans retenue",
        "дополнение до круглого": "complément à la dizaine",
        "полный переход": "avec retenue",
        "через сотню": "passage de la centaine",
        "складываем модули": "on additionne les valeurs absolues",
        "не переходим ноль": "sans franchir zéro",
        "переходим ноль": "on franchit zéro",
        "двойной минус в записи": "moins d'un moins",
        "без заёма": "sans retenue",
        "без займа": "sans retenue",
        "вычитание из круглого": "soustraction d'un nombre rond",
        "полный заём": "avec retenue",
        "двойной заём": "double retenue",
        "без счёта (×0, ×1, ×10)": "sans calcul (×0, ×1, ×10)",
        "удвоение": "doublement",
        "пятёрки": "les cinq",
        "тройки и четвёрки": "les trois et les quatre",
        "девятки": "les neuf",
        "ядро 6·7·8": "noyau 6 · 7 · 8",
        "круглые": "nombres ronds",
        "двузначное × круглое": "nombre à deux chiffres × rond",
        "двузначное без переноса": "deux chiffres sans retenue",
        "двузначное с переносом": "deux chiffres avec retenue",
        "деление на ноль": "division par zéro",
        "без счёта (÷1, ÷10, 0÷n)": "sans calcul (÷1, ÷10, 0÷n)",
        "пополам": "moitié",
        "деление на круглое": "division par un nombre rond",
        "двузначный ответ без сноса": "résultat à deux chiffres sans report",
        "двузначный ответ со сносом": "résultat à deux chiffres avec report",
        "раздел\tрежим\tзвезда\tтип\tответов\tточность\tсекунд": "section\tmode\tétoile\ttype\tréponses\tprécision\tsecondes",
        "Скопировать таблицей": "Copier sous forme de tableau",
        "Таблица скопирована.": "Tableau copié.",
        "Пока нечего копировать.": "Rien à copier pour l'instant.",
        "Ответ не сокращён": "N'a pas simplifié le résultat",
        "Общий знаменатель тут не нужен": "A mis au même dénominateur sans raison",
        "Знаменатели сложены (вычтены) тоже": "A additionné (soustrait) numérateurs et dénominateurs",
        "Не то действие": "A confondu l'opération",
        "При делении вторая дробь не перевёрнута": "N'a pas inversé la deuxième fraction en divisant",
        "Целая часть потеряна": "A perdu la partie entière",
        "Ошибка при переводе дроби": "Erreur en convertissant la fraction",
        "Мимо на одну целую": "A manqué d'une unité entière",
        "Целая часть и остаток поменялись местами": "A inversé la partie entière et le reste",
        "Целые переведены в доли, а числитель не прибавлен": "A converti les entiers en parts sans ajouter le numérateur",
        "Целая часть не умножена на знаменатель": "N'a pas multiplié la partie entière par le dénominateur",
        "Сокращено не до конца": "N'a pas simplifié jusqu'au bout",
        "Ошибка в сокращении": "Erreur en simplifiant",
        "Ошибка в знаке": "Erreur de signe",
        "Мимо и знаком, и числом": "Ni le signe ni le nombre",
        "Модули сложены, а надо вычесть — или наоборот": "Valeurs absolues additionnées au lieu de soustraites — ou l’inverse",
        "Двойной минус не замечен": "Double moins pas remarqué",
        "Минус в скобках не замечен": "Moins entre parenthèses pas remarqué",
        "Мимо на единицу": "A manqué de un",
        "Ошибка в таблице умножения": "Erreur dans la table de multiplication",
        "В примере деление на ноль": "N'a pas vu la division par zéro",
        "Запятая не на месте": "Virgule mal placée",
        "Единицы верные, ошибка в десятках": "Les unités sont bonnes, erreur sur les dizaines",
        "Десяток не перенесён": "N'a pas retenu la dizaine",
        "Десяток при вычитании не занят": "N'a pas emprunté de dizaine",
        "Числа поменялись местами": "A interverti les nombres",
        "Это одно из чисел примера": "A donné un des nombres de l'énoncé",
        "Сложение вместо умножения": "A additionné au lieu de multiplier",
        "Сложены или вычтены не те разряды": "A additionné ou soustrait les mauvais rangs",
        "Цифры вычтены наоборот: заём пропущен": "Chiffres soustraits à l'envers : pas d'emprunt",
        "Перенос в соседний разряд потерян": "N'a pas reporté la retenue au rang voisin",
        "Другая ошибка": "Autre erreur",
        "Перевёрнута первая дробь вместо второй": "A inversé la première fraction au lieu de la seconde",
        "Числители перемножены, знаменатели нет": "A multiplié les numérateurs mais pas les dénominateurs",
        "Умножено, но не поделено на знаменатель": "A multiplié mais oublié de diviser par le dénominateur",
        "Найдена одна доля, но не умножена": "A trouvé une part mais n'a pas multiplié",
        "Это остаток, а не сама доля": "A trouvé le reste au lieu de la part",
        "Мимо на одну долю": "A manqué d'une part",
        "К общему знаменателю приведена только одна дробь": "N'a mis au même dénominateur qu'une seule fraction",
        "знак": "signe",
        "знак и число": "signe et nombre",
        "модули": "valeurs absolues",
        "двойной минус": "double moins",
        "минус в скобках": "moins entre parenthèses",
        "мимо на 1": "à 1 près",
        "таблица": "table",
        "деление на 0": "division par 0",
        "запятая": "virgule",
        "числа местами": "nombres intervertis",
        "число из примера": "nombre de l'énoncé",
        "сложение вместо ×": "additionné au lieu de ×",
        "не те разряды": "mauvais rangs",
        "вычтено наоборот": "soustrait à l'envers",
        "не сократил": "non simplifié",
        "не до конца": "pas jusqu'au bout",
        "сокращение": "simplification",
        "без деления": "sans division",
        "знаменатели тоже": "dénominateurs aussi",
        "не сокращено": "non réduit",
        "без переворота": "pas inversée",
        "перевод дроби": "conversion de fraction",
        "мимо на целую": "à une unité près",
        "поменялись местами": "inversion",
        "без числителя": "sans numérateur",
        "без умножения": "sans multiplier",
        "без целой части": "sans partie entière",
        "без знаменателей": "sans dénominateurs",
        "лишнее приведение": "mise au même dénominateur inutile",
        "другое действие": "autre opération",
        "одна доля": "une part",
        "остаток": "reste",
        "мимо на долю": "à une part près",
        "приведена одна": "une seule convertie",
        "не та дробь": "mauvaise fraction",
        "ошибка": "erreur",
        "мимо на десяток": "à une dizaine près",
        "Раздел закрыт": "Section verrouillée",
        "Этот раздел пока закрыт. Его открывает репетитор.": "Cette section est encore fermée. C’est ton professeur qui l’ouvre.",
        "В этом разделе тебе открыто: %1. Остальное открывает репетитор.": "Dans cette section, tu as accès à : %1. Ton professeur ouvre le reste.",
        "весь раздел": "toute la section",
        "открыт полностью": "entièrement ouvert",
        "Эту звезду репетитор ещё не открыл": "Ton professeur n’a pas encore ouvert cette étoile",
        "%1★ откроет репетитор": "%1★ sera ouverte par ton professeur",
        "всё": "tout",
        "<div class=\"menu-empty\">Загружаю…</div>": "<div class=\"menu-empty\">Chargement…</div>",
        "<div class=\"menu-empty\">Ни одной ошибки за миссию.<br>Так держать!</div>": "<div class=\"menu-empty\">Pas une seule erreur sur cette mission.<br>Continue comme ça !</div>",
        "<div class=\"menu-empty\">Пока мало данных.<br>Реши несколько примеров — здесь появится разбор по темам.</div>": "<div class=\"menu-empty\">Trop peu de données pour l'instant.<br>Résous quelques calculs et le détail par thème apparaîtra ici.</div>",
        "<div class=\"menu-empty\">Пока пусто.<br>Реши несколько примеров — здесь появится карта.</div>": "<div class=\"menu-empty\">Encore vide.<br>Résous quelques calculs et la carte apparaîtra.</div>",
        "<div class=\"trend-empty\">Мало данных<br>для кривой</div>": "<div class=\"trend-empty\">Trop peu de données<br>pour la courbe</div>",
        "<span class=\"compound-question\"><span class=\"task-label\">Найди дробь от числа:</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">от %2</span></span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Trouve la fraction d'un nombre :</span><span class=\"frac-row\">%1<span class=\"frac-op-symbol\">de %2</span></span></span>",
        "<span class=\"compound-question\"><span class=\"task-label\">Сократи дробь:</span><span class=\"frac-row\">%1</span></span>": "<span class=\"compound-question\"><span class=\"task-label\">Simplifie la fraction :</span><span class=\"frac-row\">%1</span></span>",
        "Динамика за период": "Ce qui a changé",
        "Итоги за сегодня": "Bilan d'aujourd'hui",
        "Достижения за период": "Récompenses de la période",
        "За этот период занятий не было.": "Aucune séance sur cette période.",
        "За один день сравнивать не с чем — здесь средние за этот день.": "Sur un seul jour il n'y a rien à comparer — voici les moyennes de ce jour.",
        "Для сравнения половин периода данных пока мало — здесь показаны средние за весь период.": "Trop peu de données pour comparer les deux moitiés de la période — voici les moyennes sur l'ensemble.",
        "Где именно ошибается": "Où exactement se trouvent les erreurs",
        "Ударный режим": "Série",
        "За выбранный период: %1": "Sur la période choisie : %1",
        "За всё время: %1": "Depuis le début : %1",
        "В среднем за день занятий: %1": "En moyenne par jour d’entraînement : %1",
        "Сегодня: %1 из %2": "Aujourd’hui : %1 sur %2",
        "Цель — %1 примеров в день": "L’objectif, c’est %1 calculs par jour",
        "Верно %1 из %2 за период": "%1 sur %2 justes sur la période",
        "%1 на пример за период": "%1 par calcul sur la période",
        "Это примерно %1 в минуту": "C’est environ %1 par minute",
        "Ближайшая цель — %1 в теме %2: %3, сейчас %4": "Objectif le plus proche — %1 en %2 : %3, actuellement %4",
        "%1 — решено %2": "%1 — %2 résolus",
        "Пазлов": "Puzzles",
        "Те же ошибки, но разложенные по клеткам: раздел, действие, звезда.\n                    Отвечает на вопрос, которого не задать общему списку, — ошибается\n                    вразнобой или дыра в одном конкретном месте.": "Les mêmes erreurs, mais réparties par case : section, opération, étoile. Cela répond à une question que la liste ci-dessus ne pose pas — les erreurs sont-elles dispersées ou y a-t-il un trou à un endroit précis.",
        "Две оговорки, без которых эти доли врут. Вид ошибки определяется по тому,\n                    какой из показанных вариантов нажали: если нужного неверного ответа на\n                    экране не было, ошибка и не запишется. Поэтому доли сравнимы внутри одного\n                    раздела, но не между разделами. И отдельно: большая доля «другой ошибки» —\n                    это обычно не дыра в знании, а спешка и случайные нажатия.": "Deux réserves, sans lesquelles ces proportions mentent. Le type d'erreur est déterminé par la réponse choisie parmi celles affichées : si la mauvaise réponse correspondante n'était pas à l'écran, l'erreur n'est pas enregistrée. Les proportions sont donc comparables à l'intérieur d'une section, mais pas d'une section à l'autre. Par ailleurs, une forte proportion d'« autre erreur » traduit d'ordinaire de la précipitation et des touches au hasard, pas une lacune.",
        "ошибки": "erreurs",
        "ошибок": "erreurs",
        "Точность на общих темах": "Précision sur les thèmes communs",
        "Скорость на общих темах": "Vitesse sur les thèmes communs",
        "%1★ против %2★": "%1★ contre %2★",
        "Во второй половине примеры стали сложнее: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "Dans la seconde moitié, les calculs sont devenus plus difficiles : %1 en moyenne. La comparaison ne porte donc que sur les thèmes présents dans les deux moitiés.",
        "Во второй половине примеры стали проще: в среднем %1. Поэтому сравниваем по темам, которые встречались в обеих половинах.": "Dans la seconde moitié, les calculs sont devenus plus faciles : %1 en moyenne. La comparaison ne porte donc que sur les thèmes présents dans les deux moitiés.",
        "Во второй половине примеры стали сложнее: в среднем %1. Половины напрямую не сравниваются — это переход на новое, а не спад.": "Dans la seconde moitié, les calculs sont devenus plus difficiles : %1 en moyenne. Les deux moitiés ne se comparent pas directement — c'est un passage à du nouveau, pas une baisse.",
        "Во второй половине примеры стали проще: в среднем %1. Половины напрямую не сравниваются.": "Dans la seconde moitié, les calculs sont devenus plus faciles : %1 en moyenne. Les deux moitiés ne se comparent pas directement.",
        "точность": "précision",
        "скорость": "vitesse",
        "без переноса": "sans retenue",
        "⚡ Скорость": "⚡ Vitesse",
        "сейчас %1": "actuellement %1",
        "Взято: %1": "Obtenu : %1",
        "ниже взятой медали": "en dessous de la médaille obtenue",
        "%1 ещё %2": "%1 encore %2",
        "%1: закрыто полностью.": "%1 : entièrement fermé.",
        "📈 Новых медалей за темы: %1": "📈 Nouvelles médailles par thème : %1",
        "Каждые 180 дней занятия сворачиваются в карточку — подробности за те дни\n                        уже не хранятся, а итоги остаются навсегда.": "Tous les 180 jours, les séances se replient en une carte — le détail de ces jours n'est plus conservé, mais les totaux restent pour toujours.",
        "Строки — действия, столбцы — уровни сложности. Зелёный значит уверенно\n                    (85% верных и выше), жёлтый — есть над чем поработать, красный — тема\n                    только началась. Если решено меньше 25 примеров, в клетке стоит их число,\n                    а цвета нет: судить о точности по такой горстке рано. Пустая клетка:\n                    до неё ещё не дошли.": "Les lignes sont les opérations, les colonnes les niveaux de difficulté. Le vert veut dire solide (85 % de bonnes réponses ou plus), l'orange qu'il reste du travail, le rouge que le thème vient de commencer. Si moins de 25 calculs ont été résolus, la case affiche leur nombre et reste sans couleur : il est trop tôt pour juger la précision sur une poignée. Une case vide : on n'y est pas encore arrivé.",
        "🧩 Текущий пазл": "🧩 Puzzle en cours",
        "🧩 Пазл собирается:": "🧩 Puzzle en cours de montage :",
        "🧩 Пазл собран! Покажу в конце миссии.": "🧩 Puzzle terminé ! Je le montrerai à la fin de la mission.",
        "🧩 пазлов:": "🧩 puzzles :",
        "🔵 Положительные": "🔵 Positifs",
        "🟢 Положительные": "🟢 Positifs",
        "🧮 Дроби": "🧮 Fractions",
        "Раздел": "Section",
        "Язык: Русский": "Langue : Français",
        "Профили на этом устройстве": "Profils sur cet appareil",
        "Добавить профиль": "Ajouter un profil",
        "Добавить по логину": "Ajouter par identifiant",
        "Профиль появится в списке на этом устройстве — переключаться можно будет без пароля.": "Le profil apparaîtra dans la liste sur cet appareil — on pourra basculer sans mot de passe.",
        "Профилей пока нет.": "Aucun profil pour l'instant.",
        "<div class=\"menu-empty\">Профилей пока нет.</div>": "<div class=\"menu-empty\">Aucun profil pour l'instant.</div>",
        "Как показывать в списке": "Comment l'afficher dans la liste",
        "Сохранить": "Enregistrer",
        "Создать": "Créer",
        "Применить": "Appliquer",
        "Логин — от 6 до 20 символов.": "L'identifiant doit faire de 6 à 20 caractères.",
        "6–20 символов, можно имя + число": "6 à 20 caractères, un prénom plus un nombre convient",
        "Пароль — минимум 8 символов.": "Le mot de passe doit faire au moins 8 caractères.",
        "Пароль для «%1».": "Mot de passe pour « %1 ».",
        "Пароль изменён": "Mot de passe modifié",
        "Не удалось сменить пароль.": "Impossible de changer le mot de passe.",
        "Этот код уже занят, придумай другой.": "Cet identifiant est déjà pris, choisis-en un autre.",
        "Пропадёт всё: прогресс, пазл, коллекция, достижения и сам логин «%1». Восстановить будет нельзя.": "Tout disparaîtra : la progression, le puzzle, la collection, les récompenses et l'identifiant « %1 » lui-même. Impossible de revenir en arrière.",
        "Ничего не изменилось.": "Rien n'a changé.",
        "Доступ обновлён: %1.": "Accès mis à jour : %1.",
        "Не удалось изменить «%1».": "Impossible de modifier « %1 ».",
        "Такой набор режимов сервер не принял.": "Le serveur n'a pas accepté cet ensemble de modes.",
        "Этот раздел так не открывается.": "Cette section ne s'ouvre pas de cette façon.",
        "<1 мин": "<1 min",
        "🔊 <span>Звук включён</span>": "🔊 <span>Son activé</span>",
        "<span class=\"lang-toggle-flag\">🇷🇺</span> <span>Язык: Русский</span>": "<span class=\"lang-toggle-flag\">🇫🇷</span> <span>Langue : Français</span>",
        "отозван": "retiré",
        "Итоги за вчера": "Bilan d'hier",
        "В этот день занятий не было.": "Aucune séance ce jour-là.",
        "Введи логин.": "Saisis ton identifiant.",
        "<span class=\"list-row-badge\">Сейчас</span>": "<span class=\"list-row-badge\">Actuel</span>",
        " и ": " et ",
        "Эта часть ещё не включена на сервере.": "Cette partie n’est pas encore activée sur le serveur.",
        "Не удалось прочитать доступ ученика.": "Impossible de lire les accès de l’élève.",
        "Что открыто ученику": "Ce qui est ouvert à l’élève",
        "Ученик: %1. Меняется сразу, без кода.": "Élève : %1. Le changement s’applique tout de suite, sans code.",
        "Это не твой ученик.": "Ce n’est pas ton élève.",
        "; и ещё %1": "; et %1 de plus",
        "%1 занятий не было.": "%1, aucun entraînement.",
        "%1 решено %2, %3% верных.": "%1 : %2 résolus, %3 % de bonnes réponses.",
        "%1 — %2, решено %3, %4% верных.": "%1 : %2, %3 résolus, %4 % de bonnes réponses.",
        "Последнюю неделю занятий не было.": "Aucun entraînement la semaine dernière.",
        "Открыта новая звезда: %1.": "Nouvelle étoile débloquée : %1.",
        "Открыты новые звёзды: %1.": "Nouvelles étoiles débloquées : %1.",
        "; и ещё в одной теме": "; et dans un autre thème",
        "Новые награды: %1.": "Nouvelles récompenses : %1.",
        "Начали новое: %1.": "Nouveaux thèmes commencés : %1.",
        "Во второй половине перешли на более сложные примеры — сравнивать с началом периода пока рано.": "Dans la seconde moitié, les calculs sont devenus plus difficiles : trop tôt pour comparer avec le début de la période.",
        "Во второй половине примеры были проще, чем в начале периода.": "Dans la seconde moitié, les calculs étaient plus simples qu’au début de la période.",
        "Во второй половине добавились более сложные примеры.": "Des calculs plus difficiles se sont ajoutés dans la seconde moitié.",
        "Во второй половине примеры стали проще.": "Les calculs sont devenus plus simples dans la seconde moitié.",
        "Ученик: %1": "Élève : %1",
        "«Почти» (счёт верный, но ответ не сокращён): %1": "« Presque » (le calcul est juste, mais la réponse n’est pas simplifiée) : %1",
        "Пробный · ": "Essai · ",
        "Это проверка: ничего не открыто и не записано. У ученика здесь был бы такой же результат.": "C’est un test : rien n’a été débloqué ni enregistré. Un élève obtiendrait ici le même résultat.",
        "За всё время": "Depuis le début",
        "За неделю": "Sur la dernière semaine",
        "За месяц": "Sur le dernier mois",
        "За три месяца": "Sur les trois derniers mois",
        "За полгода": "Sur les six derniers mois",
        "Сообщение скопировано.": "Message copié.",
        "Родителям": "Pour les parents",
        "Не удалось загрузить данные ученика.": "Impossible de charger les données de l’élève.",
        "Комментарий для родителей": "Commentaire pour les parents",
        "Идёт первой строкой сообщения — здесь имя, обращение и всё личное. Цифры ниже подставятся сами.": "Il ouvre le message : le prénom, la formule d’adresse et tout ce qui est personnel. Les chiffres en dessous s’ajoutent tout seuls.",
        "Например: Здравствуйте! Маша уверенно считает в уме до 20, дроби беру помедленнее.": "Par exemple : Bonjour ! Masha calcule de tête sans hésiter jusqu’à 20, on avance plus doucement sur les fractions.",
        " <span class=\"arrow %1\">%2%3 с</span>": " <span class=\"arrow %1\">%2%3 s</span>",
        "<div class=\"report-empty\">За этот период данных по темам пока мало.</div>": "<div class=\"report-empty\">Pas encore assez de données par thème sur cette période.</div>",
        "<div class=\"report-empty\">В этот период новых достижений не было.</div>": "<div class=\"report-empty\">Aucune nouvelle réussite sur cette période.</div>",
        "%1%2": "%1%2",
        "<div class=\"menu-empty\">Пока нет учеников.<br>Добавь первого кнопкой ниже.</div>": "<div class=\"menu-empty\">Pas encore d’élèves.<br>Ajoute le premier avec le bouton ci-dessous.</div>",
        " Проверь, занимается ли и доходит ли прогресс.": " Vérifie qu’ils s’entraînent et que leur progression arrive bien.",
        "⚠️ на связи ещё не было ни разу": "⚠️ jamais synchronisé",
        "📄 Без папки": "📄 Sans dossier",
        "Папка ученика": "Dossier de l’élève",
        "Название папки": "Nom du dossier",
        "например: 5 класс": "par exemple : CM2",
        "Пустое поле — убрать из папки.": "Laisse vide pour retirer l’élève du dossier.",
        "Не удалось загрузить статистику ученика.": "Impossible de charger les statistiques de l’élève.",
        "Новый ученик": "Nouvel élève",
        "Логин и пароль нужно будет передать ученику — под ними он войдёт со своего устройства.": "Il faudra donner l’identifiant et le mot de passe à l’élève : ils lui servent à se connecter sur son appareil.",
        "Логин ученика": "Identifiant de l’élève",
        "Добавлять учеников может только репетитор.": "Seul un professeur peut ajouter des élèves.",
        "Не удалось создать ученика.": "Impossible de créer l’élève.",
        "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">Код и пароль ученика — передай их, чтобы он вошёл</div>": "<div class=\"menu-code-line\"></div><div class=\"menu-stat-label\" style=\"margin-top:6px;\">Identifiant et mot de passe de l’élève : transmets-les pour qu’il puisse se connecter</div>",
        "Не удалось создать ученика. Проверь интернет.": "Impossible de créer l’élève. Vérifie ta connexion internet.",
        "Пароль для ученика «%1». Старый перестанет работать сразу.": "Mot de passe pour l’élève « %1 ». L’ancien cesse de fonctionner tout de suite.",
        "Ученик: %1\nНовый пароль: %2\n\nПередай его — старый больше не работает,": "Élève : %1\nNouveau mot de passe : %2\n\nTransmets-le : l’ancien ne fonctionne plus,",
        "\nа устройства, где он уже был введён, попросят войти заново.": "\net les appareils où il avait déjà été saisi demanderont de se reconnecter.",
        "Удалить ученика?": "Supprimer l’élève ?",
        "Ученик «%1» пропадёт насовсем — весь прогресс и сам логин, без возможности восстановить.": "L’élève « %1 » disparaîtra pour de bon : toute la progression et l’identifiant lui-même, sans possibilité de les récupérer.",
        "Не удалось удалить ученика.": "Impossible de supprimer l’élève.",
        "Ученик «%1» удалён.": "L’élève « %1 » a été supprimé.",
        "Выйти на других устройствах?": "Se déconnecter des autres appareils ?",
        "На всех остальных устройствах попросят войти заново — прогресс там останется на месте. Здесь ты продолжишь работать как ни в чём не бывало.": "Tous les autres appareils demanderont de se reconnecter ; la progression y reste intacte. Ici, tu continues comme si de rien n’était.",
        "Выйти везде": "Se déconnecter partout",
        "Не удалось связаться с сервером. Проверь интернет.": "Impossible de joindre le serveur. Vérifie ta connexion internet.",
        "Сначала войди заново — на этом устройстве нет действующего входа.": "Reconnecte-toi d’abord : cet appareil n’a pas de connexion active.",
        "Не удалось закрыть входы. Попробуй ещё раз.": "Impossible de fermer les connexions. Réessaie.",
        "Других входов и не было.": "Il n’y avait pas d’autres connexions.",
        "Это не файл копии: не разобрать.": "Ce n’est pas un fichier de sauvegarde : illisible.",
        "Это не файл копии: нет списка профилей.": "Ce n’est pas un fichier de sauvegarde : il n’y a pas de liste de profils.",
        "Копия другого формата (%1), эта версия читает %2.": "La sauvegarde est dans un autre format (%1) ; cette version lit le format %2.",
        "В копии нет ни одного профиля с данными.": "La sauvegarde ne contient aucun profil avec des données.",
        "Восстановить из копии": "Restaurer depuis une sauvegarde",
        "Вставь сюда содержимое файла копии целиком.": "Colle ici tout le contenu du fichier de sauvegarde.",
        "Копия": "Sauvegarde",
        "Тот самый текст, который выдаёт «Выгрузить прогресс»": "Le texte que donne « Exporter la progression »",
        "Разобрать": "Analyser",
        "Твой профиль": "Ton profil",
        "Ни один профиль из копии не найден: ни твой, ни ученики.": "Aucun profil de la sauvegarde n’a été trouvé : ni le tien, ni ceux des élèves.",
        "%1: сейчас %2 верных → станет %3": "%1 : %2 justes maintenant → deviendra %3",
        "Не найдены и тронуты не будут: %1.": "Introuvables et laissés tels quels : %1.",
        "Заменить прогресс?": "Remplacer la progression ?",
        "Прогресс будет заменён содержимым копии. Отменить это нельзя.": "La progression sera remplacée par le contenu de la sauvegarde. Impossible d’annuler.",
        "Заменить": "Remplacer",
        "Восстанавливаю…": "Restauration…",
        "Восстановлено не всё": "Tout n’a pas été restauré",
        "Получилось: %1. Не получилось: %2.": "Réussis : %1. Échecs : %2.",
        "Проверь интернет и попробуй ещё раз — уже восстановленное повторной попыткой не испортится.": "Vérifie ta connexion internet et réessaie : ce qui est déjà restauré ne sera pas abîmé par une nouvelle tentative.",
        "Восстановлено профилей: %1. Приложение сейчас перезапустится.": "Profils restaurés : %1. L’application va redémarrer.",
        "Собираю данные…": "Collecte des données…",
        "Не получилось": "Ça n’a pas marché",
        "Не удалось собрать копию. Проверь интернет и попробуй ещё раз.": "Impossible de préparer la sauvegarde. Vérifie ta connexion internet et réessaie.",
        " До сервера достучаться не удалось, учеников в копии нет — проверь интернет и сделай копию ещё раз.": " Le serveur est injoignable, la sauvegarde ne contient donc aucun élève : vérifie ta connexion internet et refais la sauvegarde.",
        " Не удалось получить ещё %1 — попробуй позже.": " %1 de plus n’ont pas pu être récupérés : réessaie plus tard.",
        "Резервная копия": "Sauvegarde",
        "Текст выделен — скопируй его сам.": "Le texte est sélectionné : copie-le toi-même.",
        "Скачать файл": "Télécharger le fichier",
        "Скачать не вышло — скопируй текст.": "Le téléchargement n’a pas marché : copie le texte.",
        "сложение": "addition",
        "вычитание": "soustraction",
        "умножение": "multiplication",
        "деление": "division",
        "сокращение дробей": "simplification des fractions",
        "перевод дробей": "conversion des fractions",
        "дробь от числа": "fraction d’un nombre",
        "положительных чисел": "des nombres positifs",
        "отрицательных чисел": "des nombres négatifs",
        "десятичных дробей": "des nombres décimaux",
        "дробей": "des fractions",
        "бронза": "bronze",
        "серебро": "argent",
        "золото": "or",
        "алмаз": "diamant",
        "легенда": "légende",
        "по скорости": "en vitesse",
        "по точности": "en précision",
        "по количеству": "en quantité",
        "%1 пример": "%1 calcul",
        "%1 примеров": "%1 calculs",
        "%1 занятие": "%1 jour d’entraînement",
        "%1 занятий": "%1 jours d’entraînement",
        "Последние %1 неделю занятий не было.": "Aucun entraînement ces %1 dernières semaines.",
        "Последние %1 недель занятий не было.": "Aucun entraînement ces %1 dernières semaines.",
        "; и ещё в %1 теме": "; et dans %1 autre thème",
        "; и ещё в %1 темах": "; et dans %1 autres thèmes",
        "За %1 день": "Sur %1 jour",
        "За %1 дней": "Sur les %1 derniers jours",
        "%1 ученик не выходит на связь больше недели.": "%1 élève sans synchronisation depuis plus d’une semaine.",
        "%1 учеников не выходят на связь больше недели.": "%1 élèves sans synchronisation depuis plus d’une semaine.",
        "⚠️ молчит %1 день": "⚠️ silencieux depuis %1 jour",
        "⚠️ молчит %1 дней": "⚠️ silencieux depuis %1 jours",
        "⏳ не было %1 день": "⏳ absent depuis %1 jour",
        "⏳ не было %1 дней": "⏳ absent depuis %1 jours",
        "%1 ученик": "%1 élève",
        "%1 учеников": "%1 élèves",
        "Закрыт %1 вход.": "%1 connexion fermée.",
        "Закрыто %1 входов.": "%1 connexions fermées.",
        "В копии %1 профиль.": "La sauvegarde contient %1 profil.",
        "В копии %1 профилей.": "La sauvegarde contient %1 profils.",
        "📄 Отчёт": "📄 Rapport",
        "Для родителей": "Pour les parents",
        "Мои ученики": "Mes élèves",
        "Добавить ученика": "Ajouter un élève",
        "Вход на устройствах": "Connexions sur les appareils",
        "Каждый вход с нового устройства или из нового окна живёт 90 дней и остаётся действующим ключом от аккаунта. Если какое-то устройство больше не твоё — закрой на нём вход.": "Chaque connexion depuis un nouvel appareil ou une nouvelle fenêtre dure 90 jours et reste une clé valable du compte. Si un appareil n’est plus à toi, ferme la connexion dessus.",
        "Выйти на других устройствах": "Se déconnecter des autres appareils",
        "Копия прогресса — твоего и всех учеников. Сервер один, и если с ним что-то случится, взять данные будет больше неоткуда. Сохраняй копию хотя бы иногда.": "Une copie de la progression : la tienne et celle de tous tes élèves. Il n’y a qu’un serveur, et s’il lui arrive quelque chose, les données ne seront nulle part ailleurs. Fais une copie de temps en temps.",
        "Выгрузить прогресс": "Exporter la progression",
        "🎓 Пробный экзамен": "🎓 Examen d’essai",
        "🎓 Пробный экзамен на %1★": "🎓 Examen d’essai sur %1★",
        "Или пройди экзамен на %1★ по действию «%2»: %3 примеров по %4 секунд, нужно %5 верных. Сдашь — звезда откроется сразу, вместе со всеми, что ниже.": "Ou passe l’examen %1★ sur %2 : %3 calculs de %4 secondes, il faut %5 bonnes réponses. Réussis-le et l’étoile s’ouvre tout de suite, avec toutes celles d’en dessous.",
        "Пройти экзамен на %1★": "Passer l’examen %1★",
        "%1 — экзамен не сдан, %2": "%1 — examen échoué, %2",
        "Верных: %1 · нужно %2 из %3": "Bonnes réponses : %1 · il en faut %2 sur %3",
        "✓ Верно": "✓ Juste",
        "✗ Неверно. Правильный ответ: %1": "✗ Faux. La bonne réponse : %1",
        "⏱ Время вышло. Правильный ответ: %1": "⏱ Temps écoulé. La bonne réponse : %1",
        "Где были ошибки": "Où étaient les erreurs",
        "%1 · верно: %2 · время вышло": "%1 · juste : %2 · temps écoulé",
        "%1 · верно: %2 · твой ответ: %3": "%1 · juste : %2 · ta réponse : %3",
        "Верных: %1 из %2": "Bonnes réponses : %1 sur %2",
        "🎓 Пробный: %1★ сдана": "🎓 Essai : %1★ réussie",
        "🎓 Пробный: %1★ не сдана": "🎓 Essai : %1★ non réussie",
        "Экзамен на %1★ сдан, но записать результат не вышло. Пройди экзамен ещё раз, когда будет связь.": "L’examen %1★ est réussi, mais l’enregistrement n’a pas marché. Repasse l’examen quand il y aura une connexion.",
        "🔓 %1★ открыта!": "🔓 %1★ est ouverte !",
        "%1 — экзамен сдан. Звёзды до %2★ открыты: проходи их, когда захочешь, ради пазлов и задач.": "%1 — examen réussi. Les étoiles jusqu’à %2★ sont ouvertes : fais-les quand tu veux, pour les puzzles et les défis.",
        "%1, а нужно %2. Потренируйся на %3★ и пересдай завтра.": "%1, et il en faut %2. Entraîne-toi sur %3★ et repasse-le demain.",
        "Комментарий": "Commentaire",
        "Комментарий: имя, обращение, всё личное": "Commentaire : prénom, formule d’adresse, tout ce qui est personnel",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    %1\n                ",
        "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">Смотреть</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"К уроку\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Отчёт родителям\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"Что открыто\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Папка\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Сменить пароль\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Отпустить\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Удалить\">🗑️</button>\n                ": "\n                    <div class=\"list-row-main\">\n                        <div class=\"list-row-name\"></div>\n                        <div class=\"list-row-sub\"></div>\n                    </div>\n                    <button class=\"list-row-btn\" data-act=\"view\">Voir</button>\n                    <button class=\"list-row-btn\" data-act=\"lesson\" title=\"Pour le cours\">🗒️</button>\n                    <button class=\"list-row-btn\" data-act=\"report\" title=\"Rapport pour les parents\">📄</button>\n                    <button class=\"list-row-btn\" data-act=\"access\" title=\"Ce qui est ouvert\">⭐</button>\n                    <button class=\"list-row-btn\" data-act=\"group\" title=\"Dossier\">📁</button>\n                    <button class=\"list-row-btn\" data-act=\"pw\" title=\"Changer le mot de passe\">🔑</button>\n                    <button class=\"list-row-btn\" data-act=\"release\" title=\"Libérer\">🕊️</button>\n                    <button class=\"list-row-btn\" data-act=\"del\" title=\"Supprimer\">🗑️</button>\n                ",
        "Только положительные, сложение и вычитание. Три класса не пересекаются\n                        и в сумме дают всю клетку. «Через сотню» — подмножество, а не четвёртый\n                        класс, поэтому его строка считается отдельно. Клетки, где ответов меньше\n                        двадцати, показаны приглушённо: считать по ним рано.": "Nombres positifs seulement, addition et soustraction. Les trois classes ne se recoupent pas et couvrent ensemble toute la case. « En passant la centaine » est un sous-ensemble, pas une quatrième classe : sa ligne est comptée à part. Les cases avec moins de vingt réponses sont atténuées : trop tôt pour en juger.",
        "✓ Прогресс сохранён": "✓ Progression enregistrée",
        "Сохраняю…": "Enregistrement…",
        "☁️ Нет связи — сохранится позже": "☁️ Pas de connexion — ce sera enregistré plus tard",
        "⚠️ Войди заново — пока прогресс сохраняется только на этом устройстве": "⚠️ Reconnecte-toi — pour l’instant ta progression n’est enregistrée que sur cet appareil",
        "👁 Показать": "👁 Afficher",
        "🙈 Спрятать": "🙈 Masquer",
        "📚 Ученик · репетитор %1": "📚 Élève · professeur %1",
        "Логин скопирован.": "Identifiant copié.",
        "Открыть нескольким": "Ouvrir à plusieurs",
        "Пока нет учеников.": "Pas encore d’élèves.",
        "Кому открыть": "Pour qui",
        "Отметь учеников. Что открыть — на следующем шаге.": "Coche les élèves. Ce qu’il faut ouvrir, c’est à l’étape suivante.",
        "Дальше": "Suivant",
        "Отметь хотя бы одного ученика.": "Coche au moins un élève.",
        "Все ученики · %1": "Tous les élèves · %1",
        "Что открыть": "Quoi ouvrir",
        "Отмеченное откроется %1 ученику и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "Ce que tu coches s’ouvrira pour %1 élève et s’ajoutera à ce qui est déjà ouvert. Ici, on ne peut rien fermer.",
        "Отмеченное откроется %1 ученикам и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "Ce que tu coches s’ouvrira pour %1 élèves et s’ajoutera à ce qui est déjà ouvert. Ici, on ne peut rien fermer.",
        "Открыть": "Ouvrir",
        "%1: ничего не отмечено.": "%1 : rien de coché.",
        "Отметь, что открыть.": "Coche ce qu’il faut ouvrir.",
        "Открываю": "Ouverture",
        "%1 из %2…": "%1 sur %2…",
        "Открыто %1 ученику.": "Ouvert pour %1 élève.",
        "Открыто %1 ученикам.": "Ouvert pour %1 élèves.",
        "У %1 ученика всё это уже было открыто.": "%1 élève avait déjà tout cela d’ouvert.",
        "У %1 учеников всё это уже было открыто.": "%1 élèves avaient déjà tout cela d’ouvert.",
        "Не тронуто, чтобы ничего не закрыть: там звёзды уже открыты в обход золота — %1.": "Laissé tel quel pour ne rien fermer — là, des étoiles sont déjà ouvertes sans l’or : %1.",
        "Уже открыто целиком, звёзды за золото, — в обход золота не добавлено: %1.": "Déjà entièrement ouvert, les étoiles s’obtiennent avec l’or — rien d’ajouté sans l’or : %1.",
        "Поправить можно через ⭐ у ученика.": "Tu peux le corriger avec ⭐ à côté de l’élève.",
        "Не получилось: %1. Можно повторить — уже открытое не задвоится.": "Ça n’a pas marché : %1. Tu peux réessayer — ce qui est déjà ouvert ne sera pas dédoublé.",
        "У меня есть код репетитора": "J’ai un code de mon professeur",
        "Пригласить ученика": "Inviter un élève",
        "%1 минуту": "%1 minute",
        "%1 минут": "%1 minutes",
        "Слишком много неверных попыток. Попробуй через %1.": "Trop d’essais incorrects. Réessaie dans %1.",
        "Неверный код или пароль. Следующая попытка — через %1.": "Identifiant ou mot de passe incorrect. Prochain essai dans %1.",
        "Слишком много неверных кодов. Попробуй через %1.": "Trop de codes incorrects. Réessaie dans %1.",
        "Такого кода нет или он уже не действует. Следующая попытка — через %1.": "Ce code n’existe pas ou n’est plus valable. Prochain essai dans %1.",
        "Такого кода нет или он уже не действует. Проверь буквы или попроси у репетитора новый.": "Ce code n’existe pas ou n’est plus valable. Vérifie les lettres ou demande un nouveau code à ton professeur.",
        "Этот аккаунт уже привязан к репетитору.": "Ce compte est déjà rattaché à un professeur.",
        "Не получилось. Попробуй ещё раз.": "Ça n’a pas marché. Réessaie.",
        "Приглашать учеников может только репетитор.": "Seul un professeur peut inviter des élèves.",
        "Неиспользованных приглашений уже тридцать. Подожди, пока часть из них истечёт.": "Il y a déjà trente invitations non utilisées. Attends que certaines expirent.",
        "Не удалось создать приглашение.": "Impossible de créer l’invitation.",
        "Код приглашения. Действует 7 дней и только один раз. Ученик вводит его у себя: Профиль → «У меня есть код репетитора». Весь его прогресс сохранится.": "Code d’invitation. Valable 7 jours et une seule fois. L’élève le saisit de son côté : Profil → « J’ai un code de mon professeur ». Toute sa progression est conservée.",
        "📋 Скопировать код": "📋 Copier le code",
        "Код скопирован.": "Code copié.",
        "Код приглашения": "Code d’invitation",
        "Код репетитора": "Code du professeur",
        "Введи код, который дал тебе репетитор. Весь твой прогресс сохранится.": "Saisis le code que ton professeur t’a donné. Toute ta progression sera conservée.",
        "Введи код.": "Saisis le code.",
        "Репетитор: %1": "Professeur : %1",
        "Привязать к репетитору?": "Rattacher à un professeur ?",
        "Репетитор будет видеть твой прогресс, открывать новые разделы и сможет сбросить пароль, если ты его забудешь. Весь прогресс сохранится. Отвязать аккаунт может только репетитор.": "Ton professeur verra ta progression, ouvrira de nouvelles sections et pourra réinitialiser ton mot de passe si tu l’oublies. Toute ta progression est conservée. Seul le professeur peut détacher le compte.",
        "Привязать": "Rattacher",
        "Готово! Твой репетитор — %1.": "C’est fait ! Ton professeur est %1.",
        "Готово! Аккаунт привязан к репетитору.": "C’est fait ! Le compte est rattaché à ton professeur.",
        "Отпустить ученика?": "Libérer l’élève ?",
        "«%1» станет самостоятельным аккаунтом. Прогресс и открытые разделы останутся у него, а из твоего списка он пропадёт, и пароль ему ты сбросить уже не сможешь. Вернуть — только новым приглашением.": "« %1 » devient un compte autonome. La progression et les sections ouvertes lui restent, mais il disparaît de ta liste et tu ne pourras plus réinitialiser son mot de passe. Pour le récupérer : une nouvelle invitation.",
        "Отпустить": "Libérer",
        "Не удалось отпустить ученика.": "Impossible de libérer l’élève.",
        "«%1» теперь занимается самостоятельно.": "« %1 » s’entraîne maintenant en autonomie.",
        "Старый пароль не подошёл. Следующая попытка — через %1.": "L’ancien mot de passe ne correspond pas. Prochain essai dans %1.",
        "Неверный пароль — профиль не тронут. Следующая попытка — через %1.": "Mot de passe incorrect — le profil n’a pas été touché. Prochain essai dans %1.",
        "Аккаунт ученика удаляет репетитор.": "C’est le professeur qui supprime le compte d’un élève.",
        "🔁 Повтори ошибки": "🔁 Refais tes erreurs",
        "%1 пример ждёт": "%1 calcul attend",
        "%1 примеров ждут": "%1 calculs attendent",
        "В копилке нет ошибок — повторять нечего.": "La tirelire à erreurs est vide — rien à refaire.",
        "🔁 %1 из %2": "🔁 %1 sur %2",
        "В копилке %1 ошибка": "%1 erreur dans la tirelire",
        "В копилке %1 ошибок": "%1 erreurs dans la tirelire",
        "Реши каждую ошибку верно в": "Réussis chaque erreur sur",
        "2 разных дня": "2 jours différents",
        "— и она уйдёт из копилки.": "— et elle quitte la tirelire.",
        "уйдут сегодня, если решить верно": "partent aujourd'hui si tu les réussis",
        "новые — нужно 2 дня": "nouvelles — il faut 2 jours",
        "сегодня уже засчитаны — повтори завтра": "déjà comptées aujourd'hui — refais-les demain",
        "Показать ошибки ▾": "Voir les erreurs ▾",
        "Скрыть ▴": "Masquer ▴",
        "сегодня уйдёт": "part aujourd'hui",
        "нужно 2 дня": "il faut 2 jours",
        "повтори завтра": "refais demain",
        "Реши верно — и ошибка уйдёт из копилки": "Réussis-le — et l'erreur quitte la tirelire",
        "Первый день: реши верно сегодня, второй — завтра": "Premier jour : réussis-le aujourd'hui, le deuxième — demain",
        "Сегодня эта ошибка уже засчитана — завтра ещё раз": "Cette erreur est déjà comptée aujourd'hui — encore une fois demain",
        "Похож на твою ошибку %1. ": "Proche de ton erreur %1. ",
        "✅ Ушли из копилки": "✅ Sorties de la tirelire",
        "●○ Первый день есть — повтори завтра": "●○ Premier jour fait — refais demain",
        "○○ Снова ошибка — дни считаются заново": "○○ Encore une erreur — les jours repartent de zéro",
        "Каждую ошибку реши верно в 2 разных дня — и она уйдёт из копилки.": "Réussis chaque erreur sur 2 jours différents — et elle quitte la tirelire.",
        "В копилке ошибок": "Dans la tirelire à erreurs",
        "пример ждёт повтора": "calcul à refaire",
        "примеров ждут повтора": "calculs à refaire",
        "Копилка ошибок пуста": "La tirelire à erreurs est vide",
        "все ошибки выучены": "toutes les erreurs sont apprises",
        "📚 Домашнее задание": "📚 Devoirs",
        "домашнее задание": "devoirs",
        "Выполнено!": "Terminé !",
        "без срока": "sans date limite",
        "⏰ срок был %1": "⏰ à rendre le %1",
        "⏰ срок — сегодня": "⏰ pour aujourd'hui",
        "срок — завтра": "pour demain",
        "до %1": "pour le %1",
        "сделано": "fait",
        "к завтра": "pour demain",
        "через 3 дня": "dans 3 jours",
        "через неделю": "dans une semaine",
        "Действие": "Opération",
        "Звезда": "Étoile",
        "Сколько верных ответов": "Combien de bonnes réponses",
        "Срок": "Date limite",
        "или своё число": "ou ton propre nombre",
        "%1 верный ответ": "%1 bonne réponse",
        "%1 верных ответов": "%1 bonnes réponses",
        "Засчитываются верные ответы в этой клетке без подсказок — с той минуты, как задание выдано. Если звезда у ученика закрыта, она откроется.": "Comptent les bonnes réponses dans cette case sans indices, à partir du moment où le devoir est donné. Si l'étoile est verrouillée pour l'élève, elle sera débloquée.",
        "Задано %1 ученику.": "Donné à %1 élève.",
        "Задано %1 ученикам.": "Donné à %1 élèves.",
        "Звезда открыта: %1.": "Étoile débloquée : %1.",
        "Не задано — уже тридцать заданий: %1.": "Non donné — déjà trente devoirs : %1.",
        "Не задано — больше не твои ученики: %1.": "Non donné — ce ne sont plus tes élèves : %1.",
        "Кому задать": "À qui le donner",
        "Отметь учеников или папку целиком. Что задать — на следующем шаге.": "Coche des élèves ou un dossier entier. Quoi donner — à l'étape suivante.",
        "Что задать": "Quoi donner",
        "Задание получит %1 ученик.": "%1 élève le recevra.",
        "Задание получат %1 ученика.": "%1 élèves le recevront.",
        "Задание получат %1 учеников.": "%1 élèves le recevront.",
        "Задать": "Donner",
        "Сколько верных ответов — от 1 до 500.": "Nombre de bonnes réponses — de 1 à 500.",
        "Задавать домашние может только репетитор.": "Seul un tuteur peut donner des devoirs.",
        "Срок не подошёл — выбери другой.": "Cette date limite ne convient pas — choisis-en une autre.",
        "Не удалось задать.": "Impossible de donner le devoir.",
        "Задание выдано": "Devoir donné",
        "✅ выполнено": "✅ terminé",
        "Не удалось загрузить задания.": "Impossible de charger les devoirs.",
        "📚 Домашние задания": "📚 Devoirs",
        "Домашние задания": "Devoirs",
        "Сделанное обновляется, когда ученик выходит на связь.": "La progression se met à jour quand l'élève se connecte.",
        "Пока ничего не задано.": "Rien n'a encore été donné.",
        "➕ Задать": "➕ Donner un devoir",
        "Снять": "Retirer",
        "Снять задание?": "Retirer le devoir ?",
        "«%2» больше не будет у %1 ученика. Решённое останется в его статистике.": "%1 élève n'aura plus « %2 ». Ce qui a été résolu reste dans ses statistiques.",
        "«%2» больше не будет у %1 учеников. Решённое останется в их статистике.": "%1 élèves n'auront plus « %2 ». Ce qui a été résolu reste dans leurs statistiques.",
        "Не удалось снять задание.": "Impossible de retirer le devoir.",
        "%1 — открыто до %2★": "%1 — débloqué jusqu'à %2★",
        "🧭 Кому нужна помощь": "🧭 Qui a besoin d'aide",
        "Смотрю, кто как занимается…": "Je regarde comment chacun travaille…",
        "🧱 Застряли": "🧱 En difficulté",
        "🚀 Готовы к новой звезде": "🚀 Cap sur l'étoile suivante",
        "🎓 Сдали экзамен": "🎓 Examen réussi",
        "⏰ Домашнее просрочено": "⏰ Devoir en retard",
        "✅ Сделали домашнее": "✅ Devoir terminé",
        "%1 — точность %2%, ошибок %3": "%1 — précision %2 %, %3 erreurs",
        ", чаще всего: %1": ", le plus souvent : %1",
        "%1 — золото взято, можно на %2★": "%1 — or obtenu, place à %2★",
        "За неделю никто не застрял и ничего не ждёт — можно заниматься по плану.": "Personne n'a bloqué cette semaine et rien n'attend — on continue comme prévu.",
        "нет решения": "pas de solution",
        "сократить %1": "simplifier %1",
        "%1 от %2": "%1 de %2",
        "%1 = %2, ответ был %3": "%1 = %2, réponse donnée : %3",
        "Подтянуть: %1 — точность %2% за две недели": "À consolider : %1 — précision %2 % sur deux semaines",
        "Продвинуть: %1 — до медали %2 ещё %3": "Avancer : %1 — encore %3 jusqu'à la médaille %2",
        "Новая звезда: %1 — золото взято, на %2★ ответов ещё нет": "Nouvelle étoile : %1 — or obtenu, pas encore de réponses en %2★",
        "🗒️ К уроку: %1": "🗒️ Pour le cours : %1",
        "Занятий не было.": "Pas d'entraînement.",
        "Дней с занятиями: %1 из 7": "Jours d'entraînement : %1 sur 7",
        "Верно %1, ошибок %2 — точность %3%": "%1 justes, %2 erreurs — précision %3 %",
        "Время за игрой: %1": "Temps de jeu : %1",
        "Частые ошибки за две недели": "Erreurs fréquentes sur deux semaines",
        "Ошибок не было.": "Aucune erreur.",
        "Что взять на уроке": "Quoi travailler pendant le cours",
        "Пока мало ответов, чтобы что-то советовать.": "Trop peu de réponses pour conseiller quoi que ce soit.",
        "Не задано.": "Aucun.",
        "Копилка ошибок": "Tirelire à erreurs",
        "Пусто — всё повторено.": "Vide — tout a été revu.",
        "📚 Задать домашнее": "📚 Donner un devoir",
        "%1 пример ждёт повтора": "%1 calcul à refaire",
        "%1 примеров ждут повтора": "%1 calculs à refaire",
        "Друзья": "Amis",
        "Друзья в приложении": "Amis dans l’application",
        "Не удалось узнать.": "Impossible de charger.",
        "Друзей пока нет.": "Pas encore d’amis.",
        "Имя — хотя бы две буквы.": "Le prénom doit avoir au moins deux lettres.",
        "Имя — не длиннее 20 знаков.": "Le prénom ne doit pas dépasser 20 caractères.",
        "В имени — только буквы, цифры, пробел и дефис.": "Dans le prénom : seulement des lettres, des chiffres, des espaces et des tirets.",
        "Слишком много цифр: телефон в имени писать нельзя.": "Trop de chiffres : pas de numéro de téléphone dans le prénom.",
        "Не удалось загрузить друзей. Проверь интернет.": "Impossible de charger tes amis. Vérifie ta connexion internet.",
        "🔄 Попробовать ещё раз": "🔄 Réessayer",
        "Загружаю друзей…": "Chargement des amis…",
        "Друзья видят твои звёзды, медали, серию дней и собранные пазлы. Ошибки и точность не видит никто. Подружиться можно только по коду и только если согласны оба.": "Tes amis voient tes étoiles, tes médailles, ta série de jours et les puzzles terminés. Personne ne voit tes erreurs ni ta précision. On devient amis seulement avec un code, et seulement si les deux sont d’accord.",
        "🤝 Включить друзей": "🤝 Activer les amis",
        "Мой код дружбы": "Mon code ami",
        "📋 Скопировать": "📋 Copier",
        "🔄 Новый код": "🔄 Nouveau code",
        "Покажи код другу — пусть введёт его у себя. Давай код только тем, кого знаешь. Если код попал к чужим, нажми «Новый код» — старый перестанет работать.": "Montre ce code à la personne avec qui tu veux être ami : elle le saisit chez elle. Ne donne ton code qu’aux personnes que tu connais. Si des inconnus l’ont, appuie sur « Nouveau code » : l’ancien ne marchera plus.",
        "Друзья видят тебя как «%1»": "Tes amis te voient sous le nom « %1 »",
        "✏️ Изменить": "✏️ Modifier",
        "➕ Добавить друга": "➕ Ajouter un ami",
        "Хотят дружить": "Veulent être amis",
        "Принять": "Accepter",
        "Отклонить": "Refuser",
        "Ждут ответа": "En attente de réponse",
        "Отменить": "Annuler",
        "Друзья · %1": "Amis · %1",
        "Пока никого. Обменяйтесь кодами — и увидите успехи друг друга.": "Personne pour l’instant. Échangez vos codes pour voir vos progrès mutuels.",
        "📊 Участвовать в сравнении": "📊 Participer à la comparaison",
        "Сравниваем верные ответы за неделю и серию дней. Видят только друзья, которые тоже включили сравнение. Неделя начинается в понедельник.": "On compare les bonnes réponses de la semaine et la série de jours. Seuls les amis qui ont aussi activé la comparaison la voient. La semaine commence le lundi.",
        "Эта неделя": "Cette semaine",
        "Пока никто из друзей не включил сравнение.": "Aucun de tes amis n’a encore activé la comparaison.",
        "%1 (ты)": "%1 (toi)",
        "Имя для друзей": "Nom pour les amis",
        "Так тебя будут видеть друзья. Лучше только имя — без фамилии и телефона.": "C’est ainsi que tes amis te verront. Mieux vaut juste un prénom, sans nom de famille ni téléphone.",
        "Имя": "Prénom",
        "Такое имя не подходит.": "Ce prénom ne convient pas.",
        "Новый код дружбы?": "Nouveau code ami ?",
        "Старый код перестанет работать сразу. Друзья и запросы останутся.": "L’ancien code ne marchera plus, tout de suite. Tes amis et les demandes restent.",
        "Сменить код": "Changer de code",
        "Готово: код новый, старый больше не работает.": "C’est fait : nouveau code, l’ancien ne marche plus.",
        "Такого кода нет. Следующая попытка — через %1.": "Ce code n’existe pas. Prochain essai dans %1.",
        "Такого кода нет. Проверь буквы и цифры.": "Ce code n’existe pas. Vérifie les lettres et les chiffres.",
        "Это твой собственный код.": "C’est ton propre code.",
        "Друзей уже пятьдесят — больше нельзя.": "Tu as déjà cinquante amis : c’est le maximum.",
        "Двадцать запросов уже ждут ответа. Подожди, пока на них ответят.": "Vingt demandes attendent déjà une réponse. Attends qu’on y réponde.",
        "По этому коду сейчас нельзя подружиться — слишком много друзей и запросов.": "Impossible de devenir amis avec ce code pour l’instant : trop d’amis et de demandes.",
        "Добавить друга": "Ajouter un ami",
        "Введи код дружбы, который тебе показал друг.": "Saisis le code ami qu’on t’a montré.",
        "Код дружбы": "Code ami",
        "Позвать": "Envoyer",
        "В коде шесть знаков.": "Le code a six caractères.",
        "Запрос отправлен. Когда %1 примет его, вы станете друзьями.": "Demande envoyée. Quand %1 l’acceptera, vous serez amis.",
        "Готово! %1 теперь в друзьях.": "C’est fait ! %1 fait maintenant partie de tes amis.",
        "Этот запрос уже отправлен и ждёт ответа.": "Cette demande a déjà été envoyée et attend une réponse.",
        "%1 уже в друзьях.": "%1 fait déjà partie de tes amis.",
        "Готово.": "C’est fait.",
        "Этот запрос уже не действует.": "Cette demande n’est plus valable.",
        "🔥 Серия: %1 %2": "🔥 Série : %1 %2",
        "🔥 Серии сейчас нет": "🔥 Pas de série en ce moment",
        "⭐ Звёзд взято: %1": "⭐ Étoiles obtenues : %1",
        "Медали: %1": "Médailles : %1",
        "Медалей пока нет.": "Pas encore de médailles.",
        "💎 Задач за мастерство: %1": "💎 Défis de maîtrise : %1",
        "🏆 Коллекция: %1 из %2": "🏆 Collection : %1 sur %2",
        "Пазлов пока нет.": "Pas encore de puzzles.",
        "Удалить из друзей": "Retirer des amis",
        "Удалить из друзей?": "Retirer des amis ?",
        "«%1» пропадёт из твоего списка, а ты — из списка друга. Сообщения об этом никто не получит.": "« %1 » disparaîtra de ta liste, et toi de la sienne. Personne ne reçoit de message à ce sujet.",
        "В имени нужна хотя бы одна буква.": "Le prénom doit contenir au moins une lettre."
    },
    challenges: {
        "integer+:add:1": {
            "diamond": {
                "task": "On a déplacé une pomme du premier panier vers le second — et maintenant les deux en ont autant. Combien le premier en avait-il de plus ?",
                "answer": "Deux",
                "why": "La pomme a quitté un panier et rejoint l’autre, donc l’écart s’est refermé de deux d’un coup : 5 et 3 sont devenus 4 et 4."
            },
            "legend": {
                "task": "Pense à un nombre. Ajoute 5, puis encore 5, puis retire 10. Qu’obtiens-tu ?",
                "answer": "Le nombre choisi",
                "why": "Tu as ajouté 10 et retiré 10 — l’addition et la soustraction se sont annulées, et le nombre est revenu."
            }
        },
        "integer+:add:2": {
            "diamond": {
                "task": "La somme de deux nombres est 20, et l’un dépasse l’autre de 4. Quels sont ces nombres ?",
                "answer": "12 et 8",
                "why": "Retire l’écart : il reste 16, soit deux moitiés égales de 8. Rends l’écart au plus grand : 8 + 4 = 12."
            },
            "legend": {
                "task": "Comment additionner vite 68 + 27 ?",
                "answer": "95",
                "why": "Emprunte deux au second nombre : 68 + 2 = 70, il reste 25 à ajouter. Les nombres ronds sont plus faciles — ne perds pas les deux qui ont déménagé."
            }
        },
        "integer+:add:3": {
            "diamond": {
                "task": "Un immeuble a cinq étages, avec une volée d’escalier entre deux étages voisins. Combien de volées du premier au cinquième ?",
                "answer": "Quatre",
                "why": "Il y a toujours une volée de moins que d’étages : ce qu’on compte, ce sont les intervalles, pas les étages."
            },
            "legend": {
                "task": "Trois nombres qui se suivent ont pour somme 33. Lesquels sont-ils ?",
                "answer": "10, 11 et 12",
                "why": "Le nombre du milieu vaut le tiers de la somme : 33 ÷ 3 = 11. Les voisins l’encadrent, et leur surplus compense leur manque."
            }
        },
        "integer+:add:4": {
            "diamond": {
                "task": "Comment connaître le dernier chiffre de 37 + 48 sans tout calculer ?",
                "answer": "Ajouter 7 et 8",
                "why": "Seules les unités fixent le dernier chiffre : 7 + 8 = 15, donc la réponse se termine par cinq. Les dizaines n’y changent rien du tout."
            },
            "legend": {
                "task": "Combien de chiffres faut-il pour numéroter un livre de 1 à 20 ?",
                "answer": "31",
                "why": "De 1 à 9, neuf pages et neuf chiffres. De 10 à 20, onze pages, et chacune prend déjà deux chiffres — encore 22. En tout 9 + 22 = 31. Vingt pages, mais plus de chiffres : celles à deux chiffres en prennent deux chacune."
            }
        },
        "integer+:add:5": {
            "diamond": {
                "task": "Additionne tous les nombres de 1 à 100. Combien cela fait-il ?",
                "answer": "5050",
                "why": "Les paires prises aux extrémités donnent toujours la même chose : 1 + 100 = 101, 2 + 99 = 101. Cinquante paires, donc 50 × 101 = 5050."
            },
            "legend": {
                "task": "Quatre personnes sont dans une pièce et chacune a serré la main de chacune, une seule fois. Combien de poignées de main ?",
                "answer": "Six",
                "why": "La première en serre trois, la deuxième les deux qui restent, la troisième la dernière : 3 + 2 + 1 = 6. On compte des paires, pas des personnes."
            }
        },
        "integer+:sub:1": {
            "diamond": {
                "task": "Il y avait 10 bonbons dans un bol. On en a mangé quelques-uns, il en restait 4. Puis on en a rajouté, et il y en avait de nouveau 10. Combien en a-t-on rajouté ?",
                "answer": "Six",
                "why": "Exactement autant qu’on en a mangé : pour revenir au nombre de départ, il faut rendre ce qu’on a enlevé."
            },
            "legend": {
                "task": "On a retiré 3 à un nombre, puis encore 3 — il reste 4. Quel était ce nombre au départ ?",
                "answer": "10",
                "why": "Remonte en arrière : il reste 4, rends les deux 3 — 4 + 3 + 3 = 10. En marche arrière, la soustraction devient une addition."
            }
        },
        "integer+:sub:2": {
            "diamond": {
                "task": "Le frère a 10 ans, la sœur 6. Dans 5 ans, de combien d’années le frère sera-t-il plus âgé ?",
                "answer": "De quatre",
                "why": "Un écart d’âge ne change jamais : tous les deux ont pris cinq ans, et l’écart est resté le même."
            },
            "legend": {
                "task": "Comment calculer vite 63 − 29 ?",
                "answer": "34",
                "why": "Enlève 30, c’est facile : 63 − 30 = 33. On a enlevé un de trop, il faut donc le rendre : 33 + 1 = 34."
            }
        },
        "integer+:sub:3": {
            "diamond": {
                "task": "On a diminué un nombre de 10, puis encore de 20 — il reste 30. Quel était-il ?",
                "answer": "60",
                "why": "En tout on a retiré 30, donc c’était 30 + 30 = 60. Deux soustractions de suite se regroupent en une seule."
            },
            "legend": {
                "task": "Combien font 100 − (40 − 10) ?",
                "answer": "70",
                "why": "D’abord la parenthèse : 40 − 10 = 30, puis 100 − 30 = 70. Enlève les parenthèses sans réfléchir et tu obtiens 50 — soustraire une parenthèse, c’est soustraire tout ce qu’elle contient."
            }
        },
        "integer+:sub:4": {
            "diamond": {
                "task": "On a retiré 1 à 100, puis 2 au résultat, puis 3, puis 4. Que reste-t-il ?",
                "answer": "90",
                "why": "Retirer l’un après l’autre revient à retirer la somme : 1 + 2 + 3 + 4 = 10, et 100 − 10 = 90."
            },
            "legend": {
                "task": "Un bus transportait 20 personnes. À un arrêt, 8 sont descendues et 5 montées. Au suivant, 4 descendues et 6 montées. Combien y a-t-il eu d’arrêts ?",
                "answer": "Deux",
                "why": "À force de compter les gens, on oublie ce qui était demandé. Tous ces huit, cinq, quatre et six n’ont rien à voir avec la réponse — il y a exactement autant d’arrêts qu’on en a nommés. Mieux vaut lire la question avant de se mettre à compter."
            }
        },
        "integer+:sub:5": {
            "diamond": {
                "task": "Comment calculer vite 1000 − 387 de tête ?",
                "answer": "613",
                "why": "Soustrais par morceaux : 1000 − 300 = 700, puis − 80 = 620, puis − 7 = 613. Un rang à la fois, c’est plus simple que tout d’un coup."
            },
            "legend": {
                "task": "Combien font 100 − 99 + 98 − 97 + 96 − 95 + … + 2 − 1 ?",
                "answer": "50",
                "why": "Découpe en paires : 100 − 99 = 1, 98 − 97 = 1, et ainsi de suite. Il y a exactement cinquante paires, chacune donnant un."
            }
        },
        "integer+:mul:1": {
            "diamond": {
                "task": "Combien de pattes ont en tout trois chats et deux oiseaux ?",
                "answer": "16",
                "why": "Les chats en ont quatre : 3 × 4 = 12. Les oiseaux en ont deux : 2 × 2 = 4. En tout 16 — il faut compter à part, les animaux n’ont pas le même nombre de pattes."
            },
            "legend": {
                "task": "On a plié une feuille en deux, trois fois de suite. Combien de couches obtient-on ?",
                "answer": "Huit",
                "why": "Un pli — deux couches. Un deuxième — quatre. Un troisième — huit. À chaque fois, on n’ajoute pas deux, on double ce qu’on a déjà."
            }
        },
        "integer+:mul:2": {
            "diamond": {
                "task": "Combien font 2 × 17 × 5 ?",
                "answer": "170",
                "why": "Réordonne les nombres : 2 × 5 = 10, il reste 10 × 17. Chercher une paire commode vaut mieux que calculer dans l’ordre."
            },
            "legend": {
                "task": "Combien font 5 × 4 × 2 × 0 × 3 ?",
                "answer": "Zéro",
                "why": "Un seul zéro dans la chaîne annule tout, quel que soit le nombre de grands nombres à côté."
            }
        },
        "integer+:mul:3": {
            "diamond": {
                "task": "Cinq personnes ont chacune deux poches, et chaque poche contient trois pièces. Combien de pièces en tout ?",
                "answer": "30",
                "why": "Les poches font 5 × 2 = 10, trois dans chacune : 10 × 3 = 30. Trois nombres se multiplient dans l’ordre qu’on veut."
            },
            "legend": {
                "task": "Qu’est-ce qui est plus grand : 18 × 8 ou 9 × 16 ?",
                "answer": "Égaux",
                "why": "Les deux font 144. Le premier nombre a été divisé par deux, le second multiplié par deux — ils se sont annulés. Deux fois moins par deux fois plus donne toujours la même chose."
            }
        },
        "integer+:mul:4": {
            "diamond": {
                "task": "Combien font 25 × 4 ? Et 25 × 8 ?",
                "answer": "100 et 200",
                "why": "Quatre fois 25, c’est exactement cent. Huit fois, c’est le double, 200. La paire 25 et 4 mérite d’être retenue : ensemble ils donnent 100."
            },
            "legend": {
                "task": "Comment multiplier vite 18 par 5, sans poser l’opération ?",
                "answer": "90",
                "why": "Multiplie par 10 puis coupe en deux : 18 × 10 = 180, la moitié fait 90. Multiplier par 5 passe toujours mieux par la dizaine."
            }
        },
        "integer+:mul:5": {
            "diamond": {
                "task": "Comment multiplier 99 par 7 de tête ?",
                "answer": "693",
                "why": "Prends 99 comme cent moins un : 100 × 7 = 700. Mais on a pris un sept de trop — retire ce sept en trop : 700 − 7 = 693."
            },
            "legend": {
                "task": "Combien de zéros y aura-t-il à la fin de 2 × 5 × 4 × 5 × 6 ?",
                "answer": "Deux",
                "why": "Les zéros de la fin viennent des paires : 2 × 5 = 10 — premier zéro, 4 × 5 = 20 — deuxième. Vérification : 2 × 5 × 4 × 5 × 6 = 1200."
            }
        },
        "integer+:div:1": {
            "diamond": {
                "task": "On a coupé une corde en quatre morceaux. Combien de coupes a-t-on faites ?",
                "answer": "Trois",
                "why": "Il y a toujours une coupe de moins que de morceaux : le dernier morceau se détache avec la même coupe que l’avant-dernier."
            },
            "legend": {
                "task": "Qu’est-ce qui est plus grand : 100 ÷ 4 ou 100 ÷ 5 ?",
                "answer": "100 ÷ 4",
                "why": "Partage cent bonbons entre quatre — 25 chacun. Appelle un cinquième, et chacun en reçoit moins, 20 bonbons. Autant de bonbons, plus de monde : plus le diviseur est grand, moins chacun reçoit."
            }
        },
        "integer+:div:2": {
            "diamond": {
                "task": "Douze bonbons ont été partagés également entre des enfants, chacun en a reçu trois. Combien y avait-il d’enfants ?",
                "answer": "Quatre",
                "why": "La division répond à cette question : combien de fois trois tient dans douze ? Quatre — donc il y avait quatre enfants."
            },
            "legend": {
                "task": "La moitié d’un nombre vaut 8. Combien vaut son quart ?",
                "answer": "Quatre",
                "why": "Le nombre lui-même est 16, mais inutile de le chercher : un quart, c’est la moitié de la moitié, donc 8 ÷ 2 = 4."
            }
        },
        "integer+:div:3": {
            "diamond": {
                "task": "Il y a 20 pommes dans un panier. On en donne la moitié, puis la moitié du reste. Combien de pommes reste-t-il ?",
                "answer": "Cinq",
                "why": "Après le premier don il en restait 10, après le second la moitié de dix. Chaque fois, la moitié se prend sur ce qui reste."
            },
            "legend": {
                "task": "Six chats mangent six poissons en six minutes. En combien de minutes six chats mangeront-ils douze poissons ?",
                "answer": "En douze",
                "why": "Six chats et six poissons — chacun en a donc eu un, et il le mange en six minutes. Donne à chacun un deuxième poisson : il y passera six minutes de plus. Il pourrait y avoir cent chats — tant que chacun a son poisson, on compte le temps sur un seul chat."
            }
        },
        "integer+:div:4": {
            "diamond": {
                "task": "420 ÷ 70 = 6. Et combien font 42 ÷ 7 ?",
                "answer": "Six aussi",
                "why": "Les deux nombres ont été réduits dix fois — et cela n’a rien changé au nombre de fois où sept tient dans quarante-deux. Avec des nombres ronds, on barre un zéro de chaque côté et on calcule les petits."
            },
            "legend": {
                "task": "On a divisé un nombre par 5 et obtenu 5. Que donne le même nombre divisé par 25 ?",
                "answer": "Un",
                "why": "Si diviser par 5 a donné 5, le nombre lui-même vaut 25. Et 25 divisé par 25 tient une fois — donc un."
            }
        },
        "integer+:div:5": {
            "diamond": {
                "task": "Des bonbons ont été partagés également entre des enfants, 8 chacun. On en apporte deux fois plus, avec les mêmes enfants. Combien chacun en a-t-il maintenant ?",
                "answer": "16 chacun",
                "why": "Autant d’enfants, deux fois plus de bonbons — donc chacun en reçoit deux fois plus : 16 chacun."
            },
            "legend": {
                "task": "Comment diviser vite 300 par 25 ?",
                "answer": "Douze",
                "why": "25 tient quatre fois dans cent. Dans trois cents — trois fois plus : 4 × 3 = 12."
            }
        },
        "integer-:add:1": {
            "diamond": {
                "task": "Un ascenseur est monté de 5 étages depuis l’étage −3, puis descendu de 4. À quel étage est-il ?",
                "answer": "À l’étage −2",
                "why": "On monte étage par étage : −3 → −2 → −1 → 0 → 1 → 2. Cinq pas, et l’ascenseur est au deuxième. Maintenant on descend, un par un : 2 → 1 → 0 → −1 → −2. Quatre pas, et le voilà de nouveau sous terre. On a traversé zéro deux fois sans jamais s’arrêter : c’est un étage comme les autres."
            },
            "legend": {
                "task": "Un coup dans un jeu a retiré 6 points, et il reste −2 points. Combien y avait-il de points avant le coup ?",
                "answer": "4 points",
                "why": "Revenir en arrière, c’est monter : −2 → −1 → 0 → 1 → 2 → 3 → 4. Six pas, et nous voilà au départ. Pour retrouver le début, on fait le pas dans l’autre sens."
            }
        },
        "integer-:add:2": {
            "diamond": {
                "task": "Il faisait 8 degrés, et dans la nuit il a fait 15 degrés de moins. Que montre le thermomètre au matin ?",
                "answer": "−7 degrés",
                "why": "Huit degrés plus bas, c’est zéro, et il en reste sept à descendre. Zéro n’est pas un mur : le compte le traverse et continue, mais du côté du moins. D’où −7, que l’on dit aussi « sept degrés de gel »."
            },
            "legend": {
                "task": "Un compte est à −8 euros. Combien faut-il déposer pour arriver à 8 euros ?",
                "answer": "16 euros",
                "why": "Huit ne suffit pas — cela ne fait qu’effacer la dette, et le compte tombe à zéro. On paie deux fois : huit euros pour effacer la dette, puis huit de plus pour mettre de côté. Seize en tout."
            }
        },
        "integer-:add:3": {
            "diamond": {
                "task": "Un engin était sous l’eau à 11 mètres de profondeur et est remonté de 10 mètres. A-t-il fait surface ?",
                "answer": "Non, il manque un mètre",
                "why": "Onze mètres de profondeur, c’est la marque −11. On remonte de dix, et cela donne −1 : un mètre avant la surface. La réponse est minuscule parce que les nombres sont presque égaux. Et il est resté sous l’eau parce que onze est plus grand que dix."
            },
            "legend": {
                "task": "Un thermomètre indique −30 degrés et se réchauffe de 7 degrés chaque heure. Indiquera-t-il un jour exactement zéro ?",
                "answer": "Non, il saute par-dessus",
                "why": "Au bout d’une heure −23, puis −16, puis −9, puis −2 — et ensuite directement +5. Il manquait deux degrés pour atteindre zéro, et le pas vaut toujours sept. On tombe pile sur zéro seulement si la distance se divise par le pas, et trente ne se divise pas par sept."
            }
        },
        "integer-:add:4": {
            "diamond": {
                "task": "Comment écrire 24 + (−19) plus court, sans parenthèses ?",
                "answer": "24 − 19",
                "why": "Ajouter −19, c’est descendre de dix-neuf. Et descendre de dix-neuf, c’est exactement soustraire dix-neuf. Un plus et un moins côte à côte se replient toujours en un seul moins."
            },
            "legend": {
                "task": "Qu’est-ce qu’on peut ajouter à n’importe quel nombre sans le changer ?",
                "answer": "Zéro",
                "why": "Ajouter zéro, c’est ne pas bouger du tout. Tout autre nombre entraîne forcément à droite ou à gauche, et retrouver le nombre de départ devient impossible. Zéro est le seul à savoir faire cela."
            }
        },
        "integer-:add:5": {
            "diamond": {
                "task": "−97 + 95 et −95 + 97. Laquelle des deux tombe sous zéro ?",
                "answer": "La première",
                "why": "Dans la première, le plus grand nombre est 97, et c’est lui qui porte le moins. La réponse porte donc le moins aussi : −2. Dans la seconde, le plus grand est aussi 97, mais sans le moins, et la réponse vaut 2. Regarde lequel des deux nombres porte le moins : si c’est le plus grand, la réponse descend."
            },
            "legend": {
                "task": "Dans un jeu, on part de zéro. Chaque coup retire 7 points ou en donne 3. En combien de coups le score revient-il à zéro ?",
                "answer": "En 10 coups",
                "why": "Ce qui a été retiré doit égaler ce qui a été donné. Les sept et les trois s’égalisent pour la première fois à vingt et un : 7 × 3 = 21 et 3 × 7 = 21. Cela fait trois coups vers le bas et sept vers le haut, dix en tout. Moins, c’est impossible."
            }
        },
        "integer-:sub:1": {
            "diamond": {
                "task": "Anna est à −4 euros et Boris à 4 euros. Chacun dépense 6 euros. De combien leurs comptes diffèrent-ils maintenant ?",
                "answer": "De 8 euros",
                "why": "Anna est à −10 euros, Boris à −2. L’écart était de huit euros et il l’est resté. Tous deux sont descendus du même nombre de pas, et cela ne change pas la distance entre eux."
            },
            "legend": {
                "task": "Kostia a 6 ans de plus qu’Olia. De combien d’années Olia est-elle plus âgée que Kostia ?",
                "answer": "De −6 ans",
                "why": "Olia n’est pas plus âgée — elle est plus jeune de six ans. Pour répondre quand même à « de combien plus âgée », on met un moins devant le six. On échange qui est comparé à qui, et le signe se retourne."
            }
        },
        "integer-:sub:2": {
            "diamond": {
                "task": "Une mouette vole à 5 mètres, et un plongeur est 13 mètres plus bas qu’elle. Où est le plongeur ?",
                "answer": "−8 mètres",
                "why": "Cinq mètres plus bas que la mouette, c’est la surface de l’eau, et il reste huit mètres à descendre. Zéro n’est ici ni le fond ni un mur : en dessous, on compte les mêmes mètres, avec un moins."
            },
            "legend": {
                "task": "Le matin le thermomètre indiquait −5 degrés, le soir −12 degrés. Fait-il plus chaud ou plus froid ?",
                "answer": "Plus froid de 7 degrés",
                "why": "On a envie de dire « plus chaud » : douze dépasse bien cinq. Mais sur un thermomètre, plus le nombre est bas, plus il fait froid. De −5 à −12, il y a sept pas vers le bas — il a donc fait sept degrés de moins."
            }
        },
        "integer-:sub:3": {
            "diamond": {
                "task": "Petia avait −6 points. Il en a gagné 14, puis perdu 20. Combien en a-t-il maintenant ?",
                "answer": "−12 points",
                "why": "D’abord 14 vers le haut : six pas jusqu’à zéro et huit de plus au-dessus — cela fait 8. Puis 20 vers le bas : huit pas jusqu’à zéro et douze de plus en dessous — cela fait −12. Zéro a été franchi deux fois, et chaque fois le score a simplement continué."
            },
            "legend": {
                "task": "Un mineur était à la marque −13 mètres et est descendu de 14 mètres de plus. À quelle marque est-il maintenant ?",
                "answer": "−27 mètres",
                "why": "Les deux fois on descend, donc les mètres s’additionnent : 13 et 14 font 27, tous sous terre. Zéro n’y est pour rien — il n’a jamais été franchi, donc le signe reste et seul le nombre grandit."
            }
        },
        "integer-:sub:4": {
            "diamond": {
                "task": "De combien 20 − (−5) diffère-t-il de 20 − 5 ?",
                "answer": "De 10",
                "why": "Le premier donne 25, le second 15. On croirait qu’ils doivent différer de cinq, mais le moins devant la parenthèse retourne le signe : le cinq n’est pas retiré mais ajouté, et l’écart devient deux fois plus grand."
            },
            "legend": {
                "task": "Les écritures −8 − (−3) et −8 + 3 donnent toujours la même réponse. Pourquoi ?",
                "answer": "Deux moins font un plus",
                "why": "Effacer une dette, c’est devenir plus riche exactement de cette dette. Le moins de l’opération et le moins du nombre s’annulent, et il ne reste que l’addition. Les deux donnent −5."
            }
        },
        "integer-:sub:5": {
            "diamond": {
                "task": "Sans calculer précisément : −94 − (−86) donne-t-il environ −180 ou environ −8 ?",
                "answer": "Environ −8",
                "why": "Deux moins côte à côte se replient en un plus, ce qui donne −94 + 86. Les nombres sont presque égaux et s’annulent presque, d’où une réponse minuscule. Environ −180 arriverait s’ils s’additionnaient, mais ici ils se retranchent."
            },
            "legend": {
                "task": "Trois comptes contiennent −71, −30 et 62 euros. Quel est le plus grand écart entre deux d’entre eux ?",
                "answer": "133 euros",
                "why": "Les plus éloignés l’un de l’autre sont le plus riche et le plus endetté : de −71 à 62, il y a exactement 133 euros. La plus grosse dette se révèle la plus utile — la retrancher revient à ajouter."
            }
        },
        "integer-:mul:1": {
            "diamond": {
                "task": "Il fait 5 degrés de moins chaque heure. Il fait exactement zéro maintenant. Que montrera le thermomètre dans 4 heures ?",
                "answer": "−20 degrés",
                "why": "Cinq degrés vers le bas, pris quatre fois, c’est précisément ce que veut dire multiplier : 5 × 4 = 20, et les vingt passent sous zéro. Quand la même chose se répète, la direction reste et la taille grandit."
            },
            "legend": {
                "task": "Un jeu a un bouton qui transforme le score en son opposé — il le multiplie par −1. Le compte affiche une dette de 500 points. Que se passe-t-il après l’appui ?",
                "answer": "500 points",
                "why": "−1 a deux parties, et chacune fait son travail. Le un laisse le nombre tel quel : cinq cents reste cinq cents. Et le moins le fait passer de l’autre côté de zéro — la dette devient une réserve."
            }
        },
        "integer-:mul:2": {
            "diamond": {
                "task": "−4 × 8 donne un moins. Que suffit-il de changer pour obtenir un plus ?",
                "answer": "N’importe quel signe",
                "why": "Il y a un seul moins, donc la réponse en porte un aussi. Il suffit de l’enlever ou d’en ajouter un second — cela donne zéro moins ou deux, et les deux cas donnent un plus. Ce qui compte, c’est combien, pas où."
            },
            "legend": {
                "task": "Un ascenseur descend de 3 étages à la fois. Où arrive-t-il après 4 descentes depuis l’étage 6 ?",
                "answer": "À l’étage −6",
                "why": "Quatre descentes de trois étages font 3 × 4 = 12 étages vers le bas. Du sixième, douze plus bas : six jusqu’au sol et six encore en dessous. Le zéro entre les deux n’est pas un arrêt, c’est un étage comme les autres."
            }
        },
        "integer-:mul:3": {
            "diamond": {
                "task": "Un nombre a été multiplié par lui-même. Le résultat peut-il tomber sous zéro ?",
                "answer": "Non, mêmes signes",
                "why": "Les nombres sont ici identiques, donc leurs signes aussi : soit deux plus, soit deux moins. Cela fait zéro moins ou deux, et un nombre pair de moins donne toujours un plus."
            },
            "legend": {
                "task": "−7 × 8 = −56. Que valent 7 × (−8) et −7 × (−8) ?",
                "answer": "−56 et 56",
                "why": "Les trois écritures calculent la même chose — sept fois huit. Il n’y a rien à recalculer, il reste à regarder les moins : un donne −56, deux donnent 56. La table s’apprend une fois, le signe s’ajoute à part."
            }
        },
        "integer-:mul:4": {
            "diamond": {
                "task": "3 × 9 = 27. Que vaut −3 × 90 ?",
                "answer": "−270",
                "why": "Quatre-vingt-dix, c’est neuf avec un zéro à la fin, donc la réponse aura aussi un zéro à la fin : 270. Il n’y a qu’un seul moins, donc la réponse porte un moins. Calculer et poser le signe sont deux travaux séparés, et ils ne se gênent pas."
            },
            "legend": {
                "task": "Un plongeur descend de 6 mètres chaque minute et se trouve à la marque −42 mètres. À quelle marque était-il il y a 3 minutes ?",
                "answer": "−24 mètres",
                "why": "En trois minutes il a parcouru 3 × 6 = 18 mètres vers le bas. Il était donc dix-huit mètres plus haut : −42 + 18 = −24. Regarde ce qui en sort : un pas en arrière dans le temps sur un chemin descendant fait remonter. Voilà le moins par moins."
            }
        },
        "integer-:mul:5": {
            "diamond": {
                "task": "On a multiplié trois nombres et le résultat est sous zéro. Combien d’entre eux étaient sous zéro ?",
                "answer": "Un ou trois",
                "why": "Chaque moins retourne la réponse, donc seule compte la parité de leur nombre. Un compte impair laisse le moins, un compte pair l’enlève. Parmi trois, les comptes impairs sont un et trois."
            },
            "legend": {
                "task": "Trois nombres différents, tous sous zéro, ont été multipliés et donnent −8. Lesquels sont-ce ?",
                "answer": "−1, −2 et −4",
                "why": "Trois moins donnent un moins, le signe est donc correct, et il ne reste qu’à découper huit en trois morceaux différents. Un seul ensemble convient : un, deux et quatre. Les deux se répéteraient, et huit exigerait le un deux fois."
            }
        },
        "integer-:div:1": {
            "diamond": {
                "task": "En 4 heures il a fait 20 degrés de moins, autant chaque heure. De combien le thermomètre changeait-il par heure ?",
                "answer": "De −5 degrés",
                "why": "Vingt degrés vers le bas ont été partagés en quatre parts égales : 20 ÷ 4 = 5, et chaque part descend. Diviser découpe la taille, tandis que la direction de chaque morceau reste celle du tout."
            },
            "legend": {
                "task": "Quelle différence y a-t-il entre −35 ÷ 1 et −35 ÷ 0 ?",
                "answer": "La seconde n’en a pas",
                "why": "Diviser par un laisse le nombre tel quel : −35. Diviser par zéro demande un nombre qui, multiplié par zéro, donnerait −35, et il n’en existe pas — zéro fois n’importe quoi fait zéro."
            }
        },
        "integer-:div:2": {
            "diamond": {
                "task": "−21 ÷ 7 tombe juste. Et 7 ÷ (−21) ?",
                "answer": "Ne tombe pas juste",
                "why": "Vingt et un se divise par sept, mais sept ne se divise pas par vingt et un. En division on n’échange pas les nombres : le signe est le même pour les deux, mais une seule tombe juste."
            },
            "legend": {
                "task": "Quel nombre faut-il diviser par −6 pour obtenir −6 ?",
                "answer": "36",
                "why": "On a envie de dire « trente-six avec un moins », mais deux moins donneraient un plus. Il faut exactement un moins, et le six l’a déjà, donc le premier nombre reste sans."
            }
        },
        "integer-:div:3": {
            "diamond": {
                "task": "−56 ÷ 8 = −7. Que vaut −56 ÷ (−7) ?",
                "answer": "8",
                "why": "Le sept et le huit ont simplement échangé leurs rôles — c’est le même trio de nombres. La réponse devient huit, et les deux moins donnent un plus, elle reste donc sans signe."
            },
            "legend": {
                "task": "Une dette de 48 euros a été partagée à parts égales entre 6 personnes. Qu’est devenu le compte de chacun ?",
                "answer": "−8 euros",
                "why": "Ce qu’on partage est une dette et non de l’argent, donc chacun reçoit une dette : −48 ÷ 6 = −8. Le signe passe entier dans la réponse — six personnes ne retournent rien, elles ne font que découper."
            }
        },
        "integer-:div:4": {
            "diamond": {
                "task": "−320 a été divisé par un nombre et a donné −80. Par quoi a-t-on divisé ?",
                "answer": "Par 4",
                "why": "Le moins est déjà sur le premier nombre et il est resté dans la réponse — le second n’a donc rien retourné et n’avait pas de moins. S’il avait été −4, deux moins donneraient un plus et la réponse serait 80."
            },
            "legend": {
                "task": "Un câble descend dans l’eau, avec des repères tous les 7 mètres. Quel repère est le plus proche du repère −50 mètres ?",
                "answer": "−49 mètres",
                "why": "Les repères sont à −7, −14 et ainsi de suite, du même pas. Quarante-neuf est le dernier avant cinquante, et le suivant, −56, s’en éloigne à nouveau. Sous zéro, les multiples se suivent comme au-dessus."
            }
        },
        "integer-:div:5": {
            "diamond": {
                "task": "Dans 540 ÷ (−30) on a obtenu −18. Comment vérifier cette réponse en une seule opération ?",
                "answer": "Multiplier par −30",
                "why": "Diviser et multiplier s’annulent, donc la réponse multipliée par le diviseur doit redonner le nombre de départ. Les deux moins s’effacent et 540 apparaît — cela concorde. Un tel contrôle attrape aussi bien une erreur de signe qu’une erreur de calcul."
            },
            "legend": {
                "task": "Une dette de 960 euros est partagée entre des personnes. Elles sont plus d’une et moins de dix. Quelle est la plus grosse dette que l’une puisse recevoir ?",
                "answer": "−480 euros",
                "why": "Moins il y a de personnes, plus chacune reçoit, et le minimum est deux. Une dette reste une dette : 960 à deux, cela fait 480 de moins chacun. Une seule personne a été exclue — elle reprendrait simplement toute la dette."
            }
        },
        "decimal+:add:1": {
            "diamond": {
                "task": "Combien font 0,5 + 0,5 ?",
                "answer": "1",
                "why": "Cinq dixièmes et encore cinq dixièmes font dix dixièmes, c’est-à-dire une unité. La réponse « 0,10 » est un piège fréquent : on l’obtient en additionnant les chiffres après la virgule comme des nombres à part."
            },
            "legend": {
                "task": "La feuille est à 1 mètre. Un escargot a rampé 0,3 mètre, s’est reposé, puis a encore rampé 0,4 mètre. Quelle distance lui reste-t-il ?",
                "answer": "0,3 mètre",
                "why": "0,3 + 0,4 = 0,7 — sept dixièmes de mètre. Pour faire un mètre entier, il manque trois dixièmes : 0,7 + 0,3 = 1. Il reste exactement la distance que l’escargot a parcourue la première fois."
            }
        },
        "decimal+:add:2": {
            "diamond": {
                "task": "On a augmenté le nombre 1,9 de 0,1, puis encore de 0,1. Combien obtient-on ?",
                "answer": "2,1",
                "why": "1,9 + 0,1 = 2 : neuf dixièmes et un dixième font une unité. Encore un dixième, et on obtient 2,1. La réponse « 1,11 » est un piège : on l’obtient en comptant 9 + 1 = 10 juste après la virgule."
            },
            "legend": {
                "task": "Trois juges ont donné à une gymnaste 9,6 ; 9,8 et 9,6 points. Combien de points en tout ?",
                "answer": "29 points",
                "why": "Pour atteindre 10, il manque à chaque note 0,4 ; 0,2 et 0,4 — exactement 1 en tout. Le total vaut donc un de moins que 10 + 10 + 10 : 30 − 1 = 29. Compter ce qui manque jusqu’au nombre rond va plus vite que tout additionner à la suite."
            }
        },
        "decimal+:add:3": {
            "diamond": {
                "task": "Quel chiffre manque dans 0,_7 + 0,26 = 0,63 ?",
                "answer": "3",
                "why": "Centièmes : 7 + 6 = 13 — on écrit 3, et un dixième passe aux dixièmes. Dixièmes : le chiffre manquant, le 2 et la retenue font 6 ensemble, il manque donc un trois. Vérification : 0,37 + 0,26 = 0,63."
            },
            "legend": {
                "task": "Combien faut-il ajouter à 0,75 pour obtenir 0,8 ?",
                "answer": "0,05",
                "why": "Ajoute un zéro : 0,8 = 0,80. De 75 centièmes à 80 centièmes, il manque 5 centièmes. Le nombre 0,75 a seulement l’air plus grand que 0,8 : après la virgule, on compare rang par rang, et non les chiffres comme un seul grand nombre."
            }
        },
        "decimal+:add:4": {
            "diamond": {
                "task": "Combien obtient-on en additionnant 3 ; 0,3 et 0,03 ?",
                "answer": "3,33",
                "why": "Chaque nombre occupe son propre rang : 3 pour les unités, 0,3 pour les dixièmes, 0,03 pour les centièmes. Les chiffres se mettent simplement à leur place. Si l’on écrit l’un des nombres sous le mauvais rang, on obtient 3,6 ou 0,36 — on a additionné les mauvais rangs."
            },
            "legend": {
                "task": "Un tournesol a poussé de 0,15 mètre en une semaine, puis encore de 0,2 mètre la semaine suivante. De combien de centimètres a-t-il poussé en deux semaines ?",
                "answer": "De 35 centimètres",
                "why": "Ajoute un zéro : 0,15 + 0,20 = 0,35 mètre. Il y a cent centimètres dans un mètre, donc les centièmes de mètre sont justement des centimètres : 0,35 mètre, c’est 35 centimètres. La réponse « 0,17 » vient d’une addition des mauvais rangs."
            }
        },
        "decimal+:add:5": {
            "diamond": {
                "task": "Comment calculer vite 2,75 + 3,5 + 1,25 + 0,5 ?",
                "answer": "8",
                "why": "D’abord ce qui donne des unités entières : 2,75 + 1,25 = 4 et 3,5 + 0,5 = 4. Ensemble, 8. On peut additionner dans n’importe quel ordre — choisis celui qui donne des nombres ronds."
            },
            "legend": {
                "task": "Deux nombres font ensemble exactement 10. L’un d’eux est 6,37. Quel est l’autre ?",
                "answer": "3,63",
                "why": "On complète les unités et les dixièmes jusqu’à 9, et le dernier chiffre jusqu’à 10 : 6 + 3 = 9, 3 + 6 = 9, 7 + 3 = 10. La dizaine en trop du dernier chiffre se reporte plus loin et change les neuf en un 10 bien rond. Vérification : 6,37 + 3,63 = 10."
            }
        },
        "decimal+:sub:1": {
            "diamond": {
                "task": "Combien font 3,7 − 3 ?",
                "answer": "0,7",
                "why": "3 représente des unités, et les unités se retirent des unités : 3 − 3 = 0, les sept dixièmes restent. La réponse 3,4 est un piège : on a retiré le trois des dixièmes, c’est-à-dire du mauvais rang."
            },
            "legend": {
                "task": "Le matin, le thermomètre indiquait 4,5 degrés au-dessus de zéro, et le soir 1,5. De combien de degrés la température a-t-elle baissé ?",
                "answer": "De 3 degrés",
                "why": "Après la virgule, les deux nombres ont cinq dixièmes — dans la soustraction, ils disparaissent, et il reste l’écart des unités : 4 − 1 = 3. Quand ce qui suit la virgule est identique, inutile de le calculer."
            }
        },
        "decimal+:sub:2": {
            "diamond": {
                "task": "Quelqu’un a calculé que 5,2 − 3,8 = 2,6. Combien cela fait-il vraiment ?",
                "answer": "1,4",
                "why": "On ne peut pas retirer 8 dixièmes de 2 — on emprunte une unité, soit 10 dixièmes : 12 − 8 = 4. Il reste 4 unités, et 4 − 3 = 1. On obtient 1,4. La réponse 2,6 vient d’une soustraction à l’envers : 8 − 2."
            },
            "legend": {
                "task": "Un coureur a fait le 100 mètres en 12,3 secondes, et son adversaire a été plus rapide de 0,7 seconde. En combien de secondes l’adversaire a-t-il couru ?",
                "answer": "En 11,6 secondes",
                "why": "Plus rapide veut dire moins de temps, donc 0,7 ne s’ajoute pas, il se soustrait : 12,3 − 0,7. Retire 0,3 — on arrive pile à 12, puis encore 0,4 — on obtient 11,6."
            }
        },
        "decimal+:sub:3": {
            "diamond": {
                "task": "Combien font 0,6 − 0,06 ?",
                "answer": "0,54",
                "why": "Les six ne sont pas au même rang : dans 0,6, ce sont six dixièmes ; dans 0,06, six centièmes. Ajoute un zéro : 0,60 − 0,06 = 0,54. La réponse « 0 » est un piège : on a retiré un six d’un six sans voir qu’ils sont à des rangs différents."
            },
            "legend": {
                "task": "Un sauteur en hauteur a franchi 1,85 mètre, et le record du monde est de 2,45 mètres. Combien lui a-t-il manqué pour atteindre le record ?",
                "answer": "0,6 mètre",
                "why": "Compte vers le haut à partir du plus petit nombre : de 1,85 à 2, c’est 0,15 ; de 2 à 2,45, encore 0,45. Ensemble, 0,6 mètre. Passer par un nombre rond est plus simple de tête que de soustraire rang par rang."
            }
        },
        "decimal+:sub:4": {
            "diamond": {
                "task": "De combien 0,50 est-il plus grand que 0,5 ?",
                "answer": "Pas du tout",
                "why": "Un zéro à la fin, après la virgule, ne change rien : 0,50 fait cinquante centièmes ; 0,5 fait cinq dixièmes — et c’est la même chose. C’est pourquoi on peut ajouter un zéro quand il faut aligner les rangs."
            },
            "legend": {
                "task": "Combien de fois faut-il soustraire 0,25 de 1 pour obtenir zéro ?",
                "answer": "4 fois",
                "why": "1 − 0,25 = 0,75 ; on passe ensuite à 0,5 puis à 0,25 et enfin à 0 — quatre fois. C’est justement une division : une unité contient quatre quarts, 1 ÷ 0,25 = 4."
            }
        },
        "decimal+:sub:5": {
            "diamond": {
                "task": "Sans calculer exactement : 8,03 − 2,97 fait-il plus ou moins que 5 ?",
                "answer": "Plus",
                "why": "8,03 dépasse un peu 8, et 2,97 n’atteint pas tout à fait 3. On retire un peu moins d’un peu plus — l’écart dépasse donc 8 − 3 = 5. Exactement, cela fait 5,06."
            },
            "legend": {
                "task": "1 − 0,9 = 0,1 et 1 − 0,99 = 0,01. Combien font 1 − 0,999 ?",
                "answer": "0,001",
                "why": "Chaque nouveau neuf rend l’écart avec l’unité dix fois plus petit : il manque un dixième, puis un centième, puis un millième. Autant de neuf après la virgule, autant de chiffres après la virgule dans la réponse, et le dernier vaut un."
            }
        },
        "decimal+:mul:1": {
            "diamond": {
                "task": "Combien font 0,3 × 0,3 ?",
                "answer": "0,09",
                "why": "3 × 3 = 9, et la réponse a autant de chiffres après la virgule que les deux nombres réunis : 1 + 1 = 2. On obtient 0,09 — neuf centièmes. La réponse 0,9 est un piège : un dixième de trois dixièmes, ce sont déjà des centièmes."
            },
            "legend": {
                "task": "Qu’est-ce qui est plus grand : 8 × 0,9 ou simplement 8 ?",
                "answer": "Simplement 8",
                "why": "Multiplier par 0,9, c’est prendre neuf dixièmes de huit — moins que les huit en entier : 7,2. La multiplication n’agrandit un nombre que si on le multiplie par un nombre plus grand que un."
            }
        },
        "decimal+:mul:2": {
            "diamond": {
                "task": "Combien font 0,07 × 100 ?",
                "answer": "7",
                "why": "Multiplier par 100, c’est déplacer la virgule de deux rangs vers la droite : 0,07 → 0,7 → 7. La virgule fait autant de pas que cent a de zéros."
            },
            "legend": {
                "task": "Une petite tortue avance de 0,3 mètre par seconde. Combien de mètres parcourt-elle en 20 secondes ?",
                "answer": "6 mètres",
                "why": "En 10 secondes, dix fois plus qu’en une : 3 mètres. En 20 secondes, deux fois plus : 6 mètres. Multiplier par 20 se fait bien en deux étapes : par 10, puis par 2."
            }
        },
        "decimal+:mul:3": {
            "diamond": {
                "task": "Quel nombre faut-il multiplier par 0,1 pour obtenir 7 ?",
                "answer": "70",
                "why": "Multiplier par 0,1, c’est prendre le dixième, donc rendre dix fois plus petit. Pour que le dixième vaille 7, le nombre lui-même doit être dix fois plus grand : 70."
            },
            "legend": {
                "task": "Comment multiplier vite 46 par 0,5 ?",
                "answer": "23",
                "why": "0,5, c’est une moitié. Multiplier par 0,5, c’est prendre la moitié : 46 ÷ 2 = 23. C’est plus rapide que de multiplier puis de chercher où mettre la virgule."
            }
        },
        "decimal+:mul:4": {
            "diamond": {
                "task": "23 × 14 = 322. Combien font 2,3 × 1,4 ?",
                "answer": "3,22",
                "why": "Les chiffres sont les mêmes, donc ceux de la réponse aussi — 322. Il reste à placer la virgule : chaque nombre a un chiffre après la virgule, la réponse en a deux. Inutile de tout recalculer."
            },
            "legend": {
                "task": "Combien font 1,1 × 1,1 ?",
                "answer": "1,21",
                "why": "Dans 1,1 × 1,1, il y a 1,1 en entier et encore un dixième de 1,1 : 1,1 + 0,11 = 1,21. La réponse 1,2 est un piège : on l’obtient en ajoutant 0,1 au lieu du dixième de 1,1."
            }
        },
        "decimal+:mul:5": {
            "diamond": {
                "task": "La lumière parcourt environ 300 000 kilomètres par seconde. Combien de kilomètres parcourt-elle en 0,01 seconde ?",
                "answer": "3000 kilomètres",
                "why": "Multiplier par 0,01, c’est diviser par 100 : 300 000 ÷ 100 = 3000. En un centième de seconde, la lumière parcourt autant qu’un avion de ligne en plus de trois heures."
            },
            "legend": {
                "task": "Quel nombre multiplié par lui-même donne 0,49 ?",
                "answer": "0,7",
                "why": "7 × 7 = 49. Quand on multiplie un nombre par lui-même, le nombre de chiffres après la virgule double. 0,49 en a deux, donc le nombre cherché en a un : 0,7. Vérification : 0,7 × 0,7 = 0,49."
            }
        },
        "decimal+:div:1": {
            "diamond": {
                "task": "Combien font 0,6 ÷ 3 ?",
                "answer": "0,2",
                "why": "Six dixièmes divisés par 3, ce sont deux dixièmes, comme 6 ÷ 3 = 2, mais en dixièmes. La réponse 2 est un piège : la virgule s’est perdue, alors que la réponse ne peut pas dépasser 0,6."
            },
            "legend": {
                "task": "Une planche de 1,2 mètre a été sciée en 4 morceaux égaux. Quelle est la longueur de chaque morceau ?",
                "answer": "0,3 mètre",
                "why": "1,2 mètre, ce sont 12 dixièmes de mètre. 12 ÷ 4 = 3, donc chaque morceau mesure 3 dixièmes, soit 0,3 mètre. En dixièmes, on compte comme avec des nombres entiers."
            }
        },
        "decimal+:div:2": {
            "diamond": {
                "task": "On a partagé trois tablettes de chocolat équitablement entre quatre personnes. Quelle part de tablette chaque personne a-t-elle reçue ?",
                "answer": "0,75 tablette",
                "why": "Chaque tablette est coupée en quatre parts, et chaque personne reçoit une part de chaque tablette — trois quarts. 3 ÷ 4 = 0,75 : moins d’une tablette, mais plus de la moitié."
            },
            "legend": {
                "task": "Combien de minutes y a-t-il dans 90 secondes ?",
                "answer": "1,5 minute",
                "why": "Une minute compte 60 secondes : 90 ÷ 60 = 1,5. Une minute et demie, c’est une minute et encore une moitié, 30 secondes. La réponse « 1,30 » est un piège : les secondes ne sont pas des centièmes de minute — une minute en compte soixante, pas cent."
            }
        },
        "decimal+:div:3": {
            "diamond": {
                "task": "Combien de fois 1 est-il plus grand que 0,01 ?",
                "answer": "100 fois",
                "why": "0,01 est un centième : une unité contient cent de ces parts. Chaque pas de la virgule, c’est dix fois, et ici il y a deux pas : 10 × 10 = 100."
            },
            "legend": {
                "task": "Pour 4 portions de crêpes, il faut 0,6 kilogramme de farine. Combien de farine faut-il pour une portion ?",
                "answer": "0,15 kilogramme",
                "why": "Six dixièmes ne se divisent pas exactement par quatre — passe aux centièmes : 0,6 = 0,60, soit 60 centièmes. 60 ÷ 4 = 15, donc 0,15 kilogramme. Quand la division ne tombe pas juste, ajoute un zéro et continue."
            }
        },
        "decimal+:div:4": {
            "diamond": {
                "task": "Combien font 6,06 ÷ 6 ?",
                "answer": "1,01",
                "why": "On divise rang par rang : 6 unités ÷ 6 = 1, 0 dixième ÷ 6 = 0, 6 centièmes ÷ 6 = 1. On obtient 1,01. La réponse 1,1 est un piège : le zéro des dixièmes s’est perdu, or c’est lui qui garde le un à la place des centièmes."
            },
            "legend": {
                "task": "Avec un ruban de 2 mètres, on fait des nœuds, et chaque nœud demande 0,3 mètre. Combien de nœuds peut-on faire ?",
                "answer": "6 nœuds",
                "why": "2 ÷ 0,3 revient à 20 ÷ 3 : six nœuds prennent 1,8 mètre, et il reste 0,2 mètre — pas assez pour un septième. La réponse est donc 6, et non 6,7 ni 7 : un nœud doit être entier."
            }
        },
        "decimal+:div:5": {
            "diamond": {
                "task": "Combien font 1 ÷ 8 ?",
                "answer": "0,125",
                "why": "Diviser par 8, c’est diviser trois fois par deux : 1 → 0,5 → 0,25 → 0,125. À chaque fois, le cinq de la fin se partage en deux et ajoute un chiffre après la virgule."
            },
            "legend": {
                "task": "Qu’est-ce qui est plus grand : 0,3 ÷ 0,6 ou 0,6 ÷ 0,3 ?",
                "answer": "0,6 ÷ 0,3",
                "why": "0,6 ÷ 0,3 = 2 : trois dixièmes tiennent deux fois dans six dixièmes. Et 0,3 ÷ 0,6 = 0,5 : trois dixièmes ne font que la moitié de six. On a échangé les nombres — et la réponse s’est retournée : 2 et 0,5."
            }
        },
        "fraction+:add:1": {
            "diamond": {
                "task": "Trois amis ont mangé chacun 1/3 d’une tarte. Combien de tarte reste-t-il ?",
                "answer": "Rien",
                "why": "1/3 + 1/3 + 1/3 = 3/3. La tarte a été coupée en trois parts, et les trois ont été mangées : trois tiers, c’est la tarte entière."
            },
            "legend": {
                "task": "Deux pizzas ont été coupées en 8 parts chacune. On a mangé 5/8 de la première et 7/8 de la seconde. Combien de pizzas a-t-on mangées ?",
                "answer": "Une pizza et demie",
                "why": "5/8 + 7/8 = 12/8. Huit huitièmes font une pizza entière, et 4/8 de plus, c’est une moitié. Aucune pizza n’a été finie, et pourtant on en a mangé plus d’une entière."
            }
        },
        "fraction+:add:2": {
            "diamond": {
                "task": "Un coureur tourne sur une piste circulaire. Il a parcouru 3/10 du tour, puis encore 2/10. Où est-il maintenant ?",
                "answer": "En face du départ",
                "why": "3/10 + 2/10 = 5/10, et cinq dixièmes, c’est une moitié. À un demi-tour du départ se trouve le point le plus éloigné, juste de l’autre côté du cercle."
            },
            "legend": {
                "task": "Quelles deux fractions égales ont pour somme 1/3 ?",
                "answer": "1/6 et 1/6",
                "why": "Coupe un tiers en deux : on obtient deux sixièmes, 1/3 = 2/6. Donc 1/6 + 1/6 = 2/6 = 1/3. La moitié d’un tiers, c’est un sixième."
            }
        },
        "fraction+:add:3": {
            "diamond": {
                "task": "Le premier jour, un voyageur a fait la moitié du chemin, le deuxième un quart, le troisième un huitième. Quelle part du chemin reste-t-il ?",
                "answer": "1/8 du chemin",
                "why": "1/2 + 1/4 + 1/8 = 4/8 + 2/8 + 1/8 = 7/8. Il reste 1/8 — exactement autant que le troisième jour. C’est toujours ainsi : si chaque jour on fait moitié moins que la veille, il reste autant que ce qu’on a fait le dernier jour."
            },
            "legend": {
                "task": "Un tuyau remplit une piscine en 3 heures, un autre en 6 heures. En combien d’heures la rempliront-ils ensemble ?",
                "answer": "En 2 heures",
                "why": "En une heure, le premier tuyau remplit 1/3 de la piscine, le second 1/6. Ensemble : 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Une demi-piscine en une heure, donc la piscine entière en deux heures. La réponse est inférieure à trois heures, et c’est normal : à deux, les tuyaux vont plus vite que le plus rapide tout seul."
            }
        },
        "fraction+:add:4": {
            "diamond": {
                "task": "On raconte qu’en une journée, un chat a dormi la moitié de la journée et joué encore 2/3 de la journée. Est-ce possible ?",
                "answer": "Non, c’est plus d’un jour",
                "why": "1/2 + 2/3 = 3/6 + 4/6 = 7/6 — c’est plus que 6/6, une journée entière. Et plus d’une journée ne tient pas dans une seule journée."
            },
            "legend": {
                "task": "1/3 + 1/4 = 7/12 et 1/4 + 1/5 = 9/20. Comment dire tout de suite combien font 1/5 + 1/6 ?",
                "answer": "11/30",
                "why": "Le numérateur est la somme des dénominateurs : 3 + 4 = 7, 4 + 5 = 9. Le dénominateur, ce sont les mêmes multipliés : 3 × 4 = 12, 4 × 5 = 20. Donc 1/5 + 1/6 = 11/30. Ce n’est pas un hasard : 1/5 = 6/30, 1/6 = 5/30, et chaque fraction prend pour numérateur le dénominateur de l’autre."
            }
        },
        "fraction+:add:5": {
            "diamond": {
                "task": "Le dessin a duré 3/4 d’heure, et le modelage 1/6 d’heure. Combien de minutes ont duré les deux activités ?",
                "answer": "55 minutes",
                "why": "En minutes, c’est plus simple : une heure a 60 minutes, 3/4 d’heure font 45 minutes, 1/6 d’heure 10 minutes, en tout 55. Avec les fractions, c’est pareil : 3/4 + 1/6 = 9/12 + 2/12 = 11/12 d’heure, et 11/12 de 60, c’est 55. Les minutes sont ici un dénominateur commun tout prêt."
            },
            "legend": {
                "task": "Combien font 1/2 + 1/6 + 1/12 + 1/20 ?",
                "answer": "4/5",
                "why": "Additionne dans l’ordre : 1/2 + 1/6 = 2/3, puis 2/3 + 1/12 = 3/4, puis 3/4 + 1/20 = 4/5. À chaque fois, le numérateur a un de moins que le dénominateur : 1/2, 2/3, 3/4, 4/5 — et l’étape suivante se devine sans calcul."
            }
        },
        "fraction+:sub:1": {
            "diamond": {
                "task": "Il y avait deux tablettes de chocolat identiques. On a mangé 1/5 de l’une d’elles. Combien de tablettes reste-t-il ?",
                "answer": "1 4/5 tablette",
                "why": "Personne n’a touché à la deuxième tablette : elle est entière. De la première, il reste 5/5 − 1/5 = 4/5. En tout, une entière et encore 4/5. En cinquièmes, on trouve pareil, 10/5 − 1/5 = 9/5, mais à l’œil, c’est plus rapide."
            },
            "legend": {
                "task": "Un scarabée grimpe le long d’une tige haute de 1 mètre. Le jour, il monte de 3/5 de mètre, la nuit, il glisse de 1/5 de mètre. Quel jour atteindra-t-il le sommet ?",
                "answer": "Le deuxième jour",
                "why": "En un jour et une nuit, le scarabée monte de 3/5 − 1/5 = 2/5 de mètre, et on croirait qu’il lui faudra deux jours et demi pour un mètre. Mais après la première nuit, il est à 2/5, et le deuxième jour il monte encore de 3/5 : 2/5 + 3/5 = 5/5 — c’est le sommet. Il ne glisse pas une dernière nuit : il est déjà en haut."
            }
        },
        "fraction+:sub:2": {
            "diamond": {
                "task": "Dans un sablier, 8/10 du sable sont en haut. On retourne le sablier. Quelle part du sable est en haut maintenant ?",
                "answer": "1/5 du sable",
                "why": "Une fois le sablier retourné, en haut se trouve le sable qui était en bas. Or en bas, il y avait 10/10 − 8/10 = 2/10, soit 1/5. Les 8/10 sont maintenant en bas."
            },
            "legend": {
                "task": "Il n’y a que deux tasses : l’une contient 5/8 de litre, l’autre 3/8 de litre. Comment verser exactement 1/4 de litre ?",
                "answer": "Remplir 5/8, ôter 3/8",
                "why": "Remplis la tasse de 5/8 de litre et verse-la dans celle de 3/8 jusqu’à ce que celle-ci soit pleine. Dans la première, il restera 5/8 − 3/8 = 2/8 de litre, et 2/8, c’est 1/4."
            }
        },
        "fraction+:sub:3": {
            "diamond": {
                "task": "Une planche mesure 2 3/4 mètres, une autre 2 1/2 mètres. De combien la première est-elle plus longue ?",
                "answer": "De 1/4 de mètre",
                "why": "Les deux planches ont le même nombre de mètres entiers, 2 chacune, et ils disparaissent dans la soustraction. Il reste 3/4 − 1/2 = 3/4 − 2/4 = 1/4 de mètre. On peut aussi tout passer en quarts (11/4 − 10/4), mais il est plus simple de ne pas toucher aux entiers égaux."
            },
            "legend": {
                "task": "Un train long de 1/3 de kilomètre traverse un tunnel long de 5/6 de kilomètre. Combien de kilomètres parcourt-il en étant entièrement dans le tunnel ?",
                "answer": "1/2 kilomètre",
                "why": "Le train est entièrement dans le tunnel à partir du moment où la queue y est entrée, et jusqu’à ce que la tête commence à en sortir. La queue entre quand la tête a déjà parcouru 1/3 de kilomètre du tunnel, et la tête sort après avoir parcouru les 5/6. Entre ces deux moments : 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2 kilomètre."
            }
        },
        "fraction+:sub:4": {
            "diamond": {
                "task": "On a partagé un potager : 1/4 pour Anna, 1/5 pour Boris, et tout le reste pour maman. Quelle parcelle est la plus grande ?",
                "answer": "Celle de maman",
                "why": "Anna et Boris ensemble : 1/4 + 1/5 = 5/20 + 4/20 = 9/20. Il reste à maman 20/20 − 9/20 = 11/20 — plus qu’aux deux enfants réunis, et même plus que la moitié du potager. « Le reste » se révèle souvent la plus grande part."
            },
            "legend": {
                "task": "Quelle fraction est la plus proche de l’unité : 7/8 ou 8/9 ?",
                "answer": "8/9",
                "why": "À chacune, il manque une part pour faire un entier : à 7/8, un huitième, à 8/9, un neuvième. Un neuvième est plus petit qu’un huitième, donc 8/9 est plus proche de 1. On compare ainsi toutes les fractions dont le numérateur a un de moins que le dénominateur : plus le dénominateur est grand, plus la fraction est proche de l’unité."
            }
        },
        "fraction+:sub:5": {
            "diamond": {
                "task": "Anna a mangé 1/6 d’un gâteau, et Boris 1/8, soit une part de moins. Toutes les parts sont égales. Combien de parts y avait-il dans le gâteau ?",
                "answer": "24 parts",
                "why": "1/6 − 1/8 = 4/24 − 3/24 = 1/24 du gâteau — c’est justement une part. Le gâteau avait donc 24 parts : Anna en a mangé 4, Boris 3."
            },
            "legend": {
                "task": "Quelle fraction se trouve exactement au milieu entre 2/3 et 3/4 ?",
                "answer": "17/24",
                "why": "En douzièmes, ce sont 8/12 et 9/12 — des voisines, sans douzième entier entre elles. On coupe plus fin, en vingt-quatrièmes : 16/24 et 18/24, et au milieu, 17/24. Par la soustraction, c’est pareil : 3/4 − 2/3 = 1/12, la moitié fait 1/24, et 2/3 + 1/24 = 17/24."
            }
        },
        "fraction+:mul:1": {
            "diamond": {
                "task": "Deux tiers des enfants d’un camp savent nager, et deux tiers d’entre eux savent aussi plonger. Plus de la moitié des enfants savent-ils plonger ?",
                "answer": "Non, seulement 4/9",
                "why": "Ceux qui plongent font 2/3 de 2/3 : 2/3 × 2/3 = 4/9. Et c’est moins que la moitié : la moitié, c’est 9/18, alors que 4/9 = 8/18. « Deux tiers de deux tiers », ça sonne comme beaucoup, mais chaque part est prise sur une partie déjà plus petite."
            },
            "legend": {
                "task": "Un prix a augmenté de moitié, puis a baissé de moitié. Quelle part de l’ancien prix représente-t-il maintenant ?",
                "answer": "3/4",
                "why": "En augmentant de moitié, il est devenu 3/2 de l’ancien prix. Puis il a baissé de la moitié du nouveau prix, plus grand : 3/2 × 1/2 = 3/4. Les deux moitiés ne sont pas les mêmes : la seconde est prise sur un nombre plus grand, donc la baisse dépasse la hausse. Par exemple, 100 → 150 → 75."
            }
        },
        "fraction+:mul:2": {
            "diamond": {
                "task": "Un peintre peint 4/5 d’une clôture en une heure. Aura-t-il fini toute la clôture en 1 1/4 heure ?",
                "answer": "Oui, tout juste",
                "why": "1 1/4 heure, c’est 5/4 d’heure. Pendant ce temps, le peintre peint 4/5 × 5/4 = 20/20 = 1, soit exactement toute la clôture. 4/5 et 5/4, c’est la même fraction retournée, et leur produit vaut toujours 1."
            },
            "legend": {
                "task": "Combien font 3/5 × 5/7 × 7/9 ?",
                "answer": "1/3",
                "why": "Inutile de tout multiplier jusqu’à 105/315. Le 5 du haut se simplifie avec le 5 du bas, le 7 avec le 7. Il reste 3/9 = 1/3."
            }
        },
        "fraction+:mul:3": {
            "diamond": {
                "task": "Double la fraction 5/8 sans toucher au 5. Qu’obtient-on ?",
                "answer": "5/4",
                "why": "On peut doubler une fraction de deux façons : doubler le numérateur — 10/8, ou diviser le dénominateur par deux — 5/4. C’est le même nombre : les quarts sont deux fois plus grands que les huitièmes, et 5 quarts valent 10 huitièmes."
            },
            "legend": {
                "task": "Une recette est prévue pour 6 personnes, avec 3/4 de verre de sucre. Combien de sucre faut-il pour 4 invités ?",
                "answer": "1/2 verre",
                "why": "4 invités sur 6, c’est 4/6 = 2/3 de la recette, et il faut 2/3 de 3/4 de sucre : 3/4 × 2/3 = 6/12 = 1/2 verre. On peut aussi passer par une personne : 3/4 de verre pour six, c’est 1/8 chacun, et pour quatre, 4/8 = 1/2."
            }
        },
        "fraction+:mul:4": {
            "diamond": {
                "task": "Une brique pèse 2 1/2 kilogrammes. Combien pèsent 4 briques comme celle-ci ?",
                "answer": "10 kilogrammes",
                "why": "Quatre fois 2, cela fait 8 kilogrammes, et quatre moitiés, encore 2 kilogrammes. En tout 10. Une erreur fréquente : ne multiplier que les entiers et écrire 8 1/2. Les moitiés se multiplient aussi."
            },
            "legend": {
                "task": "Une boîte de pâtée contient 6 portions, et un chiot en mange 4 par jour. Au bout de combien de jours ne restera-t-il, pour la première fois, aucune boîte entamée ?",
                "answer": "Au bout de 3 jours",
                "why": "Chaque jour, le chiot mange 4/6 de boîte. On a envie de répondre « au bout de 6 jours », d’après le dénominateur. Mais 4/6 = 2/3, et en 3 jours il mange 2/3 × 3 = 2 boîtes entières. Simplifie d’abord — le dénominateur montre alors tout de suite la réponse."
            }
        },
        "fraction+:mul:5": {
            "diamond": {
                "task": "Un tapis carré de 1 mètre de côté a été remplacé par deux petits tapis carrés de 1/2 mètre de côté. Couvriront-ils autant de sol ?",
                "answer": "Non, seulement la moitié",
                "why": "Un petit tapis est deux fois moins large et deux fois moins long que le grand : ce n’est pas la moitié du tapis, mais 1/2 × 1/2 = 1/4. Deux petits tapis font 2/4, soit la moitié. Pour couvrir autant de sol, il en faut quatre."
            },
            "legend": {
                "task": "Anna a lu 3/4 d’un livre mince, et Boris 2/5 d’un livre épais, deux fois plus long. Qui a lu le plus de pages ?",
                "answer": "Boris",
                "why": "Le livre épais vaut deux livres minces, donc 2/5 du livre épais font 2/5 × 2 = 4/5 d’un livre mince. Comparons avec 3/4 : 4/5 = 16/20, et 3/4 = 15/20. Boris en a lu plus, même si « deux cinquièmes » sonne moins que « trois quarts » : on ne compare pas directement des fractions de touts différents."
            }
        },
        "fraction+:div:1": {
            "diamond": {
                "task": "Divise 30 par une moitié et ajoute 10. Combien obtient-on ?",
                "answer": "70",
                "why": "Diviser par une moitié, ce n’est pas diviser en deux. 30 ÷ 1/2, c’est le nombre de moitiés qui tiennent dans 30 : il y en a deux dans chaque unité, donc 60. Plus 10, cela fait 70. La réponse 25, c’est celle de qui divise en deux."
            },
            "legend": {
                "task": "Combien de fois 2/3 tient-il dans 1 ?",
                "answer": "Une fois et demie",
                "why": "Un 2/3 tient en entier, et il reste 1/3 — soit la moitié de 2/3. Donc une fois et demie : 1 ÷ 2/3 = 3/2. Voilà pourquoi on retourne la fraction quand on divise : 1 ÷ 2/3 = 1 × 3/2."
            }
        },
        "fraction+:div:2": {
            "diamond": {
                "task": "Anna a fait ses devoirs pendant 3/4 d’heure : les maths ont pris deux fois plus de temps que la lecture. Combien de temps a pris la lecture ?",
                "answer": "1/4 d’heure",
                "why": "La lecture, c’est une part, les maths deux, en tout trois parts égales. 3/4 ÷ 3 = 1/4 d’heure pour la lecture, et 2/4 = 1/2 heure pour les maths. Erreur fréquente : couper en deux. « Deux fois plus », ce ne sont pas deux parts égales, mais trois."
            },
            "legend": {
                "task": "Un bocal contient 2 1/2 litres, et une carafe 1 1/4 litre. Combien de carafes d’eau faut-il pour remplir le bocal ?",
                "answer": "2 carafes",
                "why": "1 1/4 + 1 1/4 = 2 2/4 = 2 1/2 — la carafe fait exactement la moitié du bocal. Par la division, c’est pareil : 2 1/2 ÷ 1 1/4 = 5/2 ÷ 5/4 = 5/2 × 4/5 = 2. Tout nombre divisé par sa moitié donne 2."
            }
        },
        "fraction+:div:3": {
            "diamond": {
                "task": "En une heure, Anna assemble 3/4 d’un puzzle, et en une demi-heure, Boris assemble 1/2 du même puzzle. Qui va le plus vite ?",
                "answer": "Boris",
                "why": "Il faut comparer sur le même temps. En une heure, Boris en fait deux fois plus qu’en une demi-heure : 1/2 ÷ 1/2 = 1 — un puzzle entier, alors qu’Anna n’en fait que 3/4. Boris est plus rapide, même si sa « moitié » est plus petite que les « trois quarts » d’Anna."
            },
            "legend": {
                "task": "Divise 8/15 par 4/5 sans retourner la seconde fraction. Qu’obtient-on ?",
                "answer": "2/3",
                "why": "Quand les nombres se divisent exactement, on divise « étage par étage » : en haut 8 ÷ 4 = 2, en bas 15 ÷ 5 = 3 — cela donne 2/3. Vérification en retournant : 8/15 × 5/4 = 40/60 = 2/3. C’est le miroir de la multiplication : là, on multiplie les étages, ici on les divise."
            }
        },
        "fraction+:div:4": {
            "diamond": {
                "task": "Une valise pèse 4 kilogrammes plus une demi-valise. Combien pèse la valise entière ?",
                "answer": "8 kilogrammes",
                "why": "Si la valise, c’est 4 kilogrammes plus sa moitié, alors les 4 kilogrammes sont l’autre moitié. La moitié pèse 4 kilogrammes, donc le tout pèse 8 : 4 ÷ 1/2 = 8. La réponse 6 ne colle pas : la moitié d’une telle valise ferait 3 kilogrammes, et 4 + 3 = 7, pas 6."
            },
            "legend": {
                "task": "Une horloge retarde : à chaque heure réelle, elle n’avance que de 3/4 d’heure. Combien d’heures réelles passent pendant que l’horloge compte 3 heures ?",
                "answer": "4 heures",
                "why": "À chaque heure réelle, l’horloge ajoute 3/4 d’heure. Combien de morceaux de 3/4 tiennent dans 3 heures ? 3 ÷ 3/4 = 3 × 4/3 = 4. Une horloge qui retarde a besoin de plus de temps réel, donc la réponse dépasse trois."
            }
        },
        "fraction+:div:5": {
            "diamond": {
                "task": "Trois personnes ont partagé une pizza à parts égales. Une quatrième arrive, et chacune lui cède un bout de sa part pour que tout le monde ait autant. Quelle fraction de sa part chacune cède-t-elle ?",
                "answer": "Un quart",
                "why": "Chacune avait 1/3 et doit finir avec 1/4. Chacune cède 1/3 − 1/4 = 1/12 de la pizza. Par rapport à sa propre part, c’est 1/12 ÷ 1/3 = 1/4 — un quart. Vérification : trois personnes cèdent 1/12 chacune, et la quatrième a 3/12 = 1/4."
            },
            "legend": {
                "task": "Anna a marché 1 kilomètre : la première moitié à 2 kilomètres à l’heure, la seconde à 6. À quelle vitesse constante l’aurait-elle parcouru dans le même temps ?",
                "answer": "3 kilomètres à l’heure",
                "why": "La première moitié a pris 1/2 ÷ 2 = 1/4 d’heure, la seconde 1/2 ÷ 6 = 1/12 d’heure. En tout 1/4 + 1/12 = 4/12 = 1/3 d’heure pour un kilomètre, soit 3 kilomètres à l’heure. Pas 4, comme on serait tenté de le croire : sur la moitié lente, Anna a marché trois fois plus longtemps."
            }
        },
        "fraction+:simplify:1": {
            "diamond": {
                "task": "Dans un carré de 3 cases sur 3, on a colorié deux rangées entières. Quelle part du carré est coloriée ?",
                "answer": "2/3",
                "why": "6 cases sur 9 sont coloriées — c’est 6/9. Mais il est plus simple de regarder les rangées : 2 rangées sur 3, soit 2/3. Et en effet, 6/9 = 2/3 — on a simplifié par 3, le nombre de cases d’une rangée."
            },
            "legend": {
                "task": "Peut-on simplifier toute fraction dont le numérateur et le dénominateur sont pairs ?",
                "answer": "Oui, au moins par 2",
                "why": "Un nombre pair se divise par 2. Si les deux nombres sont pairs, on peut les diviser tous les deux par 2, et la fraction se simplifie : 6/8 = 3/4, 10/14 = 5/7. Parfois même davantage : 8/12 = 4/6 = 2/3."
            }
        },
        "fraction+:simplify:2": {
            "diamond": {
                "task": "Sur 500 participants à une course, 300 sont arrivés au bout. Quelle part des participants a terminé ?",
                "answer": "3/5",
                "why": "300/500 : les deux nombres finissent par deux zéros, et les barrer revient à diviser les deux nombres par 100. Il reste 3/5. On ne peut barrer les zéros qu’en nombre égal et seulement à la fin : avec 305/500, ça ne marche plus."
            },
            "legend": {
                "task": "Lesquelles des fractions 1/7, 2/7, 3/7, 4/7, 5/7, 6/7 peut-on simplifier ?",
                "answer": "Aucune",
                "why": "Simplifier, c’est diviser le numérateur et le dénominateur par un même nombre plus grand que 1. Or 7 ne se divise que par 1 et par 7, et aucun nombre de 1 à 6 n’est divisible par 7. Il en va de même pour tout dénominateur qui ne se divise que par lui-même et par 1 : 2, 3, 5, 7, 11, 13…"
            }
        },
        "fraction+:simplify:3": {
            "diamond": {
                "task": "Par quel plus grand nombre peut-on simplifier 24/36 d’un seul coup ?",
                "answer": "Par 12",
                "why": "24 = 2 × 12, 36 = 3 × 12 — donc d’un coup par 12, ce qui donne 2/3. On peut aussi y aller par étapes : par 2, encore par 2, puis par 3 — 12/18, 6/9, 2/3. Même réponse, mais trois étapes au lieu d’une."
            },
            "legend": {
                "task": "Anna a simplifié 16/64 en barrant simplement les deux 6, et a obtenu 1/4. A-t-elle raison ?",
                "answer": "Juste, mais par hasard",
                "why": "16/64 vaut bien 1/4 : 16 × 4 = 64. Mais c’est un hasard. La même « méthode » transforme 12/24 en 1/4, alors qu’en réalité 12/24 = 1/2. Simplifier, c’est diviser les deux nombres par le même nombre. Les zéros finaux ne font pas exception : barrer un zéro de chaque côté, c’est justement diviser les deux nombres par 10."
            }
        },
        "fraction+:simplify:4": {
            "diamond": {
                "task": "Anna a marqué 14 paniers sur 21 tirs, et Boris 15 sur 25. Qui tire le plus précisément ?",
                "answer": "Anna",
                "why": "Simplifions : 14/21 = 2/3 (par 7), 15/25 = 3/5 (par 5). Et 2/3 = 10/15 est plus grand que 3/5 = 9/15. Tant que les fractions ne sont pas simplifiées, il est difficile de les comparer : les nombres sont grands et différents."
            },
            "legend": {
                "task": "Un verger compte 87 arbres, dont 51 pommiers. Peut-on écrire cette part plus simplement ?",
                "answer": "Oui, 17/29",
                "why": "On dirait que 51 et 87 ne se divisent par rien, mais additionne leurs chiffres : 5 + 1 = 6, 8 + 7 = 15. Les deux sommes sont divisibles par 3, donc les nombres eux-mêmes le sont : 51 = 3 × 17, 87 = 3 × 29. Ainsi 51/87 = 17/29."
            }
        },
        "fraction+:simplify:5": {
            "diamond": {
                "task": "Combien existe-t-il de fractions égales à 1/2 dont le numérateur et le dénominateur ont tous deux deux chiffres ?",
                "answer": "40",
                "why": "Le dénominateur est le double du numérateur. Le numérateur doit valoir au moins 10 — sinon il n’a qu’un chiffre — et au plus 49 : dans 50/100, le dénominateur a déjà trois chiffres. De 10 à 49, il y a exactement 40 nombres : 10/20, 11/22, …, 49/98."
            },
            "legend": {
                "task": "Un album contient 104 timbres, dont 91 représentent des animaux. Quelle part des timbres représente des animaux, sous la forme la plus simple ?",
                "answer": "7/8",
                "why": "Un nombre qui divise deux nombres divise aussi leur différence : 104 − 91 = 13. Essayons 13 : 91 = 7 × 13, 104 = 8 × 13. Donc 91/104 = 7/8. Quand le facteur commun est caché, la différence indique par quoi essayer de simplifier."
            }
        },
        "fraction+:toMixed:1": {
            "diamond": {
                "task": "À une fête, on a coupé les pizzas en 6 parts, et on a mangé 17 parts. Combien de pizzas cela fait-il ?",
                "answer": "2 5/6 pizzas",
                "why": "Toutes les 6 parts, cela fait une pizza entière. Dans 17 parts, il y a deux six complets, soit 12 parts, et encore 5 parts. Cela fait 2 5/6 pizzas — c’est justement 17/6."
            },
            "legend": {
                "task": "17/5 = 3 2/5. À quoi est égal 22/5 ?",
                "answer": "4 2/5",
                "why": "22/5, c’est 17/5 plus 5/5, c’est-à-dire une unité de plus. La partie entière a augmenté de 1, la partie fractionnaire est restée la même : 4 2/5. Ajouter le dénominateur au numérateur, c’est ajouter 1."
            }
        },
        "fraction+:toMixed:2": {
            "diamond": {
                "task": "Comment écrire 15/5 sous forme de nombre fractionnaire ?",
                "answer": "Impossible, c’est juste 3",
                "why": "15 se divise par 5 sans reste : 15/5 = 3. Il n’y a pas de partie fractionnaire, et inutile d’écrire « 3 0/5 » : on n’obtient un nombre fractionnaire que s’il y a un reste."
            },
            "legend": {
                "task": "Quelle est la plus grande partie fractionnaire possible quand on écrit une fraction de dénominateur 9 sous forme de nombre fractionnaire ?",
                "answer": "8/9",
                "why": "La partie fractionnaire, c’est le reste de la division par 9, et ce reste est toujours inférieur à 9 : si l’on réunissait 9 neuvièmes, ils formeraient une unité de plus. Le maximum est donc 8/9, par exemple 17/9 = 1 8/9."
            }
        },
        "fraction+:toMixed:3": {
            "diamond": {
                "task": "Entre quels deux nombres entiers se trouve 47/6 ?",
                "answer": "Entre 7 et 8",
                "why": "6 × 7 = 42, et 6 × 8 = 48. 47 est entre les deux, donc 47/6 = 7 5/6 : plus que 7, mais moins que 8. La partie entière, c’est le nombre de fois où le dénominateur tient en entier dans le numérateur."
            },
            "legend": {
                "task": "La petite aiguille a parcouru 27 heures. Combien de tours cela fait-il ?",
                "answer": "2 1/4 tours",
                "why": "Un tour complet de la petite aiguille, c’est 12 heures. 27/12 = 2 3/12 : deux tours complets et encore 3 heures. Et 3/12 = 1/4 — un quart de tour, comme de 12 à 3."
            }
        },
        "fraction+:toMixed:4": {
            "diamond": {
                "task": "On a partagé 17 feuilles de papier de couleur à parts égales entre 5 personnes. Combien de feuilles chacune a-t-elle reçues ?",
                "answer": "3 2/5 feuilles",
                "why": "On distribue d’abord les feuilles entières : 3 chacune, 15 en tout. Il reste 2 feuilles — on coupe chacune en 5 morceaux, et chaque personne reçoit 2 de ces morceaux, soit 2/5 de feuille. En tout 3 2/5 — c’est justement 17/5 : 17 ÷ 5 = 3, reste 2."
            },
            "legend": {
                "task": "Avec les cartes 2, 3 et 7, forme une fraction : un nombre à deux chiffres en haut, un chiffre en bas. Quelle fraction a la plus grande partie entière ?",
                "answer": "73/2",
                "why": "Pour avoir le plus d’entiers, il faut le plus grand nombre en haut et le plus petit en bas : 73/2 = 36 1/2. Pour comparer : 72/3 = 24, 37/2 = 18 1/2, 32/7 = 4 4/7."
            }
        },
        "fraction+:toMixed:5": {
            "diamond": {
                "task": "Une année compte 365 jours. Combien de semaines cela fait-il ?",
                "answer": "52 1/7 semaines",
                "why": "7 × 52 = 364, et il reste 1 jour : 365/7 = 52 1/7. C’est pourquoi un anniversaire se décale chaque année d’un jour de la semaine : un lundi cette année, un mardi l’an prochain — sauf si l’année est bissextile."
            },
            "legend": {
                "task": "Quel nombre se cache derrière le carré si 29/□ = 3 2/□ ?",
                "answer": "9",
                "why": "3 2/□ signifie que le dénominateur tient trois fois dans 29, et qu’il reste 2. Donc 3 × □ = 29 − 2 = 27, et □ = 9. Vérification : 29/9 = 3 2/9."
            }
        },
        "fraction+:toImproper:1": {
            "diamond": {
                "task": "Une mesurette contient 1/3 de verre. Combien de fois faut-il la remplir pour mesurer 2 2/3 verres de farine ?",
                "answer": "8 fois",
                "why": "Chaque verre entier contient trois tiers : deux verres, c’est 6 mesurettes, et les 2/3 en plus, encore 2. En tout 8. C’est justement 2 2/3 = 8/3 : huit tiers."
            },
            "legend": {
                "task": "L’écriture 3 2/5, est-ce 3 + 2/5 ou 3 × 2/5 ?",
                "answer": "3 + 2/5",
                "why": "Un nombre fractionnaire, ce sont des entiers plus une fraction : 3 2/5 = 3 + 2/5 = 17/5. Alors que 3 × 2/5 = 6/5 — presque trois fois moins. Le signe « + » entre la partie entière et la fraction n’est simplement pas écrit."
            }
        },
        "fraction+:toImproper:2": {
            "diamond": {
                "task": "Combien de chaussettes y a-t-il dans 3 1/2 paires ?",
                "answer": "7 chaussettes",
                "why": "Chaque paire compte 2 chaussettes, et une demi-paire, c’est une chaussette. 3 paires font 6 chaussettes, plus une : 7. En fraction, c’est pareil : 3 1/2 = 7/2 — sept moitiés de paire."
            },
            "legend": {
                "task": "Comment écrire tout de suite 1 1/7, 1 1/8 et 1 1/9 sous forme de fractions impropres ?",
                "answer": "8/7, 9/8 et 10/9",
                "why": "Une unité, c’est 7/7, plus 1/7 : en tout 8/7. C’est pareil pour les trois : le numérateur a 1 de plus que le dénominateur. 1 1/8 = 9/8, 1 1/9 = 10/9 — aucun calcul à faire."
            }
        },
        "fraction+:toImproper:3": {
            "diamond": {
                "task": "Combien font 3 2/7 × 7 ?",
                "answer": "23",
                "why": "3 2/7 = 23/7, et 23/7 × 7 = 23. Multiplier un nombre fractionnaire par son dénominateur, c’est obtenir le numérateur de la fraction impropre : 3 × 7 + 2 = 23."
            },
            "legend": {
                "task": "Anna a coupé 2 1/3 feuilles de carton en tiers, et Boris 2 1/4 feuilles en quarts. Qui a le plus de morceaux ?",
                "answer": "Boris",
                "why": "Anna a 2 1/3 = 7/3 — 7 morceaux, Boris 2 1/4 = 9/4 — 9 morceaux. Boris a plus de morceaux, alors qu’il a moins de carton : 2 1/4 est moins que 2 1/3. Plus les parts sont petites, plus elles sont nombreuses."
            }
        },
        "fraction+:toImproper:4": {
            "diamond": {
                "task": "Anna a fait 4 2/7 kilomètres à vélo, et Boris 31/7 kilomètres. Qui a roulé le plus ?",
                "answer": "Boris",
                "why": "Passons le trajet d’Anna en septièmes : 4 2/7 = 30/7. Boris a 31/7 — 1/7 de kilomètre de plus. Quand les dénominateurs sont les mêmes, le plus simple est de comparer les fractions impropres par leurs numérateurs."
            },
            "legend": {
                "task": "Que vaut 3 17/5 écrit correctement — avec une partie fractionnaire inférieure à 1 ?",
                "answer": "6 2/5",
                "why": "17/5, c’est plus qu’une unité : 17/5 = 3 2/5. Donc 3 17/5 = 3 + 3 2/5 = 6 2/5. En passant par une fraction impropre, c’est pareil : 3 17/5 = 15/5 + 17/5 = 32/5 = 6 2/5."
            }
        },
        "fraction+:toImproper:5": {
            "diamond": {
                "task": "Si l’on écrit 6 5/8 sous forme de fraction impropre, le numérateur sera-t-il pair ou impair ? Réponds sans calculer.",
                "answer": "Impair",
                "why": "6 × 8 est pair : le dénominateur 8 est pair. Tout dépend donc du numérateur de la partie fractionnaire : pair plus 5, c’est impair. Vérification : 6 5/8 = 53/8."
            },
            "legend": {
                "task": "Quel sera le numérateur de 7 7/9 écrit sous forme de fraction impropre ?",
                "answer": "70",
                "why": "7 × 9 + 7, c’est neuf fois sept plus encore sept, dix fois sept en tout : 70. Il en va ainsi pour tout nombre comme 3 3/9, 5 5/9, 8 8/9 : le numérateur, c’est la partie entière suivie d’un zéro."
            }
        },
        "fraction+:fracOfNumber:1": {
            "diamond": {
                "task": "Sur la Lune, le poids n’est que 1/6 de celui sur Terre. Combien pèserait sur la Lune un sac à dos qui pèse 12 kilogrammes sur Terre ?",
                "answer": "2 kilogrammes",
                "why": "1/6 de 12, c’est 12 ÷ 6 = 2. Voilà pourquoi les astronautes sautent si facilement sur la Lune : tout autour d’eux, et eux-mêmes, pèse six fois moins."
            },
            "legend": {
                "task": "Exactement un quart de l’année s’est écoulé, en comptant à partir du 1er janvier. Quel mois commence ?",
                "answer": "Avril",
                "why": "Une année a 12 mois, et un quart, c’est 12 ÷ 4 = 3 mois : janvier, février et mars. Ils sont passés, et avril commence. On se trompe facilement en disant mars — le troisième mois — mais il est déjà terminé."
            }
        },
        "fraction+:fracOfNumber:2": {
            "diamond": {
                "task": "Une personne dort environ un tiers de chaque journée. Combien d’années dormira-t-elle en 90 ans de vie ?",
                "answer": "Environ 30 ans",
                "why": "Si un tiers de chaque journée part en sommeil, le sommeil prend aussi le même tiers de toute la vie : 1/3 de 90, c’est 90 ÷ 3 = 30 ans. La part ne change pas, quel que soit le nombre de jours."
            },
            "legend": {
                "task": "Un marathon fait 42 kilomètres. Un coureur a parcouru 5/6 du trajet. Combien de kilomètres lui reste-t-il ?",
                "answer": "7 kilomètres",
                "why": "Il reste 1/6 du trajet, et 1/6 de 42, c’est 42 ÷ 6 = 7. On peut aussi faire autrement : 5/6 de 42 = 35, et 42 − 35 = 7. Mais en regardant directement ce qui reste, une seule division suffit."
            }
        },
        "fraction+:fracOfNumber:3": {
            "diamond": {
                "task": "On a versé 30 litres dans une cuve, et elle s’est remplie aux 3/8. Combien de litres contient la cuve ?",
                "answer": "80 litres",
                "why": "30 litres, ce sont trois huitièmes, donc un huitième, c’est 30 ÷ 3 = 10 litres. La cuve entière, ce sont huit huitièmes : 8 × 10 = 80 litres. Vérification : 3/8 de 80 = 30."
            },
            "legend": {
                "task": "Anna marche de la borne du kilomètre 10 vers la borne du kilomètre 30 et a fait 3/5 du chemin entre elles. À quel kilomètre se trouve-t-elle ?",
                "answer": "Au kilomètre 22",
                "why": "Entre les bornes, il y a 30 − 10 = 20 kilomètres, et 3/5 de 20, c’est 12. Il faut compter depuis le début du chemin, depuis la borne 10 : 10 + 12 = 22. La réponse 18, c’est 3/5 de 30, comme si le chemin partait de zéro."
            }
        },
        "fraction+:fracOfNumber:4": {
            "diamond": {
                "task": "Un train parcourt 96 kilomètres en une heure. Combien de kilomètres parcourt-il en 5/12 d’heure ?",
                "answer": "40 kilomètres",
                "why": "En 5/12 d’heure, le train parcourt 5/12 de 96 kilomètres : 96 ÷ 12 = 8, et 8 × 5 = 40. Inutile de passer en minutes : la part du temps est la même part du trajet."
            },
            "legend": {
                "task": "Exactement 2/3 des enfants d’une classe font de la natation, et exactement 1/4 du dessin. Quel est le plus petit nombre d’enfants possible dans la classe ?",
                "answer": "12 enfants",
                "why": "Pour que 2/3 de la classe fassent un nombre entier d’enfants, ce nombre doit être divisible par 3, et pour 1/4, par 4. Le plus petit nombre divisible à la fois par 3 et par 4, c’est 12 : 8 enfants nagent alors, et 3 dessinent."
            }
        },
        "fraction+:fracOfNumber:5": {
            "diamond": {
                "task": "36 invités sont venus à une fête, et chacun aura 5/12 de litre de limonade. Combien de litres de limonade faut-il ?",
                "answer": "15 litres",
                "why": "36 fois 5/12 de litre, c’est la même chose que 5/12 de 36 : 36 ÷ 12 = 3, et 3 × 5 = 15. Prendre une fraction d’un nombre et multiplier une fraction par un nombre, c’est la même opération."
            },
            "legend": {
                "task": "Un père a laissé 11 chevaux à ses trois fils : la moitié à l’aîné, un quart au cadet, un sixième au benjamin. Un voisin leur prête son cheval. Combien chaque fils en reçoit-il ?",
                "answer": "6, 3 et 2 chevaux",
                "why": "Il y a alors 12 chevaux : 1/2 de 12 = 6, 1/4 de 12 = 3, 1/6 de 12 = 2. Cela fait 11 en tout — et le cheval du voisin lui revient. Cela marche parce que 1/2 + 1/4 + 1/6 = 11/12 : dès le départ, les parts ne formaient pas un tout."
            }
        }
    },
    hints: {
        "ноль в примере:mul": {
            "game": "Additionne %1 — cela fait toujours zéro.",
            "review": "%1 × %2 = 0. Multiplier, c’est additionner le même nombre plusieurs fois : autant de zéros que tu veux, cela fait zéro. Voilà pourquoi un zéro dans une multiplication donne toujours zéro."
        },
        "ноль в примере:div": {
            "game": "Divise zéro par n’importe quoi — il reste zéro.",
            "review": "%1 ÷ %2 = 0 : en combien de parts que tu partages zéro, chaque part vaut zéro. Diviser zéro est permis — ce qui est interdit, c’est de diviser PAR zéro, et ce n’est pas la même chose."
        },
        "ошибка в десятках:add": {
            "game": "Raté de dix pile. Les unités sont bonnes — recompte les dizaines.",
            "review": "%1 + %2 : les unités donnent %3 + %4 = %5 — c’est %6 et une dizaine entière en plus. Se tromper de dix pile veut presque toujours dire que cette dizaine a été oubliée."
        },
        "ошибка в десятках:sub": {
            "game": "Raté de dix pile. Les unités sont bonnes — recompte les dizaines.",
            "review": "%1 − %2 : les unités sont justes, mais la dizaine empruntée s’est perdue en route. Se tromper de dix pile veut presque toujours dire cela — vérifie combien de dizaines il reste."
        },
        "ошибка в десятках:mul": {
            "game": "Les unités collent, pas les dizaines : raté de %1. Refais %2 × %3.",
            "review": "%1 × %2 = %3, et %4 a été choisi. Le dernier chiffre correspond, donc l'écart est un nombre entier de dizaines — refais le calcul et estime l'ordre de grandeur."
        },
        "ошибка в десятках:div": {
            "game": "Raté de dix pile : %1 × %2 = %3, et non %4.",
            "review": "%1 ÷ %2 = %3, car %3 × %2 = %1. Or %4 × %2 = %5 — raté. La division se vérifie toujours par la multiplication."
        },
        "ошибка в единицах:add": {
            "game": "Les dizaines sont bonnes. Calcule à part %1 + %2.",
            "review": "%1 + %2 : les derniers chiffres donnent %3 + %4 = %5, donc le résultat se termine par %6. Le dernier chiffre se trouve tout de suite, sans calculer le reste, et c’est le plus facile à vérifier."
        },
        "ошибка в единицах:sub": {
            "game": "Les dizaines sont bonnes. Vérifie le dernier chiffre.",
            "review": "%1 − %2 : le résultat se termine par %3. Le dernier chiffre se trouve à part, indépendamment du reste — c’est la vérification la plus rapide."
        },
        "не занял десяток": {
            "game": "De %1 on ne peut pas ôter %2. Emprunte une dizaine : %3 − %2.",
            "review": "%1 − %2 : %4 ne sort pas de %3, alors on emprunte une dizaine au voisin — %5 − %4 = %6, et il reste une dizaine de moins."
        },
        "таблица умножения": {
            "game": "Tu as fait %1 × %2. Le calcul demande %3 × %4 — %5 d’écart.",
            "review": "%1 × %2 = %3, alors que %4 × %5 = %6. Deux lignes voisines de la table sont séparées par un nombre entier, pas par une unité — voilà pourquoi l’écart est si grand."
        },
        "сложил вместо умножения": {
            "game": "%1 × %2, c’est %1 pris %3, pas %1 + %2.",
            "review": "%1 × %2 = %3 : c’est %1 pris %5. La multiplication est une écriture courte de l’addition répétée, donc le résultat est bien plus grand que la somme %1 + %2 = %4."
        },
        "перепутал действие:add": {
            "game": "Tu as soustrait, mais le calcul est une addition.",
            "review": "Avec les mêmes nombres, le signe décide de tout : %1 + %2 = %3, alors que %1 − %2 = %4. Regarde le signe avant les nombres."
        },
        "перепутал действие:sub": {
            "game": "Tu as additionné, mais le calcul est une soustraction.",
            "review": "Avec les mêmes nombres, le signe décide de tout : %1 − %2 = %3, alors que %1 + %2 = %4. Regarde le signe avant les nombres."
        },
        "перепутал действие:mul": {
            "game": "Tu as divisé, mais le calcul est une multiplication.",
            "review": "Avec les mêmes nombres, le signe décide de tout : %1 × %2 = %3, alors que %1 ÷ %2 = %4. Regarde le signe avant les nombres."
        },
        "перепутал действие:div": {
            "game": "Tu as multiplié, mais le calcul est une division.",
            "review": "Avec les mêmes nombres, le signe décide de tout : %1 ÷ %2 = %3, alors que %1 × %2 = %4. Regarde le signe avant les nombres."
        },
        "взял одно из чисел": {
            "game": "%1 ÷ %2 — combien de fois %2 tient dans %1 ?",
            "review": "La division répond à la question « combien de fois l’un tient dans l’autre ». %1 ÷ %2 = %3 — c’est le nombre de fois que %2 tient dans %1. Le résultat est toujours plus petit que %1 : un nombre du calcul lui-même ne peut donc pas être la réponse."
        },
        "делил на ноль": {
            "game": "On ne divise pas par zéro — la réponse est « pas de solution ».",
            "review": "%1 ÷ 0 demande un nombre qui, multiplié par 0, donnerait %1. Il n’existe pas : zéro multiplié par quoi que ce soit fait zéro. Il n’y a donc pas de réponse, et c’est une règle, pas un piège."
        },
        "ошибся на единицу": {
            "game": "Raté d’une seule unité. Recompte la dernière étape.",
            "review": "La réponse était juste à côté : %1 au lieu de %2. La dernière étape se fait souvent en pilote automatique, et c’est là qu’on perd une unité. La refaire à part prend une demi-seconde."
        },
        "ошибся на единицу:div": {
            "game": "Vérifie par la multiplication : %1 × %2 = %3, mais %4 × %2 = %5.",
            "review": "%1 × %2 = %3, mais %4 × %2 = %5. La division se vérifie par la multiplication — une demi-seconde, et l'écart d'une unité saute aux yeux."
        },
        "промахнулся рядом": {
            "game": "La réponse était tout près — le calcul tenait, la dernière étape a glissé.",
            "review": "Tu as choisi %1, la bonne réponse est %2. Se tromper de deux ou trois, ce n’est pas un manque de savoir, c’est un comptage qui dérape : une étape s’est perdue ou a été comptée deux fois. Recompter la dernière étape dans sa tête suffit."
        },
        "оба разряда мимо": {
            "game": "Aucun chiffre ne correspond. Prends les rangs un par un.",
            "review": "Tu as choisi %1, la bonne réponse est %2 : ni les unités ni les dizaines ne tombent juste. Il faut prendre un rang à la fois : les unités font %3, puis les dizaines font %4. Compter les deux d’un coup, c’est se tromper dans les deux."
        },
        "не умножил десятки": {
            "game": "Seul %1 × %2 a été calculé. Le deuxième nombre a encore des dizaines.",
            "review": "%1 × %2 = %3 — ce ne sont que les unités. Il reste %1 × %4 = %5, et ensemble cela fait %6. Un nombre à deux chiffres se multiplie par parties, puis on additionne : sauter la deuxième partie, c’est la perdre entièrement."
        },
        "нет решения зря": {
            "game": "Ici on ne divise pas par zéro — diviser par %1 est permis.",
            "review": "%1 ÷ %2 = %3. La règle interdit seulement de diviser PAR zéro, c’est-à-dire quand le zéro est le deuxième nombre. Ici le deuxième nombre est %2, donc il y a une réponse. Un zéro dans le calcul n’interdit rien en soi — ce qui compte, c’est sa place."
        },
        "ошибся в знаке:addSame": {
            "game": "Nombre juste, signe faux. Mêmes signes : le signe reste celui de %1.",
            "review": "Le nombre est juste, le signe non. Les signes sont les mêmes, donc le signe ne change pas : c’est celui de %1. Inutile de recompter — il suffit de mettre le signe."
        },
        "ошибся в знаке:addDiff": {
            "game": "Nombre juste, signe faux. Signes différents : celui de %1, plus loin de zéro.",
            "review": "Le nombre est juste, le signe non. Quand les signes diffèrent, on prend le signe de %1 — il est plus loin de zéro. Inutile de recompter — il suffit de mettre le signe."
        },
        "ошибся в знаке:mulSame": {
            "game": "Nombre juste, signe faux. Deux signes pareils donnent un plus.",
            "review": "Le nombre est juste, le signe non. Deux signes pareils donnent un plus — qu’il s’agisse de deux plus ou de deux moins. Inutile de recompter — il suffit de mettre le signe."
        },
        "ошибся в знаке:mulDiff": {
            "game": "Nombre juste, signe faux. Des signes différents donnent un moins.",
            "review": "Le nombre est juste, le signe non. Des signes différents donnent un moins — peu importe lequel des deux nombres le porte. Inutile de recompter — il suffit de mettre le signe."
        },
        "ошибся в знаке:mulTriple": {
            "game": "Nombre juste, signe faux. Compte les moins : deux, plus ; un ou trois, moins.",
            "review": "Le nombre est juste, le signe non. Compte les moins : deux donnent un plus, un ou trois donnent un moins. Chaque moins retourne le signe, seul leur nombre compte. Inutile de recompter — il suffit de mettre le signe."
        },
        "знак и число мимо:addSame": {
            "game": "Ni le signe ni le nombre. Mêmes signes : le signe de %1.",
            "review": "Ni le signe ni le nombre. Les signes sont les mêmes, donc le signe ne change pas : c’est celui de %1. Et recompte le nombre : il faut additionner %2 et %3."
        },
        "знак и число мимо:addDiff": {
            "game": "Ni le signe ni le nombre. Signes différents : celui de %1, plus loin de zéro.",
            "review": "Ni le signe ni le nombre. Quand les signes diffèrent, on prend le signe de %1 — il est plus loin de zéro. Et recompte le nombre : de %2, retire %3."
        },
        "знак и число мимо:mulSame": {
            "game": "Ni le signe ni le nombre. Deux signes pareils donnent un plus.",
            "review": "Ni le signe ni le nombre. Deux signes pareils donnent un plus. Et recompte le nombre comme s’il n’y avait pas de moins."
        },
        "знак и число мимо:mulDiff": {
            "game": "Ni le signe ni le nombre. Des signes différents donnent un moins.",
            "review": "Ni le signe ni le nombre. Des signes différents donnent un moins. Et recompte le nombre comme s’il n’y avait pas de moins."
        },
        "знак и число мимо:mulTriple": {
            "game": "Ni le signe ni le nombre. Compte les moins : deux, plus ; un ou trois, moins.",
            "review": "Ni le signe ni le nombre. Compte les moins : deux donnent un plus, un ou trois donnent un moins. Et recompte le nombre comme s’il n’y avait pas de moins."
        },
        "спутал модули:diffPlus": {
            "game": "Signes différents : ôte %2 de %1 ; signe du nombre le plus loin de zéro.",
            "review": "Regarde les signes. Mêmes signes : on additionne les valeurs absolues ; signes différents : on ôte la plus petite de la plus grande. Dans %3, les signes diffèrent : ôte %2 de %1, et le signe est celui du nombre le plus loin de zéro."
        },
        "спутал модули:diffMinus": {
            "game": "%3, c’est %4 : ôte %2 de %1 ; signe du nombre le plus loin de zéro.",
            "review": "%3, c’est %4. Regarde les signes. Mêmes signes : on additionne les valeurs absolues ; signes différents : on ôte la plus petite de la plus grande. Dans %4, les signes diffèrent : ôte %2 de %1, et le signe est celui du nombre le plus loin de zéro."
        },
        "спутал модули:samePlus": {
            "game": "Mêmes signes : additionne %1 et %2, le signe reste le même.",
            "review": "Regarde les signes. Mêmes signes : on additionne les valeurs absolues ; signes différents : on ôte la plus petite de la plus grande. Dans %3, les signes sont les mêmes : additionne %1 et %2, et le signe reste le même."
        },
        "спутал модули:sameMinus": {
            "game": "%3, c’est %4 : mêmes signes, additionne %1 et %2.",
            "review": "%3, c’est %4. Regarde les signes. Mêmes signes : on additionne les valeurs absolues ; signes différents : on ôte la plus petite de la plus grande. Dans %4, les signes sont les mêmes : additionne %1 et %2, et le signe reste le même."
        },
        "двойной минус": {
            "game": "Un moins devant la parenthèse et un moins dedans font un plus : %1 = %2.",
            "review": "Un moins devant la parenthèse et un moins dedans font ensemble un plus : %1, c’est %2. Soustraire un nombre négatif, c’est ajouter sa valeur absolue."
        },
        "минус в скобках": {
            "game": "Un plus devant la parenthèse et un moins dedans font un moins : %1 = %2.",
            "review": "Un plus devant la parenthèse et un moins dedans font ensemble un moins : %1, c’est %2. Ajouter un nombre négatif, c’est soustraire sa valeur absolue."
        },
        "переставил цифры:decTenths": {
            "game": "De %1 on ne peut pas ôter %2 — emprunte au rang voisin : %3 − %2.",
            "review": "%1 − %2 : %4 dixièmes ne sortent pas de %3, alors on emprunte une unité — c’est 10 dixièmes : %5 − %4 = %6, et il reste une unité de moins. Soustraire à l’envers, %4 − %7, est une erreur fréquente : on obtient alors %8."
        },
        "переставил цифры:decHundredths": {
            "game": "De %1 on ne peut pas ôter %2 — emprunte au rang voisin : %3 − %2.",
            "review": "%1 − %2 : %4 centièmes ne sortent pas de %3, alors on emprunte un dixième — c’est 10 centièmes : %5 − %4 = %6, et il reste un dixième de moins. Soustraire à l’envers, %4 − %7, est une erreur fréquente : on obtient alors %8."
        },
        "не перенёс единицу:decTenths": {
            "game": "%1 + %2 = %3 — plus de dix : une retenue passe au rang voisin.",
            "review": "%1 + %2 : les dixièmes donnent %3 + %4 = %5 dixièmes — c’est une unité et encore %6. On écrit %7 et on reporte l’unité vers les unités. Elle se perd facilement — et le résultat est alors trop petit d’une unité."
        },
        "не перенёс единицу:decHundredths": {
            "game": "%1 + %2 = %3 — plus de dix : une retenue passe au rang voisin.",
            "review": "%1 + %2 : les centièmes donnent %3 + %4 = %5 centièmes — c’est un dixième et encore %6. On écrit %7 et on reporte le dixième vers les dixièmes. Il se perd facilement — et le résultat est alors trop petit d’un dixième."
        },
        "не выровнял запятую:decWholeAdd": {
            "game": "%1, ce sont des unités : ajoute-les aux unités, pas aux dixièmes.",
            "review": "%1 + %2 : le nombre %3 n’a pas de chiffres après la virgule — ce sont %3 unités, comme %4. Donc %3 s’ajoute à la partie entière : %5 + %3. Si on écrit %3 sous le dernier chiffre, on obtient %6 — on a additionné les mauvais rangs."
        },
        "не выровнял запятую:decWholeSub": {
            "game": "%1, ce sont des unités : ôte-les des unités, pas des dixièmes.",
            "review": "%1 − %2 : le nombre %3 n’a pas de chiffres après la virgule — ce sont %3 unités. Donc %3 s’ôte de la partie entière : %4 − %3. Si on écrit %3 sous le dernier chiffre, on obtient %5 — on a soustrait les mauvais rangs."
        },
        "не выровнял запятую:decPad": {
            "game": "Ajoute un zéro : %1 = %2 — alors les rangs s’alignent.",
            "review": "%1 + %2 : les nombres n’ont pas autant de chiffres après la virgule. Ajoute un zéro : %3 + %4 — et les dixièmes se placent sous les dixièmes, les centièmes sous les centièmes. Si on additionne les chiffres tels qu’ils sont, on obtient %5 : %6 dixièmes se sont ajoutés aux centièmes."
        },
        "запятая не на месте:decLess": {
            "game": "Les chiffres sont bons, la virgule non. Estime : %1 %2 %3, c’est environ %4.",
            "review": "%1 %2 %3 : les chiffres du résultat sont bons, mais la virgule a bougé — %4 est dix fois trop petit. Une estimation le repère tout de suite : %5 %2 %6, c’est environ %7, donc le résultat est lui aussi d’environ %7, pas d’environ %8."
        },
        "запятая не на месте:decMore": {
            "game": "Les chiffres sont bons, la virgule non. Estime : %1 %2 %3, c’est environ %4.",
            "review": "%1 %2 %3 : les chiffres du résultat sont bons, mais la virgule a bougé — %4 est dix fois trop grand. Une estimation le repère tout de suite : %5 %2 %6, c’est environ %7, donc le résultat est lui aussi d’environ %7, pas d’environ %8."
        },
        "запятая не на месте:decMul": {
            "game": "Chiffres après la virgule : %1 et %2 — le résultat en a autant, ensemble.",
            "review": "%1 × %2 : on multiplie sans les virgules — %3 × %4 = %5 —, puis on compte à partir de la droite autant de chiffres après la virgule qu’en ont les deux nombres ensemble : %6 + %7 = %8. On obtient %9."
        },
        "запятая не на месте:decDiv": {
            "game": "Déplace la virgule dans les deux nombres pour diviser par un entier : %1 ÷ %2.",
            "review": "%1 ÷ %2 : si on déplace la virgule d’un rang dans les deux nombres, le résultat ne change pas — c’est %3 ÷ %4 = %5. Diviser par %2, c’est chercher combien de fois %2 tient dans %1 : %6, et pas moins d’une fois."
        },
        "сложил вместо умножения:decOneWhole": {
            "game": "%1 × %2, c’est %3 pris %4, pas %1 + %2.",
            "review": "%1 × %2, c’est %3 + %3 + … %4 : %5 × %6 = %7, soit %8. Et %1 + %2 est une tout autre opération."
        },
        "сложил вместо умножения:decBothPoint": {
            "game": "Ça, c’est une addition. Multiplie %1 × %2 et compte les chiffres décimaux.",
            "review": "%1 × %2, c’est %2 de %1, donc moins que %1 lui-même. On multiplie sans les virgules : %3 × %4 = %5, deux chiffres après la virgule — %6. Et %1 + %2 = %7, c’est une addition."
        },
        "таблица умножения:decMul": {
            "game": "Sans les virgules, c’est %1 × %2, mais la réponse choisie vient de %3 × %4.",
            "review": "%1 × %2 : sans les virgules, c’est %3 × %4 = %5, alors que %6 × %7 = %8 — la ligne voisine de la table. La virgule est bien placée, l’erreur est dans le résultat de la table lui-même."
        },
        "таблица умножения:decDiv": {
            "game": "Vérifie par une multiplication : %1 × %2, ce n’est pas %3.",
            "review": "%1 ÷ %2 : déplaçons la virgule — %3 ÷ %4 = %5. Vérification : %5 × %4 = %3, alors que %6 × %4 = %7 — la ligne voisine de la table."
        },
        "промахнулся рядом:dec": {
            "game": "La réponse était tout près — le calcul tenait, la dernière étape a glissé.",
            "review": "Tu as choisi %1, la bonne réponse est %2 — tout près. Ce n’est pas un manque de savoir, c’est un comptage qui dérape : une étape s’est perdue ou a été comptée deux fois. Recompter la dernière étape à voix haute aide à ne pas la perdre."
        },
        "сложил знаменатели:fracSameAdd": {
            "game": "Le dénominateur est la taille des parts. Additionne les numérateurs : %1 + %2.",
            "review": "%1 + %2 : les parts ont la même taille, donc on additionne seulement les numérateurs : %3 + %4 = %5, et le dénominateur reste %6 — cela fait %7. Le dénominateur dit en combien de parts l’unité a été coupée, et l’addition ne le change pas."
        },
        "сложил знаменатели:fracSameSub": {
            "game": "Le dénominateur est la taille des parts. Soustrais les numérateurs : %1 − %2.",
            "review": "%1 − %2 : les parts ont la même taille, donc on soustrait seulement les numérateurs : %3 − %4 = %5, et le dénominateur reste %6 — cela fait %7. Si l’on soustrait aussi les dénominateurs, %6 − %6 = 0 — les parts disparaissent complètement, et il ne reste que %5."
        },
        "сложил знаменатели:fracDiffAdd": {
            "game": "Ces parts n’ont pas la même taille : mets d’abord tout au dénominateur %1.",
            "review": "%1 + %2 : les dénominateurs sont différents — les parts n’ont pas la même taille, et on ne peut pas les additionner telles quelles. D’abord le dénominateur commun %3 : %4, et %5 + %6 = %7. Si l’on additionne numérateurs et dénominateurs, on obtient %8 — c’est même moins que %9, alors qu’on ajoutait."
        },
        "сложил знаменатели:fracDiffSub": {
            "game": "Ces parts n’ont pas la même taille : mets d’abord tout au dénominateur %1.",
            "review": "%1 − %2 : les dénominateurs sont différents — les parts n’ont pas la même taille, et on ne peut pas les soustraire telles quelles. D’abord le dénominateur commun %3 : %4, et %5 − %6 = %7."
        },
        "сложил знаменатели:mul": {
            "game": "On multiplie numérateur par numérateur, dénominateur par dénominateur.",
            "review": "%1 × %2 : on multiplie les numérateurs — %3, et les dénominateurs aussi — %4, cela fait %5. Dans une multiplication, il n’y a rien à additionner : %6, c’est ce qu’on obtient en additionnant numérateurs et dénominateurs."
        },
        "перевёл не обе дроби": {
            "game": "Les deux fractions passent au dénominateur %1, pas une seule.",
            "review": "%1 : le dénominateur commun est %2, et il faut y mettre les deux fractions : %3 — puis %4. Tu as choisi %5 — c’est ce qu’on obtient en ne transformant qu’une fraction et en gardant l’autre numérateur tel quel."
        },
        "перепутал действие:fracRev": {
            "game": "Tu as soustrait, mais le calcul est une addition.",
            "review": "Avec les mêmes nombres, le signe décide de tout : %1 + %2 = %3, alors que %2 − %1 = %4. Regarde le signe avant les nombres."
        },
        "ошибся на одну долю:fracAddMore": {
            "game": "Raté d’une part — recompte les numérateurs : %1.",
            "review": "%1 : on additionne les numérateurs — %2, le dénominateur reste %3 : %4. Tu as choisi %5 — une part de trop. La règle était bonne, c’est le compte qui a glissé : recompte les numérateurs."
        },
        "ошибся на одну долю:fracAddLess": {
            "game": "Raté d’une part — recompte les numérateurs : %1.",
            "review": "%1 : on additionne les numérateurs — %2, le dénominateur reste %3 : %4. Tu as choisi %5 — une part de moins. La règle était bonne, c’est le compte qui a glissé : recompte les numérateurs."
        },
        "ошибся на одну долю:fracSubMore": {
            "game": "Raté d’une part — recompte les numérateurs : %1.",
            "review": "%1 : on soustrait les numérateurs — %2, le dénominateur reste %3 : %4. Tu as choisi %5 — une part de trop. La règle était bonne, c’est le compte qui a glissé : recompte les numérateurs."
        },
        "ошибся на одну долю:fracSubLess": {
            "game": "Raté d’une part — recompte les numérateurs : %1.",
            "review": "%1 : on soustrait les numérateurs — %2, le dénominateur reste %3 : %4. Tu as choisi %5 — une part de moins. La règle était bonne, c’est le compte qui a glissé : recompte les numérateurs."
        },
        "забыл перемножить знаменатели:mul": {
            "game": "Les dénominateurs se multiplient aussi : %1 × %2.",
            "review": "%1 × %2 : on multiplie les numérateurs — %3, et les dénominateurs aussi — %4, cela fait %5. Tu as choisi %6 — le dénominateur a été pris dans une seule fraction, sans multiplication."
        },
        "не перевернул дробь:div": {
            "game": "Pour diviser, on retourne la deuxième fraction : %1 × %2.",
            "review": "%1 ÷ %2 : diviser par une fraction, c’est multiplier par la fraction retournée : %1 × %3 = %4. Sans la retourner, on obtient %5 — c’est une multiplication, pas une division."
        },
        "перевернул не ту дробь:div": {
            "game": "On retourne la deuxième fraction — le diviseur : %1 × %2.",
            "review": "%1 ÷ %2 : on retourne le diviseur — la deuxième fraction : %1 × %3 = %4. Tu as choisi %5 : c’est ce qu’on obtient en retournant la première fraction au lieu de la deuxième."
        },
        "сократил не до конца:simplify": {
            "game": "%1 et %2 ont encore un diviseur commun — simplifie jusqu’au bout.",
            "review": "%1 : le numérateur et le dénominateur se divisent par %2 — cela donne %3. On simplifie jusqu’au bout : tant que le numérateur et le dénominateur ont un diviseur commun autre que 1, la fraction peut encore se simplifier."
        },
        "ошибся в сокращении:simplify": {
            "game": "On divise le numérateur et le dénominateur par le même nombre.",
            "review": "%1 : on divise le numérateur et le dénominateur par le même nombre — par %2 : cela donne %3. Tu as choisi %4 — c’est une autre fraction, qui n’est pas égale à %1."
        },
        "забыл целую часть:toMixed": {
            "game": "Combien d’unités entières dans %1 ? Elles s’écrivent aussi.",
            "review": "%1 : %2 ÷ %3 = %4, reste %5 — donc %6. Tu as choisi %7 — seulement le reste : la partie entière, %4, s’est perdue."
        },
        "ошибся в целой части:toMixed": {
            "game": "Les unités entières : combien de fois %1 tient dans %2.",
            "review": "%1 : %2 tient %4 en entier dans %3 — %5 × %2 = %6, reste %7 : cela fait %8. Tu as choisi %9 — raté d’une unité entière."
        },
        "переставил целую и остаток:toMixed": {
            "game": "Entier : combien de fois %1 tient dans %2 ; le reste : le numérateur.",
            "review": "%1 : %2 ÷ %3 = %4, reste %5. La partie entière est %4, le reste est le numérateur : %6. Tu as choisi %7 — la partie entière et le reste ont échangé leurs places."
        },
        "не прибавил числитель:toImproper": {
            "game": "Les entiers sont convertis en parts — ajoute maintenant le numérateur %1.",
            "review": "%1 : %2 × %3 = %4 — ce ne sont que les entiers. On ajoute le numérateur : %4 + %5 = %6, cela fait %7. Tu as choisi %8 — c’est exactement %2 : la partie fractionnaire %9 s’est perdue."
        },
        "сложил целую и числитель:toImproper": {
            "game": "D’abord la partie entière fois le dénominateur : %1 × %2, puis ajoute %3.",
            "review": "%1 : on convertit les entiers en parts par une multiplication — %2 × %3 = %4, puis on ajoute le numérateur : %4 + %5 = %6, cela fait %7. Tu as choisi %8 — la partie entière a simplement été ajoutée au numérateur : %2 + %5."
        },
        "ошибся в целой части:toImproper": {
            "game": "Les entiers en parts : %1 × %2, puis ajoute le numérateur %3.",
            "review": "%1 : on convertit les entiers en parts — %2 × %3 = %4, on ajoute le numérateur — %4 + %5 = %6 : cela fait %7. Tu as choisi %8 — c’est %9, raté d’une unité entière."
        },
        "забыл поделить:fracOfNumber": {
            "game": "D’abord une part : %1 ÷ %2, puis multiplie par %3.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il faut %5 parts comme celle-ci : %4 × %5 = %6. Tu as choisi %7 — c’est %2 × %5 : la multiplication est faite, mais la division par %3 a été oubliée."
        },
        "нашёл только одну долю:fracOfNumber": {
            "game": "%1 ÷ %2, c’est une part, mais il en faut %3.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il faut %5 parts comme celle-ci : %4 × %5 = %6. Tu as choisi %4 — ce n’est qu’une part."
        },
        "нашёл остаток:fracOfNumber": {
            "game": "Ça, c’est ce qui reste. Il faut %1 de %2.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il faut %5 parts comme celle-ci : %4 × %5 = %6. Tu as choisi %7 — ce sont les %8 restants, ce qui reste après %1."
        },
        "ошибся на одну долю:fracOfNumber": {
            "game": "Raté d’une part : le nombre de parts voulu est exactement %1.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il faut %5 parts comme celle-ci : %4 × %5 = %6. Tu as choisi %7 — raté d’une part."
        },
        "ошибся на единицу:fracOfNumber": {
            "game": "Raté d’une unité — refais la dernière étape : %1 × %2.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il faut %5 parts comme celle-ci : %4 × %5 = %6. Tu as choisi %7 — raté d’une unité à la dernière étape."
        },
        "забыл поделить:fracOfNumberOne": {
            "game": "C’est le nombre entier. %1, c’est une part sur %2 : divise %3 par %2.",
            "review": "%1 de %2 : on coupe l’unité en %3 et on en prend une — %2 ÷ %4 = %5. Tu as choisi %6 — c’est le nombre entier, sans division."
        },
        "ошибся на единицу:fracOfNumberOne": {
            "game": "Raté d’une unité — recompte : %1 ÷ %2.",
            "review": "%1 de %2, c’est une part sur %3 : %2 ÷ %3 = %4. Tu as choisi %5 — raté d’une unité."
        },
        "нашёл остаток:fracOfNumberOne": {
            "game": "Ça, c’est ce qui reste. Il faut %1 de %2.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4. Tu as choisi %5 — ce sont les %6 restants, ce qui reste après %1."
        },
        "ошибся на одну долю:fracOfNumberOne": {
            "game": "Raté d’une part : le nombre de parts voulu est exactement %1.",
            "review": "%1 de %2 : une part, c’est %2 ÷ %3 = %4, et il en faut exactement une. Tu as choisi %5 — ce sont deux parts."
        }
    },
    tricks: {
        "add:1": "%1 et %2 font une dizaine",
        "add:2": "Pour aller à %1 il manque %2 — prends-les dans %3",
        "add:h": "Pour aller à %1 il manque %2 — prends-les dans %3",
        "sub:borrow": "Emprunte une dizaine : %1 − %2 = %3",
        "sub:ten": "Enlève %1 — tu arrives à %2. Puis encore %3",
        "sub:toAdd": "%1 plus combien pour faire %2 ?",
        "neg:same": "Mêmes signes : additionne %1 et %2, garde le signe",
        "neg:diff": "Signes différents : enlève %2 à %1, et prends le signe de %3",
        "neg:mulSame": "Mêmes signes — la réponse est positive. Ensuite : %1 × %2",
        "neg:mulDiff": "Signes différents — la réponse est négative. Ensuite : %1 × %2",
        "neg:triple0": "Aucun signe moins — la réponse est positive. Ensuite : %1 × %2 × %3",
        "neg:triple1": "Un signe moins — la réponse est négative. Ensuite : %1 × %2 × %3",
        "neg:triple2": "Deux signes moins — la réponse est positive. Ensuite : %1 × %2 × %3",
        "neg:triple3": "Trois signes moins — la réponse est négative. Ensuite : %1 × %2 × %3",
        "sub:h": "Enlève %1 — tu arrives à %2. Puis encore %3",
        "mul:triv10": "Par dix — ajoute un zéro",
        "mul:two": "Double : %1 + %1",
        "mul:five": "Par 10, puis la moitié : d’abord %1",
        "mul:small4": "Double deux fois : d’abord %1",
        "mul:small3": "Double et ajoute encore une fois : d’abord %1",
        "mul:nine": "Par 10, puis enlève %1 : %2 − %3",
        "mul:core6": "Par 3, puis double : %1 × 3 = %2",
        "mul:core8": "Par 10, puis enlève %1 deux fois : %2 − %3",
        "mul:core7": "Par 10, puis enlève %1 trois fois : %2 − %3",
        "mul:round": "Enlève le zéro, remets-le à la fin : %1 × %2",
        "mul:twoSplit": "Découpe : %1 × %2 et %3 × %2",
        "div:general": "Par quoi multiplier %1 pour obtenir %2 ?",
        "div:round": "Enlève un zéro des deux : %1 ÷ %2",
        "div:zeroTop": "Rien à partager — zéro",
        "div:byZero": "On ne divise pas par zéro",
        "dec:wholeAdd": "%1 est un nombre entier : ajoute-le à la partie entière de %2",
        "dec:wholeSub": "%1 est un nombre entier : ôte-le de la partie entière de %2",
        "dec:pad": "Ajoute un zéro : %1 = %2",
        "dec:mul": "Multiplie sans les virgules : %1 × %2. Chiffres après la virgule : %3 et %4",
        "dec:div": "Déplace la virgule dans les deux : %1 ÷ %2",
        "frac:sameAdd": "Même dénominateur — additionne les numérateurs : %1 + %2",
        "frac:sameSub": "Même dénominateur — soustrais les numérateurs : %1 − %2",
        "frac:sameAddReduce": "Additionne les numérateurs : %1 + %2 — et n’oublie pas de simplifier",
        "frac:sameSubReduce": "Soustrais les numérateurs : %1 − %2 — et n’oublie pas de simplifier",
        "frac:toBig": "Passe au dénominateur %1 : %2 = %3",
        "frac:lcd": "Passe au dénominateur %1 : %2 = %3, %4 = %5",
        "frac:mul": "Multiplie les numérateurs et les dénominateurs : %1 × %2 et %3 × %4",
        "frac:mulCancel1": "Simplifie d’abord en croix : %1 et %2 par %3",
        "frac:mulCancel2": "Simplifie d’abord en croix : %1 et %2 par %3, %4 et %5 par %6",
        "frac:mulWhole": "Multiplie seulement le numérateur : %1 × %2, le dénominateur %3 reste",
        "frac:div": "Retourne la deuxième fraction et multiplie : %1 × %2",
        "frac:divWhole": "Diviser par %1, c’est multiplier par 1/%1 : %2 × 1/%1",
        "frac:simplify": "Divise %1 et %2 par %3",
        "frac:toMixed": "Divise %1 par %2 : le quotient donne les entiers, le reste le numérateur",
        "frac:toImproper": "Les entiers en parts : %1 × %2, puis ajoute %3",
        "frac:ofNum": "Une part, c’est %1 ÷ %2 ; puis multiplie par %3",
        "frac:ofNumOne": "%1, c’est une part sur %2 : %3 ÷ %2"
    },
    paradoxes: [
        {
            "name": "Le secret du dé",
            "era": "La construction d’un dé à jouer",
            "hook": "Regarde le dessus d’un dé — et tu sauras ce qu’il y a dessous.",
            "body": "Sur un dé, le six est en face du un, et le quatre en face du trois. Additionne : cela fait 7.\n\nPresque tous les dés du monde sont faits ainsi : deux faces opposées font toujours 7 ensemble. Lance un dé, regarde le dessus — et tu sauras combien de points il y a dessous, sans le retourner.",
            "probe": "Le dessus montre 5 points. Combien y en a-t-il dessous ? 5 + ? = 7",
            "answer": "2. En face du cinq, il y a toujours le deux."
        },
        {
            "name": "La tortue à la carapace magique",
            "era": "Le carré Lo Shu, légende de la Chine ancienne",
            "hook": "Neuf nombres dans un carré — et chaque ligne fait 15.",
            "body": "Selon une légende de la Chine ancienne, une tortue sortit du fleuve Lo, et sa carapace portait un motif de points : les nombres de 1 à 9, rangés en un carré de trois sur trois.\n\nAdditionne n’importe quelle ligne, colonne ou diagonale — tu obtiens toujours 15. Plus tard, on a appelé de tels carrés des carrés magiques.",
            "probe": "La ligne du haut de la carapace : 4, 9 et encore un nombre. 4 + 9 + ? = 15",
            "answer": "2. Toute la carapace : 4 9 2, 3 5 7, 8 1 6 — vérifie n’importe quelle ligne."
        },
        {
            "name": "Le garçon qui n’a pas compté dans l’ordre",
            "era": "Biographie de Gauss par Sartorius von Waltershausen, 1856",
            "hook": "Le maître a demandé d’additionner les nombres de 1 à 100 — le petit Gauss a fini en une minute.",
            "body": "On raconte que le maître voulait occuper la classe longtemps, mais Carl Friedrich Gauss a écrit la réponse presque tout de suite : 5050.\n\nIl avait remarqué des paires : 1 + 100, 2 + 99, 3 + 98 — chacune fait 101, et il y a 50 paires de ce genre. Le garçon est devenu l’un des plus grands mathématiciens de l’histoire.",
            "probe": "Additionne 1 + 2 + … + 10 à la manière de Gauss — le premier avec le dernier : 1 + 10, 2 + 9, 3 + 8, 4 + 7, 5 + 6. 11 + 11 + 11 + 11 + 11 = ?",
            "answer": "55. Cinq paires de 11 — et aucun nombre ne reste sans partenaire, exactement comme chez Gauss."
        },
        {
            "name": "La suite qui pousse dans une pomme de pin",
            "era": "Léonard de Pise, Liber abaci, 1202",
            "hook": "Une suite de nombres toute simple se cache dans chaque pomme de pin et chaque tournesol.",
            "body": "Commence par 1 et 1, puis additionne toujours les deux derniers nombres : 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, puis 13, 21, 34… Il y a plus de 800 ans, l’Italien Léonard de Pise a décrit cette suite dans son livre — aujourd’hui on l’appelle Fibonacci.\n\nPlus tard, on a découvert que la nature « compte » de la même façon. Prends une pomme de pin et compte les spirales de ses écailles : souvent 8 dans un sens et 13 dans l’autre — deux nombres voisins de la suite. Le tournesol a des spirales de graines : 34 et 55, et chez les grands, 55 et 89.",
            "probe": "Continue la suite : 21 + 34 = 55, et 34 + 55 = ?",
            "answer": "89 — et ce sont aussi des spirales : les grands tournesols en ont 55 dans un sens et 89 dans l’autre."
        },
        {
            "name": "Combien de carrés sur un échiquier ?",
            "era": "Une vieille énigme de l’échiquier",
            "hook": "Un échiquier a 64 cases. Mais il compte 204 carrés.",
            "body": "Commence par un petit plateau de 3 sur 3. Il a 9 cases, mais plus de carrés : 9 petits, encore 4 moyens — chacun fait de quatre cases, et ils se chevauchent — et 1 grand, tout le plateau. En tout 9 + 4 + 1 = 14.\n\nSur un échiquier, c’est pareil, avec plus de tailles : 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204. Les deux tiers des carrés de l’échiquier se cachent donc sous nos yeux.",
            "probe": "Sur un échiquier, il y a 64 carrés d’une case et 49 carrés de 2 sur 2 : 64 + 49 = ?",
            "answer": "113. Et ce ne sont que les deux plus petites tailles — il y en a huit en tout."
        },
        {
            "name": "Le compte à rebours est né au cinéma",
            "era": "Fritz Lang, le film « La Femme sur la Lune », 1929",
            "hook": "« Dix, neuf, huit… décollage ! » — ce compte, c’est un cinéaste qui l’a inventé, pas un ingénieur.",
            "body": "On dit que le compte à rebours avant le lancement d’une fusée a été inventé par le réalisateur Fritz Lang pour son film « La Femme sur la Lune », en 1929.\n\nPourquoi compter à rebours et pas dans l’ordre ? Quand on compte « un, deux, trois… », on ne sait pas quand aura lieu le départ. Mais à rebours, chaque nombre dit combien de secondes il reste, et le départ tombe pile sur zéro. L’idée a plu aux ingénieurs, et aujourd’hui les vraies fusées décollent ainsi.",
            "probe": "Le compte à rebours a commencé à 10, et 4 secondes sont passées : 10 − 4 = ?",
            "answer": "6. C’est le nombre de secondes avant le départ — et dans un compte à rebours, c’est justement ce nombre qu’on entend."
        },
        {
            "name": "Quand un tas cesse-t-il d’être un tas ?",
            "era": "Eubulide de Milet, IVe siècle av. J.-C.",
            "hook": "Enlève un bonbon d’un tas — c’est toujours un tas. Et si tu continues ?",
            "body": "20 bonbons, c’est sûrement un tas. Mange-en un : 19, c’est toujours un tas — un seul bonbon ne change rien. Et ainsi de suite, pas à pas, jusqu’à ce qu’il ne reste qu’un bonbon — et celui-là, on ne peut plus l’appeler un tas. Où était donc la limite ? Il n’y en a pas : le mot « tas » n’a pas de nombre exact. Les Grecs anciens en débattaient déjà.\n\nVoilà pourquoi les règles donnent des nombres et pas « beaucoup » : « pour les enfants de moins de 12 ans », « pas plus de 10 articles ». Avec un nombre, impossible de discuter.",
            "probe": "Chaque jour, tu manges 4 des 20 bonbons. Au bout de 4 jours : 20 − 4 − 4 − 4 − 4 = ? Est-ce encore un tas ?",
            "answer": "4 bonbons. Tas ou pas tas, c’est à toi de décider : il n’y a pas de réponse exacte, et c’est tout le paradoxe."
        },
        {
            "name": "Où est passée la pièce ?",
            "era": "Une vieille énigme piège",
            "hook": "Les voyageurs ont payé 27 pièces, le garçon en a gardé 2. Où est la trentième ?",
            "body": "Trois voyageurs ont payé 30 pièces pour une chambre. L’aubergiste s’est souvenue que la chambre coûtait 25 et a envoyé le garçon rendre 5 pièces. Cinq ne se partage pas en trois : il a rendu une pièce à chacun et en a gardé deux. Chacun a donc payé 9, ensemble 27, plus 2 chez le garçon — cela fait 29. Où est la trentième ?\n\nCherche où se trouve chaque pièce. Sur les 27 pièces des voyageurs, 25 sont chez l’aubergiste et 2 chez le garçon. Et 3 sont retournées dans les poches des voyageurs : 27 + 3 = 30. Toutes les pièces sont là ! L’erreur, c’est d’ajouter 2 à 27 : ces deux pièces font déjà partie des 27.",
            "probe": "Les voyageurs ont donné 27, l’aubergiste en a 25. Combien en a le garçon ? 27 − 25 = ?",
            "answer": "2. Ces 2 pièces font partie des 27, on ne peut donc pas les ajouter à 27. Le bon compte : 25 chez l’aubergiste + 2 chez le garçon + 3 rendues aux voyageurs = 30."
        },
        {
            "name": "Les dix jours qui n’ont jamais existé",
            "era": "La réforme du calendrier de 1582",
            "hook": "En 1582, les gens se sont couchés le 4 octobre et se sont réveillés le 15.",
            "body": "Dans l’ancien calendrier, l’année durait 11 minutes de plus que la vraie. Une broutille — mais en plus de mille ans, cela faisait déjà 10 jours, et le printemps du calendrier ne commençait plus au bon moment.\n\nPour tout remettre en place, on a simplement supprimé les jours en trop : en Italie, en Espagne, au Portugal et en Pologne, le jeudi 4 octobre a été suivi directement du vendredi 15 octobre. D’autres pays ont changé plus tard — en Grande-Bretagne, en 1752, ce sont 11 jours qui ont disparu. Aujourd’hui, presque le monde entier vit selon ce calendrier.",
            "probe": "Selon l’ancien calendrier, une année durait 365 jours et 6 heures, mais en réalité elle dure 365 jours, 5 heures et 49 minutes. De 5 h 49 à 6 h : 60 − 49 = ?",
            "answer": "11. Seulement 11 minutes par an — mais au fil des siècles, elles ont fait 10 jours."
        },
        {
            "name": "Le bateau de Thésée",
            "era": "Plutarque, Vies parallèles, vers l’an 100",
            "hook": "On a remplacé toutes les planches, une par une. Est-ce le même bateau ou un autre ?",
            "body": "Un bateau compte 150 planches, et on en change une chaque année. Au bout de 150 ans, il ne reste plus une seule planche de l’ancien bateau — et pourtant, pendant toutes ces années, personne n’aurait dit qu’on l’avait remplacé.\n\nEt si on construit un second bateau avec les vieilles planches — lequel des deux est le vrai ? Il n’y a pas de réponse stricte — on en débat depuis deux mille ans.",
            "probe": "Sur 150 planches, 120 ont été remplacées. Combien d’anciennes reste-t-il ? 150 − 120 = ?",
            "answer": "30. Et si on construit un second bateau avec les 120 planches retirées — lequel des deux est le vrai ?"
        },
        {
            "name": "Une feuille de papier jusqu’à la Lune",
            "era": "Britney Gallivan, janvier 2002",
            "hook": "Plie une feuille en deux 42 fois — et la pile atteindra la Lune.",
            "body": "Chaque fois qu’on plie une feuille en deux, le nombre de couches double : 1, 2, 4, 8… Essaie : une feuille ordinaire ne se plie pas plus de sept ou huit fois. En 2002, une lycéenne, Britney Gallivan, a plié une longue bande de papier 12 fois et a établi un record.\n\nTout le secret est dans la vitesse du doublement. Une feuille fait moins d’un millimètre d’épaisseur, mais après 42 pliages, il y aurait plus de quatre mille milliards de couches — et une telle pile irait jusqu’à la Lune.",
            "probe": "On a plié 3 fois. Combien de couches ? 2 × 2 × 2 = ?",
            "answer": "8. Regarde la feuille sur l’image : les plis la divisent en exactement 8 parties."
        },
        {
            "name": "La table de 9 sur les doigts",
            "era": "Une vieille méthode pour compter sur ses doigts",
            "hook": "Toute la table de 9 est cachée dans tes mains.",
            "body": "Pose tes mains sur la table et replie le doigt dont le numéro est le nombre par lequel tu multiplies neuf. Les doigts à gauche du doigt replié sont les dizaines, ceux de droite sont les unités. Pour 9 × 3, replie le troisième doigt : 2 à gauche, 7 à droite — cela fait 27.\n\nLe secret, c’est que 9 × 3, c’est 30 moins 3. Il y a une dizaine de moins que le nombre par lequel on multiplie, et autant d’unités qu’il lui manque pour arriver à dix. Les doigts montrent exactement cela.",
            "probe": "Replie le sixième doigt et compte les doigts à gauche et à droite. 9 × 6 = ?",
            "answer": "54. Il y a 5 doigts à gauche du doigt replié et 4 à droite."
        },
        {
            "name": "Combien de parois dans les alvéoles ?",
            "era": "Varron, Ier siècle av. J.-C. ; Pappus d’Alexandrie ; Thomas Hales, 1999",
            "hook": "Une alvéole a 6 parois. Sept alvéoles en ont bien moins que sept fois six.",
            "body": "Les abeilles construisent leurs rayons avec des hexagones, et les alvéoles voisines partagent une paroi. Il y a donc moins de parois qu’il n’y paraît — et il faut moins de cire.\n\nOn se demandait déjà dans la Rome antique pourquoi les alvéoles sont hexagonales. Mais il a fallu attendre 1999 pour que le mathématicien Thomas Hales prouve que les alvéoles hexagonales demandent le moins de cire.",
            "probe": "7 alvéoles : une au centre et six autour. Si chacune avait ses propres parois, il y en aurait 7 × 6 = ?",
            "answer": "42. Mais 12 parois sont communes — chacune sert à deux alvéoles à la fois, donc en réalité il y a 42 − 12 = 30 parois."
        },
        {
            "name": "Le singe à la machine à écrire",
            "era": "Émile Borel, 1913",
            "hook": "Un singe qui tape au hasard sur les touches finira par écrire « Hamlet ».",
            "body": "La chance que des frappes au hasard forment un mot est minuscule, mais elle n’est pas nulle. Et ce qui a une chance non nulle finit forcément par arriver si l’on essaie indéfiniment.\n\nSeulement, l’attente serait inimaginablement longue : chaque nouvelle lettre multiplie le nombre d’essais. La machine de l’image a 10 touches, et un mot de trois lettres y sortira en moyenne au bout de 10 × 10 × 10 = 1000 essais. Mais une seule ligne d’« Hamlet » demanderait plus de temps que l’âge de l’Univers.",
            "probe": "Une vraie machine à écrire a environ 30 lettres. Un mot de deux lettres sortira en moyenne au bout de 30 × 30 = ? essais",
            "answer": "900. Et un mot de trois lettres demande déjà 27 000 essais."
        },
        {
            "name": "Le paradoxe des anniversaires",
            "era": "Richard von Mises, 1939",
            "hook": "Dans un groupe de 23 personnes, il y a plus d’une chance sur deux que deux anniversaires coïncident.",
            "body": "On croirait qu’il faut des centaines de personnes pour une coïncidence — une année compte bien 365 jours. Mais n’importe quelle paire peut tomber juste, et les paires sont bien plus nombreuses que les personnes.\n\nChacune des 23 personnes forme une paire avec chacune des 22 autres : 23 × 22 = 506, et chaque paire est comptée deux fois — il y a donc 253 paires. Cela suffit déjà pour qu’une coïncidence soit plus probable que le contraire. Et dans une classe de 30, cela arrive environ sept fois sur dix.",
            "probe": "Il y a 30 élèves dans une classe. Chaque élève forme une paire avec chacun des 29 autres : 29 × 30 = ?",
            "answer": "870. Chaque paire a été comptée deux fois, il y a donc 435 paires — pas étonnant qu’une coïncidence arrive si souvent."
        },
        {
            "name": "L’un coupe, l’autre choisit",
            "era": "Convention des Nations unies sur le droit de la mer, 1982",
            "hook": "Comment partager un gâteau à deux sans la moindre dispute ?",
            "body": "L’un coupe le gâteau, l’autre choisit sa part en premier. Celui qui coupe essaie de faire deux moitiés exactement égales — sinon, la plus petite part lui restera.\n\nOn ne partage pas que les gâteaux de cette façon. Selon le droit de la mer de l’ONU, les zones des fonds marins se partagent de la même manière : une entreprise qui veut y exploiter des minerais divise la zone trouvée en deux parts de même valeur, et l’Autorité internationale des fonds marins en choisit une pour elle.",
            "probe": "10 bonbons partagés équitablement entre deux : 10 ÷ 2 = ?",
            "answer": "5. C’est exactement ce que montre l’image : deux rangées de cinq bonbons sur l’assiette."
        },
        {
            "name": "Pourquoi ne peut-on pas diviser par zéro ?",
            "era": "Bhaskara II, « Bijaganita », vers 1150",
            "hook": "Douze bonbons à partager entre zéro ami : combien par personne ?",
            "body": "On vérifie une division par une multiplication : 15 ÷ 3 = 5, parce que 5 × 3 = 15. Essayons 12 ÷ 0 : il faut un nombre qui, multiplié par 0, donne 12. Mais tout nombre multiplié par 0 donne 0. Ce nombre n’existe pas — l’opération n’a tout simplement pas de réponse.\n\nOn y a réfléchi pendant des siècles : au XIIe siècle déjà, le mathématicien indien Bhaskara appelait une telle réponse l’infini. En revanche, 0 ÷ 12 ne pose aucun problème : zéro bonbon pour douze amis, zéro pour chacun.",
            "probe": "12 bonbons pour quatre amis : 12 ÷ 4 = ? Vérifie par une multiplication : la réponse × 4 doit donner 12.",
            "answer": "3. 3 × 4 = 12 : chacun des quatre a trois bonbons dans son assiette. Et au banc vide, impossible d’en distribuer : il y a zéro ami."
        },
        {
            "name": "Le douzième chameau",
            "era": "Une vieille énigme d’héritage",
            "hook": "Un sage a prêté un chameau aux frères — puis l’a repris.",
            "body": "Un père laissa à ses trois fils 11 chameaux : la moitié à l’aîné, le tiers au cadet, le douzième au benjamin. Mais 11 ne se divise ni par 2, ni par 3, ni par 12. Un sage ajouta son propre chameau — cela fit 12. L’aîné en prit 6, le cadet 4, le benjamin 1 : 11 en tout. Le sage remonta sur son chameau et s’en alla.\n\nLe secret, c’est que la moitié, le tiers et le douzième ensemble font moins qu’un tout : il manque justement un douzième. Dans la version la plus connue de cette énigme, il y a 17 chameaux, et les parts sont la moitié, le tiers et le neuvième.",
            "probe": "Le même tour avec 41 chameaux : la moitié, le tiers et le septième. Emprunte un chameau — combien en reçoit le benjamin ? 42 ÷ 7 = ?",
            "answer": "6. L’aîné en reçoit 21, le cadet 14, le benjamin 6 : 41 en tout — et le chameau emprunté est de nouveau en trop."
        },
        {
            "name": "Achille et la tortue",
            "era": "Zénon d’Élée, vers 450 av. J.-C.",
            "hook": "Le coureur le plus rapide ne rattrapera jamais une tortue. Ou bien si ?",
            "body": "Achille court 5 fois plus vite que la tortue et lui laisse 100 mètres d’avance. Le temps qu’il atteigne l’endroit où était la tortue, elle s’est déjà un peu éloignée. Le temps qu’il atteigne ce nouvel endroit, elle est de nouveau un peu devant. Et ainsi de suite, sans fin : on dirait qu’il ne pourra jamais la rattraper.\n\nMais les morceaux de chemin sont de plus en plus courts : chacun est 5 fois plus petit que le précédent. Ensemble, ils ne font pas l’infini, mais exactement 125 mètres. C’est là qu’Achille rattrape la tortue.",
            "probe": "Pendant qu’Achille court les 100 premiers mètres, la tortue avance 5 fois moins : 100 ÷ 5 = ?",
            "answer": "20 mètres. Comme sur l’image : derrière Achille, cinq grandes empreintes, et derrière la tortue, une seule petite."
        },
        {
            "name": "Trois portes",
            "era": "Problème de Steve Selvin, 1975",
            "hook": "Trois portes, un prix derrière l’une d’elles. Changer de choix rapporte deux fois plus.",
            "body": "Tu choisis une des trois portes. Le présentateur sait où est le prix et ouvre une des deux autres — derrière, il y a une chèvre. On dirait que maintenant, c’est une chance sur deux.\n\nMais ta porte n’est la bonne que dans un cas sur trois, et dans deux cas sur trois le prix est derrière les autres portes — or le présentateur vient justement d’écarter la mauvaise parmi elles. Donc, si l’on joue de nombreuses fois, il vaut mieux changer : on gagne deux fois plus souvent.",
            "probe": "Tu as joué 45 fois sans jamais changer de porte. Environ combien de victoires ? 45 ÷ 3 = ?",
            "answer": "15. Sans changer de porte, on gagne environ une partie sur trois. En changeant à chaque fois — environ 30 victoires, deux fois plus."
        },
        {
            "name": "Baguettes rouges et noires",
            "era": "Liu Hui, commentaire des « Neuf Chapitres », 263",
            "hook": "Dans la Chine ancienne, les nombres avaient une couleur : baguette rouge pour « avoir », noire pour « devoir ».",
            "body": "Il y a deux mille ans, les mathématiciens chinois calculaient avec des baguettes sur une planche quadrillée. Une baguette rouge représentait ce que l’on a, une noire ce que l’on doit. Une rouge et une noire s’annulaient : si on les posait côte à côte, on pouvait retirer les deux.\n\nAinsi, en Chine, on calculait avec des nombres négatifs plus de mille ans avant l’Europe. Les règles figurent dans le livre « Les Neuf Chapitres sur l’art mathématique », et en 263 le mathématicien Liu Hui expliqua pourquoi les baguettes avaient deux couleurs : pour ne pas confondre « avoir » et « devoir ».",
            "probe": "Sur la planche, 5 baguettes rouges et 8 noires : 5 + (−8) = ?",
            "answer": "−3. Cinq rouges annulent cinq noires, et il reste trois noires sur la planche : une dette de trois."
        },
        {
            "name": "Une plage sous le niveau de la mer",
            "era": "La mer Morte, de nos jours",
            "hook": "Il existe un rivage où l’on se tient à 430 mètres sous le niveau de la mer.",
            "body": "La mer Morte est l’endroit le plus bas des terres émergées. Son rivage se trouve à environ 430 mètres sous le niveau de l’océan et descend encore d’environ un mètre chaque année : l’eau du Jourdain, qui remplit la mer, est prélevée pour les champs et les villes.\n\nSon eau est presque dix fois plus salée que celle de l’océan, si bien qu’on peut s’allonger dessus comme sur un matelas. Et sur le rivage, on voit des marches : chacune est un ancien rivage que l’eau a déjà quitté.",
            "probe": "Le rivage est à −430 m, et en 15 ans il descendra encore de 15 m : −430 + (−15) = ?",
            "answer": "−445. Sur l’image, le rivage descend vers l’eau en exactement 15 marches — une pour chaque année."
        },
        {
            "name": "Les dettes de Brahmagupta",
            "era": "Brahmagupta, « Brahmasphutasiddhanta », 628",
            "hook": "Il y a 1400 ans, les règles du moins ont été écrites comme des règles de dettes.",
            "body": "Le mathématicien indien Brahmagupta appela les nombres positifs des « biens » et les négatifs des « dettes », et écrivit les règles : une dette plus une dette, c’est une dette ; un bien plus une dette, c’est leur différence, et il reste ce qu’il y avait en plus grande quantité.\n\nPresque tout est juste. Presque : il décida que zéro divisé par zéro faisait aussi zéro. Aujourd’hui, on sait qu’une telle division n’a pas de réponse.",
            "probe": "Un marchand devait 25 pièces et en a reçu 18 : −25 + 18 = ?",
            "answer": "−7. Il y a plus de dette que d’argent : même en rendant les 18 pièces, le marchand devra encore 7."
        },
        {
            "name": "L’ascenseur sans étage zéro",
            "era": "La numérotation des étages en Chine et en Europe",
            "hook": "Entre les étages −1 et 1, il peut n’y avoir qu’une seule volée de marches.",
            "body": "En Chine, le premier étage est celui qui est au niveau du sol, et juste en dessous vient le moins un : il n’y a pas d’étage zéro. Au Royaume-Uni et en Allemagne, l’étage au niveau du sol porte le numéro 0, et le premier est au-dessus.\n\nAinsi, descendre du 1 au −1 prend une volée de marches à Pékin, mais deux à Londres. Avant de compter des étages avec un moins, vérifie s’il y a un zéro dans l’immeuble : la réponse en dépend.",
            "probe": "L’ascenseur est monté de 30 étages depuis l’étage −8 : −8 + 30 = ?",
            "answer": "22 — s’il y a un étage zéro dans l’immeuble. S’il n’y a pas de zéro, comme à Pékin, l’ascenseur arrivera au 23e : un étage sur le trajet n’existe tout simplement pas."
        },
        {
            "name": "L’année qui n’a pas existé",
            "era": "Denys le Petit, 525 ; Jacques Cassini, 1740",
            "hook": "Juste après l’an 1 av. J.-C. vient l’an 1 apr. J.-C.",
            "body": "Il n’y a pas d’année zéro dans le calendrier : quand notre façon de compter les années a été inventée au VIe siècle, l’Europe ne connaissait pas encore le zéro. Ainsi, du 1er mars de l’an 1 av. J.-C. au 1er mars de l’an 1 apr. J.-C., il s’est écoulé un an, et non deux.\n\nC’est gênant pour les astronomes, alors chez eux l’année zéro existe : pour eux, l’an 1 av. J.-C. est 0, l’an 2 av. J.-C. est −1, et l’an 50 av. J.-C. est −49.",
            "probe": "Pour les astronomes, l’an 50 av. J.-C. est −49. Ajoute 99 ans : −49 + 99 = ?",
            "answer": "50. Donc, de l’an 50 av. J.-C. à l’an 50 apr. J.-C., il s’est écoulé 99 ans, et non 100 — comme sur le chemin de l’image : juste après la dernière pierre sombre vient la première claire."
        }
    ],
    preview: {}
});
