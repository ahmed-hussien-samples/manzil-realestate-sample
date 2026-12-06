import type { Bi } from './i18n';

export type Listing = {
  slug: string;
  title: Bi;
  area: Bi;
  price: string;
  kind: Bi;
  beds: number;
  baths: number;
  size: string;
  floor: Bi;
  image: string;
  summary: Bi;
  facts: { label: Bi; value: Bi }[];
  notes: Bi[];
};

export const listings: Listing[] = [
  {
    slug: 'zamalek-nile-apartment',
    title: { en: 'Three-bedroom with a Nile balcony', ar: '٣ غرف ببلكونة على النيل' },
    area: { en: 'Zamalek, Cairo', ar: 'الزمالك، القاهرة' },
    price: 'EGP 14,500,000',
    kind: { en: 'For sale', ar: 'للبيع' },
    beds: 3,
    baths: 2,
    size: '185 m²',
    floor: { en: '4th floor, lift', ar: 'الدور الرابع، أسانسير' },
    image: '/img/balconies.jpg',
    summary: {
      en: 'A 1960s building with a proper balcony, not a juliet railing. North-facing, so the living room is bright at four in the afternoon and cool by seven.',
      ar: 'مبنى من الستينات ببلكونة حقيقية، مش حديد صغير. الشبك بحري، فالصالة منورة الساعة ٤ وبقيت هادية الساعة ٧.',
    },
    facts: [
      { label: { en: 'Built', ar: 'سنة البناء' }, value: { en: '1964, renovated 2021', ar: '١٩٦٤، متجدد ٢٠٢١' } },
      { label: { en: 'View', ar: 'المنظر' }, value: { en: 'Nile, north', ar: 'النيل، بحري' } },
      { label: { en: 'Parking', ar: 'باركينج' }, value: { en: 'One covered space', ar: 'مكان مغطى واحد' } },
      { label: { en: 'Service charge', ar: 'مصاريف العمارة' }, value: { en: 'EGP 1,200 / month', ar: '١٢٠٠ جنيه شهرياً' } },
    ],
    notes: [
      { en: 'Original parquet in both bedrooms, refinished not replaced.', ar: 'الباركيه الأصلي في الغرفتين، اتجدد مش اتغير.' },
      { en: 'Kitchen was redone in 2021 with the gas line moved to the wall.', ar: 'المطبخ اتجدد ٢٠٢١ وخط الغاز اتنقل على الحيطة.' },
      { en: 'The building has a live-in doorman and a generator for the lift.', ar: 'العمارة فيها بواب مقيم وجنريتور للأسانسير.' },
    ],
  },
  {
    slug: 'sheikh-zayed-townhouse',
    title: { en: 'Corner townhouse, four bedrooms', ar: 'تاون هاوس على الناصية، ٤ غرف' },
    area: { en: 'Sheikh Zayed, Giza', ar: 'الشيخ زايد، الجيزة' },
    price: 'EGP 9,800,000',
    kind: { en: 'For sale', ar: 'للبيع' },
    beds: 4,
    baths: 3,
    size: '240 m²',
    floor: { en: 'Three floors plus roof', ar: '٣ أدوار + روف' },
    image: '/img/villa.jpg',
    summary: {
      en: 'Corner plot, so there is light on two sides and a garden that is actually usable. Fifteen minutes to the Hyper One road, seven to the international school.',
      ar: 'ناصية، فالنور من ناحيتين والجنينة ينفع تستخدمها فعلًا. ربع ساعة لطريق هايبر وان، و٧ دقايق للمدرسة الدولية.',
    },
    facts: [
      { label: { en: 'Built', ar: 'سنة البناء' }, value: { en: '2019, first owner', ar: '٢٠١٩، مالك أول' } },
      { label: { en: 'Plot', ar: 'مساحة الأرض' }, value: { en: '310 m²', ar: '٣١٠ م²' } },
      { label: { en: 'Parking', ar: 'باركينج' }, value: { en: 'Two cars, covered', ar: 'عربيتين، مغطى' } },
      { label: { en: 'Service charge', ar: 'مصاريف الكومباوند' }, value: { en: 'EGP 2,400 / month', ar: '٢٤٠٠ جنيه شهرياً' } },
    ],
    notes: [
      { en: 'Kitchen opens to the garden, which is why the ground floor works for guests.', ar: 'المطبخ بيفتح على الجنينة، عشان كده الدور الأرضي مريح للضيوف.' },
      { en: 'Roof is finished with a bathroom, so it can be a studio or a room.', ar: 'الروف متشطب بحمام، فينفع ستوديو أو أوضة.' },
      { en: 'Compound has 24-hour security and a shared pool.', ar: 'الكومباوند فيه أمن ٢٤ ساعة وبيسين مشترك.' },
    ],
  },
  {
    slug: 'new-cairo-garden-flat',
    title: { en: 'Ground-floor flat with a private garden', ar: 'شقة أرضي بجنينة خاصة' },
    area: { en: 'New Cairo, Fifth Settlement', ar: 'القاهرة الجديدة، التجمع الخامس' },
    price: 'EGP 6,200,000',
    kind: { en: 'For sale', ar: 'للبيع' },
    beds: 2,
    baths: 2,
    size: '132 m²',
    floor: { en: 'Ground, own entrance', ar: 'أرضي، مدخل خاص' },
    image: '/img/living-bright.jpg',
    summary: {
      en: 'One of four flats in a low building, with a 40 m² garden that nobody walks through. Good for a dog, or for people who do not want a lift.',
      ar: 'واحدة من ٤ شقق في مبنى صغير، بجنينة ٤٠ م² محدش بيعدي فيها. مناسبة لكلب، أو لناس مش عايزة أسانسير.',
    },
    facts: [
      { label: { en: 'Built', ar: 'سنة البناء' }, value: { en: '2022, ready to move', ar: '٢٠٢٢، جاهزة للسكن' } },
      { label: { en: 'Garden', ar: 'الجنينة' }, value: { en: '40 m², private', ar: '٤٠ م²، خاصة' } },
      { label: { en: 'Parking', ar: 'باركينج' }, value: { en: 'One space', ar: 'مكان واحد' } },
      { label: { en: 'Service charge', ar: 'مصاريف العمارة' }, value: { en: 'EGP 800 / month', ar: '٨٠٠ جنيه شهرياً' } },
    ],
    notes: [
      { en: 'Semi-finished kitchen: the owner left the layout and the plumbing in place.', ar: 'المطبخ نص تشطيب: المالك ساب التقسيم والسباكة.' },
      { en: 'Garden has a water tap and drainage already.', ar: 'الجنينة فيها حنفية وصرف جاهزين.' },
      { en: 'Two minutes from the 90th Street entrance.', ar: 'دقيقتين من مدخل التسعين.' },
    ],
  },
  {
    slug: 'maadi-rental-duplex',
    title: { en: 'Duplex for rent, furnished', ar: 'دوبلكس للإيجار، مفروش' },
    area: { en: 'Maadi, Cairo', ar: 'المعادي، القاهرة' },
    price: 'EGP 45,000 / month',
    kind: { en: 'For rent', ar: 'للإيجار' },
    beds: 3,
    baths: 2,
    size: '200 m²',
    floor: { en: 'Two floors, garden share', ar: 'دورين، جنينة مشتركة' },
    image: '/img/kitchen-wood.jpg',
    summary: {
      en: 'Furnished properly, not staged: the beds are used, the kitchen works, the internet is already installed. Twelve-month minimum.',
      ar: 'مفروش بجد، مش ديكور: السراير مستخدمة، والمطبخ شغال، والنت مركّب. ١٢ شهر كحد أدنى.',
    },
    facts: [
      { label: { en: 'Deposit', ar: 'التأمين' }, value: { en: 'Two months', ar: 'شهرين' } },
      { label: { en: 'Term', ar: 'المدة' }, value: { en: '12 months minimum', ar: '١٢ شهر كحد أدنى' } },
      { label: { en: 'Bills', ar: 'الفواتير' }, value: { en: 'Tenant pays utilities', ar: 'المستأجر بيدفع المرافق' } },
      { label: { en: 'Pets', ar: 'الحيوانات' }, value: { en: 'Allowed, one dog', ar: 'مسموح، كلب واحد' } },
    ],
    notes: [
      { en: 'Furniture list is in the contract; anything broken gets replaced, not deducted.', ar: 'قايمة الفرش في العقد؛ أي حاجة بتتكسر بتتغير مش بتتخصم.' },
      { en: 'Landlord lives abroad and answers on WhatsApp within a day.', ar: 'المالك بره وبرد على واتساب في خلال يوم.' },
      { en: 'Gas and water meters are separate.', ar: 'عدادات الغاز والماية منفصلة.' },
    ],
  },
  {
    slug: 'alexandria-sea-view',
    title: { en: 'Sea-view flat, Alexandria', ar: 'شقة بمنظر بحر، الإسكندرية' },
    area: { en: 'Sidi Gaber, Alexandria', ar: 'سيدي جابر، الإسكندرية' },
    price: 'EGP 7,400,000',
    kind: { en: 'For sale', ar: 'للبيع' },
    beds: 3,
    baths: 2,
    size: '160 m²',
    floor: { en: '7th floor, two lifts', ar: 'الدور السابع، أسانسيرين' },
    image: '/img/sunrise.jpg',
    summary: {
      en: 'Two rooms and the balcony face the water. The building is on the second row, so the price is a second-row price, not a first-row one.',
      ar: 'أوضتين والبلكونة على البحر. العمارة في الصف التاني، فالسعر سعر صف تاني مش أول.',
    },
    facts: [
      { label: { en: 'Built', ar: 'سنة البناء' }, value: { en: '2005', ar: '٢٠٠٥' } },
      { label: { en: 'View', ar: 'المنظر' }, value: { en: 'Sea, second row', ar: 'بحر، صف تاني' } },
      { label: { en: 'Parking', ar: 'باركينج' }, value: { en: 'Street, permit', ar: 'شارع، تصريح' } },
      { label: { en: 'Service charge', ar: 'مصاريف العمارة' }, value: { en: 'EGP 900 / month', ar: '٩٠٠ جنيه شهرياً' } },
    ],
    notes: [
      { en: 'Windows replaced with double glazing in 2022.', ar: 'الشبابيك اتغيرت لزجاج دوبل ٢٠٢٢.' },
      { en: 'Furnished, and the furniture can stay or go.', ar: 'مفروشة، والفرش ينفع يفضل أو يتمشي.' },
      { en: 'Five minutes on foot to the tram.', ar: '٥ دقايق مشي للترام.' },
    ],
  },
  {
    slug: 'downtown-office-floor',
    title: { en: 'Office floor, downtown', ar: 'دور مكتبي، وسط البلد' },
    area: { en: 'Downtown, Cairo', ar: 'وسط البلد، القاهرة' },
    price: 'EGP 60,000 / month',
    kind: { en: 'For rent', ar: 'للإيجار' },
    beds: 0,
    baths: 2,
    size: '220 m²',
    floor: { en: '3rd floor, lift', ar: 'الدور الثالث، أسانسير' },
    image: '/img/tower.jpg',
    summary: {
      en: 'Open floor with two meeting rooms and a kitchen. The wiring is done for twenty desks, which is the part most offices get wrong.',
      ar: 'دور مفتوح بأوضتين اجتماعات ومطبخ. الكهربا متعمولة لعشرين مكتب، ودي الحاجة اللي بتغلط فيها أغلب المكاتب.',
    },
    facts: [
      { label: { en: 'Fit-out', ar: 'التشطيب' }, value: { en: '2023, wired for 20 desks', ar: '٢٠٢٣، مجهز لعشرين مكتب' } },
      { label: { en: 'Term', ar: 'المدة' }, value: { en: '3 years', ar: '٣ سنين' } },
      { label: { en: 'Deposit', ar: 'التأمين' }, value: { en: 'Three months', ar: '٣ شهور' } },
      { label: { en: 'Licence', ar: 'الترخيص' }, value: { en: 'Commercial, in place', ar: 'تجاري، موجود' } },
    ],
    notes: [
      { en: 'Fibre from two providers already in the building.', ar: 'فايبر من شركتين موجود في العمارة.' },
      { en: 'Generator covers the lifts and the servers, not the AC.', ar: 'الجنريتور بيغطي الأسانسير والسيرفرات، مش التكييف.' },
      { en: 'Two parking spaces in the garage next door.', ar: 'مكانين باركينج في الجراج اللي جنبه.' },
    ],
  },
];

