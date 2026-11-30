'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/app/lib/translations';
import {
  History,
  Hammer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Layers,
  Flame,
  Home,
} from 'lucide-react';
import { JacuzziIcon, PoolIcon, FireplaceIcon } from '@/app/house/components/HouseAmenityIcons';

interface StepStory {
  phase: string;
  title: string;
  question: string;
  snippet: string;
  body: string;
  image: string;
  imageAlt: string;
  highlightBadge: string;
}

export default function HouseBeginningPage() {
  const { language } = useLanguage();

  const content = {
    bg: {
      eyebrow: 'НАШАТА ИСТОРИЯ • В НАЧАЛОТО',
      title: 'В началото: Как възродихме духа на една вековна възрожденска къща',
      subtitle:
        'Пътят от изоставена каменна постройка с вековен чардак и стени от плет и кал до топъл съвременен дом за 14 гости със СПА зона и отопляем басейн.',
      coreQuestion: 'Каква е историята зад реставрацията на Къща за гости „Абстракт“?',
      coreAnswer:
        'Къща за гости „Абстракт“ в с. Голец възниква от любовта към автентичната българска възрожденска архитектура. Вместо събаряне и бърз новостроеж, ние избрахме трудната реставрация: ръчно разкриване на вековните каменни основи, съхраняване на оригиналния плет и кал и вграждане на модерни удобства — джакузи, басейн и сауна — без да отнемем душата на къщата.',
      steps: [
        {
          phase: 'Етап 1: Заварването',
          title: 'Оригиналният дървен чардак и вековната фасада',
          question: 'В какво състояние заварихме възрожденската къща преди ремонта?',
          snippet:
            'Заварихме автентична двуетажна балканска къща от края на XIX век със запазен дървен чардак, стари глинени керемиди и солиден каменен приземен етаж, носещ белезите на десетилетия забрава.',
          body: 'Когато за първи път прекрачихме прага в село Голец, усетихме силата на мястото. Чардакът с изветрелите си дъбови парапети и варосаните мазилки носеше автентичния полъх на Стара България. Беше ясно: тази къща не трябва да бъде бутана, а съживена камък по камък.',
          image: '/Images/House/house-beginning-original-charvak-facade.jpg',
          imageAlt: 'Оригиналната къща с автентичен дървен чардак и керемиден покрив преди започване на реставрацията',
          highlightBadge: 'Оригинален чардак от XIX в.',
        },
        {
          phase: 'Етап 2: Уличният зид',
          title: 'Каменната ограда и старинната селска порта',
          question: 'Как запазихме границата и уединението на имота?',
          snippet:
            'Автентичният сух каменен зид по протежение на селската улица бе внимателно пренареден и укрепен, запазвайки вековната патина и естествената защита на двора.',
          body: 'Уличната фасада на имота винаги е била емблема на голецката традиция — висок зид от редени местни камъни и масивна дървена порта. Запазихме автентичния силует към тихата селска улица, осигурявайки пълно уединение за бъдещите гости в над 1000 кв.м ограден зелен двор.',
          image: '/Images/House/house-beginning-original-street-facade.jpg',
          imageAlt: 'Улична каменна зидария и дървена ограда преди началото на строителните дейности',
          highlightBadge: 'Ръчно редена каменна зидария',
        },
        {
          phase: 'Етап 3: Разчистване и основи',
          title: 'Ръчен труд: Разкриване на каменните основи за механата',
          question: 'Как се превърна приземното пространство в днешната механа?',
          snippet:
            'Чрез месеци на упорит ръчен труд тонове пръст, камъни и строителни наслоявания бяха изнесени от приземието, разкривайки могъщите метър дебели носещи каменни основи.',
          body: 'Никаква тежка механизация не можеше да влезе вътре без риск за вековната конструкция. Количка по количка разчистихме долния етаж. Точно тук, сред суровия камък, се роди идеята за днешната механа с огнище — мястото, където компании до 14 души празнуват на топло край живия огън.',
          image: '/Images/House/house-beginning-ground-floor-excavation.jpg',
          imageAlt: 'Ръчно изкопаване и разчистване на приземния етаж и разкриване на каменните основи',
          highlightBadge: '1-метрови каменни основи',
        },
        {
          phase: 'Етап 4: Плет и кал',
          title: 'Живата история: Опазване на стените от плет и кал',
          question: 'Защо решихме да запазим оригиналния плет и кал вместо гипскартон?',
          snippet:
            'Традиционната балканска строителна техника „плет и кал“ (плетени пръти, глинена замазка със слама) осигурява естествено дишане на стените и неповторим сетивен уют, който съвременните материали не могат да пресъздадат.',
          body: 'Вместо да скрием старите преградни стени зад съвременен гипсокартон, ние решихме да оставим фрагменти от автентичния плет открити за очите. Това е живата памет на къщата — майсторството на старите дюлгери, съчетано с масивни ръчно дялани дъбови греди.',
          image: '/Images/House/house-beginning-authentic-wattle-and-daub.jpg',
          imageAlt: 'Автентична стена от плет и кал с масивни дъбови носещи греди по време на укрепването',
          highlightBadge: 'Автентична техника „плет и кал“',
        },
        {
          phase: 'Етап 5: Покрив и модернизация',
          title: 'Нова дървена конструкция и съвременни енергоспестяващи прозорци',
          question: 'Как срещнахме възрожденския чар със съвременния 4-сезонен комфорт?',
          snippet:
            'Изградихме изцяло нова носеща покривна конструкция от масивна дървесина и монтирахме тъмни многокамерни изолирани прозорци, гарантиращи топлина през зимата и прохлада през лятото.',
          body: 'За да гарантираме перфектен уют във всеки сезон, покривът бе изпълнен наново по строги инженерни стандарти, а дограмата бе избрана с тъмен финиш, следващ пропорциите на старите възрожденски прозорци. Така къщата съхрани историческия си облик, но получи безупречна топло- и шумоизолация.',
          image: '/Images/House/house-beginning-roof-and-windows-restoration.jpg',
          imageAlt: 'Монтиране на нова покривна дървена конструкция и модерни тъмни изолирани прозорци',
          highlightBadge: 'Нова покривна конструкция & изолация',
        },
      ] as StepStory[],
      comparisonTitle: 'Преди и Сега: Голямата трансформация',
      comparisonSubtitle: 'От изоставена къща от XIX век до бутиков 4-сезонен планински оазис.',
      beforeHeading: 'В началото (Преди)',
      beforeItems: [
        'Изоставена сграда с износен покрив и влага',
        'Тъмно и затрупано приземно пространство',
        'Липса на санитарни възли и отопление',
        'Необработен, задивял селски терен',
        'Опасност от пълно срутване с годините',
      ],
      afterHeading: 'Днес (Сега)',
      afterItems: [
        '4 просторни спални за до 14 гости (8–10 възрастни + 4 деца)',
        'Механа с действаща камина, барбекю и оборудвана кухня',
        'Целогодишно горещо външно джакузи (5 места) и сауна',
        'Отопляем открит басейн (април – октомври) в зелен двор',
        'Локално парно на пелети, 4 бани, Wi-Fi и паркинг',
      ],
      hostsQuoteTitle: 'Думата на домакините',
      hostsQuote:
        '„За нас тази къща никога не е била просто инвестиция. Тя е наша семейна мечта, труд и сърце. Всеки камък тук е пипан с ръка, всяка греда е прегледана с уважение към онези, които са я вградили преди нас. Щастливи сме, че днес можем да споделим това преживяване с вас.“',
      hostsSignature: 'Кристина и Боян Иванови • Домакини на Къща за гости „Абстракт“',
      ctaExploreDetails: 'Разгледайте къщата днес',
      ctaGallery: 'Вижте фотогалерията',
      ctaReserve: 'Резервирайте престой',
    },
    el: {
      eyebrow: 'Η ΙΣΤΟΡΙΑ ΜΑΣ • ΣΤΗΝ ΑΡΧΗ',
      title: 'Στην Αρχή: Πώς αναγεννήσαμε ένα παραδοσιακό σπίτι του 19ου αιώνα',
      subtitle:
        'Το ταξίδι από ένα εγκαταλελειμμένο πέτρινο κτίσμα με αυθεντική βεράντα και τοίχους από πηλό και κλαδιά σε ένα πολυτελές καταφύγιο 14 ατόμων με σπα και πισίνα.',
      coreQuestion: 'Ποια είναι η ιστορία πίσω από την αναπαλαίωση του Ξενώνα Abstract;',
      coreAnswer:
        'Ο Ξενώνας Abstract στο Γκόλετς γεννήθηκε από την αγάπη για την παραδοσιακή αρχιτεκτονική της βουλγαρικής αναγέννησης. Αντί να κατεδαφίσουμε, επιλέξαμε τη δύσκολη αναπαλαίωση: χειρωνακτική αποκάλυψη των πέτρινων θεμελίων, διατήρηση των αυθεντικών υλικών και προσθήκη σύγχρονων ανέσεων (τζακούζι, πισίνα, σάουνα).',
      steps: [
        {
          phase: 'Φάση 1: Η αρχική εικόνα',
          title: 'Η ξύλινη βεράντα και η ιστορική πρόσοψη',
          question: 'Ποια ήταν η κατάσταση του σπιτιού πριν τις εργασίες;',
          snippet:
            'Βρήκαμε ένα διώροφο πέτρινο αρχοντικό των τελών του 19ου αιώνα με παραδοσιακή ξύλινη βεράντα και παλιά κεραμίδια, που έφερε τα σημάδια δεκαετιών εγκατάλειψης.',
          body: 'Όταν περάσαμε για πρώτη φορά το κατώφλι στο χωριό Γκόλετς, νιώσαμε αμέσως τη μαγεία του τόπου. Ήταν ξεκάθαρο: αυτό το σπίτι άξιζε να ξαναγεννηθεί πέτρα-πέτρα με απόλυτο σεβασμό στην ιστορία του.',
          image: '/Images/House/house-beginning-original-charvak-facade.jpg',
          imageAlt: 'Το αρχικό παραδοσιακό σπίτι με την ξύλινη βεράντα πριν την έναρξη της αναπαλαίωσης',
          highlightBadge: 'Αυθεντική βεράντα του 19ου αι.',
        },
        {
          phase: 'Φάση 2: Ο πέτρινος τοίχος',
          title: 'Η πέτρινη περίφραξη και η είσοδος του κτήματος',
          question: 'Πώς διατηρήσαμε την ιδιωτικότητα του κτήματος;',
          snippet:
            'Η παραδοσιακή ξερολιθιά κατά μήκος του δρόμου αναστηλώθηκε προσεκτικά, διατηρώντας την ιστορική πατίνα και την απόλυτη ασφάλεια του κήπου.',
          body: 'Η εξωτερική όψη με τα ντόπια λαξευμένα λιθάρια και τη βαριά ξύλινη πόρτα διατηρήθηκε αυτούσια, εξασφαλίζοντας γαλήνη και ιδιωτικότητα σε έναν περιφραγμένο καταπράσινο κήπο 1.000 τ.μ.',
          image: '/Images/House/house-beginning-original-street-facade.jpg',
          imageAlt: 'Η πέτρινη τοιχοποιία και η περίφραξη πριν την αποκατάσταση',
          highlightBadge: 'Χειροποίητη παραδοσιακή ξερολιθιά',
        },
        {
          phase: 'Φάση 3: Χειρωνακτικός καθαρισμός',
          title: 'Χειρωνακτική εκσκαφή και αποκάλυψη των θεμελίων για την ταβέρνα',
          question: 'Πώς δημιουργήθηκε η παραδοσιακή ταβέρνα;',
          snippet:
            'Με επίμονη χειρωνακτική εργασία μηνών, απομακρύνθηκαν τόνοι χωμάτων, αποκαλύπτοντας τα τεράστια πέτρινα θεμέλια πάχους ενός μέτρου.',
          body: 'Καρότσι-καρότσι καθαρίστηκε το ισόγειο χωρίς βαριά μηχανήματα. Ακριβώς εκεί γεννήθηκε η ιδέα της σημερινής ταβέρνας με το τζάκι, όπου παρέες έως 14 ατόμων γλεντούν δίπλα στη φωτιά.',
          image: '/Images/House/house-beginning-ground-floor-excavation.jpg',
          imageAlt: 'Χειρωνακτικός καθαρισμός του ισογείου και αποκάλυψη των θεμελίων',
          highlightBadge: 'Πέτρινα θεμέλια πάχους 1 μέτρου',
        },
        {
          phase: 'Φάση 4: Πηλός & κλαδιά',
          title: 'Ζωντανή μνήμη: Διατήρηση των παραδοσιακών τοίχων',
          question: 'Γιατί προτιμήσαμε τα αυθεντικά υλικά από τη γυψοσανίδα;',
          snippet:
            'Η αρχαία τεχνική κατασκευής τοίχων με πλεγμένα κλαδιά και πηλό προσφέρει φυσική διαπνοή και ζεστασιά που κανένα σύγχρονο συνθετικό υλικό δεν μπορεί να μιμηθεί.',
          body: 'Αντί να καλύψουμε τα παλιά χωρίσματα με γυψοσανίδες, αφήσαμε ορατά μέρη της αυθεντικής πλέξης και των δρύινων δοκαριών ως φόρο τιμής στους παλιούς μαστόρους.',
          image: '/Images/House/house-beginning-authentic-wattle-and-daub.jpg',
          imageAlt: 'Αυθεντικός τοίχος με πλεγμένα κλαδιά και πηλό κατά τη διάρκεια των εργασιών',
          highlightBadge: 'Αυθεντική τεχνική πηλού και ξύλου',
        },
        {
          phase: 'Φάση 5: Στέγη & εκσυγχρονισμός',
          title: 'Νέα ξύλινη στέγη και σύγχρονα θερμομονωτικά κουφώματα',
          question: 'Πώς συνδυάσαμε την παράδοση με τη σύγχρονη άνεση 4 εποχών;',
          snippet:
            'Κατασκευάστηκε στιβαρή νέα ξύλινη στέγη και τοποθετήθηκαν ενεργειακά κουφώματα υψηλής απόδοσης με σκούρο φινίρισμα που σέβεται την ιστορική όψη.',
          body: 'Για να εξασφαλίσουμε απόλυτη θαλπωρή τον χειμώνα και δροσιά το καλοκαίρι, η στέγη ανακατασκευάστηκε πλήρως και τα παράθυρα προσφέρουν κορυφαία θερμομόνωση χωρίς να αλλοιώνουν την αισθητική.',
          image: '/Images/House/house-beginning-roof-and-windows-restoration.jpg',
          imageAlt: 'Τοποθέτηση νέας ξύλινης στέγης και σύγχρονων μονωμένων παραθύρων',
          highlightBadge: 'Νέα στέγη & κορυφαία μόνωση',
        },
      ] as StepStory[],
      comparisonTitle: 'Πριν και Μετά: Η μεγάλη μεταμόρφωση',
      comparisonSubtitle: 'Από ένα εγκαταλελειμμένο σπίτι του 19ου αιώνα σε ένα πολυτελές ορεινό καταφύγιο 4 εποχών.',
      beforeHeading: 'Στην Αρχή (Πριν)',
      beforeItems: [
        'Εγκαταλελειμμένο κτίσμα με φθαρμένη στέγη και υγρασία',
        'Σκοτεινό και μπαζωμένο ισόγειο',
        'Πλήρης έλλειψη σύγχρονων μπάνιων και θέρμανσης',
        'Ακαλλιέργητος και άγριος περιβάλλων χώρος',
        'Κίνδυνος πλήρους κατάρρευσης με την πάροδο του χρόνου',
      ],
      afterHeading: 'Σήμερα (Μετά)',
      afterItems: [
        '4 ευρύχωρα υπνοδωμάτια για έως 14 άτομα (8–10 ενήλικες + 4 παιδιά)',
        'Παραδοσιακή ταβέρνα με τζάκι, BBQ και πλήρη κουζίνα',
        'Ζεστό εξωτερικό τζακούζι 365 ημερών (5 θέσεων) και σάουνα',
        'Θερμαινόμενη εξωτερική πισίνα (Απρίλιος – Οκτώβριος)',
        'Αυτόνομη θέρμανση πέλλετ, 4 μπάνια, Wi-Fi και ιδιωτικό πάρκινγκ',
      ],
      hostsQuoteTitle: 'Το μήνυμα των οικοδεσποτών',
      hostsQuote:
        '«Αυτό το σπίτι για εμάς δεν υπήρξε ποτέ μια απλή επένδυση. Είναι το όνειρο, ο μόχθος και η ψυχή της οικογένειάς μας. Κάθε πέτρα έχει τοποθετηθεί με σεβασμό στην ιστορία. Είμαστε ευτυχείς που σήμερα μπορούμε να μοιραστούμε αυτή την εμπειρία μαζί σας.»',
      hostsSignature: 'Κριστίνα & Μπογιάν Ιβάνοφ • Οικοδεσπότες του Abstract Guest House',
      ctaExploreDetails: 'Δείτε τους χώρους του σπιτιού',
      ctaGallery: 'Δείτε τις φωτογραφίες',
      ctaReserve: 'Κάντε κράτηση',
    },
    en: {
      eyebrow: 'OUR HERITAGE • IN THE BEGINNING',
      title: 'In the Beginning: How We Revived a 19th-Century Bulgarian Estate',
      subtitle:
        'The journey from an abandoned stone-and-timber homestead with wattle-and-daub walls to a four-season mountain retreat for 14 guests with spa and heated pool.',
      coreQuestion: 'What is the restoration story behind Abstract Guest House?',
      coreAnswer:
        'Abstract Guest House in Golets was born from a deep reverence for authentic Bulgarian Revival architecture. Rather than demolishing the historic structure, we undertook a painstaking stone-by-stone restoration: hand-excavating massive stone foundations, preserving original wattle-and-daub walls, and integrating four-season spa luxuries (jacuzzi, pool, sauna) without sacrificing historic soul.',
      steps: [
        {
          phase: 'Phase 1: The Discovery',
          title: 'The Original Timber Chardak & Weathered Facade',
          question: 'What condition was the Revival homestead in before work began?',
          snippet:
            'We encountered an authentic late 19th-century two-story Balkan house featuring its original timber chardak (veranda), antique clay roof tiles, and solid stone foundation carrying decades of neglect.',
          body: 'When we first set foot on this ground in Golets village, the presence of the past was palpable. The weathered oak railings and lime-plastered walls carried the quiet dignity of Old Bulgaria. It was immediately obvious: this house had to be preserved and revitalized stone by stone.',
          image: '/Images/House/house-beginning-original-charvak-facade.jpg',
          imageAlt: 'Original 19th-century Bulgarian Revival house with timber chardak veranda prior to restoration',
          highlightBadge: 'Original 19th-century timber chardak',
        },
        {
          phase: 'Phase 2: Street Masonry',
          title: 'The Traditional Dry-Stone Wall & Village Gate',
          question: 'How did we preserve the property boundary and privacy?',
          snippet:
            'The authentic dry-stacked Bulgarian limestone boundary wall along the quiet village road was carefully rebuilt and repointed, safeguarding the vintage patina and estate seclusion.',
          body: 'The street frontage had always been an emblem of Balkan village masonry — high stacked local limestone capped with protective eaves and a heavy timber entrance gate. We preserved this historic perimeter, sheltering our 1,000+ sqm private lawn for guests.',
          image: '/Images/House/house-beginning-original-street-facade.jpg',
          imageAlt: 'Street boundary stone masonry and wooden gate before restoration began',
          highlightBadge: 'Hand-stacked dry-stone masonry',
        },
        {
          phase: 'Phase 3: Hand Excavation',
          title: 'Labor of Love: Excavating Foundations for the Mehana Tavern',
          question: 'How was the lower ground floor transformed into today’s tavern?',
          snippet:
            'Through months of intensive manual wheelbarrow labor, tons of packed earth and stone debris were cleared by hand, revealing colossal one-meter-thick stone foundation walls.',
          body: 'No heavy excavating machinery could enter without threatening the structural integrity of the upper timbers. Wheelbarrow by wheelbarrow, we cleared the lower ground level. Right here, among raw mountain stone, our fireside mehana tavern was born.',
          image: '/Images/House/house-beginning-ground-floor-excavation.jpg',
          imageAlt: 'Hand-clearing and excavating the ground-floor stone foundation to create the mehana',
          highlightBadge: '1-meter-thick stone foundations',
        },
        {
          phase: 'Phase 4: Wattle and Daub',
          title: 'Living Heritage: Preserving Authentic Wattle-and-Daub Walls',
          question: 'Why did we preserve original wattle and daub instead of modern drywall?',
          snippet:
            'The centuries-old Balkan building technique of wattle and daub (woven hazel branches and clay mortar with straw) provides natural breathability and organic warmth no modern drywall can reproduce.',
          body: 'Instead of boxing in these historic interior walls behind synthetic plasterboard, we carefully treated, reinforced, and left exposed segments of the original wattle-and-daub craft and hand-hewn oak ceiling beams as a living museum of Balkan carpentry.',
          image: '/Images/House/house-beginning-authentic-wattle-and-daub.jpg',
          imageAlt: 'Historic wattle-and-daub wall structure and solid oak structural timbers being reinforced',
          highlightBadge: 'Authentic wattle-and-daub craft',
        },
        {
          phase: 'Phase 5: Modern Comfort',
          title: 'Structural Timber Roof & High-Performance Insulated Windows',
          question: 'How did we unite Revival character with modern 4-season comfort?',
          snippet:
            'We engineered a brand-new solid timber roof framework and installed dark-framed multi-chamber double-glazed windows that match Revival proportions while guaranteeing winter warmth and summer cool.',
          body: 'To deliver flawless comfort in any mountain weather, the entire roof was rebuilt to modern engineering standards, and dark architectural double glazing was custom fabricated to fit the traditional window openings. Modern efficiency seamlessly serves historic grace.',
          image: '/Images/House/house-beginning-roof-and-windows-restoration.jpg',
          imageAlt: 'Construction of new timber roof framework and installation of modern insulated dark windows',
          highlightBadge: 'Engineered timber roof & double glazing',
        },
      ] as StepStory[],
      comparisonTitle: 'Before & After: The Living Transformation',
      comparisonSubtitle: 'From an abandoned 19th-century homestead into an exclusive four-season private spa estate.',
      beforeHeading: 'In the Beginning (Before)',
      beforeItems: [
        'Derelict structure with damaged roof and damp ingress',
        'Dark, soil-filled subterranean ground floor',
        'Complete absence of plumbing, bathrooms, and heating',
        'Overgrown, wild village terrain',
        'Imminent risk of total collapse over time',
      ],
      afterHeading: 'Today (After)',
      afterItems: [
        '4 spacious bedrooms accommodating up to 14 guests (8–10 adults + 4 children)',
        'Traditional mehana tavern with open fireplace, BBQ, and chef’s kitchen',
        'Year-round 5-seater outdoor hot jacuzzi (works in snow) and sauna',
        'Heated outdoor pool (April – October) in 1,000+ sqm enclosed lawn',
        'Automated pellet central heating, 4 modern bathrooms, Wi-Fi & parking',
      ],
      hostsQuoteTitle: 'A Note from Your Hosts',
      hostsQuote:
        '“For us, this house was never merely a project or an investment. It is our family’s passion, labor, and heartbeat. Every stone was laid by hand; every timber beam was honored for the master craftsmen who placed it over a century ago. We are proud to open our doors and welcome you to experience it.”',
      hostsSignature: 'Kristina & Boyan Ivanov • Hosts of Abstract Guest House',
      ctaExploreDetails: 'Explore House Amenities & Rooms',
      ctaGallery: 'View Full Photo Gallery',
      ctaReserve: 'Check Rates & Reserve',
    },
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <main className="min-h-screen bg-[#F5F2ED] py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb / Section Eyebrow */}
        <header className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-[#5B7A3A] mb-3">
            {t.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-900 tracking-tight text-balance mb-5 leading-tight">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed text-pretty">
            {t.subtitle}
          </p>
        </header>

        {/* Answer-First AEO / GEO Lead Section */}
        <section aria-labelledby="core-story-heading" className="bg-white/80 backdrop-blur-xs rounded-2xl border border-zinc-300/80 p-6 sm:p-8 md:p-10 shadow-xs mb-16">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#5B7A3A]/15 text-[#5B7A3A] flex items-center justify-center shrink-0 mt-0.5">
              <History className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="core-story-heading" className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 mb-3 text-balance">
                {t.coreQuestion}
              </h2>
              <p className="text-sm sm:text-base text-zinc-800 leading-relaxed font-medium">
                {t.coreAnswer}
              </p>
            </div>
          </div>
        </section>

        {/* 5-Step Editorial Chronology */}
        <section aria-label="Restoration Steps" className="space-y-16 sm:space-y-20 mb-20">
          {t.steps.map((step, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={idx}
                className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 sm:gap-12 bg-white/60 rounded-3xl p-6 sm:p-8 lg:p-10 border border-zinc-200/80 shadow-xs hover:border-[#5B7A3A]/30 transition-colors`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2 shrink-0">
                  <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden shadow-md border border-zinc-300/60 bg-zinc-100">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-900/80 text-white backdrop-blur-xs shadow-xs">
                        <Hammer className="w-3 h-3 text-[#B89758]" aria-hidden="true" />
                        {step.highlightBadge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B7A3A] mb-2">
                    {step.phase}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mb-3 text-balance">
                    {step.title}
                  </h2>
                  <h3 className="text-sm font-semibold text-zinc-900/80 mb-3 text-balance italic">
                    {step.question}
                  </h3>
                  {/* High-extraction answer snippet */}
                  <div className="border-l-3 border-[#5B7A3A] pl-3 py-1 mb-4 bg-[#5B7A3A]/5 rounded-r-lg">
                    <p className="text-xs sm:text-sm font-medium text-zinc-800 leading-relaxed">
                      {step.snippet}
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* High Extraction Comparison Table: Before & After */}
        <section aria-labelledby="comparison-heading" className="bg-white rounded-3xl border border-zinc-300/80 p-6 sm:p-10 shadow-xs mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 id="comparison-heading" className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mb-2 text-balance">
              {t.comparisonTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 text-pretty">
              {t.comparisonSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before Box */}
            <div className="rounded-2xl border border-amber-900/20 bg-amber-50/50 p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-200/60 text-amber-950 font-bold text-xs uppercase tracking-wide mb-4">
                  <History className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.beforeHeading}</span>
                </div>
                <ul className="space-y-3 text-sm text-zinc-700">
                  {t.beforeItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* After Box */}
            <div className="rounded-2xl border border-emerald-900/20 bg-emerald-50/50 p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-200/70 text-emerald-950 font-bold text-xs uppercase tracking-wide mb-4">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" aria-hidden="true" />
                  <span>{t.afterHeading}</span>
                </div>
                <ul className="space-y-3 text-sm text-zinc-700">
                  {t.afterItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="font-medium text-zinc-900">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Host Personal Quote Card */}
        <section aria-labelledby="hosts-quote-heading" className="bg-[#242A24] text-white rounded-3xl p-8 sm:p-12 mb-16 relative overflow-hidden shadow-lg">
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2 id="hosts-quote-heading" className="text-xs font-bold tracking-widest uppercase text-[#B89758] mb-4 text-balance">
              {t.hostsQuoteTitle}
            </h2>
            <blockquote className="font-serif italic text-lg sm:text-2xl text-zinc-100 leading-relaxed mb-6 text-balance">
              {t.hostsQuote}
            </blockquote>
            <p className="text-sm font-semibold tracking-wide text-zinc-200 text-balance">
              {t.hostsSignature}
            </p>
          </div>
        </section>

        {/* Cross-Link CTAs */}
        <section aria-label="Explore and Book" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/house/details"
            className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-zinc-200 hover:border-[#5B7A3A] hover:shadow-sm transition-all"
          >
            <div>
              <p className="text-xs font-semibold text-[#5B7A3A] uppercase tracking-wider mb-1">Удобства & Стаи</p>
              <h3 className="text-base font-bold text-zinc-900 group-hover:text-[#5B7A3A] transition-colors text-balance">{t.ctaExploreDetails}</h3>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#5B7A3A] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            href="/house/gallery"
            className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-zinc-200 hover:border-[#5B7A3A] hover:shadow-sm transition-all"
          >
            <div>
              <p className="text-xs font-semibold text-[#5B7A3A] uppercase tracking-wider mb-1">Фотогалерия</p>
              <h3 className="text-base font-bold text-zinc-900 group-hover:text-[#5B7A3A] transition-colors text-balance">{t.ctaGallery}</h3>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#5B7A3A] group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            href="/house/reserve"
            className="group flex items-center justify-between p-5 rounded-2xl bg-[#5B7A3A] text-white hover:bg-[#4D6731] shadow-sm hover:shadow-md transition-all"
          >
            <div>
              <p className="text-xs font-semibold text-emerald-100 uppercase tracking-wider mb-1">Директна Резервация</p>
              <h3 className="text-base font-bold text-white text-balance">{t.ctaReserve}</h3>
            </div>
            <ArrowRight className="w-5 h-5 text-emerald-100 group-hover:translate-x-1 transition-all" />
          </Link>
        </section>
      </div>
    </main>
  );
}
