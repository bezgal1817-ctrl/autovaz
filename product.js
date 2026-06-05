/* ==========================================
   PRODUCT.JS — Product detail page
========================================== */

/* --- PRODUCT DATA --- */
const PRODUCTS = [
  { id:'c1',  name:'Фильтр масляный LADA Гранта / Приора / Калина', sku:'VZ-4105', cat:'filters',    models:['granta','priora','kalina'],        price:320,  oldPrice:420,  inStock:true,  hits:94 },
  { id:'c2',  name:'Колодки тормозные передние LADA Приора',         sku:'VZ-2101', cat:'brakes',     models:['priora','2110','2111'],            price:850,  oldPrice:null, inStock:true,  hits:87 },
  { id:'c3',  name:'Стойка амортизационная передняя LADA Калина',    sku:'VZ-3308', cat:'suspension', models:['kalina','granta'],                price:2450, oldPrice:2900, inStock:false, hits:76 },
  { id:'c4',  name:'Ремень ГРМ комплект LADA Нива 4×4',             sku:'VZ-5521', cat:'engine',     models:['niva'],                           price:1180, oldPrice:null, inStock:true,  hits:82 },
  { id:'c5',  name:'Фильтр воздушный LADA 2108–2115 Самара',         sku:'VZ-7723', cat:'filters',    models:['2108'],                           price:210,  oldPrice:280,  inStock:true,  hits:91 },
  { id:'c6',  name:'Подшипник ступичный передний LADA Гранта',       sku:'VZ-6614', cat:'suspension', models:['granta','kalina','priora'],        price:680,  oldPrice:null, inStock:true,  hits:79 },
  { id:'c7',  name:'Свечи зажигания комплект 4 шт LADA Приора 16V', sku:'VZ-8812', cat:'engine',     models:['priora','granta'],                price:560,  oldPrice:null, inStock:true,  hits:88 },
  { id:'c8',  name:'Колодки тормозные задние LADA Гранта',           sku:'VZ-2208', cat:'brakes',     models:['granta','kalina'],                price:620,  oldPrice:null, inStock:true,  hits:71 },
  { id:'c9',  name:'Сайлентблок рычага переднего LADA Калина',       sku:'VZ-3115', cat:'suspension', models:['kalina','granta'],                price:380,  oldPrice:450,  inStock:true,  hits:68 },
  { id:'c10', name:'Генератор 80А LADA 2107 / Классика',             sku:'VZ-9901', cat:'electric',   models:['2107'],                           price:4200, oldPrice:null, inStock:true,  hits:55 },
  { id:'c11', name:'Стартер LADA 2108–2115 / Самара',                sku:'VZ-9902', cat:'electric',   models:['2108'],                           price:3800, oldPrice:4500, inStock:false, hits:49 },
  { id:'c12', name:'Насос охлаждающей жидкости LADA 2110–2112',      sku:'VZ-6620', cat:'cooling',    models:['2110'],                           price:1350, oldPrice:null, inStock:true,  hits:62 },
  { id:'c13', name:'Радиатор охлаждения LADA Гранта',                sku:'VZ-6701', cat:'cooling',    models:['granta'],                         price:4800, oldPrice:5600, inStock:true,  hits:44 },
  { id:'c14', name:'Шаровая опора нижняя LADA Приора',               sku:'VZ-3320', cat:'suspension', models:['priora','2110'],                  price:920,  oldPrice:null, inStock:true,  hits:74 },
  { id:'c15', name:'Диск тормозной передний LADA 2110–2112',         sku:'VZ-2310', cat:'brakes',     models:['2110','priora'],                  price:1100, oldPrice:null, inStock:true,  hits:66 },
  { id:'c16', name:'Трос ручного тормоза LADA 2107 / Классика',      sku:'VZ-2490', cat:'brakes',     models:['2107'],                           price:450,  oldPrice:null, inStock:true,  hits:58 },
  { id:'c17', name:'Датчик кислорода (лямбда) LADA Приора 16V',      sku:'VZ-9540', cat:'electric',   models:['priora','granta'],                price:1800, oldPrice:2200, inStock:true,  hits:60 },
  { id:'c18', name:'Прокладка ГБЦ LADA 2110 / 2112 / Приора',       sku:'VZ-5102', cat:'engine',     models:['priora','2110'],                  price:780,  oldPrice:null, inStock:true,  hits:53 },
  { id:'c19', name:'Ступица задняя LADA Нива 4×4',                   sku:'VZ-3890', cat:'suspension', models:['niva'],                           price:2100, oldPrice:null, inStock:true,  hits:42 },
  { id:'c20', name:'Термостат в сборе LADA Калина / Гранта',         sku:'VZ-6615', cat:'cooling',    models:['kalina','granta'],                price:680,  oldPrice:800,  inStock:true,  hits:57 },
  { id:'c21', name:'Помпа (водяной насос) LADA 2107 / 2106',         sku:'VZ-6622', cat:'cooling',    models:['2107'],                           price:1100, oldPrice:null, inStock:true,  hits:38 },
  { id:'c22', name:'КПП 5-ступенчатая (б/у, восст.) 2108–2115',      sku:'VZ-7001', cat:'trans',      models:['2108'],                           price:18500,oldPrice:22000,inStock:false, hits:21 },
  { id:'c23', name:'Прокладка поддона картера LADA Нива 4×4',        sku:'VZ-5110', cat:'engine',     models:['niva'],                           price:340,  oldPrice:null, inStock:true,  hits:46 },
  { id:'c24', name:'Диск тормозной задний (барабан) LADA Гранта',    sku:'VZ-2315', cat:'brakes',     models:['granta','kalina'],                price:760,  oldPrice:920,  inStock:true,  hits:51 },
];

