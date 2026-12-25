// English (UK) — тексты игры на этом языке. Содержимое, а не код.
//
// Устройство файлов языков и правила — в content/lang/ru.js и js/i18n.js. Страница грузит только
// выбранные языки (интерфейса и заданий), остальные докачивает sw.js в фоне для работы без сети.
//
// English (UK) хранится как ОТЛИЧИЯ от English (US, content/lang/en.js): британская запись
// (colour, metre, maths, Mum…) и фунты вместо долларов. Чего здесь нет — берётся из en.js,
// поэтому en.js грузится раньше этого файла.

MX_ADD_LANG('en-GB', {
    ui: {
        "не идёт в статистику": "doesn't count towards stats",
        "Приёма тут нет, эти шесть учат наизусть. Но можно опереться на соседа: 7 × 8 — это 7 × 7 и ещё одна семёрка, 49 + 7 = 56.": "There's no trick here — these six you learn by heart. But you can lean on a neighbour: 7 × 8 is 7 × 7 and one more seven, 49 + 7 = 56.",
        "Это тренировка: ответы здесь в статистику не идут.": "This is practice — answers here don't count towards your stats.",
        "Умножение ещё не решалось — клетки покрасятся, когда порешаешь.": "No multiplication solved yet — the cells will get their colours once you practise.",
        "Потренировать трудные": "Practise the hard ones",
        "Яркая клетка — твои ответы именно на этот пример (от %1 раз). Бледная — ответов на него ещё мало, и цвет пока взят от всей группы.": "A bright cell shows your answers to that very problem (from %1 times). A faded one has too few answers yet, so its colour comes from the whole group.",
        "Клетки таблицы перекрашиваются по твоим ответам: открой таблицу и посмотри, что изменилось.": "The table cells recolour with your answers: open the table and see what changed.",
        "Позанимайся в %1 разных темах": "Practise in %1 different topics",
        "Позанимайся %1 дней за неделю": "Practise on %1 days this week",
        "Клетка — действие на своей сложности. Цвет по точности: зелёный от %1%, жёлтый от %2%, красный ниже. Пока решено меньше %3 примеров, в клетке стоит их число, а цвета нет.": "A cell is one operation at one difficulty. Colour follows accuracy: green from %1%, amber from %2%, red below. While fewer than %3 problems are solved, the cell shows their number and no colour.",
        "Строки — действия, столбцы — уровни сложности. Зелёный значит уверенно\n                    (85% верных и выше), жёлтый — есть над чем поработать, красный — тема\n                    только началась. Если решено меньше 25 примеров, в клетке стоит их число,\n                    а цвета нет: судить о точности по такой горстке рано. Пустая клетка:\n                    до неё ещё не дошли.": "Rows are operations, columns are difficulty levels. Green means solid (85% correct or better), yellow means there's work to do, red means the topic just started. If fewer than 25 problems have been solved, the cell shows their number and no colour: it is too early to judge accuracy from a handful. An empty cell means you haven't gotten there yet.",
        "Например: Здравствуйте! Маша уверенно считает в уме до 20, дроби беру помедленнее.": "For example: Hello! Masha is confident with mental maths up to 20, we're taking fractions more slowly.",
        " Проверь, занимается ли и доходит ли прогресс.": " Check that they are practising and that their progress is coming through.",
        "например: 5 класс": "for example: Year 5",
        "%1, а нужно %2. Потренируйся на %3★ и пересдай завтра.": "%1, but you need %2. Practise on %3★ and retake it tomorrow.",
        "Отметь учеников. Что открыть — на следующем шаге.": "Tick the students. What to open comes next.",
        "Отметь хотя бы одного ученика.": "Tick at least one student.",
        "Отмеченное откроется %1 ученику и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "What you tick will open for %1 student and be added to what is already open. Nothing can be closed here.",
        "Отмеченное откроется %1 ученикам и добавится к тому, что уже открыто. Закрыть здесь ничего нельзя.": "What you tick will open for %1 students and be added to what is already open. Nothing can be closed here.",
        "%1: ничего не отмечено.": "%1: nothing ticked.",
        "Отметь, что открыть.": "Tick what to open.",
        "«%1» теперь занимается самостоятельно.": "“%1” now practises on their own.",
        "Отметь учеников или папку целиком. Что задать — на следующем шаге.": "Tick students or a whole folder. What to set comes next.",
        "Пусто — всё повторено.": "Empty — everything has been practised."
    },
    challenges: {
        "integer+:add:1": {
            "legend": {
                "why": "You added 10 and took 10 away — adding and subtracting cancelled each other out, and the number came back."
            }
        },
        "integer+:add:3": {
            "diamond": {
                "task": "A house has five floors, with one flight of stairs between neighbouring floors. How many flights from the first floor to the fifth?"
            },
            "legend": {
                "why": "The middle number is a third of the sum: 33 ÷ 3 = 11. The neighbours sit on either side, and their extra and their shortfall cancel out."
            }
        },
        "integer+:sub:1": {
            "diamond": {
                "task": "A bowl had 10 sweets. Some were eaten and 4 were left. Then sweets were added and there were 10 again. How many were added?"
            }
        },
        "integer+:mul:3": {
            "legend": {
                "why": "Both make 144. The first number was halved, the second was doubled — and they cancelled each other out. Half of one times double the other always gives the same."
            }
        },
        "integer+:div:1": {
            "legend": {
                "why": "Share a hundred sweets among four — 25 each. Call a fifth one over, and each gets less, 20 sweets. The same sweets, more people: the bigger the number you divide by, the less each one gets."
            }
        },
        "integer+:div:2": {
            "diamond": {
                "task": "Twelve sweets were shared equally among children, and each got three. How many children were there?"
            }
        },
        "integer+:div:5": {
            "diamond": {
                "task": "Sweets were shared evenly among some children, 8 each. Twice as many sweets arrive, the same children. How many does each get now?",
                "why": "The same children, twice as many sweets — so each one gets twice as much: 16 each."
            }
        },
        "integer-:add:2": {
            "legend": {
                "task": "An account is at −8 pounds. How much has to be paid in to reach 8 pounds?",
                "answer": "16 pounds",
                "why": "Eight will not do — it only clears the debt, leaving zero in the account. The paying happens twice over: eight pounds to clear the debt and eight more to build something up. Sixteen in all."
            }
        },
        "integer-:add:3": {
            "diamond": {
                "task": "A craft was under water at a depth of 11 metres and rose 10 metres. Did it surface?",
                "answer": "No, a metre short",
                "why": "A depth of 11 metres is the mark −11. Ten metres up, and it reads −1: one metre to the surface. The answer is tiny because the numbers are nearly equal. And it stayed under water because eleven is bigger than ten."
            }
        },
        "integer-:sub:1": {
            "diamond": {
                "task": "Anya is at −4 pounds and Boris at 4 pounds. Both spend 6 pounds. How far apart are their accounts now?",
                "answer": "By 8 pounds",
                "why": "Anya is now at −10 pounds, Boris at −2. The gap was eight pounds and stayed eight. Both moved down by the same number of steps, and that leaves the distance between them untouched."
            }
        },
        "integer-:sub:2": {
            "diamond": {
                "task": "A gull flies 5 metres up, and a diver is 13 metres below it. Where is the diver?",
                "answer": "−8 metres",
                "why": "Five metres down from the gull is the surface of the water, with eight metres still to go. Zero here is neither the bottom nor a wall: below it the count continues in the same metres, only with a minus."
            }
        },
        "integer-:sub:3": {
            "legend": {
                "task": "A miner was at the −13 metre mark and went down another 14 metres. Which mark is he at now?",
                "answer": "−27 metres",
                "why": "Both moves go down, so the metres add up: 13 and 14 make 27, all of them underground. Zero plays no part here — it was never crossed, so the sign stays and only the number grows."
            }
        },
        "integer-:sub:5": {
            "legend": {
                "task": "Three accounts hold −71, −30 and 62 pounds. What is the biggest gap between any two of them?",
                "answer": "133 pounds",
                "why": "The furthest apart are the richest and the deepest in debt: from −71 to 62 is exactly 133 pounds. The biggest debt turns out to be the most useful one — subtracting it means adding."
            }
        },
        "integer-:mul:4": {
            "legend": {
                "task": "A diver goes down 6 metres every minute and is now at the −42 metre mark. Which mark was he at 3 minutes ago?",
                "answer": "−24 metres",
                "why": "In three minutes he covered 3 × 6 = 18 metres downwards. So earlier he was eighteen metres higher: −42 + 18 = −24. Look at what came out: a step back in time along a downward path lifts you up. That is minus times minus."
            }
        },
        "integer-:div:3": {
            "legend": {
                "task": "A debt of 48 pounds was split evenly between 6 people. What did each account become?",
                "answer": "−8 pounds"
            }
        },
        "integer-:div:4": {
            "legend": {
                "task": "A cable runs down into the water with marks every 7 metres. Which mark is closest to the −50 metre mark?",
                "answer": "−49 metres"
            }
        },
        "integer-:div:5": {
            "legend": {
                "task": "A debt of 960 pounds is split between people. There are more than one but fewer than ten. What is the largest debt one person can end up with?",
                "answer": "−480 pounds"
            }
        },
        "decimal+:add:1": {
            "legend": {
                "task": "The leaf is 1 metre away. A snail crawled 0.3 metres, rested, and crawled another 0.4 metres. How far does it still have to go?",
                "answer": "0.3 metres",
                "why": "0.3 + 0.4 = 0.7 — seven tenths of a metre. Three tenths are still missing to make a whole metre: 0.7 + 0.3 = 1. What is left is exactly as much as the snail crawled the first time."
            }
        },
        "decimal+:add:4": {
            "legend": {
                "task": "A sunflower grew 0.15 metres in one week and another 0.2 metres the next. How many centimetres did it grow in the two weeks?",
                "answer": "35 centimetres",
                "why": "Add a zero: 0.15 + 0.20 = 0.35 metres. A metre has a hundred centimetres, so hundredths of a metre are exactly centimetres: 0.35 metres is 35 centimetres. The answer \"0.17\" means the wrong places were added."
            }
        },
        "decimal+:sub:2": {
            "legend": {
                "task": "A runner ran 100 metres in 12.3 seconds, and a rival was 0.7 seconds faster. How many seconds did the rival take?"
            }
        },
        "decimal+:sub:3": {
            "legend": {
                "task": "A high jumper cleared 1.85 metres, and the world record is 2.45 metres. How far short of the record was the jump?",
                "answer": "0.6 metres",
                "why": "Count up from the smaller number: from 1.85 to 2 is 0.15, from 2 to 2.45 another 0.45. Together that is 0.6 metres. Counting through a round number is easier in your head than subtracting place by place."
            }
        },
        "decimal+:mul:2": {
            "legend": {
                "task": "A little turtle crawls 0.3 metres a second. How many metres will it crawl in 20 seconds?",
                "answer": "6 metres",
                "why": "In 10 seconds it covers ten times as much as in one: 3 metres. In 20 seconds, twice that: 6 metres. Multiplying by 20 is easy in two steps: by 10 and by 2."
            }
        },
        "decimal+:mul:5": {
            "diamond": {
                "task": "Light travels about 300,000 kilometres a second. How many kilometres does it travel in 0.01 seconds?",
                "answer": "3,000 kilometres"
            }
        },
        "decimal+:div:1": {
            "legend": {
                "task": "A board 1.2 metres long was sawn into 4 equal pieces. How long is each piece?",
                "answer": "0.3 metres",
                "why": "1.2 metres is 12 tenths of a metre. 12 ÷ 4 = 3, so each piece is 3 tenths, that is, 0.3 metres. Tenths are counted just like whole numbers."
            }
        },
        "decimal+:div:4": {
            "legend": {
                "task": "Bows are made from a ribbon 2 metres long, and each bow needs 0.3 metres. How many bows can be made?",
                "why": "2 ÷ 0.3 is the same as 20 ÷ 3: six bows use up 1.8 metres, and 0.2 metres is left — not enough for a seventh. So the answer is 6, not 6.7 and not 7: a bow has to be whole."
            }
        },
        "fraction+:add:3": {
            "diamond": {
                "task": "On the first day a traveller covered half the way, on the second a quarter, on the third an eighth. What part of the way is left?"
            }
        },
        "fraction+:sub:1": {
            "legend": {
                "task": "A beetle is climbing a stem 1 metre tall. By day it climbs 3/5 of a metre, by night it slides down 1/5 of a metre. On which day does it reach the top?",
                "why": "Over a day and a night the beetle rises 3/5 − 1/5 = 2/5 of a metre, so it seems a metre will take two and a half days. But after the first night it is at 2/5, and on the second day it climbs another 3/5: 2/5 + 3/5 = 5/5 — that is the top. There is no last night of sliding: it is already up there."
            }
        },
        "fraction+:sub:2": {
            "legend": {
                "task": "There are only two mugs: one holds 5/8 of a litre, the other 3/8 of a litre. How can you pour exactly 1/4 of a litre?",
                "why": "Fill the 5/8-litre mug and pour from it into the 3/8-litre mug until that one is full. The first will hold 5/8 − 3/8 = 2/8 of a litre, and 2/8 is 1/4."
            }
        },
        "fraction+:sub:3": {
            "diamond": {
                "task": "One board is 2 3/4 metres long, another 2 1/2 metres. How much longer is the first?",
                "answer": "By 1/4 of a metre",
                "why": "Both boards have the same whole metres, 2 each, and they vanish when you subtract. What is left is 3/4 − 1/2 = 3/4 − 2/4 = 1/4 of a metre. Turning the boards into quarters (11/4 − 10/4) works too, but equal wholes are easier left alone."
            },
            "legend": {
                "task": "A train 1/3 of a kilometre long goes through a tunnel 5/6 of a kilometre long. How many kilometres does it travel while entirely inside the tunnel?",
                "answer": "1/2 of a kilometre",
                "why": "The train is entirely inside from the moment its tail enters until its front starts to come out. The tail enters when the front has already gone 1/3 of a kilometre into the tunnel, and the front comes out after covering all 5/6. Between those moments: 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2 of a kilometre."
            }
        },
        "fraction+:sub:4": {
            "diamond": {
                "task": "A garden was shared out: 1/4 to Anya, 1/5 to Boris, and all the rest to Mum. Whose plot is the biggest?",
                "answer": "Mum’s",
                "why": "Anya and Boris together: 1/4 + 1/5 = 5/20 + 4/20 = 9/20. Mum is left with 20/20 − 9/20 = 11/20 — more than both children together, and even more than half the garden. \"The rest\" often turns out to be the biggest piece."
            }
        },
        "fraction+:sub:5": {
            "legend": {
                "why": "In twelfths they are 8/12 and 9/12 — neighbours, with no whole twelfth between them. So cut finer, into twenty-fourths: 16/24 and 18/24, and in the middle is 17/24. Subtraction gives the same: 3/4 − 2/3 = 1/12, half of that is 1/24, and 2/3 + 1/24 = 17/24."
            }
        },
        "fraction+:mul:5": {
            "diamond": {
                "task": "A square rug with 1-metre sides was replaced by two square mats with sides of 1/2 a metre. Will the mats cover as much floor?"
            }
        },
        "fraction+:div:2": {
            "diamond": {
                "task": "Anya did homework for 3/4 of an hour: maths took twice as long as reading. How much time did reading take?",
                "why": "Reading is one part, maths two, three equal parts in all. 3/4 ÷ 3 = 1/4 of an hour for reading and 2/4 = 1/2 an hour for maths. A common mistake is to split it in half: \"twice as long\" means not two equal parts but three."
            },
            "legend": {
                "task": "A jar holds 2 1/2 litres and a jug 1 1/4 litres. How many jugs of water does it take to fill the jar?"
            }
        },
        "fraction+:div:5": {
            "legend": {
                "task": "Anya walked 1 kilometre: the first half at 2 kilometres an hour, the second at 6. At what steady speed would she cover it in the same time?",
                "answer": "3 kilometres an hour",
                "why": "The first half took 1/2 ÷ 2 = 1/4 of an hour, the second 1/2 ÷ 6 = 1/12 of an hour. In all 1/4 + 1/12 = 4/12 = 1/3 of an hour per kilometre, which is 3 kilometres an hour. Not 4, as it is tempting to think: Anya spent three times as long on the slow half."
            }
        },
        "fraction+:toMixed:4": {
            "diamond": {
                "task": "17 sheets of coloured paper were shared equally among 5 people. How many sheets did each get?"
            }
        },
        "fraction+:toImproper:4": {
            "diamond": {
                "task": "Anya cycled 4 2/7 kilometres, and Boris 31/7 kilometres. Who rode further?",
                "why": "Turn Anya’s ride into sevenths: 4 2/7 = 30/7. Boris has 31/7 — 1/7 of a kilometre more. When the denominators are the same, improper fractions are the easiest to compare: by their numerators."
            }
        },
        "fraction+:fracOfNumber:2": {
            "legend": {
                "task": "A marathon is 42 kilometres. A runner has covered 5/6 of the way. How many kilometres are left?",
                "answer": "7 kilometres"
            }
        },
        "fraction+:fracOfNumber:3": {
            "diamond": {
                "task": "30 litres were poured into a tank, and it became 3/8 full. How many litres does the tank hold?",
                "answer": "80 litres",
                "why": "30 litres are three eighths, so one eighth is 30 ÷ 3 = 10 litres. The whole tank is eight eighths: 8 × 10 = 80 litres. Check: 3/8 of 80 = 30."
            },
            "legend": {
                "task": "Anya is walking from the post marked 10 kilometres to the post marked 30 kilometres and has covered 3/5 of the way between them. Which mark is she at?",
                "answer": "The 22-kilometre mark",
                "why": "The way between the posts is 30 − 10 = 20 kilometres, and 3/5 of 20 is 12. Count from the start of the way, from the 10 mark: 10 + 12 = 22. The answer 18 is 3/5 of 30, as if the way began at zero."
            }
        },
        "fraction+:fracOfNumber:4": {
            "diamond": {
                "task": "A train covers 96 kilometres an hour. How many kilometres will it cover in 5/12 of an hour?",
                "answer": "40 kilometres",
                "why": "In 5/12 of an hour the train covers 5/12 of 96 kilometres: 96 ÷ 12 = 8, and 8 × 5 = 40. No need to convert to minutes: the share of the time is the same share of the distance."
            }
        },
        "fraction+:fracOfNumber:5": {
            "diamond": {
                "task": "36 guests came to a party, and each will get 5/12 of a litre of lemonade. How many litres of lemonade are needed?",
                "answer": "15 litres",
                "why": "36 times 5/12 of a litre is the same as 5/12 of 36: 36 ÷ 12 = 3, and 3 × 5 = 15. Taking a fraction of a number and multiplying a fraction by a number are one and the same thing."
            },
            "legend": {
                "task": "A father left 11 horses to his three sons: half to the eldest, a quarter to the middle one, a sixth to the youngest. A neighbour lent them a horse. How many did each son get?",
                "why": "Now there were 12 horses: 1/2 of 12 = 6, 1/4 of 12 = 3, 1/6 of 12 = 2. That is 11 together — and the neighbour’s horse went back to the neighbour. It worked because 1/2 + 1/4 + 1/6 = 11/12: from the start the shares did not add up to a whole."
            }
        }
    },
    hints: {
        "не занял десяток": {
            "review": "%1 − %2: %4 will not come out of %3, so you borrow a ten from the neighbour — %5 − %4 = %6, and one ten fewer is left."
        },
        "таблица умножения": {
            "review": "%1 × %2 = %3, while %4 × %5 = %6. Neighbouring rows of the table are a whole number apart, not one — that is why the gap here came out so big."
        }
    },
    paradoxes: {
        "3": {
            "body": "Start with 1 and 1, then keep adding the last two numbers: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, then 13, 21, 34… More than 800 years ago the Italian Leonardo of Pisa described this sequence in his book — today we call him Fibonacci.\n\nLater it turned out that nature \"counts\" the same way. Take a pine cone and count the spirals of its scales: often there are 8 one way and 13 the other — two neighbouring numbers of the sequence. A sunflower has spirals of seeds: 34 and 55, and in big ones 55 and 89."
        },
        "6": {
            "hook": "Take one sweet from a heap — it is still a heap. But what if you keep going?",
            "body": "20 sweets are definitely a heap. Eat one: 19 is still a heap — one sweet makes no difference. And so on, step by step, until only one sweet is left — and nobody would call that a heap. So where was the line? There is none: the word \"heap\" has no exact number. The ancient Greeks were already arguing about it.\n\nThat is why rules use numbers, not \"lots\": \"for children under 12\", \"no more than 10 items\". You cannot argue with a number.",
            "probe": "Every day you eat 4 of the 20 sweets. After 4 days: 20 − 4 − 4 − 4 − 4 = ? Is it still a heap?",
            "answer": "4 sweets. Whether that is a heap is up to you: there is no exact answer — and that is the paradox."
        },
        "7": {
            "hook": "The travellers paid 27 coins, and the porter kept 2. So where is the thirtieth?",
            "body": "Three travellers paid 30 coins for a room. The innkeeper remembered that the room cost only 25 and sent the porter to give back 5. Five does not split three ways, so he gave each traveller one coin and kept two for himself. So each paid 9, together 27, plus the porter's 2 — that makes 29. Where is the thirtieth?\n\nWork out where every coin is. Of the travellers' 27 coins, 25 are with the innkeeper and 2 with the porter. And 3 more went back into the travellers' pockets: 27 + 3 = 30. All the coins are there! The mistake is adding 2 to 27: those two coins are already part of the 27.",
            "probe": "The travellers gave 27, and the innkeeper has 25. How many does the porter have? 27 − 25 = ?",
            "answer": "2. Those 2 coins are part of the 27, so you cannot add them to 27. The right count: 25 with the innkeeper + 2 with the porter + 3 given back to the travellers = 30."
        },
        "10": {
            "body": "Every time you fold a sheet in half, the number of layers doubles: 1, 2, 4, 8… Try it — an ordinary sheet will not fold more than seven or eight times. In 2002 a schoolgirl, Britney Gallivan, folded a long strip of paper 12 times and set a record.\n\nThe catch is how fast doubling grows. A sheet is thinner than a millimetre, but after 42 folds there would be more than four trillion layers — and such a stack would reach all the way to the Moon."
        },
        "12": {
            "body": "Bees build their combs out of hexagons, and neighbouring cells share a wall. So there are fewer walls than it seems — which means less wax is needed.\n\nPeople were already asking why honeycombs are hexagonal in ancient Rome. But it was only in 1999 that the mathematician Thomas Hales proved that hexagonal cells take the least wax of all."
        },
        "15": {
            "probe": "10 sweets shared fairly between two: 10 ÷ 2 = ?",
            "answer": "5. That is just how they lie in the picture: two rows of five sweets on the plate."
        },
        "16": {
            "hook": "Twelve sweets for zero friends — how many does each one get?",
            "body": "Division is checked by multiplication: 15 ÷ 3 = 5, because 5 × 3 = 15. Let’s try 12 ÷ 0: we need a number that gives 12 when multiplied by 0. But any number multiplied by 0 gives 0. There is no such number — the problem simply has no answer.\n\nPeople puzzled over this for centuries: back in the 12th century the Indian mathematician Bhaskara called such an answer infinity. But 0 ÷ 12 is fine: zero sweets for twelve friends, zero each.",
            "probe": "12 sweets for four friends: 12 ÷ 4 = ? Check with multiplication: the answer × 4 must make 12.",
            "answer": "3. 3 × 4 = 12: each of the four has three sweets on their plate. And there is no way to hand any out to the empty bench — there are zero friends there."
        },
        "18": {
            "body": "Achilles runs 5 times faster than the tortoise and gives it a 100-metre head start. By the time he reaches the spot where the tortoise was, it has crawled a little further. By the time he reaches that new spot, it is a little ahead again. And so on forever: it seems he can never catch up.\n\nBut the stretches keep getting shorter: each one is 5 times smaller than the one before. Together they add up not to infinity but to exactly 125 metres. That is where Achilles catches the tortoise.",
            "answer": "20 metres. Just like in the picture: five big footprints behind Achilles, and a single small one behind the tortoise."
        },
        "20": {
            "hook": "In ancient China numbers had colours: a red rod meant \"have\", a black one meant \"owe\".",
            "body": "Two thousand years ago, Chinese mathematicians calculated with rods on a board ruled into squares. A red rod stood for what you have, and a black rod for what you owe. A red rod and a black rod cancelled each other out: put them side by side, and you can take both away.\n\nSo in China people calculated with negative numbers more than a thousand years before Europe. The rules are written down in the book \"The Nine Chapters on the Mathematical Art\", and in 263 the mathematician Liu Hui explained why the rods came in two colours: so as not to mix up \"have\" and \"owe\"."
        },
        "21": {
            "hook": "There is a shore where you stand 430 metres below sea level.",
            "body": "The Dead Sea is the lowest place on land. Its shore lies about 430 metres below the level of the ocean and sinks by about another metre every year: the water of the River Jordan, which fills the sea, is taken for fields and cities.\n\nIts water is almost ten times saltier than the ocean, so you can lie on it as if on a mattress. And on the shore you can see steps: each one is an old shoreline that the water has already left."
        }
    }
}, 'en');
