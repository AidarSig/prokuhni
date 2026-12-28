# ПРО КУХНИ · Ижевск

Источники сведений о компании — [три снимка живого сайта](old-site/screens/), [сохранённая страница](old-site/прокухни18.рф.html) и [её файлы](old-site/прокухни18.рф_files/). Пути в кодовых фрагментах даны от корня проекта. В ссылках на изображения ниже сохранены адреса из атрибутов `data-original`, включая те, которые браузер не сохранил на диск.

## Сверка с живым сайтом

Полностраничный [снимок](old-site/screens/xn--18-vlchpegi3au.xn--p1ai_.png) показывает обложку, преимущества, сетку из 20 коллекций по четыре в ряд, две галереи портфолио, процесс и подвал. Часть динамического контента на нём не отрисована. Названия моделей, формы и 12 видеообзоров VK восстановлены по HTML и локальным копиям плееров. На снимках 03.55.52 и 03.56.00 читаются закреплённая шапка, предложения, сроки и порядок шести этапов.

| Блок старого сайта | Что видно и что сохраняем |
| --- | --- |
| Шапка | Логотип, телефон, полный адрес, обратный звонок. Пять переходов к преимуществам, кухням вживую, дизайн-проектам, выполненным работам и этапам. |
| Обложка и плавающая связь | Кухни по размерам заказчика, кнопка бесплатного замера, расчёт по сообщению «начать» за 10 минут. |
| Преимущества | Четыре числовых акцента и две иллюстрации с замером и сборкой. Повторный переход к замеру. |
| Кухни вживую | 12 коллекционных видео VK, исходные ссылки ниже. |
| Дизайн-проекты | 20 моделей с галереями, характеристиками и запросом расчёта. Пять пометок NEW, две HIT. |
| Портфолио | Пять фотографий кухонь (333–337) и три фотографии другой мебели (338–340). |
| Как мы работаем | Шесть шагов в порядке со снимка 03.56.00. |
| Подвал | Логотип, авторская подпись, упоминание политики конфиденциальности, контакты. |
| Формы | Звонок — имя и телефон. Замер — дополнительно адрес. В обеих формах есть согласие и подтверждение отправки. |

## Суть предложения

Современные кухонные гарнитуры на заказ по размерам клиента. Исходный заголовок — «Кухни, которые вдохновляют». Главное действие — заказать бесплатный замер. В карточках кухонь предлагается рассчитать стоимость.

- Бесплатный замер по всей Удмуртии. Бесплатная консультация 24/7.
- Онлайн-расчёт кухни за 10 минут. Для начала переписки сайт предлагает написать «начать».
- 3D-макет кухни в подарок. В описании работы он назван фотореалистичным рендером.
- 15 лет опыта по данным страницы. Год основания не указан.
- Подбор материалов под бюджет, помощь с расстановкой розеток.
- Профессиональная сборка и монтаж, аккуратность на каждом этапе, чистота после установки.

## Контакты