/* --- EXTENDED PRODUCT DATA --- */
const PRODUCT_EXTRAS = {
  c1:  { desc:'Масляный фильтр надёжно защищает двигатель от металлической стружки, частиц сажи и продуктов износа. Синтетический фильтрующий элемент задерживает загрязнения размером от 20 мкм. Рекомендуется менять при каждой замене масла или каждые 10 000 км. Подходит для большинства двигателей ВАЗ 8V и 16V.', specs:[{k:'Резьба', v:'M20×1.5'},{k:'Наружный диаметр', v:'76 мм'},{k:'Высота', v:'82 мм'},{k:'Тонкость фильтрации', v:'от 20 мкм'},{k:'Клапаны', v:'Антидренажный, байпасный'},{k:'Ресурс', v:'10 000 км / 1 год'},{k:'Вес', v:'195 г'},{k:'Страна', v:'Россия'}] },
  c2:  { desc:'Передние тормозные колодки из безасбестового фрикционного материала с однородным составом. Стабильный коэффициент трения в диапазоне от −40°C до +400°C. Устанавливаются на суппорты без доработок. В комплекте 4 колодки на оба передних колеса.', specs:[{k:'Тип', v:'Дисковые, передние'},{k:'Комплект', v:'4 шт. (оба колеса)'},{k:'Толщина новой', v:'16 мм'},{k:'Минимальная толщина', v:'2 мм'},{k:'Ресурс', v:'30 000–50 000 км'},{k:'Материал', v:'Безасбестовый фрикционный'},{k:'Страна', v:'Россия'}] },
  c3:  { desc:'Передняя амортизационная стойка газомасляного типа для LADA Калина и Гранта. Увеличенный ресурс за счёт хромированного штока и улучшенных уплотнителей. Обеспечивает плавный ход и отличную управляемость на любом дорожном покрытии.', specs:[{k:'Тип', v:'Газомасляный, однотрубный'},{k:'Ось', v:'Передняя'},{k:'Ход штока', v:'196 мм'},{k:'Длина max', v:'428 мм'},{k:'Длина min', v:'232 мм'},{k:'Ресурс', v:'80 000 км'},{k:'Страна', v:'Россия'}] },
  c4:  { desc:'Полный комплект для замены ремня ГРМ LADA Нива 4×4. Включает ремень, ролик натяжителя и ролик обводной. Замена каждые 60 000 км обязательна во избежание обрыва ремня и повреждения клапанов двигателя.', specs:[{k:'Состав', v:'Ремень + ролик натяжной + обводной'},{k:'Зубьев ремня', v:'109'},{k:'Шаг зубьев', v:'9.525 мм'},{k:'Ресурс', v:'60 000 км'},{k:'Страна', v:'Россия'}] },
  c5:  { desc:'Воздушный фильтр защищает цилиндры и поршни от пыли, грязи и мелких частиц. Фильтрующий элемент из специальной бумаги с высоким коэффициентом улавливания. Заменяется каждые 15 000 км или при явном загрязнении.', specs:[{k:'Тип', v:'Панельный, воздушный'},{k:'Длина', v:'320 мм'},{k:'Ширина', v:'190 мм'},{k:'Высота', v:'52 мм'},{k:'Материал', v:'Фильтровальная бумага'},{k:'Ресурс', v:'15 000 км'},{k:'Страна', v:'Россия'}] },
  c6:  { desc:'Передний ступичный подшипник для LADA Гранта, Калина и Приора. Двухрядный радиально-упорный подшипник с интегрированным фланцем. Запрессовывается стандартным инструментом. Обеспечивает тихий ход и точное вращение колеса.', specs:[{k:'Тип', v:'Двухрядный радиально-упорный'},{k:'Внутренний Ø', v:'34 мм'},{k:'Наружный Ø', v:'64 мм'},{k:'Ширина', v:'37 мм'},{k:'Крепление', v:'Фланцевый, 4 болта'},{k:'Ресурс', v:'80 000 км'},{k:'Страна', v:'Россия'}] },
  c7:  { desc:'Комплект свечей зажигания для 16-клапанного двигателя ВАЗ-21126 (LADA Приора, Гранта). В комплекте 4 штуки. Никелевые электроды обеспечивают надёжное воспламенение смеси. Устойчивы к нагарообразованию, обеспечивают ровную работу двигателя.', specs:[{k:'Тип', v:'Однозазорные, никелевые'},{k:'Резьба', v:'M14×1.25'},{k:'Длина резьбы', v:'19 мм'},{k:'Зазор электродов', v:'1.0–1.1 мм'},{k:'Калильное число', v:'17'},{k:'Комплект', v:'4 шт.'},{k:'Ресурс', v:'30 000 км'}] },
  c8:  { desc:'Задние тормозные колодки для барабанных тормозов LADA Гранта и Калина. Безасбестовый состав с высоким коэффициентом трения. Не требуют обкатки. В комплект входят 4 колодки на оба задних колеса.', specs:[{k:'Тип', v:'Барабанные, задние'},{k:'Комплект', v:'4 шт. (оба колеса)'},{k:'Толщина', v:'5 мм'},{k:'Диаметр барабана', v:'200 мм'},{k:'Ресурс', v:'40 000–60 000 км'},{k:'Страна', v:'Россия'}] },
  c9:  { desc:'Сайлентблок рычага передней подвески LADA Калина и Гранта. Резинометаллическая конструкция поглощает вибрации и удары. Изготовлен из стойкой к нефтепродуктам EPDM-резины. Устанавливается с помощью пресса или специального съёмника.', specs:[{k:'Тип', v:'Резинометаллический'},{k:'Внутренний Ø', v:'14 мм'},{k:'Наружный Ø', v:'44 мм'},{k:'Длина', v:'55 мм'},{k:'Материал', v:'EPDM-резина'},{k:'Ресурс', v:'60 000–80 000 км'}] },
  c10: { desc:'Генератор 80А для LADA 2107 и семейства «Классика». Новые обмотки якоря, угольные щётки и подшипники. Обеспечивает зарядку АКБ и питание всей бортовой электрики. Совместим с оригинальным кронштейном без доработок.', specs:[{k:'Тип', v:'Переменного тока, 3-фазный'},{k:'Напряжение', v:'14 В'},{k:'Номинальный ток', v:'80 А'},{k:'Мощность', v:'1120 Вт'},{k:'Обороты холостого хода', v:'1100 об/мин'},{k:'Крепление', v:'Стандартный кронштейн'}] },
  c11: { desc:'Стартер мощностью 1.55 кВт для LADA Самара (2108–2115). Бендикс с 9 зубьями обеспечивает надёжное зацепление с маховиком. Новые обгонная муфта и медно-графитовые щётки. Устанавливается на стандартное место без доработок.', specs:[{k:'Тип', v:'Электрический, 12 В'},{k:'Мощность', v:'1.55 кВт'},{k:'Зубьев бендикса', v:'9'},{k:'Момент затяжки', v:'28–35 Н·м'},{k:'Состояние', v:'Новый'}] },
  c12: { desc:'Насос охлаждающей жидкости для LADA 2110–2112. Литой алюминиевый корпус, крыльчатка из термостойкого пластика. Комплект включает прокладку и болты. Замена рекомендуется каждые 60 000 км или при течи.', specs:[{k:'Тип', v:'Центробежный'},{k:'Производительность', v:'до 40 л/мин'},{k:'Привод', v:'Ремень ГРМ'},{k:'Уплотнение', v:'Торцевое сальниковое'},{k:'Ресурс', v:'60 000 км'},{k:'Страна', v:'Россия'}] },
  c13: { desc:'Радиатор охлаждения для LADA Гранта. Алюминиевый однорядный сердечник обеспечивает эффективный теплообмен. Штуцеры расположены идентично оригинальным. Установка без доработок, крепления в комплекте.', specs:[{k:'Материал', v:'Алюминиевый сердечник'},{k:'Количество рядов', v:'1 (однорядный)'},{k:'Длина', v:'648 мм'},{k:'Высота', v:'358 мм'},{k:'Толщина', v:'32 мм'},{k:'Подключение', v:'Резиновые патрубки'}] },
  c14: { desc:'Нижняя шаровая опора передней подвески LADA Приора и 2110. Корпус из ковкого чугуна, закалённый палец, необслуживаемый пыльник с пожизненной смазкой. Обеспечивает точность управления и устойчивость к ударным нагрузкам.', specs:[{k:'Тип', v:'Нижняя шаровая опора'},{k:'Диаметр пальца', v:'20 мм'},{k:'Угол качания', v:'±8°'},{k:'Пыльник', v:'Необслуживаемый'},{k:'Ресурс', v:'80 000 км'},{k:'Страна', v:'Россия'}] },
  c15: { desc:'Передний вентилируемый тормозной диск для LADA 2110, 2112 и Приора. Отлит из специального чугуна с шаровидным графитом. Балансировочно-обработан. Обеспечивает равномерный тепловой отвод и минимальное биение.', specs:[{k:'Тип', v:'Вентилируемый'},{k:'Диаметр', v:'236 мм'},{k:'Номинальная толщина', v:'20 мм'},{k:'Минимальная толщина', v:'18 мм'},{k:'Центральное отверстие', v:'58 мм'},{k:'Болтовой круг', v:'4×98 мм'},{k:'Ресурс', v:'60 000–80 000 км'}] },
  c16: { desc:'Трос ручного тормоза для LADA 2107 и классического семейства. Многожильный стальной трос в защитной оболочке с антифрикционным покрытием. Гарантирует надёжное срабатывание стояночного тормоза. Размеры соответствуют оригинальным.', specs:[{k:'Длина', v:'870 мм'},{k:'Материал', v:'Многожильная сталь'},{k:'Оболочка', v:'ПВХ, антифрикционная'},{k:'Наконечники', v:'Стандарт ВАЗ'},{k:'Страна', v:'Россия'}] },
  c17: { desc:'Датчик кислорода (лямбда-зонд) для 16-клапанного двигателя LADA Приора и Гранта. Широкополосный циркониевый элемент измеряет состав смеси. Устанавливается до катализатора (датчик №1). Устраняет ошибки ЭБУ, связанные с топливоподачей.', specs:[{k:'Тип', v:'Широкополосный (LSU)'},{k:'Число проводов', v:'4'},{k:'Резьба', v:'M18×1.5'},{k:'Рабочая температура', v:'до +900°C'},{k:'Позиция', v:'До катализатора (№1)'},{k:'Страна', v:'Россия'}] },
  c18: { desc:'Прокладка головки блока цилиндров (ГБЦ) для двигателей 2110, 2112 и Приора. Многослойная металлическая (MLS) конструкция обеспечивает надёжное уплотнение камер сгорания. Применяется при капитальном ремонте двигателя.', specs:[{k:'Тип', v:'Многослойная металлическая (MLS)'},{k:'Диаметр цилиндра', v:'82 мм'},{k:'Толщина (сжатая)', v:'1.2 мм'},{k:'Число слоёв', v:'3'},{k:'Рабочая температура', v:'до +450°C'}] },
  c19: { desc:'Задняя ступица для LADA Нива 4×4. Прецизионно обработана из закалённой стали. Посадочные поверхности шлифованы. Подходит для всех годов выпуска Нивы. Болтовой круг и центральное отверстие соответствуют оригинальным.', specs:[{k:'Тип', v:'Задняя, цельная'},{k:'Отверстие под ось', v:'34 мм'},{k:'Болтовой круг (PCD)', v:'5×139.7 мм'},{k:'Центральное отверстие', v:'98.6 мм'},{k:'Материал', v:'Сталь 45, закалённая'}] },
  c20: { desc:'Термостат в сборе для LADA Калина и Гранта с двигателем 1.6 л. Начало открытия при 87°C, полное открытие при 102°C. В комплекте прокладка и крепёжные болты. Неисправный термостат приводит к перегреву или долгому прогреву двигателя.', specs:[{k:'Тип', v:'В сборе с корпусом'},{k:'Начало открытия', v:'87°C'},{k:'Полное открытие', v:'102°C'},{k:'Ход клапана', v:'8 мм'},{k:'Условный проход', v:'34 мм'}] },
  c21: { desc:'Водяной насос (помпа) для LADA 2107 и 2106 с карбюраторным двигателем ВАЗ-2101. Литой чугунный корпус, латунная крыльчатка. Привод поликлиновым ремнём. Замена рекомендуется каждые 60 000 км или при появлении течи антифриза.', specs:[{k:'Тип', v:'Центробежный'},{k:'Корпус', v:'Чугун'},{k:'Крыльчатка', v:'Латунь'},{k:'Привод', v:'Поликлиновой ремень'},{k:'Ресурс', v:'60 000 км'}] },
  c22: { desc:'Восстановленная 5-ступенчатая КПП для LADA Самара 2108–2115. Разборка, дефектовка, замена подшипников, сальников и синхронизаторов. Прошла обкатку на стенде. Гарантия 6 месяцев. Состояние: «как новая».', specs:[{k:'Состояние', v:'Б/у, капремонт'},{k:'Передач', v:'5 + задний ход'},{k:'Передача 1-я', v:'3.636'},{k:'Передача 5-я', v:'0.784'},{k:'Масло', v:'75W-90 GL-4, 1.6 л'},{k:'Гарантия', v:'6 месяцев'}] },
  c23: { desc:'Прокладка поддона картера для LADA Нива 4×4 с двигателем ВАЗ-2121. Маслостойкая резина с металлическим армированием. Не требует дополнительного герметика. Устраняет течь масла через прокладку поддона.', specs:[{k:'Материал', v:'Маслостойкая резина, армирование'},{k:'Применяется для', v:'ВАЗ-2121 Нива'},{k:'Требует герметик', v:'Нет'},{k:'Рабочая температура', v:'от −50°C до +150°C'}] },
  c24: { desc:'Задний тормозной барабан для LADA Гранта и Калина. Отлит из специального серого чугуна. Рабочая поверхность шлифована для плавного контакта с колодками. Соответствует оригинальным размерам. Установка без доработок.', specs:[{k:'Тип', v:'Барабанный, задний'},{k:'Внутренний диаметр', v:'200 мм'},{k:'Рабочая ширина', v:'32 мм'},{k:'Макс. диаметр расточки', v:'201.5 мм'},{k:'Болтовой круг', v:'4×98 мм'},{k:'Материал', v:'Серый чугун'}] },
};