export const services: { title: Bi; body: Bi; points: Bi[] }[] = [
  {
    title: { en: 'Selling', ar: 'البيع' },
    body: {
      en: 'We price from the last six months of completed sales in your street, not from asking prices. If your number is not achievable, we say so before you sign anything.',
      ar: 'بنحدد السعر من آخر ٦ شهور مبيعات مكتملة في شارعك، مش من أسعار الطلب. ولو رقمك مش واقع، بنقولك قبل ما توقع أي حاجة.',
    },
    points: [
      { en: 'Written valuation with the comparables attached', ar: 'تقييم مكتوب ومعاه المقارنات' },
      { en: 'Photography and floor plan included', ar: 'تصوير وبلان شاملين' },
      { en: '2% commission, nothing upfront', ar: '٢٪ عمولة، مفيش مقدم' },
    ],
  },
  {
    title: { en: 'Buying', ar: 'الشراء' },
    body: {
      en: 'We show you the building as well as the flat: the meter room, the roof, the neighbours. The paperwork check happens before you pay a deposit, not after.',
      ar: 'بنوريك العمارة زي الشقة: أوضة العدادات، الروف، الجيران. ومراجعة الورق بتحصل قبل ما تدفع عربون، مش بعده.',
    },
    points: [
      { en: 'Title and licence check before deposit', ar: 'مراجعة الملكية والترخيص قبل العربون' },
      { en: 'Independent engineer visit', ar: 'زيارة مهندس مستقل' },
      { en: 'One fee at registration, agreed in writing', ar: 'أتعاب واحدة عند التسجيل، مكتوبة' },
    ],
  },
  {
    title: { en: 'Renting out', ar: 'التأجير' },
    body: {
      en: 'We write the contract, take the deposit, and keep the furniture list. Rent goes to your account on the first of the month whether or not the tenant paid on time.',
      ar: 'بنكتب العقد، وناخد التأمين، ونحفظ قايمة الفرش. الإيجار بينزل حسابك أول الشهر سواء المستأجر دفع في ميعاده أو لأ.',
    },
    points: [
      { en: 'Tenant screening and references', ar: 'فحص المستأجر والتوصيات' },
      { en: 'Contract and inventory in Arabic and English', ar: 'عقد وجرد بالعربي والإنجليزي' },
      { en: '8% of annual rent, managed', ar: '٨٪ من الإيجار السنوي، بإدارة' },
    ],
  },
];

