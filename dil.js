// Dil desteği: TR (asıl), EN, RU. Sayfa ?lang=en / ?lang=ru ile açılır; seçim hatırlanır; ilk ziyarette tarayıcı dili esas alınır.
// SOZ: Türkçe metin -> [İngilizce, Rusça]. Marka ve koku adları çevrilmez.
const DIL = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  const kayit = (() => { try { return localStorage.getItem('dil') } catch (e) { return null } })();
  const tarayici = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  const d = ['tr', 'en', 'ru'].includes(q) ? q : ['tr', 'en', 'ru'].includes(kayit) ? kayit : (tarayici === 'en' || tarayici === 'ru') ? tarayici : 'tr';
  try { if (q) localStorage.setItem('dil', d) } catch (e) {}
  return d;
})();
const SOZ = {
  // menü ve genel
  'Kokular': ['Scents', 'Ароматы'], 'Cihazlar': ['Devices', 'Устройства'], 'Alan hesapla': ['Area calculator', 'Расчёт площади'],
  'Kartuşlar': ['Cartridges', 'Картриджи'], 'Hakkımızda': ['About us', 'О нас'], 'İletişim': ['Contact', 'Контакты'],
  'Ana menü': ['Main menu', 'Главное меню'], 'Menüyü aç': ['Open menu', 'Открыть меню'], 'Menüyü kapat': ['Close menu', 'Закрыть меню'],
  'Ecebay Profesyonel, başa dön': ['Ecebay Profesyonel, back to top', 'Ecebay Profesyonel, в начало'],
  'Koku filmi': ['Scent film', 'Фильм об ароматах'], 'Kaydırın': ['Scroll', 'Прокрутите'], 'Koku yayılıyor…': ['Scent is spreading…', 'Аромат распространяется…'],
  'Zamanlama': ['Scheduling', 'Расписание'], 'Model seçimi': ['Model selection', 'Выбор модели'],
  // film
  'Kaydırın, kokuyu takip edin.': ['Scroll and follow the scent.', 'Прокручивайте и следуйте за ароматом.'],
  'Yağmur sonrası temiz hava.': ['Clean air after the rain.', 'Свежий воздух после дождя.'],
  'Derin bir deniz esintisi.': ['A deep sea breeze.', 'Глубокий морской бриз.'],
  'Sudan yeni çıkmış beyaz çiçekler.': ['White flowers fresh from the water.', 'Белые цветы, только что из воды.'],
  'Tropik çiçekler, sıcak renkler.': ['Tropical flowers, warm colours.', 'Тропические цветы, тёплые краски.'],
  'Ananas, mango, çarkıfelek.': ['Pineapple, mango, passion fruit.', 'Ананас, манго, маракуйя.'],
  'Portakal ve portakal çiçeği.': ['Orange and orange blossom.', 'Апельсин и цветы апельсина.'],
  'Gümüşi tomurcuklar, yumuşak ve çiçeksi.': ['Silvery buds, soft and floral.', 'Серебристые почки, мягкий цветочный аромат.'],
  'Taze yeşil yapraklar, temiz ve canlı.': ['Fresh green leaves, clean and lively.', 'Свежие зелёные листья, чисто и бодро.'],
  'Sıcak mermer, buhar ve temizlik.': ['Warm marble, steam and cleanliness.', 'Тёплый мрамор, пар и чистота.'],
  'Pudra yumuşaklığı.': ['Powder softness.', 'Пудровая мягкость.'],
  'Şakayık ve gül buketi.': ['A bouquet of peonies and roses.', 'Букет пионов и роз.'],
  'Gün batımında bir gül bahçesi.': ['A rose garden at sunset.', 'Розовый сад на закате.'],
  'Koyu güller ve beyaz orkide.': ['Dark roses and white orchids.', 'Тёмные розы и белые орхидеи.'],
  'Pastel tatlılar, vanilya ve çilek.': ['Pastel desserts, vanilla and strawberry.', 'Пастельные десерты, ваниль и клубника.'],
  'Buz mavisi pırıltı.': ['An ice-blue sparkle.', 'Ледяное голубое сияние.'],
  'Kristal bir kalp, ışıltılı ve zarif.': ['A crystal heart, sparkling and elegant.', 'Хрустальное сердце, сияющее и изящное.'],
  'Tarçın, yıldız anason ve kış akşamı.': ['Cinnamon, star anise and a winter evening.', 'Корица, бадьян и зимний вечер.'],
  'Tütsü, ahşap ve sıcak bir oda.': ['Incense, wood and a warm room.', 'Благовония, дерево и тёплая комната.'],
  // hero
  'Profesyonel kokulandırma · İstanbul': ['Professional scenting · Istanbul', 'Профессиональная ароматизация · Стамбул'],
  'Kokunuz kimliğinizdir.': ['Your scent is your identity.', 'Ваш аромат — ваша визитная карточка.'],
  'İşletmeniz için geniş alan kokulandırma cihazları ve koku kartuşları.': ['Large-area scent diffusers and scent cartridges for your business.', 'Ароматизаторы для больших пространств и картриджи с ароматами для вашего бизнеса.'],
  'Mekânınızı hesaplayın': ['Calculate your space', 'Рассчитайте помещение'], 'Cihazları inceleyin': ['Explore the devices', 'Посмотреть устройства'],
  'İO ile tek cihazda': ['with a single İO', 'одним устройством İO'], 'QUU ile tek cihazda': ['with a single QUU', 'одним устройством QUU'],
  'sessiz çalışma': ['silent operation', 'бесшумная работа'], 'garanti': ['warranty', 'гарантия'], '2 yıl': ['2 years', '2 года'],
  // kokular
  '18 koku': ['18 scents', '18 ароматов'], 'Kokunuzu seçin.': ['Choose your scent.', 'Выберите свой аромат.'],
  'Bir kokunun üstüne gelin; cihaz onun rengine bürünsün.': ['Hover over a scent and the device takes on its colour.', 'Наведите на аромат — устройство окрасится в его цвет.'],
  'Bir kokuya dokunun; cihaz onun rengine bürünsün.': ['Tap a scent and the device takes on its colour.', 'Нажмите на аромат — устройство окрасится в его цвет.'],
  'Bu kokuyu sorun': ['Ask about this scent', 'Спросить об этом аромате'],
  'Ferah': ['Fresh', 'Свежие'], 'Çay ve yeşil': ['Tea and green', 'Чай и зелень'], 'Çiçeksi': ['Floral', 'Цветочные'],
  'Meyveli': ['Fruity', 'Фруктовые'], 'Sıcak ve baharatlı': ['Warm and spicy', 'Тёплые и пряные'],
  'Parlak, serin ve net.': ['Bright, cool and clear.', 'Яркий, прохладный и чистый.'],
  'Buz mavisi bir berraklık.': ['An ice-blue clarity.', 'Ледяная голубая чистота.'],
  'Sabun köpüğü ve sıcak buhar.': ['Soap foam and warm steam.', 'Мыльная пена и тёплый пар.'],
  'Yeşil çay ve beyaz çiçekler.': ['Green tea and white flowers.', 'Зелёный чай и белые цветы.'],
  'Beyaz çay, taze yaprak.': ['White tea, fresh leaves.', 'Белый чай, свежие листья.'],
  'Koyu güller ve orkide.': ['Dark roses and orchids.', 'Тёмные розы и орхидеи.'],
  'Tarçın, anason ve serin bir dokunuş.': ['Cinnamon, anise and a cool touch.', 'Корица, анис и прохладная нотка.'],
  'Tütsü dumanı, sıcak odun.': ['Incense smoke, warm wood.', 'Дым благовоний, тёплое дерево.'],
  'temiz': ['clean', 'чистота'], 'hafif': ['light', 'лёгкость'], 'ferah': ['fresh', 'свежесть'], 'deniz': ['sea', 'море'],
  'serinlik': ['coolness', 'прохлада'], 'tuz': ['salt', 'соль'], 'kristal': ['crystal', 'хрусталь'], 'modern': ['modern', 'современность'],
  'zarif': ['elegant', 'изящество'], 'sabun': ['soap', 'мыло'], 'temizlik': ['cleanliness', 'чистота'], 'buhar': ['steam', 'пар'],
  'pudra': ['powder', 'пудра'], 'tatlı': ['sweet', 'сладость'], 'yumuşak': ['soft', 'мягкость'], 'yeşil çay': ['green tea', 'зелёный чай'],
  'beyaz çiçek': ['white flowers', 'белые цветы'], 'su': ['water', 'вода'], 'beyaz çay': ['white tea', 'белый чай'], 'yaprak': ['leaves', 'листья'],
  'orman': ['forest', 'лес'], 'yeşil': ['green', 'зелень'], 'şakayık': ['peony', 'пион'], 'gül': ['rose', 'роза'], 'bahçe': ['garden', 'сад'],
  'gün batımı': ['sunset', 'закат'], 'orkide': ['orchid', 'орхидея'], 'yoğun': ['intense', 'насыщенность'], 'hibiskus': ['hibiscus', 'гибискус'],
  'tropik': ['tropical', 'тропики'], 'canlı': ['vivid', 'яркость'], 'portakal': ['orange', 'апельсин'], 'güneş': ['sun', 'солнце'],
  'ananas': ['pineapple', 'ананас'], 'mango': ['mango', 'манго'], 'vanilya': ['vanilla', 'ваниль'], 'çilek': ['strawberry', 'клубника'],
  'tarçın': ['cinnamon', 'корица'], 'yıldız anason': ['star anise', 'бадьян'], 'serin': ['cool', 'прохлада'], 'tütsü': ['incense', 'благовония'],
  'odun': ['wood', 'дерево'], 'sıcak': ['warm', 'тепло'],
  // zamanlama
  'Senin kokun, senin zamanın.': ['Your scent, your time.', 'Ваш аромат — ваше время.'],
  'Hangi günler, hangi saatler, ne yoğunlukta? Cihazınız, mekânınızın temposuna göre kendiliğinden çalışır.': ['Which days, which hours, how intense? Your device runs on its own, in step with your space.', 'По каким дням, в какие часы, с какой интенсивностью? Устройство работает само, в ритме вашего помещения.'],
  'Günler': ['Days', 'Дни'], 'Hafta içi': ['Weekdays', 'Будни'], 'Her gün': ['Every day', 'Каждый день'], 'Hafta sonu': ['Weekends', 'Выходные'],
  'Hiçbir gün': ['No days', 'Ни одного дня'], 'Açılış': ['Start', 'Начало'], 'Kapanış': ['End', 'Конец'],
  'Açılış saati': ['Start time', 'Время начала'], 'Kapanış saati': ['End time', 'Время окончания'],
  'Yoğunluk': ['Intensity', 'Интенсивность'], 'Koku yoğunluğu': ['Scent intensity', 'Интенсивность аромата'],
  'Hafif': ['Light', 'Лёгкая'], 'Dengeli': ['Balanced', 'Средняя'], 'Yoğun': ['Strong', 'Сильная'],
  'Şu an kokuyor': ['Diffusing now', 'Сейчас работает'], 'Şu an beklemede': ['On standby now', 'Сейчас в ожидании'],
  'Bu programı kuralım': ['Set up this schedule', 'Настроить это расписание'],
  'Pzt': ['Mon', 'Пн'], 'Sal': ['Tue', 'Вт'], 'Çar': ['Wed', 'Ср'], 'Per': ['Thu', 'Чт'], 'Cum': ['Fri', 'Пт'], 'Cmt': ['Sat', 'Сб'], 'Paz': ['Sun', 'Вс'],
  'Pazartesi': ['Monday', 'понедельник'], 'Salı': ['Tuesday', 'вторник'], 'Çarşamba': ['Wednesday', 'среда'], 'Perşembe': ['Thursday', 'четверг'],
  'Cuma': ['Friday', 'пятница'], 'Cumartesi': ['Saturday', 'суббота'], 'Pazar': ['Sunday', 'воскресенье'],
  // cihazlar
  'İki cihaz, her ölçekte mekân.': ['Two devices, spaces of every size.', 'Два устройства — для помещений любого размера.'],
  'İO Siyah': ['İO Black', 'İO Чёрный'], 'İO Beyaz': ['İO White', 'İO Белый'],
  'Alan': ['Area', 'Площадь'], 'Hacim': ['Volume', 'Объём'], 'Kartuş': ['Cartridge', 'Картридж'], 'Ses': ['Noise', 'Шум'],
  'Kullanım': ['Use', 'Использование'], 'Ölçü': ['Size', 'Размер'], 'Garanti': ['Warranty', 'Гарантия'], 'Renk': ['Colour', 'Цвет'],
  'Zemin veya duvar': ['Floor or wall', 'Пол или стена'], 'Zemin': ['Floor', 'Пол'], 'Siyah': ['Black', 'Чёрный'], 'Beyaz': ['White', 'Белый'],
  'İO kartuşu': ['İO cartridge', 'Картридж İO'], 'QUU kartuşu': ['QUU cartridge', 'Картридж QUU'], 'Kullanım süresi': ['Lasts', 'Срок службы'],
  'En az 30–45 gün': ['At least 30–45 days', 'Не менее 30–45 дней'], 'Koku': ['Scents', 'Ароматы'], '18 seçenek': ['18 options', '18 вариантов'],
  'Tek kullanımlık': ['Single use', 'Одноразовый'], 'Güvenlik': ['Safety', 'Безопасность'], 'Sağlığa zararsız': ['Harmless to health', 'Безвреден для здоровья'],
  'Koku yoğunluğu sınırsız ayarlanır; hafta içi ve hafta sonu için ayrı program yapılabilir.': ['Scent intensity is fully adjustable; weekdays and weekends can have separate schedules.', 'Интенсивность аромата регулируется без ограничений; для будней и выходных можно задать разные программы.'],
  'İO ve QUU koku kartuşları': ['İO and QUU scent cartridges', 'Картриджи İO и QUU'],
  // alan hesabı
  'Mekânınız kaç metrekare?': ['How big is your space?', 'Какая площадь у вашего помещения?'],
  "Alanı girin, kaç cihaz gerektiğini görün. Sonucu tek dokunuşla WhatsApp'tan bize iletin.": ['Enter the area and see how many devices you need. Send us the result on WhatsApp with one tap.', 'Укажите площадь и узнайте, сколько устройств нужно. Отправьте результат нам в WhatsApp одним касанием.'],
  'Kokulandırılacak alan (m²)': ['Area to scent (m²)', 'Площадь ароматизации (м²)'],
  'Ön tahmindir; tavan yüksekliği ve havalandırmaya göre keşifle netleşir.': ['A first estimate; the exact number is confirmed on site, based on ceiling height and ventilation.', 'Это предварительная оценка; точное число уточняется на месте с учётом высоты потолков и вентиляции.'],
  'Bu alan için teklif alın': ['Get a quote for this area', 'Получить предложение для этой площади'],
  // kartuşlar
  'Koku kartuşları.': ['Scent cartridges.', 'Картриджи с ароматами.'], 'farklı koku seçeneği': ['different scents', 'разных ароматов'],
  'Bir kartuş en az 30–45 gün kullanılır': ['One cartridge lasts at least 30–45 days', 'Одного картриджа хватает минимум на 30–45 дней'],
  'Tek kullanımlık, yeniden doldurulmaz': ['Single use, not refillable', 'Одноразовый, не перезаправляется'],
  'İnsan sağlığına zararsız, mikrobik oluşuma izin vermez': ['Harmless to human health, prevents microbial growth', 'Безвреден для здоровья, препятствует размножению микробов'],
  'İO ve QUU kartuşları birbirinden farklıdır': ['İO and QUU cartridges are not interchangeable', 'Картриджи İO и QUU не взаимозаменяемы'],
  // hakkımızda
  'Kurulduğumuz günden beri işletmelerin yanındayız.': ['We have been at the side of businesses since day one.', 'С первого дня мы рядом с бизнесом.'],
  'Yaptığımız iş yalnızca en kaliteli ürün ve hizmeti sunmak değil; kokulandırmada memnuniyetiniz için gerekenden fazlasını yapıyoruz.': ['Our work is not only about offering the best products and service; we go beyond what is needed for your satisfaction.', 'Мы не просто предлагаем лучшие продукты и сервис — мы делаем больше, чем нужно, чтобы вы были довольны.'],
  'Ar-Ge ve Ür-Ge yatırımlarımızla her geçen gün üretim kapasitemizi geliştiriyoruz. Kokusal pazarlama çalışmaları, satış ve müşteri hareketleri üzerinde olumlu sonuçlar gösteriyor.': ['With our R&D investments we keep growing our capacity every day. Scent marketing shows positive effects on sales and customer behaviour.', 'Благодаря инвестициям в исследования и разработки мы постоянно наращиваем возможности. Ароматический маркетинг положительно влияет на продажи и поведение покупателей.'],
  // iletişim
  'Mekânınız nasıl koksun?': ['How should your space smell?', 'Как должно пахнуть ваше помещение?'],
  "WhatsApp'tan yazın": ['Write on WhatsApp', 'Написать в WhatsApp'], 'Telefon ve e-posta': ['Phone and email', 'Телефон и e-mail'],
  'Adres': ['Address', 'Адрес'], 'Avcılar / İstanbul': ['Avcılar / Istanbul', 'Авджылар / Стамбул'], 'Sosyal medya': ['Social media', 'Соцсети'],
  '© Ecebay Profesyonel Kokulandırma Hizmetleri': ['© Ecebay Profesyonel Scenting Services', '© Ecebay Profesyonel — услуги ароматизации'],
  // sayfa
  'Ecebay Profesyonel | Profesyonel Kokulandırma Cihazları': ['Ecebay Profesyonel | Professional Scent Diffusers', 'Ecebay Profesyonel | Профессиональные ароматизаторы'],
  'İşletmeler için geniş alan kokulandırma cihazları ve koku kartuşları. İO 300 m², QUU 500 m². Avcılar, İstanbul.': ['Large-area scent diffusers and scent cartridges for businesses. İO 300 m², QUU 500 m². Avcılar, Istanbul.', 'Ароматизаторы для больших пространств и картриджи с ароматами для бизнеса. İO 300 м², QUU 500 м². Авджылар, Стамбул.'],
};
const t = s => DIL === 'tr' ? s : ((SOZ[s] || [])[DIL === 'en' ? 0 : 1] || s);
// değişkenli cümleler
const T = {
  kokuSor: ad => ({ tr: `${ad} kokusunu sorun`, en: `Ask about ${ad}`, ru: `Спросить об аромате ${ad}` })[DIL],
  waGenel: () => ({ tr: 'Merhaba, kokulandırma cihazlarınız hakkında bilgi almak istiyorum.', en: 'Hello, I would like information about your scent diffusers.', ru: 'Здравствуйте, я хотел(а) бы узнать о ваших ароматизаторах.' })[DIL],
  waKoku: ad => ({ tr: `Merhaba, ${ad} kokulu kartuş hakkında bilgi almak istiyorum.`, en: `Hello, I would like information about the ${ad} scent cartridge.`, ru: `Здравствуйте, я хотел(а) бы узнать о картридже с ароматом ${ad}.` })[DIL],
  waTeklif: (m, x) => ({ tr: `Merhaba, yaklaşık ${m} m² bir mekân için kokulandırma teklifi almak istiyorum. (Site önerisi: ${x})`, en: `Hello, I would like a scenting quote for a space of about ${m} m². (Website suggestion: ${x})`, ru: `Здравствуйте, хочу получить предложение по ароматизации помещения около ${m} м². (Рекомендация сайта: ${x})` })[DIL],
  waProgram: x => ({ tr: `Merhaba, cihaz için şu programı kurmak istiyorum: ${x}`, en: `Hello, I would like to set up this schedule for the device: ${x}`, ru: `Здравствуйте, хочу настроить для устройства такое расписание: ${x}` })[DIL],
  program: (gun, a, k, yog) => ({ tr: `${gun}, ${a}–${k} arası, ${yog.toLowerCase()} yoğunlukta.`, en: `${gun}, ${a}–${k}, ${yog.toLowerCase()} intensity.`, ru: `${gun}, ${a}–${k}, интенсивность: ${yog.toLowerCase()}.` })[DIL],
};
// sayfadaki sabit metinleri ve etiketleri çevir
function sayfayiCevir() {
  document.documentElement.lang = DIL;
  if (DIL === 'tr') return;
  document.title = t(document.title);
  const md = document.querySelector('meta[name=description]'); if (md) md.content = t(md.content);
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest('script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = w.nextNode());) {
    const ham = n.nodeValue, s = ham.trim();
    if (s && SOZ[s]) n.nodeValue = ham.replace(s, t(s));
  }
  document.querySelectorAll('[aria-label],[alt],[title]').forEach(e => ['aria-label', 'alt', 'title'].forEach(a => { const v = e.getAttribute(a); if (v && SOZ[v]) e.setAttribute(a, t(v)) }));
}