const CAT_NAMES = { engine:'Двигатель и ГРМ', suspension:'Подвеска и рулевое', brakes:'Тормозная система', electric:'Электрооборудование', filters:'Фильтры и расходники', cooling:'Система охлаждения', trans:'Трансмиссия' };
const modelLabels = { granta:'Гранта', priora:'Приора', kalina:'Калина', niva:'Нива 4×4', '2107':'2107', '2108':'Самара', '2110':'2110–2112' };
const catBg = { engine:'prod-belt', suspension:'prod-shock', brakes:'prod-brake', electric:'prod-electric', filters:'prod-oil', cooling:'prod-cooling', trans:'prod-trans' };

const GALLERY_THEMES = [
  { cls: '', label: 'Вид 1' },
  { cls: 'ppg-thumb--light', label: 'Вид 2' },
  { cls: 'ppg-thumb--gray', label: 'Вид 3' },
];

const STATIC_REVIEWS = [
  { name:'Алексей М.', city:'Ульяновск', date:'18 мая 2025', rating:5, text:'Заказал, привезли на следующий день. Упаковка хорошая, деталь соответствует описанию. Уже поставил — всё работает отлично. Буду брать здесь и дальше.' },
  { name:'Ирина В.', city:'Димитровград', date:'3 апреля 2025', rating:5, text:'Цена ниже, чем в местных магазинах, доставка быстрая. Менеджер помог подтвердить совместимость по VIN. Рекомендую!' },
];

