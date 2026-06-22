import type { Chapter } from '../../engine/types';

export const demoChapter: Chapter = {
  id: 'prologue',
  title: 'Пролог: Первый день',
  description: 'Знакомство с жизнью новобранца. Путь от гражданской жизни к военной дисциплине.',
  startScene: 'intro_01',
  scenes: {
    // === INTRO ===
    intro_01: {
      id: 'intro_01',
      background: 'barracks_morning',
      text: 'Рассвет едва пробивался сквозь тяжёлые облака, когда автобус остановился у массивных ворот воинской части.',
      nextScene: 'intro_02',
      transition: 'fade',
    },
    
    intro_02: {
      id: 'intro_02',
      background: 'barracks_morning',
      character: 'soldier',
      expression: 'worried',
      speaker: 'Рассказчик',
      text: 'Три месяца назад ты был обычным студентом. Теперь — рядовой запаса, впервые переступающий порог учебного центра.',
      nextScene: 'intro_03',
      transition: 'fade',
    },
    
    intro_03: {
      id: 'intro_03',
      background: 'barracks_morning',
      text: 'Новобранцы столпились у входа, держа в руках вещмешки и документы. Кто-то нервно оглядывался, кто-то стоял с каменным лицом.',
      choices: [
        {
          id: 'intro_03_look_around',
          text: 'Осмотреться по сторонам',
          effects: { variables: { morale: 1 } },
          nextScene: 'intro_03_look',
        },
        {
          id: 'intro_03_calm_down',
          text: 'Успокоиться и сосредоточиться',
          effects: { variables: { morale: 0, health: 0 } },
          nextScene: 'intro_03_calm',
        },
        {
          id: 'intro_03_nervous',
          text: 'Чувствовать нарастающую тревогу',
          effects: { variables: { morale: -1 } },
          nextScene: 'intro_03_nervous',
        },
      ],
    },
    
    intro_03_look: {
      id: 'intro_03_look',
      background: 'barracks_morning',
      text: 'Ты замечаешь высокого мужчину в камуфляже, наблюдающего за новичками из-под козырька КПП. Его взгляд задерживается на тебе на мгновение.',
      nextScene: 'intro_04',
    },
    
    intro_03_calm: {
      id: 'intro_03_calm',
      background: 'barracks_morning',
      text: 'Ты делаешь глубокий вдох и выдыхаешь. В голове проясняется. Главное сейчас — не показывать страх.',
      nextScene: 'intro_04',
    },
    
    intro_03_nervous: {
      id: 'intro_03_nervous',
      background: 'barracks_morning',
      text: 'Желудок сжимается. Вокруг — незнакомые люди в одинаковой форме. Где-то внутри шевелится мысль: «А что если я не справлюсь?»',
      nextScene: 'intro_04',
    },
    
    // === MEETING ===
    intro_04: {
      id: 'intro_04',
      background: 'barracks_yard',
      character: 'commander',
      expression: 'serious',
      speaker: 'Командир роты',
      text: 'Внимание! Я — капитан Волков. На ближайшие три месяца я отвечаю за вашу подготовку. Здесь нет гражданских — только бойцы.',
      nextScene: 'intro_05',
    },
    
    intro_05: {
      id: 'intro_05',
      background: 'barracks_yard',
      character: 'commander',
      expression: 'serious',
      speaker: 'Командир роты',
      text: 'Каждый из вас прошёл медкомиссию. Каждый принёс присягу. Теперь — ваша задача стать настоящим солдатом.',
      nextScene: 'intro_06',
    },
    
    intro_06: {
      id: 'intro_06',
      background: 'barracks_yard',
      character: 'sergeant',
      expression: 'neutral',
      speaker: 'Старший сержант Петров',
      text: 'Старший сержант Петров к вашим услугам. Я буду вашим непосредственным наставником. Запомните: армия — это дисциплина, порядок и взаимовыручка.',
      choices: [
        {
          id: 'intro_06_confident',
          text: 'Смотреть прямо, не отводя глаз',
          effects: { variables: { trust: 2 } },
          nextScene: 'intro_06_confident',
        },
        {
          id: 'intro_06_quiet',
          text: 'Слушать молча, впитывая информацию',
          effects: { variables: { morale: 1 } },
          nextScene: 'intro_06_quiet',
        },
        {
          id: 'intro_06_nod',
          text: 'Кивнуть в знак понимания',
          effects: { variables: { trust: 1 } },
          nextScene: 'intro_06_quiet',
        },
      ],
    },
    
    intro_06_confident: {
      id: 'intro_06_confident',
      background: 'barracks_yard',
      character: 'sergeant',
      expression: 'happy',
      speaker: 'Старший сержант Петров',
      text: 'Хорошо, вижу характер. Это пригодится. Рядовой... как тебя по имени?',
      nextScene: 'intro_07',
    },
    
    intro_06_quiet: {
      id: 'intro_06_quiet',
      background: 'barracks_yard',
      character: 'sergeant',
      expression: 'neutral',
      speaker: 'Старший сержант Петров',
      text: 'Молчание — золото, но не здесь. В бою молчание стоит жизней. Привыкай говорить, боец. Рядовой... как тебя?',
      nextScene: 'intro_07',
    },
    
    // === PERSONAL INTRODUCTION ===
    intro_07: {
      id: 'intro_07',
      background: 'barracks_yard',
      character: 'commander',
      expression: 'neutral',
      speaker: 'Командир роты',
      text: 'Хватит церемоний. Все в казарму, на распределение по взводам. Старший сержант, начинайте.',
      nextScene: 'intro_08',
    },
    
    intro_08: {
      id: 'intro_08',
      background: 'barracks_indoor',
      character: 'sergeant',
      expression: 'serious',
      speaker: 'Старший сержант Петров',
      text: 'Слушай сюда. Это твоя койка. Верхний ящик — для личных вещей. Нижний — для формы. формуляр — через неделю.',
      nextScene: 'intro_09',
    },
    
    intro_09: {
      id: 'intro_09',
      background: 'barracks_indoor',
      character: 'soldier',
      expression: 'worried',
      speaker: 'Рассказчик',
      text: 'Ты кладёшь вещмешок на койку. Матрас тонкий, но выглядит чистым. Рядом уже лежит армейская форма — защитного цвета, с новым запахом ткани.',
      choices: [
        {
          id: 'intro_09_questions',
          text: 'Задать вопросы сержанту',
          effects: { variables: { trust: 1 } },
          nextScene: 'intro_09_questions',
        },
        {
          id: 'intro_09_explore',
          text: 'Осмотреться в казарме',
          effects: { variables: { morale: 1 } },
          nextScene: 'intro_09_explore',
        },
        {
          id: 'intro_09_think',
          text: 'Присесть и обдумать ситуацию',
          effects: { variables: { morale: 0 } },
          nextScene: 'intro_09_think',
        },
      ],
    },
    
    intro_09_questions: {
      id: 'intro_09_questions',
      background: 'barracks_indoor',
      character: 'sergeant',
      expression: 'neutral',
      speaker: 'Старший сержант Петров',
      text: 'Вопросы — хорошо. Значит, думаешь головой. Спрашивай, но сначала — внимательно слушай. На инструктаже всё объяснят.',
      nextScene: 'intro_10',
    },
    
    intro_09_explore: {
      id: 'intro_09_explore',
      background: 'barracks_indoor',
      text: 'Казарма большая, светлая. Двадцать коек, аккуратно заправленных. Шкафчики для обуви у входа. В углу — красный уголок с портретами.',
      nextScene: 'intro_10',
    },
    
    intro_09_think: {
      id: 'intro_09_think',
      background: 'barracks_indoor',
      text: 'Три месяца. Всего три месяца. Нужно выдержать. Родители ждут. Друзья тоже. Ты здесь не один.',
      nextScene: 'intro_10',
    },
    
    // === TRAINING BEGINS ===
    intro_10: {
      id: 'intro_10',
      background: 'training_field',
      character: 'sergeant',
      expression: 'serious',
      speaker: 'Старший сержант Петров',
      text: 'Первый день — самый важный. Он показывает, кто готов, а кто нет. Сейчас построение, потом — общая физическая подготовка.',
      nextScene: 'intro_11',
    },
    
    intro_11: {
      id: 'intro_11',
      background: 'training_field',
      character: 'commander',
      expression: 'serious',
      speaker: 'Командир роты',
      text: 'Физическая подготовка — фундамент всего. Слабый солдат — мёртвый солдат. На поле боя нет вторых шансов.',
      choices: [
        {
          id: 'intro_11_determined',
          text: 'Мысленно настроиться на максимум',
          effects: { variables: { health: 0, morale: 2 } },
          nextScene: 'intro_11_determined',
        },
        {
          id: 'intro_11_aware',
          text: 'Оценить свои физические возможности',
          effects: { variables: { health: 0, morale: 1 } },
          nextScene: 'intro_11_aware',
        },
        {
          id: 'intro_11_nervous',
          text: 'Вспомнить, что последний раз занимался спортом давно',
          effects: { variables: { morale: -1 } },
          nextScene: 'intro_11_nervous',
        },
      ],
    },
    
    intro_11_determined: {
      id: 'intro_11_determined',
      background: 'training_field',
      character: 'soldier',
      expression: 'determined',
      speaker: 'Рассказчик',
      text: 'Внутри что-то переключается. Страх трансформируется в решимость. Ты здесь не случайно.',
      nextScene: 'intro_12',
    },
    
    intro_11_aware: {
      id: 'intro_11_aware',
      background: 'training_field',
      character: 'soldier',
      expression: 'neutral',
      speaker: 'Рассказчик',
      text: 'Ты прикидываешь: бег, отжимания, пресс... Средние показатели. Но для прохождения должно хватить.',
      nextScene: 'intro_12',
    },
    
    intro_11_nervous: {
      id: 'intro_11_nervous',
      background: 'training_field',
      character: 'soldier',
      expression: 'worried',
      speaker: 'Рассказчик',
      text: 'Последний раз ты бегал больше километра полгода назад. Сейчас придётся несладко...',
      nextScene: 'intro_12',
    },
    
    // === PHYSICAL TRAINING ===
    intro_12: {
      id: 'intro_12',
      background: 'training_field',
      character: 'sergeant',
      expression: 'happy',
      speaker: 'Старший сержант Петров',
      text: 'На старт! Дистанция — три километра. Время нормы — пятнадцать минут. Кто не укладывается — дополнительные упражнения.',
      nextScene: 'intro_13',
    },
    
    intro_13: {
      id: 'intro_13',
      background: 'training_field',
      text: 'Прозвучала команда. Ты рванул с места, стараясь не сбить дыхание с первых метров. Ноги сами несут вперёд.',
      choices: [
        {
          id: 'intro_13_pace',
          text: 'Выбрать ровный темп и держать его',
          effects: { variables: { health: 2 } },
          nextScene: 'intro_13_pace',
        },
        {
          id: 'intro_13_sprint',
          text: 'Бежать изо всех сил сразу',
          effects: { variables: { health: -2, morale: 1 } },
          nextScene: 'intro_13_sprint',
        },
        {
          id: 'intro_13_follow',
          text: 'Держаться за лидером группы',
          effects: { variables: { health: 0, morale: 0 } },
          nextScene: 'intro_13_follow',
        },
      ],
    },
    
    intro_13_pace: {
      id: 'intro_13_pace',
      background: 'training_field',
      text: 'Ты нашёл свой ритм. Дыхание ровное, ноги работают как часы. К отметке километра ты всё ещё держишься в первой половине группы.',
      nextScene: 'intro_14',
    },
    
    intro_13_sprint: {
      id: 'intro_13_sprint',
      background: 'training_field',
      text: 'Первые пятьсот метров ты лидируешь. Дыхание горит в груди. На втором километре силы начинают заканчиваться...',
      nextScene: 'intro_14',
    },
    
    intro_13_follow: {
      id: 'intro_13_follow',
      background: 'training_field',
      text: 'Ты бежишь за плечом парня спереди. Он держит неплохой темп. Главное — не отстать.',
      nextScene: 'intro_14',
    },
    
    // === AFTER TRAINING ===
    intro_14: {
      id: 'intro_14',
      background: 'training_field',
      character: 'sergeant',
      expression: 'neutral',
      speaker: 'Старший сержант Петров',
      text: 'Стоп! Время! Отличные результаты. Вижу, не все из вас офисные крысы, как я думал.',
      nextScene: 'intro_15',
    },
    
    intro_15: {
      id: 'intro_15',
      background: 'barracks_indoor',
      character: 'soldier',
      expression: 'neutral',
      speaker: 'Рассказчик',
      text: 'Ты лежишь на койке, восстанавливая дыхание. Тело гудит, ноет. Но внутри — странное чувство удовлетворения.',
      choices: [
        {
          id: 'intro_15_talk',
          text: 'Поговорить с соседом по койке',
          effects: { variables: { trust: 1 } },
          nextScene: 'intro_15_talk',
        },
        {
          id: 'intro_15_rest',
          text: 'Просто отдыхать в тишине',
          effects: { variables: { health: 2 } },
          nextScene: 'intro_15_rest',
        },
        {
          id: 'intro_15_think',
          text: 'Думать о том, что будет завтра',
          effects: { variables: { morale: 1 } },
          nextScene: 'intro_15_think',
        },
      ],
    },
    
    intro_15_talk: {
      id: 'intro_15_talk',
      background: 'barracks_indoor',
      character: 'soldier',
      expression: 'neutral',
      speaker: 'Сосед по койке',
      text: 'Ну как, выжил? Меня зовут Алексей, из Воронежа. До армии работал на заводе. Тяжело, но терпимо.',
      nextScene: 'intro_16',
    },
    
    intro_15_rest: {
      id: 'intro_15_rest',
      background: 'barracks_indoor',
      text: 'Ты закрываешь глаза. Можно не думать ни о чём. Просто лежать и слушать, как гудят трубы отопления.',
      nextScene: 'intro_16',
    },
    
    intro_15_think: {
      id: 'intro_15_think',
      background: 'barracks_indoor',
      character: 'soldier',
      expression: 'determined',
      speaker: 'Рассказчик',
      text: 'Завтра будет ещё труднее. Но ты справишься. Ты должен справиться.',
      nextScene: 'intro_16',
    },
    
    // === EVENING ===
    intro_16: {
      id: 'intro_16',
      background: 'barracks_indoor',
      character: 'sergeant',
      expression: 'neutral',
      speaker: 'Старший сержант Петров',
      text: 'Вечерняя поверка! Все на месте. Завтра подъём в шесть ноль-ноль. Отбой.',
      nextScene: 'intro_17',
    },
    
    intro_17: {
      id: 'intro_17',
      background: 'barracks_night',
      text: 'Тусклый свет в казарме погас. Ты лежишь в темноте, слушая храп соседей и далёкий лай сторожевой собаки.',
      nextScene: 'intro_18',
    },
    
    intro_18: {
      id: 'intro_18',
      background: 'barracks_night',
      character: 'soldier',
      expression: 'neutral',
      speaker: 'Рассказчик',
      text: 'Первый день позади. Он был тяжёлым, но ты выстоял. Впереди — ещё восемьдесят девять.',
      nextScene: 'intro_ending_check',
    },
    
    // === ENDING BRANCH ===
    intro_ending_check: {
      id: 'intro_ending_check',
      background: 'barracks_night',
      text: '...',
      choices: [
        {
          id: 'intro_good_end',
          text: 'Уснуть с чувством выполненного долга',
          condition: { variable: 'morale', operator: 'gte', value: 5 },
          nextScene: 'intro_ending_good',
        },
        {
          id: 'intro_neutral_end',
          text: 'Просто уснуть',
          condition: { variable: 'morale', operator: 'gte', value: 2 },
          nextScene: 'intro_ending_neutral',
        },
        {
          id: 'intro_bad_end',
          text: 'Долго ворочаться без сна',
          nextScene: 'intro_ending_bad',
        },
      ],
    },
    
    intro_ending_good: {
      id: 'intro_ending_good',
      background: 'barracks_night',
      character: 'soldier',
      expression: 'happy',
      speaker: 'Рассказчик',
      text: 'Ты закрываешь глаза с улыбкой. Сегодняшний день показал: ты сильнее, чем думал. Армия не сломает тебя — она сделает сильнее.',
      isEnding: true,
      endingId: 'intro_good',
      nextScene: 'main_menu_return',
    },
    
    intro_ending_neutral: {
      id: 'intro_ending_neutral',
      background: 'barracks_night',
      character: 'soldier',
      expression: 'neutral',
      speaker: 'Рассказчик',
      text: 'Ты проваливаешься в сон без сновидений. Первый день пройден. Впереди — долгий путь.',
      isEnding: true,
      endingId: 'intro_neutral',
      nextScene: 'main_menu_return',
    },
    
    intro_ending_bad: {
      id: 'intro_ending_bad',
      background: 'barracks_night',
      character: 'soldier',
      expression: 'worried',
      speaker: 'Рассказчик',
      text: 'Сомнения грызут тебя до рассвета. Справишься ли ты? Хватит ли сил? Ответ придёт завтра... или не придёт никогда.',
      isEnding: true,
      endingId: 'intro_bad',
      nextScene: 'main_menu_return',
    },
    
    main_menu_return: {
      id: 'main_menu_return',
      background: 'menu_background',
      text: '[Конец демо-главы]',
      nextScene: '__END__',
    },
  },
};
