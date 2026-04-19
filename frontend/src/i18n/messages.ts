import type { Locale } from './types'

/** All UI copy — Kazakh & Russian only */
export const messages: Record<
  Locale,
  {
    nav: {
      brand: string
      services: string
      pricing: string
      gallery: string
      about: string
      book: string
      reserve: string
      menuOpen: string
      menuClose: string
      polls: string
      accountLogin: string
    }
    hero: {
      eyebrow: string
      title: string
      subtitle: string
      ctaBook: string
      ctaServices: string
    }
    booking: {
      title: string
      subtitle: string
      dateLabel: string
      timeLabel: string
      nameLabel: string
      phoneLabel: string
      submit: string
      noSlots: string
      pickDateFirst: string
      pickTime: string
      success: string
      errSlotTaken: string
      errInvalid: string
      errGeneric: string
    }
    services: {
      kicker: string
      title: string
      lead: string
      ps5Title: string
      ps5Desc: string
      vipTitle: string
      vipDesc: string
      tourTitle: string
      tourDesc: string
    }
    pricing: {
      kicker: string
      title: string
      lead: string
      popular: string
      hourlyName: string
      hourlyUnit: string
      hourlyDesc: string
      hourlyF1: string
      hourlyF2: string
      hourlyF3: string
      hourlyCta: string
      vipName: string
      vipUnit: string
      vipDesc: string
      vipF1: string
      vipF2: string
      vipF3: string
      vipCta: string
      tourName: string
      tourUnit: string
      tourDesc: string
      tourF1: string
      tourF2: string
      tourF3: string
      tourCta: string
    }
    gallery: {
      kicker: string
      title: string
      lead: string
      alt1: string
      alt2: string
      alt3: string
      alt4: string
      alt5: string
      alt6: string
    }
    about: {
      kicker: string
      title: string
      body: string
      p1Title: string
      p1Body: string
      p2Title: string
      p2Body: string
      p3Title: string
      p3Body: string
    }
    contact: {
      kicker: string
      title: string
      lead: string
      name: string
      email: string
      date: string
      message: string
      send: string
      sent: string
      visit: string
      address: string
      hours: string
      mapTitle: string
      mapHint: string
      namePh: string
      emailPh: string
      msgPh: string
    }
    footer: {
      line1: string
      line2: string
    }
    loader: {
      status: string
    }
    pollsPage: {
      title: string
      loading: string
      error: string
      empty: string
      vote: string
      thanks: string
      needLogin: string
      loginTitle: string
      username: string
      password: string
      submit: string
      logout: string
      backHome: string
      votes: string
    }
  }