function catSvg(cat) {
  const svgs = {
    engine:    `<svg viewBox="0 0 70 70" fill="none"><rect x="12" y="22" width="46" height="28" rx="4" stroke="rgba(255,255,255,.55)" stroke-width="2"/><rect x="20" y="12" width="10" height="12" rx="2" stroke="rgba(255,255,255,.45)" stroke-width="2"/><rect x="40" y="12" width="10" height="12" rx="2" stroke="rgba(255,255,255,.45)" stroke-width="2"/><circle cx="24" cy="36" r="5" stroke="rgba(255,255,255,.5)" stroke-width="2"/><circle cx="46" cy="36" r="5" stroke="rgba(255,255,255,.5)" stroke-width="2"/><line x1="29" y1="36" x2="41" y2="36" stroke="rgba(255,255,255,.4)" stroke-width="2"/></svg>`,
    suspension:`<svg viewBox="0 0 70 70" fill="none"><line x1="18" y1="18" x2="52" y2="52" stroke="rgba(255,255,255,.6)" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="18" r="8" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="52" cy="52" r="8" stroke="rgba(255,255,255,.55)" stroke-width="2"/><path d="M30 22 Q35 35 40 48" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none"/></svg>`,
    brakes:    `<svg viewBox="0 0 70 70" fill="none"><circle cx="35" cy="35" r="28" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="35" cy="35" r="18" stroke="rgba(255,255,255,.4)" stroke-width="2"/><path d="M25 25 L45 45M45 25 L25 45" stroke="rgba(255,255,255,.45)" stroke-width="2.5"/><circle cx="35" cy="35" r="6" stroke="rgba(255,255,255,.55)" stroke-width="2"/></svg>`,
    electric:  `<svg viewBox="0 0 70 70" fill="none"><path d="M38 8 L22 36 H34 L32 62 L48 34 H36 L38 8Z" stroke="rgba(255,255,255,.65)" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`,
    filters:   `<svg viewBox="0 0 70 70" fill="none"><rect x="18" y="8" width="34" height="54" rx="9" stroke="rgba(255,255,255,.55)" stroke-width="2"/><rect x="25" y="6" width="20" height="10" rx="4" stroke="rgba(255,255,255,.45)" stroke-width="2"/><line x1="24" y1="28" x2="46" y2="28" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><line x1="24" y1="38" x2="46" y2="38" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><line x1="24" y1="48" x2="46" y2="48" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/></svg>`,
    cooling:   `<svg viewBox="0 0 70 70" fill="none"><circle cx="35" cy="35" r="24" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="35" cy="35" r="12" stroke="rgba(255,255,255,.4)" stroke-width="2"/><path d="M35 11 L35 17M35 53 L35 59M11 35 L17 35M53 35 L59 35M18.4 18.4 L22.6 22.6M47.4 47.4 L51.6 51.6M18.4 51.6 L22.6 47.4M47.4 22.6 L51.6 18.4" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/></svg>`,
    trans:     `<svg viewBox="0 0 70 70" fill="none"><circle cx="18" cy="22" r="12" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="52" cy="22" r="12" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="18" cy="22" r="5" stroke="rgba(255,255,255,.4)" stroke-width="2"/><circle cx="52" cy="22" r="5" stroke="rgba(255,255,255,.4)" stroke-width="2"/><line x1="35" y1="22" x2="35" y2="58" stroke="rgba(255,255,255,.55)" stroke-width="3"/><line x1="22" y1="54" x2="48" y2="54" stroke="rgba(255,255,255,.55)" stroke-width="3"/></svg>`,
  };
  return svgs[cat] || svgs.filters;
}