export const process: { n: string; title: Bi; body: Bi }[] = [
  { n: '01', title: { en: 'A valuation you can argue with', ar: 'تقييم تقدر تناقشه' }, body: { en: 'We send the numbers, the comparables and the date of each sale. You keep the document even if you do not list with us.', ar: 'بنبعت الأرقام والمقارنات وتاريخ كل بيعة. الملف بتاعك حتى لو مش هتشتغل معانا.' } },
  { n: '02', title: { en: 'The building, not just the flat', ar: 'العمارة، مش الشقة بس' }, body: { en: 'Every viewing includes the roof, the meter room and the parking. That is where the surprises are.', ar: 'كل معاينة بتحتوي الروف وأوضة العدادات والباركينج. المفاجآت بتطلع من هنا.' } },
  { n: '03', title: { en: 'Paperwork before money', ar: 'الورق قبل الفلوس' }, body: { en: 'Title, licence, and any outstanding service charges are checked before a deposit changes hands.', ar: 'الملكية والترخيص وأي مصاريف عمارة متأخرة بتتراجع قبل ما عربون يتدفع.' } },
  { n: '04', title: { en: 'One person, one number', ar: 'شخص واحد، رقم واحد' }, body: { en: 'You get one agent for the whole file, on WhatsApp, who answers within the day.', ar: 'بتتعامل مع وكيل واحد للملف كله، على واتساب، بيرد في نفس اليوم.' } },
];