- Сайт [прокухни18.рф](https://xn--18-vlchpegi3au.xn--p1ai/).
- Телефон [+7 (958) 843-99-25](tel:+79588439925).
- Ижевск, ул. Буммашевская, 7/8, здание «ВЕГА», 2-й этаж, офис № 25, склад № 3.
- [WhatsApp](https://wa.me/79588439925?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%21%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B5%D0%B1%D0%B5%D0%BB%D1%8C.) с исходным текстом «Привет! Я хочу заказать мебель.» и [VK Messenger](https://vk.me/prokuhni18).
- Авторская подпись «© projectkitchen18 2024».

## Сценарий работы

1. Заявка. Консультация и бесплатный замер по всей Удмуртии.
2. Проект. Онлайн-расчёт за 10 минут и рендер в подарок.
3. Замер. Повторено предложение бесплатного выезда и консультации.
4. Время на сравнение с конкурентами.
5. Выбор материалов и заключение договора.
6. Сборка кухни мастерами.

## Ограничения исходника

В каталоге 20 моделей. Цены в HTML пустые, виден только знак «р.» в скрытых полях. Нет тарифов для автоматического расчёта, сроков изготовления, стоимости и сроков работ портфолио, условий гарантии, часов работы офиса, адреса электронной почты или контакта Telegram. Режим 24/7 относится к консультациям. Отдельного текста политики конфиденциальности в архиве нет. «Мелисса» в каталоге названа «Мелиса» в карточке. Изображения каталога не следует выдавать за фотографии выполненных заказов.

## Решения для новой страницы

- Видео для обложки предоставлено отдельно в `input/hero-video.mp4` (10 секунд, 1280 × 720). В `public/hero-frames/` подготовлены 110 WebP-кадров. Крупный левый заголовок оставляет открытой подсветку рабочей зоны справа.
- Основной фон #0A0A0C, панели #141417, текст #FAF9F6, вторичный текст #D3D2D0, кнопки #E00000. Onest во всех элементах. Вместо отдельной карточки на каждую цифру — общая полоса фактов. В портфолио фотографии заказов отделены от визуализаций и видео.
- Схема для ПК — `[логотип | меню | телефон | звонок] [текст + расчёт | интерьер] [факты] [галерея] [проект | квиз] [этапы] [замер | форма] [контакты]`. На телефоне блоки идут в одну колонку, меню открывается отдельно.
- Квиз — новый сценарий. Планировки показаны на изображениях 16, 20 и 10, материалы взяты из карточек моделей. Ответы передаются для расчёта менеджером. Telegram в квизе означает предпочтение клиента, публичной ссылки на аккаунт студии нет.

## Локальные материалы

- Оригинальный логотип из шапки — [_.png](old-site/прокухни18.рф_files/_.png), 500 × 104. Файл `public/logo.png` скопирован без изменений.
- Кадр первого экрана восстановлен по ссылке из rec2432290211. Дополнительные кадры — «Марта» и «Лофт». Их версии в `public/images/` имеют ширину 960 пикселей и исходную ширину файла.
- Остальные WebP лежат в `src/assets/kitchens/` и не включаются в сборку первого экрана. Повторы с одним URL используют общий файл.
- [input/old-site/прокухни18.рф_files/__5.png](old-site/прокухни18.рф_files/__5.png) — иконка.
- [input/old-site/прокухни18.рф_files/__3.png](old-site/прокухни18.рф_files/__3.png) — иконка.
- [input/old-site/прокухни18.рф_files/__6.png](old-site/прокухни18.рф_files/__6.png) — иконка.
- [input/old-site/прокухни18.рф_files/__4.png](old-site/прокухни18.рф_files/__4.png) — иконка.
- [input/old-site/прокухни18.рф_files/_.jpg](old-site/прокухни18.рф_files/_.jpg) — монтажник.
- [input/old-site/прокухни18.рф_files/17829984946a4665de5c.png](old-site/прокухни18.рф_files/17829984946a4665de5c.png) — кухня и чертёж.
- [input/old-site/прокухни18.рф_files/photo.png](old-site/прокухни18.рф_files/photo.png) — графика подвала.

## Содержимое исходной страницы

Тексты приведены в порядке HTML, включая всплывающие карточки. Пробелы нормализованы, повторы ссылок внутри блока убраны. В конструкторе части фраз и номера шагов позиционировались отдельно, их смысловой порядок приведён выше. В каталоге опущены скрытые пустые поля валюты.

### Шапка и мобильная навигация · rec671031030

- Наши преимущества
- Наши кухни в живую
- Дизайн проекты
- Наши проекты
- Как мы работаем
- Телефон: +7-958-843-99-25
- г. Ижевск, ул. Буммашевская 7/8, здание "ВЕГА"
- 2-ой этаж, оф. №25, склад №3
- Заказать обратный звонок
- Наши преимущества
- Наши кухни в живую
- Дизайн проекты
- Наши проекты
- Как мы работаем

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/>
- <https://xn--18-vlchpegi3au.xn--p1ai/#rec671190902>
- <https://xn--18-vlchpegi3au.xn--p1ai/#rec671026643>
- <https://xn--18-vlchpegi3au.xn--p1ai/#rec778890233>
- <https://xn--18-vlchpegi3au.xn--p1ai/#rec2446590301>
- <https://xn--18-vlchpegi3au.xn--p1ai/#rec671038352>
- <https://xn--18-vlchpegi3au.xn--p1ai/#obratniyzvonok>

### Обратный звонок · rec672143978

- Заказать обратный звонок
- Оставьте Ваши контакты и мы свяжемся с Вами в ближайшее время!
- Поле «Имя»
- Поле «Ваш номер телефона»
- Я согласен с политикой конфиденциальности
- Отправить
- Сообщение при успехе «Мы свяжемся с Вами в ближайшее время!»
- Переход на https://прокухни18.рф/thanks

### Первый экран · rec2432290211

- ЗАКАЗАТЬ БЕСПЛАТНЫЙ ЗАМЕР
- КУХНИ,
- Современные кухонные гарнитуры
- на заказ ТОЧНО по вашим размерам
- КОТОРЫЕ
- ВДОХНОВЛЯЮТ

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 0 | <https://static.tildacdn.com/tild3435-3934-4531-b235-383462323133/photo.jpg> | [public/images/graphite-1680.webp](../public/images/graphite-1680.webp) |

### Мессенджеры · rec1144326046

- Напиши "начать" и
- мы просчитаем Вам
- кухню за 10 минут
- WhatsApp
- VK Messenger

Ссылки блока

- <https://wa.me/79588439925?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%21%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B5%D0%B1%D0%B5%D0%BB%D1%8C.>
- <https://vk.me/prokuhni18>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 1 | <https://static.tildacdn.com/tild3330-3164-4034-a631-316430333233/free-icon-write-mess.jpg> | Иконка мессенджера |

### Бесплатный замер · rec772902727

- Заказать бесплатный замер
- Оставьте Ваши контакты и мы свяжемся с Вами в ближайшее время!
- Поле «Имя»
- Поле «Ваш номер телефона»
- Поле «Адрес»
- Я согласен с политикой конфиденциальности
- Отправить
- Сообщение при успехе «Мы свяжемся с Вами в ближайшее время!»
- Переход на https://прокухни18.рф/thanks

### Преимущества · rec671190902

- Наши преимущества
- Бесплатная консультация
- 24/7
- 10
- мин.
- просчитаем
- кухню ONLINE
- 3D
- МАКЕТ КУХНИ
- В ПОДАРОК
- 15
- ЛЕТ
- ЗНАЕМ. УМЕЕМ.
- ДЕЛАЕМ
- СОБИРАЮТ
- ПРОФИ
- бесплатный
- ТОЛЬКО
- замер по УР
- Профессиональный монтаж
- аккуратность на каждом этапе. Чистота после установки
- подберем материалы под ВАШ БЮДЖЕТ, БЕЗ ПОТЕРИ КАЧЕСТВА.
- ПОМОЩЬ С РАССТАНОВКОЙ РОЗЕТОК
- ЗАКАЗАТЬ БЕСПЛАТНЫЙ ЗАМЕР

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 2 | <https://static.tildacdn.com/tild6331-3235-4232-a336-393061626537/__5.png> | [input/old-site/прокухни18.рф_files/__5.png](../input/old-site/прокухни18.рф_files/__5.png) |
| 3 | <https://static.tildacdn.com/tild3634-6162-4761-b466-346534326636/__3.png> | [input/old-site/прокухни18.рф_files/__3.png](../input/old-site/прокухни18.рф_files/__3.png) |
| 4 | <https://static.tildacdn.com/tild3565-6135-4566-a430-613539663366/__6.png> | [input/old-site/прокухни18.рф_files/__6.png](../input/old-site/прокухни18.рф_files/__6.png) |
| 5 | <https://static.tildacdn.com/tild3837-6436-4065-b038-333536353265/__4.png> | [input/old-site/прокухни18.рф_files/__4.png](../input/old-site/прокухни18.рф_files/__4.png) |
| 6 | <https://static.tildacdn.com/tild3634-6565-4237-b635-326532396138/_.jpg> | [src/assets/kitchens/6.webp](../src/assets/kitchens/6.webp) |
| 7 | <https://static.tildacdn.com/tild6131-3066-4136-b232-653034356636/17829984946a4665de5c.png> | [src/assets/kitchens/7.webp](../src/assets/kitchens/7.webp) |

### Наши кухни вживую · rec671026643

- [Коллекция "Арка"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239315&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext.html)
- [Коллекция "Гарда"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239316&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%281%29.html)
- [Коллекция "Квадро"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239317&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%282%29.html)
- [Коллекция "Марта"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239318&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%283%29.html)
- [Коллекция "Монца"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239319&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%284%29.html)
- [Коллекция "Ройс" | "Монца"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239320&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%285%29.html)
- [Коллекция "Ройс"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239321&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%286%29.html)
- [Коллекция "Ройс" Белый](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239322&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%287%29.html)
- [Коллекция "Тренто"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239323&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%288%29.html)
- [Коллекция "Фенис" 3D](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239324&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%289%29.html)
- [Коллекция "Фенис" Сталь](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239325&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%2810%29.html)
- [Коллекция "Фенис"](https://vkvideo.ru/video_ext.php?oid=-107371339&id=456239326&hd=2) — [копия плеера](old-site/прокухни18.рф_files/video_ext%2811%29.html)

### Дизайн-проекты · rec778890233

| Модель | Метка | Кнопка | Изображения |
|---|---|---|---|
| Альберо | NEW | ПОДРОБНЕЕ | 8, 9 |
| Виано | NEW | ПОДРОБНЕЕ | 10, 11 |
| Перо | NEW | ПОДРОБНЕЕ | 12, 13 |
| Паола | NEW | ПОДРОБНЕЕ | 14, 15 |
| Фортуна | NEW | ПОДРОБНЕЕ | 16, 17 |
| Ройс | HIT | ПОДРОБНЕЕ | 18, 19 |
| Лофт | HIT | ПОДРОБНЕЕ | 20, 21 |
| Скала |  | ПОДРОБНЕЕ | 22, 23 |
| Фенис |  | ПОДРОБНЕЕ | 24, 25 |
| Мелисса |  | ПОДРОБНЕЕ | 26, 27 |
| Капри |  | ПОДРОБНЕЕ | 28, 29 |
| Арка |  | ПОДРОБНЕЕ | 30, 31 |
| Тренто |  | ПОДРОБНЕЕ | 32, 33 |
| Олива |  | ПОДРОБНЕЕ | 34, 35 |
| Монца |  | ПОДРОБНЕЕ | 36, 37 |
| Марта |  | ПОДРОБНЕЕ | 38, 39 |
| Квадро |  | ПОДРОБНЕЕ | 40, 41 |
| Гарда |  | ПОДРОБНЕЕ | 42, 43 |
| Империя |  | ПОДРОБНЕЕ | 44, 45 |
| Гранд |  | ПОДРОБНЕЕ | 46, 47 |

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:albero>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:viano>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:pero>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:paola>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:fortuna>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:rojs>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:loft>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:skala>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:fenis>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:melisa>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:kapri>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:arka>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:trento>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:oliva>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:monza>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:marta>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:kvadro>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:garda>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:imperia>
- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:grand>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 8 | <https://static.tildacdn.com/tild6638-3861-4639-b565-373762656330/___.jpg> | [src/assets/kitchens/8.webp](../src/assets/kitchens/8.webp) |
| 9 | <https://static.tildacdn.com/tild6139-6231-4162-b866-303262653864/____.jpg> | [src/assets/kitchens/9.webp](../src/assets/kitchens/9.webp) |
| 10 | <https://static.tildacdn.com/tild3230-3736-4465-b230-333734326265/_.jpg> | [src/assets/kitchens/10.webp](../src/assets/kitchens/10.webp) |
| 11 | <https://static.tildacdn.com/tild3833-6636-4661-b831-373134643065/_2.jpg> | [src/assets/kitchens/11.webp](../src/assets/kitchens/11.webp) |
| 12 | <https://static.tildacdn.com/tild6536-3239-4565-b531-653837613865/_.jpg> | [src/assets/kitchens/12.webp](../src/assets/kitchens/12.webp) |
| 13 | <https://static.tildacdn.com/tild6536-6334-4862-b061-376261383636/_.jpg> | [src/assets/kitchens/13.webp](../src/assets/kitchens/13.webp) |
| 14 | <https://static.tildacdn.com/tild3838-3137-4665-b838-663838616564/photo.jpg> | [src/assets/kitchens/14.webp](../src/assets/kitchens/14.webp) |
| 15 | <https://static.tildacdn.com/tild3831-3339-4639-b163-363630343165/_3.jpg> | [src/assets/kitchens/15.webp](../src/assets/kitchens/15.webp) |
| 16 | <https://static.tildacdn.com/tild6564-3039-4433-b161-643066643965/2024-11-12-212330-1-.jpg> | [src/assets/kitchens/16.webp](../src/assets/kitchens/16.webp) |
| 17 | <https://static.tildacdn.com/tild3663-3263-4634-b231-306662313430/2024-11-12-212324-sc.jpg> | [src/assets/kitchens/17.webp](../src/assets/kitchens/17.webp) |
| 18 | <https://static.tildacdn.com/tild6230-6162-4131-a637-623637313132/olivkovo-zelenyj.jpg> | [src/assets/kitchens/18.webp](../src/assets/kitchens/18.webp) |
| 19 | <https://static.tildacdn.com/tild3565-3631-4165-a133-663137313533/____.jpg> | [src/assets/kitchens/19.webp](../src/assets/kitchens/19.webp) |
| 20 | <https://static.tildacdn.com/tild6364-3433-4634-a339-653434393337/17-3.jpg> | [public/images/loft-1300.webp](../public/images/loft-1300.webp) |
| 21 | <https://static.tildacdn.com/tild6562-3333-4133-b030-313536613336/26-1.jpg> | [src/assets/kitchens/21.webp](../src/assets/kitchens/21.webp) |
| 22 | <https://static.tildacdn.com/tild6264-6233-4233-b935-623161633433/_______.jpg> | [src/assets/kitchens/22.webp](../src/assets/kitchens/22.webp) |
| 23 | <https://static.tildacdn.com/tild3939-3537-4332-b134-363938663639/-.jpg> | [src/assets/kitchens/23.webp](../src/assets/kitchens/23.webp) |
| 24 | <https://static.tildacdn.com/tild3966-3031-4866-b161-643734326331/_.jpg> | [src/assets/kitchens/24.webp](../src/assets/kitchens/24.webp) |
| 25 | <https://static.tildacdn.com/tild3737-3962-4162-a434-333330633064/3__.jpg> | [src/assets/kitchens/25.webp](../src/assets/kitchens/25.webp) |
| 26 | <https://static.tildacdn.com/tild6337-3962-4364-a239-383332666563/__.jpg> | [src/assets/kitchens/26.webp](../src/assets/kitchens/26.webp) |
| 27 | <https://static.tildacdn.com/tild3066-6430-4866-b531-633966336331/_2.jpg> | [src/assets/kitchens/27.webp](../src/assets/kitchens/27.webp) |
| 28 | <https://static.tildacdn.com/tild3037-3266-4134-b932-353061626635/_.jpg> | [src/assets/kitchens/28.webp](../src/assets/kitchens/28.webp) |
| 29 | <https://static.tildacdn.com/tild3437-6463-4439-a661-666264656164/2.jpg> | [src/assets/kitchens/29.webp](../src/assets/kitchens/29.webp) |
| 30 | <https://static.tildacdn.com/tild6137-3965-4836-a237-383461616232/shtukaturka-seraya2.jpg> | [src/assets/kitchens/30.webp](../src/assets/kitchens/30.webp) |
| 31 | <https://static.tildacdn.com/tild3336-6138-4231-a561-396432356362/___.jpg> | [src/assets/kitchens/31.webp](../src/assets/kitchens/31.webp) |
| 32 | <https://static.tildacdn.com/tild6132-6631-4466-a439-316137333836/6-belaya-kozha-lunny.jpg> | [src/assets/kitchens/32.webp](../src/assets/kitchens/32.webp) |
| 33 | <https://static.tildacdn.com/tild6234-3565-4464-b363-363132373264/10-belaya-kozha-kvar.jpg> | [src/assets/kitchens/33.webp](../src/assets/kitchens/33.webp) |
| 34 | <https://static.tildacdn.com/tild3633-3635-4364-a635-303638613833/17-1.jpg> | [src/assets/kitchens/34.webp](../src/assets/kitchens/34.webp) |
| 35 | <https://static.tildacdn.com/tild3062-3762-4236-a339-326532343836/20.jpg> | [src/assets/kitchens/35.webp](../src/assets/kitchens/35.webp) |
| 36 | <https://static.tildacdn.com/tild3936-3733-4735-b637-616531623134/12-kvarcz-temnyj.jpg> | [src/assets/kitchens/36.webp](../src/assets/kitchens/36.webp) |
| 37 | <https://static.tildacdn.com/tild6236-3763-4764-b033-636338646464/mramor-arktik-grej-s.jpg> | [src/assets/kitchens/37.webp](../src/assets/kitchens/37.webp) |
| 38 | <https://static.tildacdn.com/tild6165-3431-4538-a566-313764323165/grafit-skin_.jpg> | [src/assets/kitchens/38.webp](../src/assets/kitchens/38.webp) |
| 39 | <https://static.tildacdn.com/tild3934-3765-4931-b835-393935333863/gorchicza-skin.jpg> | [src/assets/kitchens/39.webp](../src/assets/kitchens/39.webp) |
| 40 | <https://static.tildacdn.com/tild3331-6434-4630-b766-383164313461/___-.jpg> | [src/assets/kitchens/40.webp](../src/assets/kitchens/40.webp) |
| 41 | <https://static.tildacdn.com/tild6135-6239-4230-b133-386361653063/____.jpg> | [src/assets/kitchens/41.webp](../src/assets/kitchens/41.webp) |
| 42 | <https://static.tildacdn.com/tild6534-3434-4863-b137-636166343530/____.jpg> | [src/assets/kitchens/42.webp](../src/assets/kitchens/42.webp) |
| 43 | <https://static.tildacdn.com/tild6265-6539-4966-b838-303037633463/___.jpg> | [src/assets/kitchens/43.webp](../src/assets/kitchens/43.webp) |
| 44 | <https://static.tildacdn.com/tild3530-3232-4535-a433-393139396362/_.jpg> | [src/assets/kitchens/44.webp](../src/assets/kitchens/44.webp) |
| 45 | <https://static.tildacdn.com/tild3036-3535-4432-b133-653466643566/5-13.jpg> | [src/assets/kitchens/45.webp](../src/assets/kitchens/45.webp) |
| 46 | <https://static.tildacdn.com/tild3133-3633-4039-a334-393166623930/11-4.jpg> | [src/assets/kitchens/46.webp](../src/assets/kitchens/46.webp) |
| 47 | <https://static.tildacdn.com/tild3637-6134-4234-b161-303732363438/11-3.jpg> | [src/assets/kitchens/47.webp](../src/assets/kitchens/47.webp) |

### Альберо · rec837614146

- Модульная кухня "Альберо"

Альберо — это новая линия кухонной мебели, где гармонично соединяются узоры фрезеровки и самые актуальные цветовые решения. Высококачественные материалы и роскошный внешний вид, создаёт атмосферу комфорта и стиля в Вашем доме. Альберо — это тренд сезона! С Альберо вы можете быть уверены, что Ваша кухня станет не только функциональным пространством, но и настоящим произведением искусства.

- Свойства и модули
- Оттенки:
- Американский шоколад, Белый, Бежевый софт, Фреска
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: нет в комплекте
- Стекло в фасаде: Прозрачное 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 48 | <https://static.tildacdn.com/tild3939-3430-4938-b632-383839303565/__.jpg> | [src/assets/kitchens/48.webp](../src/assets/kitchens/48.webp) |
| 49 | <https://static.tildacdn.com/tild3532-3734-4334-a162-613532336263/___.jpg> | [src/assets/kitchens/49.webp](../src/assets/kitchens/49.webp) |
| 50 | <https://static.tildacdn.com/tild3164-6632-4834-a163-366436663965/____.jpg> | [src/assets/kitchens/50.webp](../src/assets/kitchens/50.webp) |
| 51 | <https://static.tildacdn.com/tild3038-3566-4333-b535-343065623031/__.jpg> | [src/assets/kitchens/51.webp](../src/assets/kitchens/51.webp) |
| 52 | <https://static.tildacdn.com/tild3538-3262-4433-a330-346465353166/___.jpg> | [src/assets/kitchens/52.webp](../src/assets/kitchens/52.webp) |
| 53 | <https://static.tildacdn.com/tild6164-6131-4439-a636-633733646661/__.jpg> | [src/assets/kitchens/53.webp](../src/assets/kitchens/53.webp) |
| 54 | <https://static.tildacdn.com/tild3766-6366-4731-b964-336238333331/___.jpg> | [src/assets/kitchens/54.webp](../src/assets/kitchens/54.webp) |
| 55 | <https://static.tildacdn.com/tild6337-6537-4665-a232-306264346562/___1.jpg> | [src/assets/kitchens/55.webp](../src/assets/kitchens/55.webp) |
| 56 | <https://static.tildacdn.com/tild6666-3033-4135-a437-633032396164/___2.jpg> | [src/assets/kitchens/56.webp](../src/assets/kitchens/56.webp) |

### Скала · rec671106739

- Модульная кухня "Скала"

Кухня «Скала» — это олицетворение силы и оригинального дизайна, идеально подходящая для тех, кто предпочитает глубокие и природные оттенки. Мраморная поверхность впечатляет насыщенными цветами и красивыми прожилками, которые создают эффект живости и подчеркивают текстуру материала.


Продуман каждый элемент — от пропорций и расположения шкафов до качества фурнитуры. Все сделано так, чтобы максимально удобно использовать пространство. Дизайнеры ориентировались на функциональность и долговечность, поэтому каждая деталь призвана служить долго.

- Кухня «Скала» будет отличным выбором для тех, кто хочет создать уникальную атмосферу в своем доме.
- Свойства и модули
- Оттенки: Гранит Грей, Гранит Маус, Гранит Оникс, Мрамор Арктик, Бетон светлый, Бетон тёмный
- Материал корпуса: ЛДСП
- Материал фасада: МДФ
- Ручка: Интегрированная
- Стекло в фасаде: Фотопечать 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 57 | <https://static.tildacdn.com/tild6562-6162-4362-a162-656534306332/4-1.jpg> | [src/assets/kitchens/57.webp](../src/assets/kitchens/57.webp) |
| 58 | <https://static.tildacdn.com/tild6534-3863-4665-b334-326435393931/1-2.jpg> | [src/assets/kitchens/58.webp](../src/assets/kitchens/58.webp) |
| 59 | <https://static.tildacdn.com/tild6231-6461-4632-b264-336162316331/2-1.jpg> | [src/assets/kitchens/59.webp](../src/assets/kitchens/59.webp) |
| 60 | <https://static.tildacdn.com/tild3731-3438-4734-a466-326564366361/6-1.jpg> | [src/assets/kitchens/60.webp](../src/assets/kitchens/60.webp) |
| 61 | <https://static.tildacdn.com/tild3931-3362-4438-b165-303466643437/7-1.jpg> | [src/assets/kitchens/61.webp](../src/assets/kitchens/61.webp) |
| 62 | <https://static.tildacdn.com/tild3432-6130-4361-b862-336638333834/14.jpg> | [src/assets/kitchens/62.webp](../src/assets/kitchens/62.webp) |
| 63 | <https://static.tildacdn.com/tild6638-3761-4530-b531-656230616463/15.jpg> | [src/assets/kitchens/63.webp](../src/assets/kitchens/63.webp) |
| 64 | <https://static.tildacdn.com/tild3635-3138-4133-a130-636664303865/17.jpg> | [src/assets/kitchens/64.webp](../src/assets/kitchens/64.webp) |
| 65 | <https://static.tildacdn.com/tild3664-3463-4764-b838-306363336334/18.jpg> | [src/assets/kitchens/65.webp](../src/assets/kitchens/65.webp) |
| 66 | <https://static.tildacdn.com/tild3132-3533-4535-a533-383936333366/19.jpg> | [src/assets/kitchens/66.webp](../src/assets/kitchens/66.webp) |
| 67 | <https://static.tildacdn.com/tild6538-3738-4161-b832-316434636534/20.jpg> | [src/assets/kitchens/67.webp](../src/assets/kitchens/67.webp) |
| 68 | <https://static.tildacdn.com/tild3333-6163-4534-b862-323539303831/8.jpg> | [src/assets/kitchens/68.webp](../src/assets/kitchens/68.webp) |
| 69 | <https://static.tildacdn.com/tild3731-3331-4138-a561-363536323965/9.jpg> | [src/assets/kitchens/69.webp](../src/assets/kitchens/69.webp) |
| 70 | <https://static.tildacdn.com/tild3563-3235-4434-b534-653065363836/10.jpg> | [src/assets/kitchens/70.webp](../src/assets/kitchens/70.webp) |
| 71 | <https://static.tildacdn.com/tild3832-3665-4630-b136-316233376531/11.jpg> | [src/assets/kitchens/71.webp](../src/assets/kitchens/71.webp) |
| 72 | <https://static.tildacdn.com/tild3330-6463-4133-a232-626335613532/12.jpg> | [src/assets/kitchens/72.webp](../src/assets/kitchens/72.webp) |
| 73 | <https://static.tildacdn.com/tild6638-3762-4634-b635-633361393432/13.jpg> | [src/assets/kitchens/73.webp](../src/assets/kitchens/73.webp) |
| 74 | <https://static.tildacdn.com/tild6435-6437-4364-b464-613931336531/16.jpg> | [src/assets/kitchens/74.webp](../src/assets/kitchens/74.webp) |
| 75 | <https://static.tildacdn.com/tild6133-3465-4066-b935-616438386561/__-1.jpg> | [src/assets/kitchens/75.webp](../src/assets/kitchens/75.webp) |
| 76 | <https://static.tildacdn.com/tild3238-3262-4630-b137-393932346462/_______.jpg> | [src/assets/kitchens/76.webp](../src/assets/kitchens/76.webp) |
| 77 | <https://static.tildacdn.com/tild3739-3634-4931-a234-333136396462/-.jpg> | [src/assets/kitchens/77.webp](../src/assets/kitchens/77.webp) |

### Фортуна · rec838779257

- Модульная кухня "Фортуна"

Фортуна — это не просто новая линейка кухонь, это гармония стиля, функции и доступности. Вдохновленные последними тенденциями в мире интерьеров, мы представляем Вам кухни, которые становятся центром внимания и созидают атмосферу уюта и элегантности в Вашем доме.


Фортуна — новый продукт без аналогов на рынке. При всех своих преимуществах, она доступна по цене, которая ниже конкурентов. Это удивительное сочетание качества и доступности делает Фортуну идеальным выбором для тех, кто ценит эффективность и надежность.

- Свойства и модули
- Оттенки: Белый, Бежевый, Графит
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: нет в комплекте
- Стекло в фасаде: Прозрачное 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 78 | <https://static.tildacdn.com/tild3063-3132-4164-a364-643537353365/2024-11-12-212334-sc.jpg> | [src/assets/kitchens/78.webp](../src/assets/kitchens/78.webp) |
| 79 | <https://static.tildacdn.com/tild3863-6564-4334-b364-336332323430/2024-11-12-212324-sc.jpg> | [src/assets/kitchens/79.webp](../src/assets/kitchens/79.webp) |
| 80 | <https://static.tildacdn.com/tild6563-6339-4532-a134-363066326434/2024-11-12-212330-1-.jpg> | [src/assets/kitchens/80.webp](../src/assets/kitchens/80.webp) |

### Виано · rec837653412

- Модульная кухня "Виано"
- Новая коллекция кухонных гарнитуров вдохновлена самыми живописными и чарующими уголками природы.

NORMA — новая линейка кухонь в пленках уникальной устойчивости. Это ПВХ пленка, которая объединила в себе преимущества премиального внешнего вида эмали и устойчивость к механическим повреждениям и агрессивным веществам от ПЭТ. Такие фасады имеют гладкую, тактильно приятную поверхность, которая полностью повторяет эффект эмали.

- Свойства и модули
- Оттенки: Аверса, Баунти, Блю, Вижн, Оазис, Смоки.
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ + покрытие NORMA
- Ручка: нет в комплекте
- Стекло в фасаде: Прозрачное 4 мм
- Узнать цену
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#order>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 81 | <https://static.tildacdn.com/tild3133-6539-4233-b664-646536373166/thRg29xYUE8.jpg> | [src/assets/kitchens/81.webp](../src/assets/kitchens/81.webp) |
| 82 | <https://static.tildacdn.com/tild6436-3130-4238-b935-656234316537/_.jpg> | [src/assets/kitchens/82.webp](../src/assets/kitchens/82.webp) |
| 83 | <https://static.tildacdn.com/tild3335-6262-4161-b464-633830356463/_2.jpg> | [src/assets/kitchens/83.webp](../src/assets/kitchens/83.webp) |
| 84 | <https://static.tildacdn.com/tild3437-3364-4533-b862-313939343133/_.jpg> | [src/assets/kitchens/84.webp](../src/assets/kitchens/84.webp) |
| 85 | <https://static.tildacdn.com/tild3262-3034-4163-b531-333332666566/g5bTLugS3pI.jpg> | [src/assets/kitchens/85.webp](../src/assets/kitchens/85.webp) |
| 86 | <https://static.tildacdn.com/tild3166-3165-4630-a361-303664323932/5E97Eg9rEko.jpg> | [src/assets/kitchens/86.webp](../src/assets/kitchens/86.webp) |
| 87 | <https://static.tildacdn.com/tild3334-6266-4262-a639-643466663035/Cb2IkKbT8rM.jpg> | [src/assets/kitchens/87.webp](../src/assets/kitchens/87.webp) |
| 88 | <https://static.tildacdn.com/tild3132-3763-4637-b930-623464393137/kX37z4pLr9U.jpg> | [src/assets/kitchens/88.webp](../src/assets/kitchens/88.webp) |
| 89 | <https://static.tildacdn.com/tild3436-3833-4638-b438-303764383461/qQfwaqvTXNI.jpg> | [src/assets/kitchens/89.webp](../src/assets/kitchens/89.webp) |
| 90 | <https://static.tildacdn.com/tild3162-6636-4133-a334-383661646663/ssDWNGnFR2s.jpg> | [src/assets/kitchens/90.webp](../src/assets/kitchens/90.webp) |

### Паола · rec837661896

- Модульная кухня "Паола"
- Новая коллекция кухонных гарнитуров вдохновлена самыми живописными и чарующими уголками природы.

NORMA — новая линейка кухонь в пленках уникальной устойчивости. Это ПВХ пленка, которая объединила в себе преимущества премиального внешнего вида эмали и устойчивость к механическим повреждениям и агрессивным веществам от ПЭТ. Такие фасады имеют гладкую, тактильно приятную поверхность, которая полностью повторяет эффект эмали.

- Свойства и модули
- Оттенки: Аверса, Баунти, Блю, Вижн, Оазис, Смоки.
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ + покрытие NORMA
- Ручка: нет в комплекте
- Стекло в фасаде: Прозрачное 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 91 | <https://static.tildacdn.com/tild3730-3930-4039-b563-333932373231/thRg29xYUE8.jpg> | [src/assets/kitchens/91.webp](../src/assets/kitchens/91.webp) |
| 92 | <https://static.tildacdn.com/tild6233-3033-4933-b739-313632303663/_3.jpg> | [src/assets/kitchens/92.webp](../src/assets/kitchens/92.webp) |
| 93 | <https://static.tildacdn.com/tild6465-3030-4332-b634-306162383135/photo.jpg> | [src/assets/kitchens/93.webp](../src/assets/kitchens/93.webp) |
| 94 | <https://static.tildacdn.com/tild3365-6636-4530-b033-653130346139/_4.jpg> | [src/assets/kitchens/94.webp](../src/assets/kitchens/94.webp) |
| 95 | <https://static.tildacdn.com/tild3139-6130-4563-a233-323333386235/__2.jpg> | [src/assets/kitchens/95.webp](../src/assets/kitchens/95.webp) |
| 96 | <https://static.tildacdn.com/tild6537-3734-4337-b434-303734306530/__.jpg> | [src/assets/kitchens/96.webp](../src/assets/kitchens/96.webp) |
| 97 | <https://static.tildacdn.com/tild3863-3439-4331-b466-353330613338/_.jpg> | [src/assets/kitchens/97.webp](../src/assets/kitchens/97.webp) |
| 98 | <https://static.tildacdn.com/tild6666-3631-4630-b066-363161316636/_.jpg> | [src/assets/kitchens/98.webp](../src/assets/kitchens/98.webp) |
| 99 | <https://static.tildacdn.com/tild6364-6239-4662-a265-626531616662/g5bTLugS3pI.jpg> | [src/assets/kitchens/99.webp](../src/assets/kitchens/99.webp) |
| 100 | <https://static.tildacdn.com/tild3930-3062-4035-b566-393533363537/qQfwaqvTXNI.jpg> | [src/assets/kitchens/100.webp](../src/assets/kitchens/100.webp) |
| 101 | <https://static.tildacdn.com/tild3261-3265-4766-b931-653433313035/5E97Eg9rEko.jpg> | [src/assets/kitchens/101.webp](../src/assets/kitchens/101.webp) |
| 102 | <https://static.tildacdn.com/tild6231-3266-4233-b865-663532663434/Cb2IkKbT8rM.jpg> | [src/assets/kitchens/102.webp](../src/assets/kitchens/102.webp) |
| 103 | <https://static.tildacdn.com/tild6136-3466-4365-b237-633134383038/kX37z4pLr9U.jpg> | [src/assets/kitchens/103.webp](../src/assets/kitchens/103.webp) |
| 104 | <https://static.tildacdn.com/tild6162-3965-4262-b062-363366363533/ssDWNGnFR2s.jpg> | [src/assets/kitchens/104.webp](../src/assets/kitchens/104.webp) |

### Перо · rec837658696

- Модульная кухня "Перо"
- Новая коллекция кухонных гарнитуров вдохновлена самыми живописными и чарующими уголками природы.

NORMA — новая линейка кухонь в пленках уникальной устойчивости. Это ПВХ пленка, которая объединила в себе преимущества премиального внешнего вида эмали и устойчивость к механическим повреждениям и агрессивным веществам от ПЭТ. Такие фасады имеют гладкую, тактильно приятную поверхность, которая полностью повторяет эффект эмали.

- Свойства и модули
- Оттенки: Аверса, Баунти, Блю, Вижн, Оазис, Смоки.
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ + покрытие NORMA
- Ручка: нет в комплекте
- Стекло в фасаде: Прозрачное 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 81 | <https://static.tildacdn.com/tild3133-6539-4233-b664-646536373166/thRg29xYUE8.jpg> | [src/assets/kitchens/81.webp](../src/assets/kitchens/81.webp) |
| 105 | <https://static.tildacdn.com/tild6136-3839-4563-b431-363566306163/_.jpg> | [src/assets/kitchens/105.webp](../src/assets/kitchens/105.webp) |
| 106 | <https://static.tildacdn.com/tild3264-3837-4039-a463-343962636662/_.jpg> | [src/assets/kitchens/106.webp](../src/assets/kitchens/106.webp) |
| 107 | <https://static.tildacdn.com/tild6366-3262-4435-a137-643864343935/_.jpg> | [src/assets/kitchens/107.webp](../src/assets/kitchens/107.webp) |
| 108 | <https://static.tildacdn.com/tild3730-3138-4263-a236-303439616630/photo.jpg> | [src/assets/kitchens/108.webp](../src/assets/kitchens/108.webp) |
| 109 | <https://static.tildacdn.com/tild3832-6236-4833-b663-303434323333/photo.jpg> | [src/assets/kitchens/109.webp](../src/assets/kitchens/109.webp) |
| 110 | <https://static.tildacdn.com/tild6630-6133-4230-b032-313766323565/photo.jpg> | [src/assets/kitchens/110.webp](../src/assets/kitchens/110.webp) |
| 85 | <https://static.tildacdn.com/tild3262-3034-4163-b531-333332666566/g5bTLugS3pI.jpg> | [src/assets/kitchens/85.webp](../src/assets/kitchens/85.webp) |
| 86 | <https://static.tildacdn.com/tild3166-3165-4630-a361-303664323932/5E97Eg9rEko.jpg> | [src/assets/kitchens/86.webp](../src/assets/kitchens/86.webp) |
| 87 | <https://static.tildacdn.com/tild3334-6266-4262-a639-643466663035/Cb2IkKbT8rM.jpg> | [src/assets/kitchens/87.webp](../src/assets/kitchens/87.webp) |
| 88 | <https://static.tildacdn.com/tild3132-3763-4637-b930-623464393137/kX37z4pLr9U.jpg> | [src/assets/kitchens/88.webp](../src/assets/kitchens/88.webp) |
| 89 | <https://static.tildacdn.com/tild3436-3833-4638-b438-303764383461/qQfwaqvTXNI.jpg> | [src/assets/kitchens/89.webp](../src/assets/kitchens/89.webp) |
| 90 | <https://static.tildacdn.com/tild3162-6636-4133-a334-383661646663/ssDWNGnFR2s.jpg> | [src/assets/kitchens/90.webp](../src/assets/kitchens/90.webp) |

### Мелиса · rec671110166

- Модульная кухня "Мелиса"

Коллекция «Мелисса» — это удивительное сочетание стиля и практичности, созданное для тех, кто хочет сделать свою кухню по-настоящему элегантной.


Особая вертикальная рельефная фрезеровка на фасадах придает им уникальную глубину и изысканность, создавая эффект настоящего произведения искусства.


Но визуальная привлекательность — это не единственное, что делает коллекцию «Мелисса» действительно уникальной. Новые оттенки Скин, идеально имитирующие фактуру кожи, придают кухонным элементам необычайную тактильность и приятность при касании. Нежные и современные оттенки делают кухню более уютной, создавая атмосферу, в которой приятно находиться и проводить время.

- Свойства и модули
- Оттенки корпусов: Серый
- Оттенки фасадов: Горчица, Белый Скин, Бежевый Скин, Пудра Скин, Графит Скин, Бежевый софт
- Материал корпусов: ЛДСП
- Материал фасадов:
- МДФ
- Рекомендуемая ручка
- :
- Ручка-скоба 160 профильная (золотая)
- Фасады со стеклом: Фотопечать 4 мм. (фасады ПВС / ВПВС)
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 111 | <https://static.tildacdn.com/tild3966-3630-4333-a464-336336393039/bezhevyj-skin.jpg> | [src/assets/kitchens/111.webp](../src/assets/kitchens/111.webp) |
| 112 | <https://static.tildacdn.com/tild3066-3234-4237-b037-623331326234/belyj-skin.jpg> | [src/assets/kitchens/112.webp](../src/assets/kitchens/112.webp) |
| 113 | <https://static.tildacdn.com/tild6432-3133-4036-b661-313762383663/priblizhennyj-kadr.jpg> | [src/assets/kitchens/113.webp](../src/assets/kitchens/113.webp) |
| 114 | <https://static.tildacdn.com/tild3530-6361-4433-a132-356231396436/priblizhennyj-kadr-2.jpg> | [src/assets/kitchens/114.webp](../src/assets/kitchens/114.webp) |
| 115 | <https://static.tildacdn.com/tild6463-3663-4264-b963-656536666463/grafit-skin.jpg> | [src/assets/kitchens/115.webp](../src/assets/kitchens/115.webp) |
| 116 | <https://static.tildacdn.com/tild3236-3962-4536-b263-663762346539/grafit-skin2.jpg> | [src/assets/kitchens/116.webp](../src/assets/kitchens/116.webp) |
| 117 | <https://static.tildacdn.com/tild6163-3336-4866-b063-633562633462/maus-soft2.jpg> | [src/assets/kitchens/117.webp](../src/assets/kitchens/117.webp) |
| 118 | <https://static.tildacdn.com/tild3566-6562-4232-b139-323762663135/pudra-skin.jpg> | [src/assets/kitchens/118.webp](../src/assets/kitchens/118.webp) |
| 119 | <https://static.tildacdn.com/tild3439-3730-4133-a539-306131333333/pudra-skin2.jpg> | [src/assets/kitchens/119.webp](../src/assets/kitchens/119.webp) |
| 120 | <https://static.tildacdn.com/tild3165-6430-4761-a632-363232303732/_2.jpg> | [src/assets/kitchens/120.webp](../src/assets/kitchens/120.webp) |
| 121 | <https://static.tildacdn.com/tild3730-6561-4462-b332-393934633433/_3.jpg> | [src/assets/kitchens/121.webp](../src/assets/kitchens/121.webp) |
| 122 | <https://static.tildacdn.com/tild3038-6438-4462-a562-343131353232/__.jpg> | [src/assets/kitchens/122.webp](../src/assets/kitchens/122.webp) |
| 123 | <https://static.tildacdn.com/tild3361-6232-4632-a632-306631363330/__.jpg> | [src/assets/kitchens/123.webp](../src/assets/kitchens/123.webp) |
| 124 | <https://static.tildacdn.com/tild3237-6237-4831-a365-303336646532/photo.jpg> | [src/assets/kitchens/124.webp](../src/assets/kitchens/124.webp) |

### Капри · rec671111237

- Модульная кухня "Капри"

Кухонный гарнитур Капри выглядит, казалось бы, в классическом стиле, но на самом деле он очень универсален. Гарнитур сможет легко вписаться как в ультрамодный лофт, так и в популярный минимализм. Фасады кухонного гарнитура дополнительно украшены небольшой фрезеровкой, а створки из стекла укомплектованы матовыми стёклами. Мебель смотрится изящно и визуально легко. Функциональность не уступает эстетике: вместительные шкафы и ящики идеально подходят для хранения кухонной утвари и продуктов, обеспечивая порядок и гармонию на кухне.

- Свойства и модули
- Оттенки: Камень светлый, Липа белый, Липа пепел
- Материал корпуса: ЛДСП серый
- Материал фасада: МДФ
- Ручка: Металл, 128 мм
- Стекло в фасаде: Сатинат 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 125 | <https://static.tildacdn.com/tild6565-3138-4238-b439-343237363563/_.jpg> | [src/assets/kitchens/125.webp](../src/assets/kitchens/125.webp) |
| 126 | <https://static.tildacdn.com/tild3065-6365-4535-b632-626437663630/13-6.jpg> | [src/assets/kitchens/126.webp](../src/assets/kitchens/126.webp) |
| 127 | <https://static.tildacdn.com/tild3832-3832-4537-b730-393166366266/12-10.jpg> | [src/assets/kitchens/127.webp](../src/assets/kitchens/127.webp) |
| 128 | <https://static.tildacdn.com/tild3637-3639-4662-a466-323462386338/12-3.jpg> | [src/assets/kitchens/128.webp](../src/assets/kitchens/128.webp) |
| 129 | <https://static.tildacdn.com/tild3832-3137-4133-a432-363036356639/13-1.jpg> | [src/assets/kitchens/129.webp](../src/assets/kitchens/129.webp) |
| 130 | <https://static.tildacdn.com/tild3832-3436-4865-b563-376531353439/14-1.jpg> | [src/assets/kitchens/130.webp](../src/assets/kitchens/130.webp) |
| 131 | <https://static.tildacdn.com/tild6161-3362-4162-b333-323636326139/15-1.jpg> | [src/assets/kitchens/131.webp](../src/assets/kitchens/131.webp) |
| 132 | <https://static.tildacdn.com/tild6132-3639-4838-b561-623664383039/1.jpg> | [src/assets/kitchens/132.webp](../src/assets/kitchens/132.webp) |
| 133 | <https://static.tildacdn.com/tild3139-3235-4430-b262-343633633234/2.jpg> | [src/assets/kitchens/133.webp](../src/assets/kitchens/133.webp) |
| 134 | <https://static.tildacdn.com/tild3730-3438-4332-b836-626264646639/4.jpg> | [src/assets/kitchens/134.webp](../src/assets/kitchens/134.webp) |
| 135 | <https://static.tildacdn.com/tild6533-3333-4235-b230-306462646337/5.jpg> | [src/assets/kitchens/135.webp](../src/assets/kitchens/135.webp) |
| 136 | <https://static.tildacdn.com/tild3061-3731-4337-b636-386533636462/_.jpg> | [src/assets/kitchens/136.webp](../src/assets/kitchens/136.webp) |
| 137 | <https://static.tildacdn.com/tild3738-3561-4161-b238-616261386166/_.jpg> | [src/assets/kitchens/137.webp](../src/assets/kitchens/137.webp) |

### Лофт · rec671111711

- Модульная кухня "Лофт"

В самом сердце современного жилья, кухня в стиле лофт становится не просто местом для приготовления пищи, а пространством, где встречаются функциональность и эстетика. Открытые площади, высокие потолки и неординарные детали создают атмосферу, наполненную энергией и креативом. Стены из кирпича, необработанное дерево и металл в интерьере создают ансамбль, который приобщает свободу самовыражения.


Кухня в стиле лофт - это гармония между городским шармом и домашним уютом. Здесь каждое мгновение становится особенным, а уютные вечера наполняются ароматами домашних блюд и живыми разговорами.

- Свойства и модули
- Оттенки: Бетон светлый, Бетон темный, Дуб цикорий, Дуб майский, Дуб бурый, Штукатурка белая, Штукатурка серая
- Материал корпуса: ЛДСП
- Материал фасада: МДФ
- Ручка: Металл, 128 мм
- Стекло в фасаде: Фотопечать и сатинат 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 138 | <https://static.tildacdn.com/tild3962-6366-4566-a261-653665633465/32.jpg> | [src/assets/kitchens/138.webp](../src/assets/kitchens/138.webp) |
| 139 | <https://static.tildacdn.com/tild3434-6633-4163-b263-656563346631/12-9.jpg> | [src/assets/kitchens/139.webp](../src/assets/kitchens/139.webp) |
| 140 | <https://static.tildacdn.com/tild3836-3965-4766-a661-303035643763/13-5.jpg> | [src/assets/kitchens/140.webp](../src/assets/kitchens/140.webp) |
| 141 | <https://static.tildacdn.com/tild3236-3536-4731-b037-393732356262/17-3.jpg> | [src/assets/kitchens/141.webp](../src/assets/kitchens/141.webp) |
| 142 | <https://static.tildacdn.com/tild3030-6532-4965-b261-366161666261/18-2.jpg> | [src/assets/kitchens/142.webp](../src/assets/kitchens/142.webp) |
| 143 | <https://static.tildacdn.com/tild3062-3030-4538-a538-613165356330/22-3.jpg> | [src/assets/kitchens/143.webp](../src/assets/kitchens/143.webp) |
| 144 | <https://static.tildacdn.com/tild3830-3337-4363-b234-303465616634/26-1.jpg> | [src/assets/kitchens/144.webp](../src/assets/kitchens/144.webp) |
| 145 | <https://static.tildacdn.com/tild6263-6335-4331-b135-373431346635/27-1.jpg> | [src/assets/kitchens/145.webp](../src/assets/kitchens/145.webp) |
| 146 | <https://static.tildacdn.com/tild3865-3263-4564-b735-393461623037/29-1.jpg> | [src/assets/kitchens/146.webp](../src/assets/kitchens/146.webp) |
| 147 | <https://static.tildacdn.com/tild3332-6535-4130-b332-393532333861/30.jpg> | [src/assets/kitchens/147.webp](../src/assets/kitchens/147.webp) |

### Империя · rec671112283

- Модульная кухня "Империя"
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 148 | <https://static.tildacdn.com/tild3063-6132-4564-a633-386261623838/3-15.jpg> | [src/assets/kitchens/148.webp](../src/assets/kitchens/148.webp) |
| 149 | <https://static.tildacdn.com/tild3135-6165-4532-b036-353862666331/4-14.jpg> | [src/assets/kitchens/149.webp](../src/assets/kitchens/149.webp) |
| 150 | <https://static.tildacdn.com/tild6131-3033-4734-a335-383836636336/5-12.jpg> | [src/assets/kitchens/150.webp](../src/assets/kitchens/150.webp) |
| 151 | <https://static.tildacdn.com/tild6435-3931-4438-b932-333364383465/5-13.jpg> | [src/assets/kitchens/151.webp](../src/assets/kitchens/151.webp) |
| 152 | <https://static.tildacdn.com/tild6334-3437-4238-a166-393862343261/8-14.jpg> | [src/assets/kitchens/152.webp](../src/assets/kitchens/152.webp) |
| 153 | <https://static.tildacdn.com/tild6162-3831-4566-a332-316561356136/10-10.jpg> | [src/assets/kitchens/153.webp](../src/assets/kitchens/153.webp) |
| 154 | <https://static.tildacdn.com/tild6435-6465-4532-a635-663866316139/belyj-emalit-seryj-e.jpg> | [src/assets/kitchens/154.webp](../src/assets/kitchens/154.webp) |
| 155 | <https://static.tildacdn.com/tild3734-6535-4865-b737-333838663563/___.jpg> | [src/assets/kitchens/155.webp](../src/assets/kitchens/155.webp) |
| 156 | <https://static.tildacdn.com/tild3735-3835-4066-a165-623330613937/_.jpg> | [src/assets/kitchens/156.webp](../src/assets/kitchens/156.webp) |
| 157 | <https://static.tildacdn.com/tild3435-3961-4337-a265-353837346137/__21_.jpg> | [src/assets/kitchens/157.webp](../src/assets/kitchens/157.webp) |

### Олива · rec671112968

- Модульная кухня "Олива"

Модули кухни «Олива» позволяют легко адаптировать пространство в зависимости от конфигурации помещения и размещения встроенной техники. Прямые элементы гармонично вписываются в интерьер, не создавая ощущения загромождения. Светлые фасады и открытые полки углового варианта придают легкость, а матовые стеклянные вставки добавляют благородного лоска, смягчая глянец.


Качество фурнитуры также играет важную роль: минималистичные ручки подчеркивают геометрические линии фасадов и обеспечивают комфортное использование. Уход за глянцевыми МДФ фасадами не требует много времени — гладкая поверхность почти не оставляет следов от касаний.

- Кухня «Олива» станет стильным дополнением современной функциональной кухни
- Свойства и модули
- Оттенки: Кофе с молоком, Белый металлик, Снег, Ваниль глянец
- Материал корпуса: ЛДСП серый
- Материал фасада: МДФ
- Ручка: АБС-пластик, 192 мм
- Стекло в фасаде: 4 мм, Фотопечать (прозрачное) или Крезет (матовое)
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 158 | <https://static.tildacdn.com/tild3864-3931-4832-a238-663331383333/21-1.jpg> | [src/assets/kitchens/158.webp](../src/assets/kitchens/158.webp) |
| 159 | <https://static.tildacdn.com/tild6432-3137-4635-b366-653365353464/14.jpg> | [src/assets/kitchens/159.webp](../src/assets/kitchens/159.webp) |
| 160 | <https://static.tildacdn.com/tild3738-6361-4863-b763-396562373165/17.jpg> | [src/assets/kitchens/160.webp](../src/assets/kitchens/160.webp) |
| 161 | <https://static.tildacdn.com/tild3466-6138-4663-a434-306336356533/17-1.jpg> | [src/assets/kitchens/161.webp](../src/assets/kitchens/161.webp) |
| 162 | <https://static.tildacdn.com/tild6538-3035-4961-b634-623961323532/22-1.jpg> | [src/assets/kitchens/162.webp](../src/assets/kitchens/162.webp) |
| 163 | <https://static.tildacdn.com/tild3562-3238-4838-a230-393035613266/13.jpg> | [src/assets/kitchens/163.webp](../src/assets/kitchens/163.webp) |
| 164 | <https://static.tildacdn.com/tild3939-3762-4133-b564-323735356437/20.jpg> | [src/assets/kitchens/164.webp](../src/assets/kitchens/164.webp) |

### Гранд · rec671114146

- Модульная кухня "Гранд"
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 165 | <https://static.tildacdn.com/tild3833-6661-4730-a632-363634366136/13-1.jpg> | [src/assets/kitchens/165.webp](../src/assets/kitchens/165.webp) |
| 166 | <https://static.tildacdn.com/tild6334-3334-4838-b839-646239313731/11-3.jpg> | [src/assets/kitchens/166.webp](../src/assets/kitchens/166.webp) |
| 167 | <https://static.tildacdn.com/tild3832-3461-4363-a161-666138613366/11-4.jpg> | [src/assets/kitchens/167.webp](../src/assets/kitchens/167.webp) |
| 168 | <https://static.tildacdn.com/tild3835-6261-4237-b161-653536316434/photo.jpg> | [src/assets/kitchens/168.webp](../src/assets/kitchens/168.webp) |
| 169 | <https://static.tildacdn.com/tild3463-6665-4632-a232-323438363333/__.jpg> | [src/assets/kitchens/169.webp](../src/assets/kitchens/169.webp) |
| 170 | <https://static.tildacdn.com/tild6264-6537-4432-b438-633064643037/photo.jpg> | [src/assets/kitchens/170.webp](../src/assets/kitchens/170.webp) |

### Арка · rec671115061

- Модульная кухня "Арка"

Арка – это не просто мебель, а воплощение современного подхода к дизайну и функциональности. Каждый элемент гарнитура продуман до мелочей, чтобы обеспечить максимальное удобство и эстетику. Визитная карточка коллекции – интегрированная ручка, не только придаёт кухне современный вид, но и делает использование гарнитура более комфортным.


Оттенки Штукатурка белая и Штукатурка серая создают атмосферу лёгкости и гармонии. Белый цвет освежает пространство, делая его более светлым, а серый обладает универсальностью и глубиной, что придаёт кухне современный характер.

- Свойства и модули
- Оттенки: Штукатурка белая, Штукатурка серая
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: Интегрированная
- Стекло в фасаде: Фотопечать 4 мм. (фасады ПВС / ВПВС)
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 171 | <https://static.tildacdn.com/tild3130-3030-4430-a439-306436376531/shtukaturka-seraya2.jpg> | [src/assets/kitchens/171.webp](../src/assets/kitchens/171.webp) |
| 172 | <https://static.tildacdn.com/tild3136-6637-4835-a639-616632353839/1.jpg> | [src/assets/kitchens/172.webp](../src/assets/kitchens/172.webp) |
| 173 | <https://static.tildacdn.com/tild6366-3839-4432-a230-616636373930/2.jpg> | [src/assets/kitchens/173.webp](../src/assets/kitchens/173.webp) |
| 174 | <https://static.tildacdn.com/tild3836-3336-4335-b435-306466336133/3.jpg> | [src/assets/kitchens/174.webp](../src/assets/kitchens/174.webp) |
| 175 | <https://static.tildacdn.com/tild3763-3630-4932-a537-633931366134/4.jpg> | [src/assets/kitchens/175.webp](../src/assets/kitchens/175.webp) |
| 176 | <https://static.tildacdn.com/tild6332-3162-4637-b937-306461643064/shtukaturka-belaya.jpg> | [src/assets/kitchens/176.webp](../src/assets/kitchens/176.webp) |
| 177 | <https://static.tildacdn.com/tild3964-3532-4863-b563-323133373238/shtukaturka-seraya.jpg> | [src/assets/kitchens/177.webp](../src/assets/kitchens/177.webp) |
| 178 | <https://static.tildacdn.com/tild6333-6561-4332-b439-396135326630/___.jpg> | [src/assets/kitchens/178.webp](../src/assets/kitchens/178.webp) |

### Марта · rec671115561

- Модульная кухня "Марта"

Кухня «Марта» — необычные фасады толщиной 19мм, итальянские тренды, выраженные в удивительных цветах и благородной текстуре «Кожа».


Фасады кухни «Марта» представляют собой отличный пример кухонь премиального качества в эконом-сегменте. Они изготовлены из МДФ толщиной 16 мм с дополнительной планкой в 3 мм, что обеспечивает общую толщину 19 мм по периметру. Это создает ощущение приобретения высококачественного продукта. Кроме того, они украшены современными пленками с текстурой кожи, что соответствует последним трендам из Милана.

- Свойства и модули
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: Трубка 128 S AL (не входит в комплект)
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 179 | <https://static.tildacdn.com/tild6365-3064-4137-a562-303736623063/41-kopiya.jpg> | [src/assets/kitchens/179.webp](../src/assets/kitchens/179.webp) |
| 180 | <https://static.tildacdn.com/tild3832-6530-4939-b230-613239376163/4-kopiya.jpg> | [src/assets/kitchens/180.webp](../src/assets/kitchens/180.webp) |
| 181 | <https://static.tildacdn.com/tild3561-6539-4262-b465-383537353039/pudra-skingrafit-.jpg> | [src/assets/kitchens/181.webp](../src/assets/kitchens/181.webp) |
| 182 | <https://static.tildacdn.com/tild6330-3433-4137-b062-396263343130/5-kopiya.jpg> | [src/assets/kitchens/182.webp](../src/assets/kitchens/182.webp) |
| 183 | <https://static.tildacdn.com/tild6462-3737-4338-b431-333336636331/belyj-skin.jpg> | [src/assets/kitchens/183.webp](../src/assets/kitchens/183.webp) |
| 184 | <https://static.tildacdn.com/tild6232-3435-4666-b164-636637633234/bezhevyj-skin_1.jpg> | [src/assets/kitchens/184.webp](../src/assets/kitchens/184.webp) |
| 185 | <https://static.tildacdn.com/tild3035-3034-4637-b963-653137336233/gorchicza-skin.jpg> | [src/assets/kitchens/185.webp](../src/assets/kitchens/185.webp) |
| 186 | <https://static.tildacdn.com/tild3535-6133-4936-b363-343836643363/grafitbezhevyj-skin.jpg> | [src/assets/kitchens/186.webp](../src/assets/kitchens/186.webp) |
| 187 | <https://static.tildacdn.com/tild6363-6237-4666-b864-646337653836/grafit-skin_.jpg> | [src/assets/kitchens/187.webp](../src/assets/kitchens/187.webp) |
| 188 | <https://static.tildacdn.com/tild6637-3666-4262-b837-373337393333/grafit-skinbelyj.jpg> | [src/assets/kitchens/188.webp](../src/assets/kitchens/188.webp) |
| 189 | <https://static.tildacdn.com/tild6439-3833-4836-b335-626133376431/grafit-skinbezh_.jpg> | [src/assets/kitchens/189.webp](../src/assets/kitchens/189.webp) |
| 190 | <https://static.tildacdn.com/tild3436-3961-4534-a633-343231343531/photo.jpg> | [public/images/marta-1680.webp](../public/images/marta-1680.webp) |

### Монца · rec671116337

- Модульная кухня "Монца"
- Кухонный гарнитур «Монца» — это идеальное сочетание современных элементов с изысканным итальянским стилем.

Вертикальная фрезеровка фасадов создает естественный рельеф, придавая помещению динамичность. Строгая геометрия, дополненная контрастом цвета и фактуры, выглядит лаконично и благородно, отражая традиции итальянского дизайна.

- Преимущества гарнитура «Монца» включают:
- Итальянский колорит: мраморные оттенки и уникальная текстура придают кухне особый шарм.

Гармония элегантности и строгости: вертикальная фрезеровка идеально подходит как для современных, так и для классических интерьеров.

- Сочетание роскоши и уюта: утонченные детали создают комфортную атмосферу.
- Свойства и модули
- Оттенки: Белый софт, Гранит Оникс, Гранит Маус, Мрамор Арктик, Кварц чёрный, Кварц бежевый
- Материал корпуса: ЛДСП
- Материал фасада: МДФ
- Ручка: Скоба метал (Не входит в комплект)
- Вертикальные фасады со стеклом ПВС / ВПВС
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 191 | <https://static.tildacdn.com/tild6166-3830-4537-b938-643537306333/mramor-arktik-grej-s.jpg> | [src/assets/kitchens/191.webp](../src/assets/kitchens/191.webp) |
| 192 | <https://static.tildacdn.com/tild6638-3732-4036-b230-613861653632/moncza-belyj-soft-ro.jpg> | [src/assets/kitchens/192.webp](../src/assets/kitchens/192.webp) |
| 193 | <https://static.tildacdn.com/tild6565-6663-4335-b533-393432633861/1.jpg> | [src/assets/kitchens/193.webp](../src/assets/kitchens/193.webp) |
| 194 | <https://static.tildacdn.com/tild3737-3931-4638-b333-393764366638/2.jpg> | [src/assets/kitchens/194.webp](../src/assets/kitchens/194.webp) |
| 195 | <https://static.tildacdn.com/tild3339-3932-4662-a263-653434623337/3.jpg> | [src/assets/kitchens/195.webp](../src/assets/kitchens/195.webp) |
| 196 | <https://static.tildacdn.com/tild6232-3162-4463-a462-303930326562/4.jpg> | [src/assets/kitchens/196.webp](../src/assets/kitchens/196.webp) |
| 197 | <https://static.tildacdn.com/tild6630-3162-4834-b164-656131666638/5.jpg> | [src/assets/kitchens/197.webp](../src/assets/kitchens/197.webp) |
| 198 | <https://static.tildacdn.com/tild6337-3138-4566-b665-306334386438/6.jpg> | [src/assets/kitchens/198.webp](../src/assets/kitchens/198.webp) |
| 199 | <https://static.tildacdn.com/tild3831-3735-4339-b132-313432366230/7.jpg> | [src/assets/kitchens/199.webp](../src/assets/kitchens/199.webp) |
| 200 | <https://static.tildacdn.com/tild3632-3166-4536-b564-303434383661/8.jpg> | [src/assets/kitchens/200.webp](../src/assets/kitchens/200.webp) |
| 201 | <https://static.tildacdn.com/tild3739-3865-4236-a335-393165313631/9.jpg> | [src/assets/kitchens/201.webp](../src/assets/kitchens/201.webp) |
| 202 | <https://static.tildacdn.com/tild3531-3733-4463-b932-393661373166/10.jpg> | [src/assets/kitchens/202.webp](../src/assets/kitchens/202.webp) |
| 203 | <https://static.tildacdn.com/tild3536-3330-4266-b661-663933326336/11-kvarcz-bezhevyj.jpg> | [src/assets/kitchens/203.webp](../src/assets/kitchens/203.webp) |
| 204 | <https://static.tildacdn.com/tild3435-6230-4865-a265-643766346566/12-kvarcz-temnyj.jpg> | [src/assets/kitchens/204.webp](../src/assets/kitchens/204.webp) |
| 205 | <https://static.tildacdn.com/tild3034-3638-4634-b963-626536336631/13-1.jpg> | [src/assets/kitchens/205.webp](../src/assets/kitchens/205.webp) |
| 206 | <https://static.tildacdn.com/tild6164-6330-4430-a131-663564653439/belyj-soft.jpg> | [src/assets/kitchens/206.webp](../src/assets/kitchens/206.webp) |
| 207 | <https://static.tildacdn.com/tild6662-3663-4332-b832-656233616637/granit-maus.jpg> | [src/assets/kitchens/207.webp](../src/assets/kitchens/207.webp) |
| 208 | <https://static.tildacdn.com/tild6166-3939-4130-a634-656266333235/kvarcz-bezhevyj-kvar.jpg> | [src/assets/kitchens/208.webp](../src/assets/kitchens/208.webp) |
| 209 | <https://static.tildacdn.com/tild6539-6664-4665-b737-373036353863/kvarcz-bezhevyj-kvar.jpg> | [src/assets/kitchens/209.webp](../src/assets/kitchens/209.webp) |

### Тренто · rec671117103

- Модульная кухня "Тренто"
- Кухонный гарнитур «Тренто» - вдохновлен Италией!

Это настоящее пространство мечты с явными отсылками к итальянскому дизайну – визуальная простота с четкими геометрическими формами, которая перекликается с неоклассическим стилем. «Тренто» идеальный выбор для современного интерьера.


Изюминка коллекции - интегрированные ручки дополняют лаконичный образ кухни, создавая гармонию и порядок. Каждая деталь продумана с заботой о вашем комфорте. Материалы, используемые в производстве, отражают высокие стандарты качества, а элегантные цветовые решения позволяют легко сочетать гарнитур с любыми элементами декора.

- Свойства и модули
- Оттенки: Штукатурка белая, Штукатурка серая, Белая кожа, Лунный свет, Белый эмалит, Серый эмалит, Маус софт
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: Интегрированная
- Стекло в фасаде: Фотопечать 4 мм. (фасады ПВС / ВПВС)
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 210 | <https://static.tildacdn.com/tild3530-3938-4533-b236-373564383734/6-belaya-kozha-lunny.jpg> | [src/assets/kitchens/210.webp](../src/assets/kitchens/210.webp) |
| 211 | <https://static.tildacdn.com/tild3139-6363-4231-a336-376637323135/1-shtukaturka-belaya.jpg> | [src/assets/kitchens/211.webp](../src/assets/kitchens/211.webp) |
| 212 | <https://static.tildacdn.com/tild3761-3361-4331-b934-313134343936/1-shtukaturka-seraya.jpg> | [src/assets/kitchens/212.webp](../src/assets/kitchens/212.webp) |
| 213 | <https://static.tildacdn.com/tild3363-6536-4664-b636-636263383161/2-shtukaturka-belaya.jpg> | [src/assets/kitchens/213.webp](../src/assets/kitchens/213.webp) |
| 214 | <https://static.tildacdn.com/tild6566-3130-4262-a230-366462396531/3-shtukaturka-seraya.jpg> | [src/assets/kitchens/214.webp](../src/assets/kitchens/214.webp) |
| 215 | <https://static.tildacdn.com/tild3339-3632-4936-b637-656463306130/4-shtukaturka-seraya.jpg> | [src/assets/kitchens/215.webp](../src/assets/kitchens/215.webp) |
| 216 | <https://static.tildacdn.com/tild6136-3230-4465-b662-333638373261/5-shtukaturka-seraya.jpg> | [src/assets/kitchens/216.webp](../src/assets/kitchens/216.webp) |
| 217 | <https://static.tildacdn.com/tild3437-6637-4764-b532-653864303033/7-seryj-emalit.jpg> | [src/assets/kitchens/217.webp](../src/assets/kitchens/217.webp) |
| 218 | <https://static.tildacdn.com/tild6538-3532-4331-a438-336134336235/8-lunnyj-svet.jpg> | [src/assets/kitchens/218.webp](../src/assets/kitchens/218.webp) |
| 219 | <https://static.tildacdn.com/tild3738-3634-4830-a232-353038363836/9-belyj-emalit.jpg> | [src/assets/kitchens/219.webp](../src/assets/kitchens/219.webp) |
| 220 | <https://static.tildacdn.com/tild3631-3934-4332-b238-626265346338/10-belaya-kozha-kvar.jpg> | [src/assets/kitchens/220.webp](../src/assets/kitchens/220.webp) |
| 221 | <https://static.tildacdn.com/tild6235-3236-4264-b438-316337653265/maus-soft.jpg> | [src/assets/kitchens/221.webp](../src/assets/kitchens/221.webp) |
| 222 | <https://static.tildacdn.com/tild6137-6561-4630-b466-626161363835/shtukaturka-belaya.jpg> | [src/assets/kitchens/222.webp](../src/assets/kitchens/222.webp) |

### Ройс · rec671117878

- Модульная кухня "Ройс"

Стиль «хай-тек», в котором выполнен гарнитур «Ройс», подчеркивает современный подход к интерьеру, где преобладают четкие линии и минимальное количество декоративных элементов.

- Преимущества кухонного гарнитура «Ройс»:
- Функциональность

: Каждый элемент гарнитура спроектирован с акцентом на удобство использования. Встраиваемая техника, умные решения по хранению и оптимальная планировка делают готовку и организацию пространства максимально комфортными.

- Экономия пространства

: Благодаря модульной системе вы можете смело использовать даже самые компактные кухни. Гарнитур «Ройс» позволяет использовать каждый квадратный метр с пользой, освобождая пространство для движения.

- Современные технологии

: Использование передовых технологий в производстве обеспечивает не только высокое качество, но и функциональность всех элементов, включая легкость в уходе и устойчивость к различным воздействиям.

- Свойства и модули

Оттенки: Белый софт, Графит софт, Ваниль софт, Виноград софт, Грей софт, Зеленый софт, Лазурь софт, Персик софт, Черника софт, Нарцисс софт, Мрамор Арктик, Гранит Маус, Гранит Оникс, Гранит Грей, Оливково-зелёный, Вино софт, Серый эмалит, Маус софт, Ольбия софт, Бежевый софт

- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Ручка: Пластик, 160 мм
- Стекло в фасаде: Фотопечать 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 223 | <https://static.tildacdn.com/tild6261-6639-4533-b362-343739396666/__.jpg> | [src/assets/kitchens/223.webp](../src/assets/kitchens/223.webp) |
| 224 | <https://static.tildacdn.com/tild3137-3838-4532-a332-383232373265/13-3.jpg> | [src/assets/kitchens/224.webp](../src/assets/kitchens/224.webp) |
| 225 | <https://static.tildacdn.com/tild6136-6164-4536-b365-363233303761/16-1.jpg> | [src/assets/kitchens/225.webp](../src/assets/kitchens/225.webp) |
| 226 | <https://static.tildacdn.com/tild6635-3332-4234-b563-633962343937/17.jpg> | [src/assets/kitchens/226.webp](../src/assets/kitchens/226.webp) |
| 227 | <https://static.tildacdn.com/tild6364-6431-4165-a236-346132626338/21-1.jpg> | [src/assets/kitchens/227.webp](../src/assets/kitchens/227.webp) |
| 228 | <https://static.tildacdn.com/tild3963-3739-4464-b332-613363636166/22-2.jpg> | [src/assets/kitchens/228.webp](../src/assets/kitchens/228.webp) |
| 229 | <https://static.tildacdn.com/tild6633-3335-4564-b461-326264363635/23-1.jpg> | [src/assets/kitchens/229.webp](../src/assets/kitchens/229.webp) |
| 230 | <https://static.tildacdn.com/tild3664-3664-4434-a438-663031343338/25.jpg> | [src/assets/kitchens/230.webp](../src/assets/kitchens/230.webp) |
| 231 | <https://static.tildacdn.com/tild3331-6634-4133-b435-393831646561/26.jpg> | [src/assets/kitchens/231.webp](../src/assets/kitchens/231.webp) |
| 232 | <https://static.tildacdn.com/tild3335-3530-4062-a561-326165623562/30-1.jpg> | [src/assets/kitchens/232.webp](../src/assets/kitchens/232.webp) |
| 233 | <https://static.tildacdn.com/tild3530-3366-4137-a537-363939616232/31-granit-oniks.jpg> | [src/assets/kitchens/233.webp](../src/assets/kitchens/233.webp) |
| 234 | <https://static.tildacdn.com/tild6264-6137-4066-b763-343265666531/32-granit-maus.jpg> | [src/assets/kitchens/234.webp](../src/assets/kitchens/234.webp) |
| 235 | <https://static.tildacdn.com/tild6263-3538-4362-a336-333939343563/33-granit-grej.jpg> | [src/assets/kitchens/235.webp](../src/assets/kitchens/235.webp) |
| 236 | <https://static.tildacdn.com/tild3665-3135-4164-a334-383063363765/34-kvarcz-chernyj.jpg> | [src/assets/kitchens/236.webp](../src/assets/kitchens/236.webp) |
| 237 | <https://static.tildacdn.com/tild3166-6165-4463-b766-303061626266/kvarcz-bezhevyj.jpg> | [src/assets/kitchens/237.webp](../src/assets/kitchens/237.webp) |
| 238 | <https://static.tildacdn.com/tild6436-3830-4532-b364-636364623662/kvarcz-chernyj-kvarc.jpg> | [src/assets/kitchens/238.webp](../src/assets/kitchens/238.webp) |
| 239 | <https://static.tildacdn.com/tild3864-3731-4439-a463-616161373139/olivkovo-zelenyj.jpg> | [src/assets/kitchens/239.webp](../src/assets/kitchens/239.webp) |
| 240 | <https://static.tildacdn.com/tild6464-3066-4330-a138-303561396561/Rois_Vanil_Gray-3500.jpg> | [src/assets/kitchens/240.webp](../src/assets/kitchens/240.webp) |
| 241 | <https://static.tildacdn.com/tild3631-3030-4239-b232-343762616338/rojs-vino-soft.jpg> | [src/assets/kitchens/241.webp](../src/assets/kitchens/241.webp) |
| 242 | <https://static.tildacdn.com/tild3465-3138-4739-b764-626238646164/___.jpg> | [src/assets/kitchens/242.webp](../src/assets/kitchens/242.webp) |
| 243 | <https://static.tildacdn.com/tild3166-3638-4164-b065-663461303639/_.jpg> | [src/assets/kitchens/243.webp](../src/assets/kitchens/243.webp) |
| 244 | <https://static.tildacdn.com/tild3739-6165-4465-b630-383632626338/_.jpg> | [src/assets/kitchens/244.webp](../src/assets/kitchens/244.webp) |
| 245 | <https://static.tildacdn.com/tild3830-6635-4339-b939-343332666563/_.jpg> | [src/assets/kitchens/245.webp](../src/assets/kitchens/245.webp) |
| 246 | <https://static.tildacdn.com/tild3062-3436-4239-b462-623265336333/_.jpg> | [src/assets/kitchens/246.webp](../src/assets/kitchens/246.webp) |
| 247 | <https://static.tildacdn.com/tild6536-3166-4263-a636-363639636231/_.jpg> | [src/assets/kitchens/247.webp](../src/assets/kitchens/247.webp) |
| 248 | <https://static.tildacdn.com/tild6235-6261-4136-b231-326239373431/-.jpg> | [src/assets/kitchens/248.webp](../src/assets/kitchens/248.webp) |
| 249 | <https://static.tildacdn.com/tild3665-3539-4032-a430-613439386634/-1.jpg> | [src/assets/kitchens/249.webp](../src/assets/kitchens/249.webp) |
| 250 | <https://static.tildacdn.com/tild3330-6261-4839-b961-346136336638/____.jpg> | [src/assets/kitchens/250.webp](../src/assets/kitchens/250.webp) |
| 251 | <https://static.tildacdn.com/tild3939-3666-4432-b832-633534623830/___2.jpg> | [src/assets/kitchens/251.webp](../src/assets/kitchens/251.webp) |
| 252 | <https://static.tildacdn.com/tild3061-3332-4032-b661-376333616337/____.jpg> | [src/assets/kitchens/252.webp](../src/assets/kitchens/252.webp) |
| 253 | <https://static.tildacdn.com/tild3337-3561-4238-b132-376331396335/____.jpg> | [src/assets/kitchens/253.webp](../src/assets/kitchens/253.webp) |
| 254 | <https://static.tildacdn.com/tild3962-3966-4766-b566-376434306230/_.jpg> | [src/assets/kitchens/254.webp](../src/assets/kitchens/254.webp) |
| 255 | <https://static.tildacdn.com/tild6432-3438-4436-b730-303838353464/__.jpg> | [src/assets/kitchens/255.webp](../src/assets/kitchens/255.webp) |
| 256 | <https://static.tildacdn.com/tild6365-3438-4035-b531-313764313566/__.jpg> | [src/assets/kitchens/256.webp](../src/assets/kitchens/256.webp) |
| 257 | <https://static.tildacdn.com/tild3464-6431-4764-b439-353234383235/__.jpg> | [src/assets/kitchens/257.webp](../src/assets/kitchens/257.webp) |
| 258 | <https://static.tildacdn.com/tild6533-3661-4136-b839-386239396566/_.jpg> | [src/assets/kitchens/258.webp](../src/assets/kitchens/258.webp) |
| 259 | <https://static.tildacdn.com/tild6433-3339-4437-a630-353435636339/__2.jpg> | [src/assets/kitchens/259.webp](../src/assets/kitchens/259.webp) |
| 260 | <https://static.tildacdn.com/tild6332-6531-4364-b134-646437626338/_.jpg> | [src/assets/kitchens/260.webp](../src/assets/kitchens/260.webp) |
| 261 | <https://static.tildacdn.com/tild6538-3764-4635-b563-343535373365/_.jpg> | [src/assets/kitchens/261.webp](../src/assets/kitchens/261.webp) |
| 262 | <https://static.tildacdn.com/tild3535-3030-4633-b335-303961646339/__.jpg> | [src/assets/kitchens/262.webp](../src/assets/kitchens/262.webp) |
| 263 | <https://static.tildacdn.com/tild3539-3833-4337-b239-333332396566/__1.jpg> | [src/assets/kitchens/263.webp](../src/assets/kitchens/263.webp) |
| 264 | <https://static.tildacdn.com/tild3264-3032-4662-b839-326130373633/_.jpg> | [src/assets/kitchens/264.webp](../src/assets/kitchens/264.webp) |
| 265 | <https://static.tildacdn.com/tild3937-6565-4137-a165-626562636364/__11.jpg> | [src/assets/kitchens/265.webp](../src/assets/kitchens/265.webp) |
| 266 | <https://static.tildacdn.com/tild3333-3132-4537-b231-363431343432/__1.jpg> | [src/assets/kitchens/266.webp](../src/assets/kitchens/266.webp) |

### Квадро · rec671119043

- Модульная кухня "Квадро"
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 267 | <https://static.tildacdn.com/tild3433-6237-4733-b061-336662633365/1-21.jpg> | [src/assets/kitchens/267.webp](../src/assets/kitchens/267.webp) |
| 268 | <https://static.tildacdn.com/tild6361-6635-4639-b839-303635393961/2-9.jpg> | [src/assets/kitchens/268.webp](../src/assets/kitchens/268.webp) |
| 269 | <https://static.tildacdn.com/tild3031-3933-4938-a234-623138636639/2-21.jpg> | [src/assets/kitchens/269.webp](../src/assets/kitchens/269.webp) |
| 270 | <https://static.tildacdn.com/tild6337-6464-4338-b535-623833613964/4-3.jpg> | [src/assets/kitchens/270.webp](../src/assets/kitchens/270.webp) |
| 271 | <https://static.tildacdn.com/tild3936-6266-4031-b035-333537303233/4-22.jpg> | [src/assets/kitchens/271.webp](../src/assets/kitchens/271.webp) |
| 272 | <https://static.tildacdn.com/tild3739-6538-4038-b033-386634373265/5.jpg> | [src/assets/kitchens/272.webp](../src/assets/kitchens/272.webp) |
| 273 | <https://static.tildacdn.com/tild3132-6230-4039-b532-613262386532/5-18.jpg> | [src/assets/kitchens/273.webp](../src/assets/kitchens/273.webp) |
| 274 | <https://static.tildacdn.com/tild3138-3730-4563-a164-666632366637/6.jpg> | [src/assets/kitchens/274.webp](../src/assets/kitchens/274.webp) |
| 275 | <https://static.tildacdn.com/tild3031-3639-4639-b234-663761346434/6-15.jpg> | [src/assets/kitchens/275.webp](../src/assets/kitchens/275.webp) |
| 276 | <https://static.tildacdn.com/tild3230-6336-4466-a261-616433363434/7.jpg> | [src/assets/kitchens/276.webp](../src/assets/kitchens/276.webp) |
| 277 | <https://static.tildacdn.com/tild3137-6234-4236-a366-313261666164/7-11.jpg> | [src/assets/kitchens/277.webp](../src/assets/kitchens/277.webp) |
| 278 | <https://static.tildacdn.com/tild3032-6430-4139-a539-363334396630/8-14.jpg> | [src/assets/kitchens/278.webp](../src/assets/kitchens/278.webp) |
| 279 | <https://static.tildacdn.com/tild3832-6466-4466-a263-323464353832/9-12.jpg> | [src/assets/kitchens/279.webp](../src/assets/kitchens/279.webp) |
| 280 | <https://static.tildacdn.com/tild3166-6538-4632-b536-306139666539/17-2.jpg> | [src/assets/kitchens/280.webp](../src/assets/kitchens/280.webp) |
| 281 | <https://static.tildacdn.com/tild6432-3966-4666-a165-383330616438/18-1.jpg> | [src/assets/kitchens/281.webp](../src/assets/kitchens/281.webp) |
| 282 | <https://static.tildacdn.com/tild3863-3734-4739-a339-656236343464/19-1.jpg> | [src/assets/kitchens/282.webp](../src/assets/kitchens/282.webp) |
| 283 | <https://static.tildacdn.com/tild6661-6564-4235-a330-646663306665/20-2.jpg> | [src/assets/kitchens/283.webp](../src/assets/kitchens/283.webp) |
| 284 | <https://static.tildacdn.com/tild3061-6435-4239-b762-393730333939/seryj-emalit-belyj-s.jpg> | [src/assets/kitchens/284.webp](../src/assets/kitchens/284.webp) |
| 285 | <https://static.tildacdn.com/tild6166-6134-4436-b539-616131353439/_.jpg> | [src/assets/kitchens/285.webp](../src/assets/kitchens/285.webp) |
| 286 | <https://static.tildacdn.com/tild3534-3533-4632-b764-613530393265/_3__2.jpg> | [src/assets/kitchens/286.webp](../src/assets/kitchens/286.webp) |
| 287 | <https://static.tildacdn.com/tild3030-3237-4338-a439-383662646336/___.jpg> | [src/assets/kitchens/287.webp](../src/assets/kitchens/287.webp) |
| 288 | <https://static.tildacdn.com/tild3264-6266-4232-b033-653530396366/____.jpg> | [src/assets/kitchens/288.webp](../src/assets/kitchens/288.webp) |
| 289 | <https://static.tildacdn.com/tild3864-3863-4362-a432-643136636137/___-.jpg> | [src/assets/kitchens/289.webp](../src/assets/kitchens/289.webp) |
| 290 | <https://static.tildacdn.com/tild3636-6231-4938-a238-313661646236/__.jpg> | [src/assets/kitchens/290.webp](../src/assets/kitchens/290.webp) |
| 291 | <https://static.tildacdn.com/tild3230-3939-4865-b164-636136616361/_.jpg> | [src/assets/kitchens/291.webp](../src/assets/kitchens/291.webp) |
| 292 | <https://static.tildacdn.com/tild3239-3134-4433-b930-303831366339/___.jpg> | [src/assets/kitchens/292.webp](../src/assets/kitchens/292.webp) |
| 293 | <https://static.tildacdn.com/tild3264-6334-4265-b962-383134666530/_.jpg> | [src/assets/kitchens/293.webp](../src/assets/kitchens/293.webp) |
| 294 | <https://static.tildacdn.com/tild3934-3561-4431-a339-333061626434/___.jpg> | [src/assets/kitchens/294.webp](../src/assets/kitchens/294.webp) |
| 295 | <https://static.tildacdn.com/tild3532-3439-4333-b838-666333663539/___.jpg> | [src/assets/kitchens/295.webp](../src/assets/kitchens/295.webp) |
| 296 | <https://static.tildacdn.com/tild3662-3435-4263-b539-386162633135/___1.jpg> | [src/assets/kitchens/296.webp](../src/assets/kitchens/296.webp) |
| 297 | <https://static.tildacdn.com/tild6162-6533-4163-b033-356662343061/_.jpg> | [src/assets/kitchens/297.webp](../src/assets/kitchens/297.webp) |
| 298 | <https://static.tildacdn.com/tild6333-3263-4235-b031-303335386264/___.jpg> | [src/assets/kitchens/298.webp](../src/assets/kitchens/298.webp) |
| 299 | <https://static.tildacdn.com/tild3765-6639-4739-a563-636337383265/___.jpg> | [src/assets/kitchens/299.webp](../src/assets/kitchens/299.webp) |
| 300 | <https://static.tildacdn.com/tild3330-3039-4533-a632-633730363539/photo.jpg> | [src/assets/kitchens/300.webp](../src/assets/kitchens/300.webp) |
| 301 | <https://static.tildacdn.com/tild3530-6665-4233-b933-396363633164/-.jpg> | [src/assets/kitchens/301.webp](../src/assets/kitchens/301.webp) |
| 302 | <https://static.tildacdn.com/tild3362-3137-4139-a562-346633663333/photo.jpg> | [src/assets/kitchens/302.webp](../src/assets/kitchens/302.webp) |

### Гарда · rec671120143

- Модульная кухня "Гарда"
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 303 | <https://static.tildacdn.com/tild6532-6339-4034-b834-303232353639/belyj-emalit.jpg> | [src/assets/kitchens/303.webp](../src/assets/kitchens/303.webp) |
| 304 | <https://static.tildacdn.com/tild3633-3661-4832-b637-613435376433/1-5.jpg> | [src/assets/kitchens/304.webp](../src/assets/kitchens/304.webp) |
| 305 | <https://static.tildacdn.com/tild3962-3138-4137-a565-663736363434/belyj-emalit-seryj-e.jpg> | [src/assets/kitchens/305.webp](../src/assets/kitchens/305.webp) |
| 306 | <https://static.tildacdn.com/tild3232-3165-4661-b333-656664326562/10-12.jpg> | [src/assets/kitchens/306.webp](../src/assets/kitchens/306.webp) |
| 307 | <https://static.tildacdn.com/tild3639-3430-4063-a631-666235343464/12-12.jpg> | [src/assets/kitchens/307.webp](../src/assets/kitchens/307.webp) |
| 308 | <https://static.tildacdn.com/tild6432-6233-4631-b039-663536343133/ne-vse-2.jpg> | [src/assets/kitchens/308.webp](../src/assets/kitchens/308.webp) |
| 309 | <https://static.tildacdn.com/tild6330-3465-4637-b739-623736383165/ne-vse-vystavka.jpg> | [src/assets/kitchens/309.webp](../src/assets/kitchens/309.webp) |
| 310 | <https://static.tildacdn.com/tild3066-6638-4866-b666-363939663237/____.jpg> | [src/assets/kitchens/310.webp](../src/assets/kitchens/310.webp) |
| 311 | <https://static.tildacdn.com/tild3839-3037-4162-b036-613737336564/___.jpg> | [src/assets/kitchens/311.webp](../src/assets/kitchens/311.webp) |
| 312 | <https://static.tildacdn.com/tild6261-3066-4630-b031-303766626432/___.jpg> | [src/assets/kitchens/312.webp](../src/assets/kitchens/312.webp) |
| 313 | <https://static.tildacdn.com/tild3764-3766-4462-a265-613962373936/photo.jpg> | [src/assets/kitchens/313.webp](../src/assets/kitchens/313.webp) |

### Фенис · rec777266708

- Модульная кухня "Фенис"
- Кухня «Фенис» выделяется своим уникальным дизайном благодаря высококачественным 3D пленкам!
- Важно отметить, что на фасадах «Фенис» нет фрезеровки

, что делает их очень удобными в уходе. Такие фасады легко мыть они не собирают пыль, при этом выглядят так, будто на них есть фрезеровка.


Модель «Фенис» сочетает в себе стиль и практичность. Уникальные узоры придают кухне неповторимый вид, который подчеркнет вашу индивидуальность. Используемый материал не только легко чистится, но и обладает высокой устойчивостью к повреждениям, что делает кухню долговечной и функциональной.


С кухней «Фенис» Вы сможете удивить своих гостей, продемонстрировав свой вкус и стиль. Это отличное решение для тех, кто хочет создать уютную и выразительную атмосферу в своем доме!

- Свойства и модули
- Оттенки:
- — 3Д Айс, 3Д Жемчуг, 3Д Маус, 3Д Графит, 3Д Голд, 3Д Грин, 3Д Тирамису.
- — Арт Металл, Арт Сталь, Арт Голд.
- — Палм Лайт, Палм Маус, Палм Грей, Палм Графит, Палм Грин.
- Материал корпуса: ЛДСП (Серый)
- Материал фасада: МДФ
- Стекло в фасаде: Фотопечать 4 мм
- Рассчитать стоимость
- Понравилась кухня? Давайте рассчитаем стоимость!
- Закрыть

Ссылки блока

- <https://xn--18-vlchpegi3au.xn--p1ai/#popup:besplatniyzamer>

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 314 | <https://static.tildacdn.com/tild3234-3236-4165-a339-653463333332/3__.jpg> | [src/assets/kitchens/314.webp](../src/assets/kitchens/314.webp) |
| 315 | <https://static.tildacdn.com/tild6466-3965-4130-b666-373432356463/3_.jpg> | [src/assets/kitchens/315.webp](../src/assets/kitchens/315.webp) |
| 316 | <https://static.tildacdn.com/tild3932-3465-4761-b733-613033636631/3_.jpg> | [src/assets/kitchens/316.webp](../src/assets/kitchens/316.webp) |
| 317 | <https://static.tildacdn.com/tild6533-3336-4832-a564-313937633464/3_.jpg> | [src/assets/kitchens/317.webp](../src/assets/kitchens/317.webp) |
| 318 | <https://static.tildacdn.com/tild6238-6139-4035-b731-306139346566/3_.jpg> | [src/assets/kitchens/318.webp](../src/assets/kitchens/318.webp) |
| 319 | <https://static.tildacdn.com/tild6337-3065-4435-a332-633232333032/3_.jpg> | [src/assets/kitchens/319.webp](../src/assets/kitchens/319.webp) |
| 320 | <https://static.tildacdn.com/tild6461-3266-4563-a534-646162626238/3__3_.jpg> | [src/assets/kitchens/320.webp](../src/assets/kitchens/320.webp) |
| 321 | <https://static.tildacdn.com/tild3230-3264-4133-a132-616664393038/3_.jpg> | [src/assets/kitchens/321.webp](../src/assets/kitchens/321.webp) |
| 322 | <https://static.tildacdn.com/tild6261-6634-4565-a532-613766313865/_.jpg> | [src/assets/kitchens/322.webp](../src/assets/kitchens/322.webp) |
| 323 | <https://static.tildacdn.com/tild3332-6532-4363-a335-343165616231/__.jpg> | [src/assets/kitchens/323.webp](../src/assets/kitchens/323.webp) |
| 324 | <https://static.tildacdn.com/tild3139-3762-4331-b936-373530313634/_.jpg> | [src/assets/kitchens/324.webp](../src/assets/kitchens/324.webp) |
| 325 | <https://static.tildacdn.com/tild3661-6663-4932-b331-353265616431/_.jpg> | [src/assets/kitchens/325.webp](../src/assets/kitchens/325.webp) |
| 326 | <https://static.tildacdn.com/tild3835-6433-4537-b663-633939316465/____.jpg> | [src/assets/kitchens/326.webp](../src/assets/kitchens/326.webp) |
| 327 | <https://static.tildacdn.com/tild6632-6539-4635-b438-326635643238/_.jpg> | [src/assets/kitchens/327.webp](../src/assets/kitchens/327.webp) |
| 328 | <https://static.tildacdn.com/tild3533-3033-4134-b233-613065306434/__.jpg> | [src/assets/kitchens/328.webp](../src/assets/kitchens/328.webp) |
| 329 | <https://static.tildacdn.com/tild6666-3831-4133-b834-373831623364/__.jpg> | [src/assets/kitchens/329.webp](../src/assets/kitchens/329.webp) |
| 330 | <https://static.tildacdn.com/tild6265-3233-4332-b364-313233633734/_.jpg> | [src/assets/kitchens/330.webp](../src/assets/kitchens/330.webp) |
| 331 | <https://static.tildacdn.com/tild6364-3461-4937-a532-656261363866/__.jpg> | [src/assets/kitchens/331.webp](../src/assets/kitchens/331.webp) |
| 332 | <https://static.tildacdn.com/tild3962-3266-4961-b736-363064383130/__.jpg> | [src/assets/kitchens/332.webp](../src/assets/kitchens/332.webp) |

### Портфолио · rec2446590301

- ПОРТФОЛИО

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 333 | <https://static.tildacdn.com/tild3230-3031-4261-a538-663162376266/_1.jpg> | [src/assets/kitchens/333.webp](../src/assets/kitchens/333.webp) |
| 334 | <https://static.tildacdn.com/tild3236-6537-4938-b131-633933656563/_.jpg> | [src/assets/kitchens/334.webp](../src/assets/kitchens/334.webp) |
| 335 | <https://static.tildacdn.com/tild6662-6463-4235-a363-626230643233/_4.jpg> | [src/assets/kitchens/335.webp](../src/assets/kitchens/335.webp) |
| 336 | <https://static.tildacdn.com/tild6335-3164-4231-b939-383764363764/_3.jpg> | [src/assets/kitchens/336.webp](../src/assets/kitchens/336.webp) |
| 337 | <https://static.tildacdn.com/tild3535-3638-4438-a363-383065383437/_2.jpg> | [src/assets/kitchens/337.webp](../src/assets/kitchens/337.webp) |
| 338 | <https://static.tildacdn.com/tild3335-3061-4538-b363-653164653666/_.jpg> | [src/assets/kitchens/338.webp](../src/assets/kitchens/338.webp) |
| 339 | <https://static.tildacdn.com/tild6638-3766-4234-b635-376636663662/-iuLA5Ea8bLNEPjM7ErE.jpg> | [src/assets/kitchens/339.webp](../src/assets/kitchens/339.webp) |
| 340 | <https://static.tildacdn.com/tild3763-3965-4437-a561-383535323239/CUhat-LRtCE89-9jauJA.jpg> | [src/assets/kitchens/340.webp](../src/assets/kitchens/340.webp) |

### Как мы работаем · rec671038352

- КАК МЫ РАБОТАЕМ
- 1
- 2
- 3
- 5
- 6
- 4
- ПРОЕКТ
- ЗАЯВКА
- ЗАМЕР
- СДЕЛКА
- СБОРКА
- ВРЕМЯ
- МЫ СОЗДАЕМ КУХНИ, КОТОРЫЕ СЛУЖАТ ДОЛГО И ВЫГЛЯДЯТ ДОРОГО
- БЕСПЛАТНЫЙ ЗАМЕР
- ПО ВСЕЙ УДМУРТИИ,
- КОНСУЛЬТАЦИЯ
- ОПРЕДЕЛЯЕМСЯ С
- МАТЕРИАЛАМИ
- ЗАКЛЮЧАЕМ ДОГОВОР
- ОПЫТНЫЕ МАСТЕРА
- СОБЕРУТ ВАШУ КУХНЮ
- НА СОВЕСТЬ
- ONLINE ПРОСЧЕТ ЗА
- 10 МИНУТ + фотореалистичнЫЙ рендеР В ПОДАРОК
- БЕСПЛАТНЫЙ ЗАМЕР
- ПО ВСЕЙ УДМУРТИИ,
- КОНСУЛЬТАЦИЯ
- ДЛЯ СРАВНЕНИЯ НАС
- С КОНКУРЕНТАМИ

### Подвал · rec671044616

- © projectkitchen18 2024
- Помощь
- Политика конфиденциальности
- Контакты
- Телефон: +7-958-843-99-25
- г. Ижевск, ул. Буммашевская 7/8,
- здание "ВЕГА" 2-ой этаж, оф. №25, склад №3

| № | Исходное изображение | Копия в проекте |
|---|---|---|
| 341 | <https://static.tildacdn.com/tild6461-6262-4636-b433-616532366261/photo.png> | [input/old-site/прокухни18.рф_files/photo.png](../input/old-site/прокухни18.рф_files/photo.png) |