/* ========== RENDER ========== */
let currentProduct = null;
let currentQty = 1;

function init() {
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) { showNotFound(); return; }
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) { showNotFound(); return; }
  currentProduct = p;
  renderBreadcrumbs(p);
  renderGallery(p);
  renderInfo(p);
  renderTabs(p);
  renderRelated(p);
  document.title = p.name + ' — ВАЗ Деталь';
  document.querySelector('meta[name="description"]').content =
    `Купить ${p.name} (арт. ${p.sku}) в Ульяновске. Цена ${p.price.toLocaleString('ru-RU')} ₽. Доставка по России.`;
}

function showNotFound() {
  document.getElementById('ppgGrid').style.display = 'none';
  document.getElementById('ppgTabsWrap').style.display = 'none';
  document.getElementById('ppgNotFound').style.display = 'flex';
}

function renderBreadcrumbs(p) {
  const catName = CAT_NAMES[p.cat] || p.cat;
  document.getElementById('bcCat').innerHTML = `<a href="catalog.html?cat=${p.cat}">${catName}</a>`;
  document.getElementById('bcName').textContent = p.name.length > 40 ? p.name.slice(0, 40) + '…' : p.name;
}

function renderGallery(p) {
  const bg = catBg[p.cat] || 'prod-oil';
  const svg = catSvg(p.cat);
  const catName = CAT_NAMES[p.cat] || '';

  const slides = [
    { style: '' },
    { style: 'filter:brightness(1.2) saturate(0.7)' },
    { style: 'filter:grayscale(0.5) brightness(1.05)' },
  ];

  const stockBadge = p.inStock
    ? `<span class="ppg-badge ppg-badge--stock">В наличии</span>`
    : `<span class="ppg-badge ppg-badge--order">Под заказ</span>`;
  const saleBadge = p.oldPrice
    ? `<span class="ppg-badge ppg-badge--sale">−${Math.round((1-p.price/p.oldPrice)*100)}%</span>` : '';

  // Swipeable track with arrow buttons
  document.getElementById('ppgGalleryMain').innerHTML = `
    <div class="ppg-swipe-wrap">
      <button class="ppg-arrow ppg-arrow--prev ppg-arrow--hidden" id="ppgPrev" aria-label="Предыдущее фото">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div class="ppg-swipe-track" id="ppgSwipeTrack">
        ${slides.map((s, i) => `
          <div class="ppg-swipe-slide">
            <div class="ppg-img-main ${bg}" ${s.style ? `style="${s.style}"` : ''}>
              ${i === 0 ? stockBadge : ''}
              ${i === 0 ? saleBadge : ''}
              <div class="ppg-img-main__svg">${svg}</div>
              <div class="ppg-img-main__label">${catName}</div>
            </div>
          </div>`).join('')}
      </div>
      <button class="ppg-arrow ppg-arrow--next" id="ppgNext" aria-label="Следующее фото">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      <div class="ppg-swipe-dots">
        ${slides.map((_, i) => `<button class="ppg-dot ${i===0?'ppg-dot--active':''}" data-idx="${i}" aria-label="Фото ${i+1}"></button>`).join('')}
      </div>
    </div>`;

  const track = document.getElementById('ppgSwipeTrack');
  const btnPrev = document.getElementById('ppgPrev');
  const btnNext = document.getElementById('ppgNext');
  let currentIdx = 0;

  function setActive(idx) {
    currentIdx = idx;
    document.querySelectorAll('.ppg-dot').forEach((d, i) => d.classList.toggle('ppg-dot--active', i === idx));
    btnPrev.classList.toggle('ppg-arrow--hidden', idx === 0);
    btnNext.classList.toggle('ppg-arrow--hidden', idx === slides.length - 1);
  }

  btnPrev.addEventListener('click', () => {
    const idx = Math.max(0, currentIdx - 1);
    track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
    setActive(idx);
  });

  btnNext.addEventListener('click', () => {
    const idx = Math.min(slides.length - 1, currentIdx + 1);
    track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
    setActive(idx);
  });

  let scrollTimer;
  track.addEventListener('scroll', function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => setActive(Math.round(track.scrollLeft / track.clientWidth)), 60);
  }, { passive: true });

  document.querySelectorAll('.ppg-dot').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.idx;
      track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
      setActive(idx);
    });
  });
}