export const areas: { name: Bi; line: Bi; price: Bi }[] = [
  { name: { en: 'Zamalek', ar: 'الزمالك' }, line: { en: 'Old buildings, real balconies, lifts that sometimes work.', ar: 'مباني قديمة، بلكونات حقيقية، وأسانسير بيشتغل ساعات.' }, price: { en: 'EGP 70k - 90k / m²', ar: '٧٠ - ٩٠ ألف للمتر' } },
  { name: { en: 'Sheikh Zayed', ar: 'الشيخ زايد' }, line: { en: 'Compounds, gardens, and a car for everything.', ar: 'كومباوندات وجناين، وعربية لكل حاجة.' }, price: { en: 'EGP 38k - 52k / m²', ar: '٣٨ - ٥٢ ألف للمتر' } },
  { name: { en: 'New Cairo', ar: 'القاهرة الجديدة' }, line: { en: 'Newer buildings, service charges, schools nearby.', ar: 'مباني أحدث، مصاريف، ومدارس قريبة.' }, price: { en: 'EGP 42k - 60k / m²', ar: '٤٢ - ٦٠ ألف للمتر' } },
  { name: { en: 'Maadi', ar: 'المعادي' }, line: { en: 'Trees, low buildings, the best rentals for families.', ar: 'شجر ومباني قصيرة وأحسن إيجارات للعيل.' }, price: { en: 'EGP 45k - 65k / m²', ar: '٤٥ - ٦٥ ألف للمتر' } },
];