> = {
  kk: {
    nav: {
      brand: 'Nova Lounge',
      services: 'Қызметтер',
      pricing: 'Бағалар',
      gallery: 'Галерея',
      about: 'Біз туралы',
      book: 'Бронь',
      reserve: 'Броньдау',
      menuOpen: 'Мәзірді ашу',
      menuClose: 'Мәзірді жабу',
      polls: 'Сауалнамалар',
      accountLogin: 'Кіру',
    },
    hero: {
      eyebrow: 'PlayStation · Premium lounge',
      title: 'Ойынның келесі деңгейі',
      subtitle:
        'Жеке бөлмелер, кәсіби дисплейлер және люкс іс-шараға ұқсас атмосфера — бәрі бір орында.',
      ctaBook: 'Бронь жасау',
      ctaServices: 'Қызметтерді қарау',
    },
    booking: {
      title: 'Онлайн бронь',
      subtitle: 'Күн мен уақытты таңдаңыз — біз сізбен растаймыз.',
      dateLabel: 'Күні',
      timeLabel: 'Уақыты',
      nameLabel: 'Аты-жөні',
      phoneLabel: 'Телефон',
      submit: 'Броньды растау',
      noSlots: 'Бос слот жоқ — басқа күнді таңдаңыз.',
      pickDateFirst: 'Алдымен күнді таңдаңыз.',
      pickTime: 'Уақытты таңдаңыз.',
      success: 'Бронь сақталды. Жақында хабарласамыз.',
      errSlotTaken: 'Бұл уақыт әлдеқашан алынған. Басқа слот таңдаңыз.',
      errInvalid: 'Деректерді тексеріңіз.',
      errGeneric: 'Қате орын алды. Қайта көріңіз.',
    },
    services: {
      kicker: 'Не ұсынамыз',
      title: 'Шынымен ойнауға арналған',
      lead: 'Жарыс немесе достармен тыныш кеш — бәрі ойластырылған кеңістікте.',
      ps5Title: 'PS5 ойыны',
      ps5Desc: '4K HDR, төмен кідіріс, ойындар жинағы.',
      vipTitle: 'VIP бөлмелер',
      vipDesc: 'Дыбыс оқшаулау, премиум орындықтар, хост.',
      tourTitle: 'Турнирлер',
      tourDesc: 'Сетка, трансляция, маусымдық сыйлықтар.',
    },
    pricing: {
      kicker: 'Бағалар',
      title: 'Ашық тарифтер',
      lead: 'Түнге сай пакетті таңдаңыз — қысқа сессиядан командалық кешке дейін.',
      popular: 'Танымал',
      hourlyName: 'Сағаттық',
      hourlyUnit: '/ сағ',
      hourlyDesc: 'Ортақ зона, ойын тізімі, премиум құлаққап.',
      hourlyF1: 'Ортақ алаң',
      hourlyF2: 'Сусын мәзірі',
      hourlyF3: 'Бұлтта сақтау',
      hourlyCta: 'Сағаттық таңдау',
      vipName: 'VIP зал',
      vipUnit: '/ 3 сағ',
      vipDesc: 'Жеке бөлме, профиль, concierge.',
      vipF1: '4K OLED қабырға',
      vipF2: 'Мини-бар',
      vipF3: 'Басым бронь',
      vipCta: 'VIP бронь',
      tourName: 'Турнир',
      tourUnit: '/ команда',
      tourDesc: 'Сетка, стрим, рефери.',
      tourF1: '6 станция',
      tourF2: 'Сахна жарығы',
      tourF3: 'Фото сәт',
      tourCta: 'Іс-шараны жоспарлау',
    },
    gallery: {
      kicker: 'Галерея',
      title: 'Зал ішінен',
      lead: 'Қараңғы, тыныш визуал — тағы бір раунд қалдырады.',
      alt1: 'Неонды ойын орны',
      alt2: 'Геймпад жақын',
      alt3: 'Киберспорт атмосферасы',
      alt4: 'Консоль және экран',
      alt5: 'Бәсекелес ойын',
      alt6: 'Неон бөлме',
    },
    about: {
      kicker: 'Біз туралы',
      title: 'Лаунж, LAN емес',
      body:
        'Nova Lounge — PlayStation-қа бағытталған орталық: premium SaaS сияқты тыныш сенімділік, деталь және таза интерфейс. Біз ойнағымыз келетін ортаны құрдық — кинематографиялық, жылдам, заманауи.',
      p1Title: 'Калибрленген кеңістік',
      p1Body: 'Жарық пен дыбыс ойынға сіңіп кету үшін бапталған.',
      p2Title: 'Қонақжайлылық',
      p2Body: 'Ресет, профиль және турнир үшін хосттар дайын.',
      p3Title: 'Әрқашан жаңа',
      p3Body: 'Жабдық жаңартуы флагман консольдермен үйлеседі.',
    },
    contact: {
      kicker: 'Байланыс және бронь',
      title: 'Сессияны бекіту',
      lead: 'Жоспарыңызды жазыңыз — бір жұмыс күнінде қолжетімділікті растаймыз.',
      name: 'Аты-жөні',
      email: 'Email',
      date: 'Қалаған күн',
      message: 'Хабарлама',
      send: 'Жіберу',
      sent: 'Қабылданды — жақында жауап береміз.',
      visit: 'Мекенжай',
      address: '1200 Circuit Ave — 3 қабат\nСан-Франциско, CA',
      hours: 'Күнделікті · 12:00 — 02:00',
      mapTitle: 'Карта орны',
      mapHint: 'Google Maps немесе Mapbox embed',
      namePh: 'Атыңыз',
      emailPh: 'email@мысал.kz',
      msgPh: 'Топ мөлшері, ойындар, VIP немесе сағаттық…',
    },
    footer: {
      line1: 'Nova Lounge · PlayStation ойын орталығы',
      line2: 'React · Tailwind',
    },
    loader: {
      status: 'Жүктелуде…',
    },
    pollsPage: {
      title: 'Сауалнамалар (API)',
      loading: 'Жүктелуде…',
      error: 'Қате',
      empty: 'Әлі сауалнама жоқ немесе көрінбейді.',
      vote: 'Дауыс беру',
      thanks: 'Дауыс есептелді',
      needLogin: 'Дауыс беру үшін Django аккаунтымен кіріңіз.',
      loginTitle: 'Серверге кіру (JWT)',
      username: 'Логин',
      password: 'Құпия сөз',
      submit: 'Кіру',
      logout: 'Шығу',
      backHome: 'Басты бетке',
      votes: 'дауыс',
    },
  },
  ru: {
    nav: {
      brand: 'Nova Lounge',
      services: 'Услуги',
      pricing: 'Цены',
      gallery: 'Галерея',
      about: 'О нас',
      book: 'Бронь',
      reserve: 'Забронировать',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      polls: 'Опросы',
      accountLogin: 'Вход',
    },
    hero: {
      eyebrow: 'PlayStation · Premium lounge',
      title: 'Игровой опыт нового уровня',
      subtitle:
        'Отдельные комнаты, профессиональные экраны и атмосфера люкс-презентации — всё в одном месте.',
      ctaBook: 'Забронировать',
      ctaServices: 'Смотреть услуги',
    },
    booking: {
      title: 'Онлайн-бронирование',
      subtitle: 'Выберите дату и время — мы подтвердим бронь.',
      dateLabel: 'Дата',
      timeLabel: 'Время',
      nameLabel: 'Имя',
      phoneLabel: 'Телефон',
      submit: 'Подтвердить бронь',
      noSlots: 'Нет свободных слотов — выберите другую дату.',
      pickDateFirst: 'Сначала выберите дату.',
      pickTime: 'Выберите время.',
      success: 'Бронь сохранена. Мы скоро свяжемся с вами.',
      errSlotTaken: 'Это время уже занято. Выберите другой слот.',
      errInvalid: 'Проверьте введённые данные.',
      errGeneric: 'Произошла ошибка. Попробуйте снова.',
    },
    services: {
      kicker: 'Что предлагаем',
      title: 'Создано для серьёзной игры',
      lead: 'Всё для соревновательного вечера или спокойной игры с друзьями — в продуманном пространстве.',
      ps5Title: 'Игра на PS5',
      ps5Desc: '4K HDR, низкая задержка, подборка игр.',
      vipTitle: 'VIP-комнаты',
      vipDesc: 'Звукоизоляция, премиум-кресла, персональный хост.',
      tourTitle: 'Турниры',
      tourDesc: 'Сетка, трансляция, сезонные призы.',
    },
    pricing: {
      kicker: 'Цены',
      title: 'Понятные тарифы',
      lead: 'Выберите формат вечера — от короткой сессии до команды на весь зал.',
      popular: 'Популярно',
      hourlyName: 'Почасовой',
      hourlyUnit: '/ ч',
      hourlyDesc: 'Общий зал, ротация игр, премиум-гарнитуры.',
      hourlyF1: 'Общий зал',
      hourlyF2: 'Бар с напитками',
      hourlyF3: 'Облачные сохранения',
      hourlyCta: 'Выбрать почасовой',
      vipName: 'VIP-зал',
      vipUnit: '/ 3 ч',
      vipDesc: 'Отдельная комната, профиль, консьерж.',
      vipF1: 'Стена 4K OLED',
      vipF2: 'Мини-бар',
      vipF3: 'Приоритетная бронь',
      vipCta: 'Забронировать VIP',
      tourName: 'Турнир',
      tourUnit: '/ команда',
      tourDesc: 'Сетка, стрим, судья.',
      tourF1: '6 станций',
      tourF2: 'Световое оформление',
      tourF3: 'Фото-зона',
      tourCta: 'Запланировать событие',
    },
    gallery: {
      kicker: 'Галерея',
      title: 'Внутри лаунжа',
      lead: 'Тёмный, спокойный визуал — хочется остаться ещё на раунд.',
      alt1: 'Игровая зона с неоном',
      alt2: 'Геймпад крупным планом',
      alt3: 'Атмосфера киберспорта',
      alt4: 'Консоль и экран',
      alt5: 'Соревновательная игра',
      alt6: 'Неоновая комната',
    },
    about: {
      kicker: 'О нас',
      title: 'Лаунж, а не LAN-подвал',
      body:
        'Nova Lounge — игровой центр вокруг PlayStation, собранный как премиальный SaaS: спокойная уверенность, детали и ноль визуального шума. Мы построили место, в котором хотим играть — кинематографично, быстро, современно.',
      p1Title: 'Выверенное пространство',
      p1Body: 'Свет и акустика настроены так, чтобы зал «исчезал» в игре.',
      p2Title: 'Гостеприимство',
      p2Body: 'Хосты помогают с сбросом, профилями и турнирной логистикой.',
      p3Title: 'Всегда актуально',
      p3Body: 'Обновление железа в ритме флагманских консолей.',
    },
    contact: {
      kicker: 'Контакты и бронь',
      title: 'Зафиксируйте сессию',
      lead: 'Расскажите о планах — подтвердим доступность в течение рабочего дня.',
      name: 'Имя',
      email: 'Email',
      date: 'Предпочтительная дата',
      message: 'Сообщение',
      send: 'Отправить',
      sent: 'Принято — скоро ответим.',
      visit: 'Визит',
      address: '1200 Circuit Ave — этаж 3\nСан-Франциско, CA',
      hours: 'Ежедневно · 12:00 — 02:00',
      mapTitle: 'Место на карте',
      mapHint: 'Сюда вставьте Google Maps или Mapbox',
      namePh: 'Ваше имя',
      emailPh: 'you@example.com',
      msgPh: 'Размер компании, игры, VIP или почасовой…',
    },
    footer: {
      line1: 'Nova Lounge · игровой центр PlayStation',
      line2: 'React · Tailwind',
    },
    loader: {
      status: 'Загрузка…',
    },
    pollsPage: {
      title: 'Опросы (API)',
      loading: 'Загрузка…',
      error: 'Ошибка',
      empty: 'Пока нет опросов или нет доступа.',
      vote: 'Голосовать',
      thanks: 'Голос учтён',
      needLogin: 'Войдите с аккаунтом Django, чтобы голосовать.',
      loginTitle: 'Вход на сервер (JWT)',
      username: 'Логин',
      password: 'Пароль',
      submit: 'Войти',
      logout: 'Выйти',
      backHome: 'На главную',
      votes: 'голосов',
    },
  },
}