function renderInfo(p) {
  const extras = PRODUCT_EXTRAS[p.id] || {};
  const catName = CAT_NAMES[p.cat] || p.cat;
  const discountPct = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const stockBadge = p.inStock
    ? `<span class="ppg-stock ppg-stock--yes"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>В наличии</span>`
    : `<span class="ppg-stock ppg-stock--no"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>Под заказ</span>`;
  const compatHtml = p.models.map(m =>
    `<a href="catalog.html?cat=${p.cat}" class="ppg-model-chip">${modelLabels[m] || m}</a>`
  ).join('');

  document.getElementById('ppgInfo').innerHTML = `
    <div class="ppg-info__top">
      <a href="catalog.html?cat=${p.cat}" class="ppg-cat-chip">${catName}</a>
      ${stockBadge}
    </div>

    <h1 class="ppg-title">${p.name}</h1>

    <div class="ppg-meta">
      <span class="ppg-sku">Арт.: <strong>${p.sku}</strong></span>
      <div class="ppg-rating" title="4.8 из 5 на основе 23 отзывов">
        ${[1,2,3,4,5].map(i => `<svg class="ppg-star ${i<=4?'ppg-star--on':''}" viewBox="0 0 20 20"><path d="M10 1l2.4 5h5.3l-4.3 3.2 1.7 5.3L10 11.4l-5.1 3.1 1.7-5.3L2.3 6h5.3z"/></svg>`).join('')}
        <span>4.8</span><span class="ppg-rating__cnt">(23 отзыва)</span>
      </div>
    </div>

    <div class="ppg-price-block">
      <span class="ppg-price-new">${p.price.toLocaleString('ru-RU')} ₽</span>
      ${p.oldPrice ? `<span class="ppg-price-old">${p.oldPrice.toLocaleString('ru-RU')} ₽</span>` : ''}
      ${discountPct ? `<span class="ppg-discount">−${discountPct}%</span>` : ''}
    </div>

    ${compatHtml ? `<div class="ppg-compat"><span class="ppg-compat__label">Совместимость:</span><div class="ppg-compat__chips">${compatHtml}</div></div>` : ''}

    <div class="ppg-actions">
      <div class="ppg-qty" id="ppgQty">
        <button class="ppg-qty__btn" id="ppgQtyMinus" aria-label="Уменьшить">−</button>
        <span class="ppg-qty__val" id="ppgQtyVal">1</span>
        <button class="ppg-qty__btn" id="ppgQtyPlus" aria-label="Увеличить">+</button>
      </div>
      <button class="btn btn--primary btn--lg ppg-cart-btn" id="ppgCartBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.56l1.65-8.44H5.12"/></svg>
        В корзину
      </button>
    </div>

    <button class="btn btn--outline-dark btn--lg ppg-oc-btn" id="ppgOcBtn">
      Купить в 1 клик
    </button>

    <div class="ppg-trust">
      <div class="ppg-trust__item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        <div><strong>Гарантия 12 мес.</strong><span>Возврат и обмен</span></div>
      </div>
      <div class="ppg-trust__item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        <div><strong>Доставка 1–3 дня</strong><span>По всей России</span></div>
      </div>
      <div class="ppg-trust__item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>
        <div><strong>Возврат 14 дней</strong><span>Без вопросов</span></div>
      </div>
    </div>`;

  bindQtyEvents(p);
  bindCartButton(p);
  bindOcButton(p);
}