export const stats = [
  { value: '312', label: { en: 'Completed files', ar: 'ملف مكتمل' } },
  { value: '9', label: { en: 'Agents, all salaried', ar: 'وكيل، كلهم براتب' } },
  { value: '6', label: { en: 'Months of comparables', ar: 'شهور مقارنات' } },
  { value: '2', label: { en: 'Percent commission, selling', ar: 'في المية عمولة، بيع' } },
];

export const reviews: { quote: Bi; name: string; detail: Bi }[] = [
  {
    quote: {
      en: 'They told me my flat was worth 400k less than I thought and showed me three sales to prove it. I listed with them anyway, and it sold in five weeks.',
      ar: 'قالولي إن شقتي أقل ٤٠٠ ألف من اللي كنت فاكره، ووروني تلات مبيعات تثبت كده. اشتغلت معاهم برضه، واتباعت في ٥ أسابيع.',
    },
    name: 'Amr H.',
    detail: { en: 'Sold in Zamalek, 2025', ar: 'باع في الزمالك، ٢٠٢٥' },
  },
  {
    quote: {
      en: 'The engineer found rising damp behind the kitchen wall. We walked away, and they did not push us back in.',
      ar: 'المهندس لقى رطوبة صاعدة ورا حيطة المطبخ. مشينا، ومحاولوش يرجّعونا.',
    },
    name: 'Nadia F.',
    detail: { en: 'Bought in Maadi, 2025', ar: 'اشترت في المعادي، ٢٠٢٥' },
  },
  {
    quote: {
      en: 'Rent lands on the first of the month and the inventory is updated every year. That is all I wanted.',
      ar: 'الإيجار بينزل أول الشهر والجرد بيتحدث كل سنة. ده كل اللي كنت عايزه.',
    },
    name: 'Tarek S.',
    detail: { en: 'Rents out two flats', ar: 'بيأجّر شقتين' },
  },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { en: 'How do you set the price?', ar: 'بتحددوا السعر إزاي؟' },
    a: { en: 'From completed sales in the same building or street over six months. Asking prices are not evidence, so we do not use them.', ar: 'من مبيعات مكتملة في نفس العمارة أو الشارع خلال ٦ شهور. أسعار الطلب مش دليل، فمش بنستخدمها.' },
  },
  {
    q: { en: 'What does the buyer pay?', ar: 'المشتري بيدفع إيه؟' },
    a: { en: 'One fee, agreed in writing before the first viewing. No percentage of the price, no surprise at registration.', ar: 'أتعاب واحدة، مكتوبة قبل أول معاينة. مفيش نسبة من السعر ولا مفاجأة عند التسجيل.' },
  },
  {
    q: { en: 'Do you handle rentals?', ar: 'بتتعاملوا في الإيجارات؟' },
    a: { en: 'Yes, and we manage them if you want: contract, deposit, inventory, and the rent reaching your account on the first.', ar: 'أيوه، وبنديرها لو عايز: العقد والتأمين والجرد، والإيجار يوصل حسابك أول الشهر.' },
  },
  {
    q: { en: 'Is the photography real?', ar: 'الصور حقيقية؟' },
    a: { en: 'The photographs on this template are openly licensed stock, not these flats. Listings, prices and reviews are fictional.', ar: 'الصور في القالب من مكتبة مفتوحة الترخيص، مش الشقق دي. الوحدات والأسعار والمراجعات خيالية.' },
  },
];
