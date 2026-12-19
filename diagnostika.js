// Practice material, not official exam questions. First field: chapter.table row.
window.DIAG_CHAPTERS = [
  ['zezadu','Zezadu','Вид сзади'], ['predklon','Předklon','Наклон вперёд'],
  ['zboku','Z boku','Вид сбоку'], ['zepredu','Zepředu','Вид спереди'],
  ['nohy','Kolena a chodidla','Колени и стопы']
];
window.DIAG = (() => {
  const list = [];
  function add(ref, question, right, other, last, explanation) {
    const [ch,row] = ref.split('.').map(Number);
    const pair = text => { const [cs,ru] = text.split('|'); return {cs,ru}; };
    list.push({id:'diag'+(list.length+1),subj:'diag',ch,row,q:pair(question),
      o:[right,other,last].map((text,i)=>({...pair(text),ok:i===0})),e:pair(explanation)});
  }
  add('1.1','Hlava je při pohledu zezadu ukloněná. Kterou oblast doporučuje přehled prověřit?|Сзади видно, что голова наклонена вбок. Какую область советует проверить методичка?',
    'Horní část trapézu|Верхнюю часть трапециевидной мышцы','Dolní část trapézu|Нижнюю часть трапециевидной мышцы','Velký prsní sval|Большую грудную мышцу',
    'Horní vlákna trapézu vedou od šíje k rameni a při jednostranné práci mohou hlavu uklánět. Samotný úklon zkrácení neprokazuje.|Верхние волокна трапециевидной мышцы идут от шеи к плечу и при одностороннем сокращении могут наклонять голову. Сам наклон не доказывает укорочения.');
  add('1.2','Jedno rameno je výš. Která dvojice podle přehledu zvedá lopatku?|Одно плечо выше. Какая пара мышц по методичке поднимает лопатку?',
    'Horní část trapézu a zdvihač lopatky|Верхняя часть трапециевидной и мышца, поднимающая лопатку','Dolní část trapézu a velký prsní sval|Нижняя часть трапециевидной и большая грудная','Široký sval zádový a přímý sval břišní|Широчайшая мышца спины и прямая мышца живота',
    'Představ si pokrčení ramen. Zdvihač má pohyb přímo v názvu a horní část trapézu mu pomáhá. Porovnej obě strany bez aktivního krčení ramen.|Представь, как пожимаешь плечами. Действие мышцы, поднимающей лопатку, заложено в её названии, а верх трапециевидной ей помогает. Высоту сравнивают при расслабленных плечах.');
  add('1.3','Jak podle tabulky porovnáš výšku lopatek?|Как по таблице сравнить высоту лопаток?',
    'Přiložím palce k oběma horním úhlům lopatek|Приложу большие пальцы к верхним углам обеих лопаток','Porovnám horní úhel jedné a dolní úhel druhé|Сравню верхний угол одной и нижний угол другой','Porovnám vzdálenost loktů od trupu|Сравню расстояние от локтей до туловища',
    'Výšku porovnávej na stejném kostním bodě vpravo a vlevo. Zde slouží jako orientační body oba horní úhly, ne okraje ramen.|Сравнивай одинаковые костные ориентиры справа и слева. Здесь это верхние углы лопаток, а не края плеч.');
  add('1.4','Lopatky odstávají jako „andělská křídla“. Které svaly uvádí řádek 4?|Лопатки выступают, как «крылья ангела». Какие мышцы названы в строке 4?',
    'Malý a velký rombický sval|Малая и большая ромбовидные','Velký a malý prsní sval|Большая и малая грудные','Vzpřimovače páteře|Мышцы, выпрямляющие позвоночник',
    'Přehled uvádí rombické svaly mezi páteří a lopatkou. Odstávání ale může souviset i s funkcí předního pilovitého svalu nebo s nervovým postižením. Z pohledu samotného příčinu neurčíš.|В таблице указаны ромбовидные мышцы между позвоночником и лопаткой. Выступание лопатки может быть связано и с передней зубчатой мышцей или поражением нерва. По одному внешнему признаку причину не установить.');
  add('1.5','Co v přehledu znamenají „áčka“ při pohledu zezadu?|Что в методичке называют «áčka» при осмотре сзади?',
    'Tvar prostoru mezi paží a bokem na každé straně|Форму промежутка между рукой и боком с каждой стороны','Úhel mezi lýtky|Угол между голенями','Sklon klíčních kostí|Наклон ключиц',
    'Sleduj obrys pasu a mezeru pod paží. Větší vykrojení přehled spojuje s výraznějším širokým svalem zádovým, ale tvar závisí i na postoji.|Смотри на контур талии и просвет под рукой. Более выраженную выемку пособие связывает с развитой широчайшей мышцей, но форма зависит и от позы.');
  add('1.6','Jak podle přehledu pracuješ s jamkami v oblasti SI skloubení?|Как по методичке проверяют ямки в области крестцово-подвздошных суставов?',
    'Lehce přiložím oba palce a porovnám jejich výšku|Легко приложу оба больших пальца и сравню их высоту','Silně zatlačím do obou jamek|Сильно надавлю на обе ямки','Sleduji vzdálenost jamek od lopatek|Сравню расстояние от ямок до лопаток',
    'Palce jsou značky pro porovnání výšky, ne nástroj k vyvolání bolesti. Nejdřív si vyžádej souhlas. Rozdíl výšky není důkazem poruchy SI kloubu.|Пальцы служат метками для сравнения высоты, а не для провокации боли. Сначала нужно согласие человека. Разница высот не доказывает нарушения функции сустава.');
  add('1.7','Dlaně na hřebenech kyčelních kostí nejsou ve stejné výšce. Který sval zmiňuje tabulka?|Ладони на гребнях подвздошных костей оказались на разной высоте. Какая мышца указана в таблице?',
    'Čtyřhranný sval bederní|Квадратная мышца поясницы','Čtyřhlavý sval stehenní|Четырёхглавая мышца бедра','Zdvihač lopatky|Мышца, поднимающая лопатку',
    'Čtyřhranný sval bederní spojuje pánev s bederní páteří a posledním žebrem. Může zvedat jednu stranu pánve. Nepleť si čtyřhranný v bedrech se čtyřhlavým na stehně.|Квадратная мышца поясницы соединяет таз с поясничными позвонками и последним ребром. Она может поднимать одну сторону таза. Не путай её с четырёхглавой мышцей бедра.');
  add('2.1','Co jsou „valy“ na schématu předklonu?|Что такое «valy» на схеме наклона вперёд?',
    'Vyvýšené pruhy svalů podél páteře|Выступающие мышечные валики вдоль позвоночника','Dolní úhly lopatek|Нижние углы лопаток','Kožní záhyby na břiše|Кожные складки на животе',
    'Na příčném řezu leží obratel uprostřed a svaly po jeho stranách. Porovnává se pravá a levá strana ve stejné úrovni.|На поперечном срезе позвонок в центре, мышцы по бокам. Сравнивают правую и левую стороны на одном уровне.');
  add('2.1','Jeden val je v předklonu vyšší. Která skupina je v přehledu u tohoto nálezu?|В наклоне один валик выше. С какой группой мышц это связывает методичка?',
    'Vzpřimovače páteře a další paravertebrální svaly|Выпрямители позвоночника и другие околопозвоночные мышцы','Přitahovače stehna|Приводящие мышцы бедра','Hluboké ohybače krku|Глубокие сгибатели шеи',
    'Para znamená vedle, vertebra je obratel. Výraznější reliéf ale může souviset i s rotací trupu, ne jen s napětím svalů.|Para значит «рядом», vertebra — «позвонок». Асимметрия рельефа бывает связана и с ротацией туловища, а не только с напряжением мышц.');
  add('2.2','Které tři svaly řadí přehled mezi hamstringy?|Какие три мышцы методичка относит к задней группе бедра?',
    'Dvojhlavý stehenní, pološlachovitý a poloblanitý|Двуглавая мышца бедра, полусухожильная и полуперепончатая','Dvojhlavý stehenní, krejčovský a přímý stehenní|Двуглавая мышца бедра, портняжная и прямая мышца бедра','Pološlachovitý, poloblanitý a lýtkový|Полусухожильная, полуперепончатая и икроножная',
    'Vzadu na stehně hledej dvě „polo-“ na vnitřní straně a dvojhlavý sval na zevní straně. Lýtkový je už na bérci.|На задней поверхности бедра две «полу-» лежат с внутренней стороны, двуглавая — с наружной. Икроножная находится уже на голени.');
  add('2.2','Člověk se v předklonu nedotkne země. Co je nejpřesnější závěr?|Человек в наклоне не достаёт до пола. Какой вывод точнее всего?',
    'Stojí za to ověřit rozsah pohybu a pružnost hamstringů|Стоит проверить объём движений и гибкость задней группы бедра','Je tím prokázáno zkrácení všech hamstringů|Это доказывает укорочение всех мышц задней группы бедра','Příčinou musí být postavení lopatek|Причина обязательно в положении лопаток',
    'Dosah prstů je jen orientační. Záleží také na pohybu páteře a kyčlí i na délce končetin. Předklon nevynucuj přes bolest.|Касание пола — лишь ориентир. На результат влияют подвижность позвоночника и тазобедренных суставов, длина конечностей. Не углубляй наклон через боль.');
  add('3.1','Které dva body porovnává schéma z boku se svislicí při hodnocení polohy hlavy?|Какие две точки на схеме сбоку сравнивают с вертикалью при оценке положения головы?',
    'Ucho a rameno|Ухо и плечо','Bradu a loket|Подбородок и локоть','Nos a zápěstí|Нос и запястье',
    'Pomyslná olovnice prochází na vzorovém obrázku uchem a ramenem. Při předsunutí hlavy je ucho před linií ramene.|На эталонной схеме отвес проходит через ухо и плечо. Если голова выдвинута вперёд, ухо оказывается впереди линии плеча.');
  add('3.1','Hlava je předsunutá. Jakou kombinaci popisuje přehled?|Голова выдвинута вперёд. Какое сочетание описывает методичка?',
    'Vzadu možné zkrácení, vpředu oslabení hlubokých ohybačů|Сзади возможно укорочение, спереди — слабость глубоких сгибателей','Vzadu oslabení, vpředu zkrácení hlubokých ohybačů|Сзади слабость, спереди — укорочение глубоких сгибателей','Pouze zkrácení velkého prsního svalu|Только укорочение большой грудной мышцы',
    'Rozliš zadní svaly šíje a hluboké ohybače vpředu. Schéma nabízí dvojici k ověření, ne výsledek svalového testu.|Различай задние мышцы шеи и глубокие сгибатели спереди. Схема подсказывает, что проверить, но не заменяет мышечного тестирования.');
  add('3.2','Při pohledu z boku jsou ramena vysunutá dopředu. Který sval uvádí přehled?|При взгляде сбоку плечи выведены вперёд. Какую мышцу указывает методичка?',
    'Velký prsní sval|Большую грудную','Čtyřhranný sval bederní|Квадратную мышцу поясницы','Velký rombický sval|Большую ромбовидную',
    'Přehled upozorňuje na přední stranu hrudníku. Nepleť si rameno vpředu při pohledu z boku s jedním ramenem výš při pohledu zezadu.|Методичка обращает внимание на переднюю поверхность груди. Плечи, выдвинутые вперёд в профиль, и одно плечо выше другого при взгляде сзади — разные наблюдения.');
  add('3.3','Kde jsou dva přirozené lordotické oblouky páteře?|Где расположены два естественных лордоза позвоночника?',
    'V krční a bederní části|В шейном и поясничном отделах','V hrudní a křížové části|В грудном и крестцовом отделах','V krční a hrudní části|В шейном и грудном отделах',
    'Shora dolů se křivky střídají: lordóza, kyfóza, lordóza, kyfóza. Na obrázku je lordóza zelená a kyfóza fialová.|Сверху вниз изгибы чередуются: лордоз, кифоз, лордоз, кифоз. На рисунке лордоз зелёный, кифоз фиолетовый.');
  add('3.3','Jak nazveme nadměrné vyklenutí hrudní páteře dozadu?|Как называется чрезмерный изгиб грудного отдела выпуклостью назад?',
    'Hrudní hyperkyfóza|Грудной гиперкифоз','Bederní hyperlordóza|Поясничный гиперлордоз','Plochá záda|Плоская спина',
    'Hrudní kyfóza je přirozená. Předpona hyper- znamená její zvýraznění. U bederní hyperlordózy se naopak zvýrazňuje prohnutí v bedrech.|Грудной кифоз естественен. Приставка «гипер-» означает усиление изгиба. При поясничном гиперлордозе, напротив, увеличивается поясничный прогиб.');
  add('3.3','Kterému obrázku odpovídá méně výrazné zakřivení hrudní nebo bederní páteře?|Какому рисунку соответствует сглаженный грудной или поясничный изгиб?',
    'Plochá záda|Плоская спина','Hrudní hyperkyfóza|Грудной гиперкифоз','Bederní hyperlordóza|Поясничный гиперлордоз',
    'Plochá zde znamená méně výrazný oblouk, ne nutně zcela rovnou páteř. Obě možnosti s hyper- popisují větší oblouk.|«Плоская» означает менее выраженный изгиб, а не обязательно совершенно прямой позвоночник. Оба варианта с «гипер-» обозначают увеличение изгиба.');
  add('4.1','Který nález lze při pohledu zepředu přímo popsat, aniž bychom odhadovali příčinu?|Что можно непосредственно описать при осмотре спереди, не предполагая причину?',
    'Hlava je ukloněná na jednu stranu|Голова наклонена в одну сторону','Horní trapéz je prokazatelně zkrácený|Верх трапециевидной мышцы точно укорочен','Hluboké ohybače jsou určitě slabé|Глубокие сгибатели точно ослаблены',
    'Nejdřív popiš, co vidíš: úklon hlavy. Délku ani sílu svalu nelze z pouhého pohledu spolehlivě určit.|Сначала опиши видимый признак: боковой наклон головы. По виду нельзя надёжно определить ни длину, ни силу мышцы.');
  add('4.2','Zepředu je jedno rameno výš. Který sval z dvojice uvedené v tabulce není zepředu vidět a máš ho hledat na zadním schématu?|Спереди одно плечо выше. Какую мышцу из пары в таблице следует искать на схеме со спины?',
    'Zdvihač lopatky|Мышцу, поднимающую лопатку','Velký prsní sval|Большую грудную','Přímý sval břišní|Прямую мышцу живота',
    'Zdvihač lopatky vede od krčních obratlů k hornímu úhlu lopatky. Hledej ho v hlubší vrstvě na obrázku zezadu spolu s horní částí trapézu v povrchové vrstvě.|Мышца, поднимающая лопатку, идёт от шейных позвонков к верхнему углу лопатки. На схеме со спины она в глубоком слое, а верх трапециевидной — в поверхностном.');
  add('4.3','Který sval spojuje přehled s výraznějším vykrojením pasu na jedné straně?|С какой мышцей методичка связывает более заметную выемку талии с одной стороны?',
    'Široký sval zádový|Широчайшая мышца спины','Malý rombický sval|Малая ромбовидная мышца','Pološlachovitý sval|Полусухожильная мышца',
    'Široký sval zádový se táhne k paži a podílí se na obrysu trupu. Podle přehledu jde o možný rozdíl v rozvoji, ne automaticky o zkrácení.|Широчайшая тянется к плечевой кости и участвует в формировании контура туловища. Методичка говорит о возможной разнице в развитии мышцы, а не обязательно об укорочении.');
  add('4.4','Které kostní orientační body použiješ podle přehledu k porovnání výšky obou stran pánve?|Какие костные ориентиры используют по методичке для сравнения высоты обеих сторон таза?',
    'Hřebeny kyčelních kostí|Гребни подвздошных костей','Dolní okraje žeber|Нижние края рёбер','Velké chocholíky stehenních kostí|Большие вертелы бедренных костей',
    'Hřebeny jsou horní okraje pánevních „lopat“. Velký chocholík už patří stehenní kosti. Výškový rozdíl ověřuj při rovnoměrném zatížení nohou.|Гребни — верхние края крыльев подвздошных костей. Большой вертел относится к бедренной кости. Высоту сравнивают при равномерной опоре на обе ноги.');
  add('5.1','Kolena jsou u sebe, kotníky od sebe. Jak se postavení označuje a co podle tabulky prověřit?|Колени вместе, лодыжки врозь. Как называют это положение и что предлагает проверить таблица?',
    'Do X – přitahovače stehna|Х-образное — приводящие мышцы бедра','Do O – přitahovače stehna|О-образное — приводящие мышцы бедра','Do X – dvojhlavý sval pažní|Х-образное — двуглавую мышцу плеча',
    'Písmeno X se uprostřed sbíhá stejně jako kolena. Přehled uvádí adduktory na vnitřní straně stehna. Osa končetiny sama neudává délku svalů.|У буквы Х линии сходятся в середине, как колени. В таблице названы аддукторы на внутренней стороне бедра. По одной оси конечности нельзя судить о длине мышц.');
  add('5.1','Kotníky jsou u sebe a mezi koleny zůstává mezera. Kterou dvojici zmiňuje přehled?|Лодыжки вместе, а между коленями остаётся промежуток. Какую пару называет методичка?',
    'Napínač povázky stehenní a dvojhlavý sval stehenní|Напрягатель широкой фасции бедра и двуглавую мышцу бедра','Velký a malý rombický sval|Большую и малую ромбовидные','Přitahovače stehna a velký prsní sval|Приводящие мышцы бедра и большую грудную',
    'Mezera připomíná O. Na schématu hledej zevní a zadní stranu stehna. Jde o podnět k vyšetření, ne o potvrzení svalového zkrácení.|Просвет напоминает букву О. На схеме ищи наружную и заднюю поверхности бедра. Это повод проверить мышцы, а не подтверждение их укорочения.');
  add('5.2','Kterou klenbu nejlépe ukazuje pohled na vnitřní stranu chodidla od paty k přednoží?|Какой свод лучше всего виден с внутренней стороны стопы от пятки к переднему отделу?',
    'Podélnou|Продольный','Příčnou|Поперечный','Obě vždy stejně dobře|Оба всегда одинаково хорошо',
    'Podélná klenba vede po délce chodidla. Sleduj profil vnitřního okraje mezi patou a přední částí nohy.|Продольный свод идёт вдоль стопы. Смотри на профиль внутреннего края между пяткой и передним отделом.');
  add('5.2','Na schématu vidíš řez přední částí chodidla od palce k malíku. Co znázorňuje?|На схеме показан срез передней части стопы от большого пальца к мизинцу. Что он изображает?',
    'Příčnou klenbu|Поперечный свод','Podélnou klenbu|Продольный свод','Osu kyčel–kotník|Ось от тазобедренного сустава до лодыжки',
    'Příčná znamená napříč šířkou chodidla. Pro odlišení si představ dva směry: pata–prsty podélně, palec–malík příčně.|Поперечный — значит поперёк ширины стопы. Запомни два направления: пятка–пальцы вдоль, большой палец–мизинец поперёк.');
  return list;
})();