function bindQtyEvents(p) {
  currentQty = 1;
  document.getElementById('ppgQtyMinus').addEventListener('click', () => {
    if (currentQty > 1) { currentQty--; document.getElementById('ppgQtyVal').textContent = currentQty; }
  });
  document.getElementById('ppgQtyPlus').addEventListener('click', () => {
    if (currentQty < 99) { currentQty++; document.getElementById('ppgQtyVal').textContent = currentQty; }
  });
}

function bindCartButton(p) {
  document.getElementById('ppgCartBtn').addEventListener('click', function () {
    for (let i = 0; i < currentQty; i++) addToCart(p.id, p.name, p.price);
    this.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>Добавлено!`;
    this.style.background = '#22c55e';
    this.style.borderColor = '#22c55e';
    setTimeout(() => {
      this.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.56l1.65-8.44H5.12"/></svg>В корзину`;
      this.style.background = '';
      this.style.borderColor = '';
    }, 1400);
  });
}

function bindOcButton(p) {
  document.getElementById('ppgOcBtn').addEventListener('click', () => openOcModal(p));
}

/* ========== TABS ========== */
function renderTabs(p) {
  const extras = PRODUCT_EXTRAS[p.id] || {};
  const nav = document.getElementById('ppgTabsNav');
  const body = document.getElementById('ppgTabsBody');

  const tabs = [
    { id:'desc',   label:'Описание' },
    { id:'specs',  label:'Характеристики' },
    { id:'compat', label:'Совместимость' },
    { id:'reviews',label:'Отзывы (2)' },
  ];

  nav.innerHTML = tabs.map((t, i) =>
    `<button class="ppg-tab ${i===0?'active':''}" data-tab="${t.id}">${t.label}</button>`
  ).join('');

  const panels = {
    desc:   renderTabDesc(p, extras),
    specs:  renderTabSpecs(p, extras),
    compat: renderTabCompat(p),
    reviews:renderTabReviews(),
  };

  body.innerHTML = tabs.map((t, i) =>
    `<div class="ppg-tab-panel ${i===0?'active':''}" id="panel-${t.id}">${panels[t.id]}</div>`
  ).join('');

  nav.querySelectorAll('.ppg-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      nav.querySelectorAll('.ppg-tab').forEach(b => b.classList.remove('active'));
      body.querySelectorAll('.ppg-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`panel-${btn.dataset.tab}`).classList.add('active');
    });
  });
}

function renderTabDesc(p, extras) {
  const desc = extras.desc || 'Описание товара временно недоступно. Свяжитесь с менеджером для получения подробной информации.';
  return `
    <div class="ppg-desc">
      <p>${desc}</p>
      <ul class="ppg-desc__bullets">
        <li>Оригинальные или совместимые с оригиналом параметры</li>
        <li>Контроль качества при получении</li>
        <li>Совместимость подтверждена с указанными моделями ВАЗ/LADA</li>
        <li>Гарантия производителя 12 месяцев</li>
      </ul>
      <div class="ppg-desc__note">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Не уверены в совместимости? Укажите VIN при заказе — менеджер подтвердит подходимость детали для вашего автомобиля.
      </div>
    </div>`;
}

function renderTabSpecs(p, extras) {
  const rows = extras.specs || [];
  if (!rows.length) return '<p style="color:var(--gray);padding:24px">Характеристики уточняются.</p>';
  return `
    <div class="ppg-specs">
      <table class="ppg-specs__table">
        <tbody>
          ${rows.map((r, i) => `<tr class="${i%2===0?'even':''}"><td>${r.k}</td><td>${r.v}</td></tr>`).join('')}
          <tr class="${rows.length%2===0?'even':''}"><td>Артикул</td><td>${p.sku}</td></tr>
          <tr class="${(rows.length+1)%2===0?'even':''}"><td>Состояние</td><td>Новый</td></tr>
          <tr class="${(rows.length+2)%2===0?'even':''}"><td>Гарантия</td><td>12 месяцев</td></tr>
        </tbody>
      </table>
    </div>`;
}

function renderTabCompat(p) {
  const modelCards = p.models.map(m => {
    const label = modelLabels[m] || m;
    const hint = { granta:'Гранта (2011–н.в.)', priora:'Приора (2007–2018)', kalina:'Калина (2004–2018)', niva:'Нива 4×4 (1977–н.в.)', '2107':'2107 (1982–2014)', '2108':'2108–2115 Самара', '2110':'2110–2112 (1996–2014)' };
    return `
      <div class="ppg-compat-card">
        <div class="ppg-compat-card__check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div>
          <strong>LADA ${label}</strong>
          <span>${hint[m] || ''}</span>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="ppg-compat-tab">
      <p class="ppg-compat-tab__intro">Деталь <strong>${p.name}</strong> подходит для следующих автомобилей:</p>
      <div class="ppg-compat-grid">${modelCards}</div>
      <div class="ppg-compat-tab__note">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Если вашей модели нет в списке — свяжитесь с менеджером. Возможна подборка по VIN.
      </div>
    </div>`;
}

function renderTabReviews() {
  const stars = (n) => [1,2,3,4,5].map(i =>
    `<svg class="ppg-star ppg-star--sm ${i<=n?'ppg-star--on':''}" viewBox="0 0 20 20"><path d="M10 1l2.4 5h5.3l-4.3 3.2 1.7 5.3L10 11.4l-5.1 3.1 1.7-5.3L2.3 6h5.3z"/></svg>`
  ).join('');

  const reviewsHtml = STATIC_REVIEWS.map(r => `
    <div class="ppg-review">
      <div class="ppg-review__head">
        <div class="ppg-review__avatar">${r.name[0]}</div>
        <div>
          <strong>${r.name}</strong>
          <span>${r.city} · ${r.date}</span>
        </div>
        <div class="ppg-review__stars">${stars(r.rating)}</div>
      </div>
      <p class="ppg-review__text">${r.text}</p>
    </div>`).join('');

  return `
    <div class="ppg-reviews">
      ${reviewsHtml}
      <div class="ppg-reviews__cta">
        <p>Купили этот товар? Оставьте отзыв — это поможет другим покупателям.</p>
        <a href="contact.html" class="btn btn--outline-dark">Написать отзыв</a>
      </div>
    </div>`;
}

/* ========== RELATED ========== */
function renderRelated(p) {
  const related = PRODUCTS
    .filter(x => x.id !== p.id && x.cat === p.cat)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 4);

  if (!related.length) return;

  const grid = document.getElementById('ppgRelatedGrid');
  grid.innerHTML = related.map(x => {
    const oldPriceHtml = x.oldPrice ? `<span class="price-old">${x.oldPrice.toLocaleString('ru-RU')} ₽</span>` : '';
    const badge = x.inStock
      ? `<span class="prod__badge prod__badge--stock">В наличии</span>`
      : `<span class="prod__badge prod__badge--order">Под заказ</span>`;
    return `
      <div class="prod__card">
        <a href="product.html?id=${x.id}" class="prod__img ${catBg[x.cat] || 'prod-oil'}">
          ${badge}${catSvg(x.cat)}
        </a>
        <div class="prod__body">
          <span class="prod__sku">Арт. ${x.sku}</span>
          <a href="product.html?id=${x.id}" class="prod__name-link"><h3 class="prod__name">${x.name}</h3></a>
          <div class="prod__foot">
            <div class="prod__price">
              <span class="price-new">${x.price.toLocaleString('ru-RU')} ₽</span>
              ${oldPriceHtml}
            </div>
            <button class="btn btn--primary btn--sm add-cart" data-id="${x.id}" data-name="${x.name}" data-price="${x.price}">В корзину</button>
          </div>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
      const orig = btn.textContent;
      btn.textContent = '✓ Добавлено';
      btn.style.background = '#22c55e';
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1200);
    });
  });

  document.getElementById('ppgRelated').style.display = 'block';
}

/* ========== ONE-CLICK MODAL ========== */
function openOcModal(p) {
  const modal = document.getElementById('ocModal');
  document.getElementById('ocProduct').innerHTML = `
    <div class="oc-product">
      <div class="oc-product__img ${catBg[p.cat] || 'prod-oil'}">${catSvg(p.cat)}</div>
      <div>
        <strong>${p.name}</strong>
        <span>${p.price.toLocaleString('ru-RU')} ₽</span>
      </div>
    </div>`;
  document.getElementById('ocForm').style.display = 'block';
  document.getElementById('ocSuccess').style.display = 'none';
  document.getElementById('ocPhoneErr').textContent = '';
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.getElementById('ocPhone').focus();
}

function closeOcModal() {
  document.getElementById('ocModal').style.display = 'none';
  document.body.style.overflow = '';
}

(function bindOcModal() {
  document.getElementById('ocModalClose').addEventListener('click', closeOcModal);
  document.getElementById('ocModalBg').addEventListener('click', closeOcModal);

  const ocPhone = document.getElementById('ocPhone');
  ocPhone.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '');
    if (v.startsWith('8')) v = '7' + v.slice(1);
    if (!v.startsWith('7') && v.length > 0) v = '7' + v;
    v = v.slice(0, 11);
    let f = '';
    if (v.length > 0) f = '+7';
    if (v.length > 1) f += ' (' + v.slice(1,4);
    if (v.length >= 4) f += ') ' + v.slice(4,7);
    if (v.length >= 7) f += '-' + v.slice(7,9);
    if (v.length >= 9) f += '-' + v.slice(9,11);
    this.value = f;
  });

  document.getElementById('ocSubmit').addEventListener('click', function () {
    const phone = ocPhone.value.replace(/\D/g, '');
    if (phone.length < 11) {
      document.getElementById('ocPhoneErr').textContent = 'Введите корректный номер телефона';
      return;
    }
    document.getElementById('ocPhoneErr').textContent = '';
    this.disabled = true;
    this.textContent = 'Отправляем...';
    setTimeout(() => {
      document.getElementById('ocForm').style.display = 'none';
      document.getElementById('ocSuccess').style.display = 'flex';
    }, 700);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeOcModal();
  });
})();

/* ========== START ========== */
init();
