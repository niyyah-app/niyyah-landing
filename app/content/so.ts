import type { Copy } from './bs'

export const so: Copy = {
  meta: {
    title: 'Niyyah — Abka xalaal ah oo lagu helo lamaane guur',
    description:
      'Niyyah waa ab loogu talagalay Muslimiinta guur raadinaya. Wadahadalku ma furmo ilaa labada dhinac ay xiiseeyaan, maxram wuu ku jiri karaa wadahadalka, bulshadana waa la kormeeraa. Bilaash, sagaal luqad.',
    ogAlt: 'Niyyah: Guur, oo niyad lagu raadiyo.',
  },

  nav: {
    skip: 'U gudub nuxurka',
    label: 'Hagista weyn',
    home: 'Niyyah, bogga hore',
    links: [
      { href: '#mahrem', label: 'Maxram' },
      { href: '#kako', label: 'Sida u shaqeeyo' },
      { href: '#sigurnost', label: 'Badbaado' },
      { href: '#preporuke', label: 'Waayo-aragnimo' },
      { href: '#pitanja', label: 'Su’aalo' },
    ],
    language: 'Luqad',
    menu: 'Liiska',
    close: 'Xir liiska',
  },

  cta: {
    download: 'Hel Niyyah',
    waitlist: 'I ogeysii marka Niyyah furmo',
    waitlistShort: 'I ogeysii',
    emailLabel: 'Cinwaankaaga iimaylka',
    emailPlaceholder: 'magac@tusaale.com',
    sending: 'Waa la dirayaa',
    success: 'Mahadsanid. Waan kuu soo qorayaa isla marka Niyyah furmo, in shaa Allaah.',
    invalid: 'Qor cinwaan iimayl sax ah, tusaale magac@tusaale.com.',
    error: 'Ma guulaysan. Hubi xidhiidhkaaga oo isku day mar kale.',
    tooMany: 'Isku dayo aad u badan. Mar kale isku day dhowr daqiiqo kadib.',
    notConnected: 'Liiska sugitaanka weli ma furmin. Dib u soo noqo dhawaan.',
    privacy: 'Cinwaankaaga waxaan u isticmaalnaa oo kaliya inaan kuu sheegno marka Niyyah furmo iyo in hadiyad soo dhaweyn ah ay ku sugto. Ma iibinno, cidna uma siinno xayaysiis.',
    soon: 'Dhawaan App Store iyo Google Play',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    getOn: 'Ka hel',
    availableOn: 'Waa laga helayaa',
    eyebrow: 'AB XALAAL AH OO GUUR LOOGU TALAGALAY',
    waiting: '{count} qof ayaa durba sugaya Niyyah',
  },

  hero: {
    members: 'xubnood ee bulshada Niyyah',
    countdown: 'Niyyah waxay timaadaa',
    countdownUnits: ['maalmood', 'saacadood', 'daqiiqo', 'ilbiriqsi'],
    title: 'Guur, oo niyad lagu raadiyo.',
    lead:
      'Niyyah waa ab loogu talagalay Muslimiinta si dhab ah lamaane guur raadinaya. Wadahadalku ma furmo ilaa labada dhinac ay xiiseeyaan; jeclaysi waxaad la diri kartaa hal fariin oo gaaban. Maxram wuu ku jiri karaa wadahadalka, xadduudkana abka ayaa ilaaliya, adiga maaha.',
    secondary: 'Sida maxramku u shaqeeyo',
    micro: 'Bilaash. Abka waa sagaal luqad.',
    imageAlt: 'Kaadh profile ah Niyyah: salaadda, madhabta, qorshaha guurka iyo boqolkiiba isku-ekaanshaha.',
  },

  mockProfile: {
    name: 'Amina, 27',
    place: 'Sarajevo · 4 km',
    verified: 'La xaqiijiyay',
    match: 'isku-ekaansho',
    rows: [
      { k: 'Diin', v: 'Waan camal falaa' },
      { k: 'Salaad', v: 'Joogto ah' },
      { k: 'Madhab', v: 'Xanafi' },
      { k: 'Guur', v: 'Sanad gudahood' },
    ],
    prompt: 'Iimaanka guurka macneheedu waa…',
    promptAnswer: 'inaan is xusuusinno waxa muhiimka ah, xataa marka ay adagtahay.',
    pass: 'Ka gudub',
    like: 'Waan jeclaaday',
  },

  problem: {
    title: 'Abyada shukaansiga guur looguma talagalin.',
    body: [
      'Waxaa loo sameeyay inaad sii wareejiso. Kaadho aan dhammaad lahayn, dad aan niyad cad lahayn, iyo wadahadallo aadan waalidkaaga tusi karin.',
      'Dhinaca kale, is-barashada qaraabada waa gaabis, goobtu waa cidhiidhi, cadaadiskuna waa culus. Labadaas adduun dhexdood waxba naguma jirin.',
    ],
    pains: [
      'Ma garanayso yaa dhab ah iyo yaa oo kaliya u yimid inuu eego.',
      'Walaalaha gabdhaha waxay ka cabsadaan dhibaataynta, profile been ah, iyo inay kaligood la tacaalaan.',
      'Abyada la turjumay ma fahmaan luqadeena, madhabteena, caadadeena, iyo qurbo-joogna.',
    ],
    eyebrow: 'SIDA U SHAQEEYO',
    painsLabel: 'Ma u ekaataa wax aad taqaan?',
    painIcons: ['eye', 'people', 'doc'],
    quote:
      'Abyada kale guushooda waxay ku cabbiraan waqtiga aad ku dhex qaadato. Annaga waxaan ku cabbirnaa nikaax oo ka dib aadan nagu baahnayn.',
  },

  pillars: {
    title: 'Guur loo dhisay, laga bilaabo shaashadda koowaad.',
    items: [
      {
        word: 'Niyad',
        title: 'Niyad ugu horrayn',
        body: 'Profile kasta wuxuu sheegayaa waxa qofku raadinayo iyo goorta. Waqtiga guurka, carruurta, u guurista: waad ogtahay ka hor fariinta koowaad.',
      },
      {
        word: 'Qoys',
        title: 'Qoyska la jira, keligaa maaha',
        body: 'Walaashu waxay ku casuumi kartaa aabbaheed, walaalkeed ama waaliyadeed inay ka qayb qaataan wadahadalladeeda. Waxba lagama qariyo kuwa raygooda muhiim ah.',
      },
      {
        word: 'Xadduud',
        title: 'Xalaal naqshadda laftiisa',
        body: 'Kaliya jinsiga ka duwan. Wadahadal kaliya marka labada dhinac xiiseeyaan, hal fariin gaaban oo jeclaysi la socota. Bulsho oo kormeerayaal eegaan. Xadduudka abka ayaa ilaaliya, adigu ma ilaalin.',
      },
    ],
  },

  mahrem: {
    kicker: 'Albaabka maxramka',
    title: 'Waxba lagama qariyo kuwa raygooda muhiim ah.',
    body:
      'Shid „Maxram u baahan“ oo ku casuun ilaa saddex qof oo aad ku kalsoontahay: aabbahaa, walaalkaa, adeerkaa ama abtigaa, waaliyadaada. Waxay ku arkaan wadahadalladaada albaabka maxramka. Waxay wax qoraan oo keliya oggolaanshahaaga ama kan qofka aad la hadlayso, mana u isticmaalaan abka is-barasho. Kaliya way joogaan, sida ay joogi lahaayeen hadday fool-ka-fool ahaan lahaayeen.',
    steps: [
      { title: 'Shid „Maxram u baahan“', body: 'Hal badhan dejimaha ku jira.' },
      { title: 'Casuun ilaa saddex maxram', body: 'Casuumaddu waxay ku timaadaa iimayl, maxramkuna wuu ku aqbalaa abka.' },
      {
        title: 'Iyagu way akhriyaan, adigu waad hadashaa',
        body: 'Maxramku wuu arkaa wadahadallada iyo isku-ekaanshooyinka. Wuxuu wax qoraa oo keliya oggolaanshahaaga ama kan qofka aad la hadlayso, cidna isma barto.',
      },
    ],
    who: [
      { label: 'Iyada', body: 'Keligaa ma tihid. Qoysku wuu joogaa, laakiin garabkaaga kuma taagan.' },
      { label: 'Qoyska', body: 'Waad ogtihiin cidda ay la hadlayso iyo sida ay la hadlayso. Qarsoodi ma jiro.' },
      { label: 'Isaga', body: 'Calaamad cad in ay dhab tahay iyo in qoysku ka qayb qaadanayo.' },
    ],
    parentsTitle: 'Waalidiin, kani waa idinka.',
    parentsBody:
      'Waan ognahay in „ab shukaansi“ aan u ekayn wax u qalma gabadhiinna ama walaashiinna. Niyyah dhexdeeda waad ka qayb qaadan kartaan wadahadalladeeda oo waad arki kartaan cidda ay la qoraysa iyo sida, idinkoo aanad waxba qorin. Wadahadal ma furmo ilaa labada dhinac ay xiiso muujiyaan, waxaas oo dhanna waa bilaash.',
    share: 'U dir bogggan',
    shareDone: 'Xidhiidhka waa la koobiyeeyay',
    shareText: 'Niyyah: abka guurka oo qoysku ku jiri karo wadahadalka.',
    imageAlt: 'Albaabka maxramka: aabbe akhrinaya wadahadalka gabadhiisa, isagoon qori karin.',
  },

  mockPortal: {
    title: 'Albaabka maxramka',
    readOnly: 'Akhris kaliya',
    watching: 'Waxaad la socotaa: Amina',
    with: 'Wadahadal la: Emir, 30',
    messages: [
      { from: 'him', text: 'Assalaamu calaykum. Mahadsanid inaad wadahadalka furtay.' },
      { from: 'her', text: 'Wa calaykum salaam. Waxaad qortay inaad jeclaan lahayd in qoysaska goor hore is barteen?' },
      { from: 'him', text: 'Haa. Waalidkay waxay jeclaan lahaayeen inay kuwaada la kulmaan ka hor wax walba oo dhab ah.' },
    ],
    locked: 'Albaabka laga qori karo maaha',
  },

  how: {
    kicker: 'Sida u shaqeeyo',
    title: 'Profile ilaa wadahadal, afar tallaabo.',
    steps: [
      { title: 'Samee profile niyad leh', body: 'Diin, salaad, qorshaha guurka iyo erayadaada adiga.' },
      {
        title: 'Baadigoob',
        body: 'Dad qiyamkaaga wadaaga, oo boqolkiiba isku-ekaansho leh. Kaadho ama khariidad, oo shaandho da’, magaalo iyo diin leh.',
      },
      {
        title: 'Xiiso labada dhinac ah ayaa wadahadalka furta',
        body: 'Ilaa labadiinna is-jeclaataan, wadahadalku wuu xidhan yahay; jeclaysi waxaad la diri kartaa hal fariin oo gaaban. Iyo su’aalo wadahadalka ka hor.',
      },
      { title: 'Qoysku waa kula jiraa', body: 'Maxram wadahadalka ku jira, mar kasta oo aad doonto.' },
    ],
  },

  questions: {
    kicker: 'Su’aalo wadahadalka ka hor',
    title: 'Weydii waxa muhiimka ah, ka hor fariinta koowaad.',
    body:
      'Dhig ilaa saddex su’aal. Isku-ekaanshaha ka dib, dhinaca kale ayaa marka hore ka jawaabaya, adiguna waad akhrisataa oo waad go’aamisaa in wadahadalku furmo iyo in kale. Ma loo baahnaan saddex toddobaad fariin isdhaafsi oo ka dib la ogaado inaan la isku raacin arrinta aasaasiga ah.',
    flow: ['Su’aalaha adigu waad dhigtaa', 'Dhinaca kale wuu ka jawaabaa', 'Adigu waad go’aamisaa'],
    topics: ['Salaad', 'Xijaab', 'U guuris', 'Carruur'],
    topicsLabel: 'Inta badan waa la weydiiyaa',
    imageAlt: 'Su’aalo wadahadalka ka hor: saddex jawaab iyo go’aan in wadahadalku furmo.',
  },

  mockQuestions: {
    title: 'Emir waa ka jawaabay su’aalahaaga',
    qa: [
      { q: 'Salaadda joogto ahaan ma tukataa?', a: 'Haa, shantii. Subax ayaa ii adag, laakiin waan dadaalaa.' },
      { q: 'Nikaaxa ka dib xaggee naftaada arkaysaa?', a: 'Sarajevo, laakiin waan ka hadli karaa u guuris.' },
      { q: 'Qoysku go’aankaaga intee le’eg ayuu ka muhiim yahay?', a: 'Aad. Waxaan jeclaan lahaa in qoysaska goor hore is bartaan.' },
    ],
    no: 'Ma jeclaan',
    yes: 'Waan jeclaaday',
  },

  profile: {
    kicker: 'Profile',
    title: 'Baro sida uu u fikiro, ma aha oo kaliya sida uu u eg yahay.',
    lead:
      'Sawirrada iyo sharraxaadda ka sokow, profile wuxuu qaadaa waxyaalaha laga hadlo nikaaxa ka hor. Malo yar, waqti yar oo lumay, oo dhaqso loo gaadho „haa“ ama „maya“.',
    fields: [
      { k: 'Xidhiidhka diinta', v: ['Waan camal falaa', 'Waan dadaalaa', 'Hadda camal ma falayo'] },
      { k: 'Salaad', v: ['Joogto ah', 'Mararka qaar', 'Dhif ah'] },
      { k: 'Madhab', v: ['Xanafi', 'Shaafici', 'Maaliki', 'Xanbali', 'Muhiim maaha'] },
      { k: 'Xijaab', v: ['Waan xidhaa', 'Ma xidho', 'Waan damacsanahay'] },
      { k: 'Waqtiga guurka', v: ['Isla markiiba', 'Sanad gudahood', 'Sanad ilaa laba', 'Degdeg ma leh'] },
      { k: 'U guuris', v: ['Diyaar', 'Suurtogal maaha', 'Diyaar u hadal'] },
      { k: 'Carruur', v: ['Waan doonayaa', 'Ma doonayo', 'Horey u leeyahay', 'Hubaal ma ahi'] },
    ],
    more: 'Iyo weliba: sigaar, waxbarasho, shaqo, afka hooyo, dherer iyo waxyaalaha la jecel.',
    promptsTitle: 'Erayadaada',
    prompts: ['Iimaanka guurka macneheedu waa…', 'Maxaad lamaane ka raadinaysaa?', 'Sidee ku dhammaystaa todobaad-dhammaadka?'],
    situationsTitle: 'Xaalado',
    situationsBody:
      'Ka jawaab xaalado dhab ah toddoba qaybood. Dadka kale waxay arkaan sida aad u fikirto, ma aha oo kaliya sida aad u eg tahay.',
    situations: ['Guur', 'Isgaadhsiin', 'Khilaaf xalid', 'Qoys', 'Diin', 'Lacag', 'Waalidnimo'],
    matchTitle: 'Boqolkiiba isku-ekaansho',
    matchBody: 'Kaadh kasta: waxyaalo la wadaago, xidhiidhka diinta iyo niyadda.',
    imageAlt: 'Faahfaahinta profile Niyyah: diin, qorshaha guurka iyo jawaabaha xaaladaha.',
  },

  mockDetails: {
    title: 'Ku saabsan Emir',
    rows: [
      { k: 'Guur', v: 'Sanad gudahood' },
      { k: 'U guuris', v: 'Diyaar u hadal' },
      { k: 'Carruur', v: 'Waan doonayaa' },
      { k: 'Shaqo', v: 'Injineer' },
    ],
    situation: 'Xaalad · Khilaaf xalid',
    question: 'Qoyska waad ku murantay. Maxaad marka hore samaynaysaa?',
    answer: 'Waan sugaa ilaa labadeenna aan degno, kadibna waxaan weydiiyaa sida ay arrinta u aragto. Markaas kaliya ayaan tayda sheegaa.',
  },

  safety: {
    kicker: 'Badbaado iyo asturnaan',
    title: 'Asturnaantaada badeeco maaha.',
    lead: 'Marnaba ma iibinno xogtaada. Badbaadada waxaa lagu dhisay abka gudihiisa, lagumana darin sidii ikhtiyaar ah.',
    items: [
      {
        icon: 'pin',
        title: 'Goobta saxda ah marnaba',
        body: 'Khariidaddu waxay tusaysaa kaliya aag qiyaas ah, taasna oo kaliya inta aad shidaysid. Markii aad damiso, khariidadda waad ka libdhaysaa.',
      },
      {
        icon: 'photo',
        title: 'Hubinta sawirrada',
        body: 'Sawirada aan caddayn iyo kuwa aadka u yar lama aqbalo, xogta ku qarsoon sawirka, sida goobta GPS, nidaamka ayaa tirtira. Selfie-ga xaqiijintaada si toos ah ayaa loo barbar dhigaa sawiradaada, wixii aan caddayna qof ka mid ah kooxdayada ayaa eega.',
      },
      {
        icon: 'badge',
        title: 'Calaamadda La xaqiijiyay',
        body: 'Hubin gaaban in adigu tahay qofka sawirrada ku jira. Nambarka telefoonka ama iimaylka waad xaqiijisaa ka hor intaadan gelin Baadigoob.',
      },
      {
        icon: 'people',
        title: 'Kormeerayaal dhab ah',
        body: 'Cabashooyinka waxaa akhriya koox kormeer gaar ah oo profile joojin iyo mamnuucid karta.',
      },
      {
        icon: 'block',
        title: 'Xannibaadda labada dhinac ayay shaqaysaa',
        body: 'Haddii aad qof xannibto, abka dhexdiisa midkiinna kale waad ka libdhaysaan.',
      },
      {
        icon: 'pause',
        title: 'Jooji Baadigoob',
        body: 'Qari profile-kaaga adigoon tirtirin. Isku-ekaanshooyinka iyo wadahadallada way sii jiraan.',
      },
      {
        icon: 'finger',
        title: 'Fur farta ama wajiga',
        body: 'Raadka fartaada marnaba kama baxo qalabkaaga.',
      },
    ],
    ayahRef: 'Al-Qiyaamah 75:4',
    ayahNote:
      'Shaashadda furitaanka waxaa ku qoran aayad ka mid ah suuratul Qiyaamah (75:3–4), oo ku saabsan Allah oo awoodo inuu dib u habeeyo xataa caarada faraha.',
  },

  community: {
    kicker: 'Bulsho',
    title: 'Meel lagu barto guurka ka hor guurka.',
    lead:
      'Waad weydiisataa, waxbarasho ka akhrisataa waayo-aragnimada dadka, dadka kalena waad ka barata. Qoraal kasta waxaa eegaya kormeere ka hor inta uusan muuqan, mana jiro faallo oo qofna aan doonayn in magaciisa ka hooseeyo.',
    items: [
      { title: 'Weydii walaalaha, Weydii walaalaha gabdhaha', body: 'Goobo kala duwan oo kaliya hal jinsi arko.' },
      {
        title: 'Magac la’aan, marka loo baahdo',
        body: 'Su’aalo qaar magacaaga lama weydiiyo si fudud. Qor sida „Walaal gabadh magac la’aan“ ama „Walaal magac la’aan“.',
      },
      { title: 'Su’aasha maanta', body: 'Maalin kasta hal su’aal oo ku saabsan guurka iyo qiyamka, shaashadda hore.' },
      {
        title: 'Sheekooyin aan faallo dadweyne lahayn',
        body: '24 saac ama hal eegis. Bulshada oo dhan ama kaliya isku-ekaanshooyinka.',
      },
    ],
    reactionsLabel: 'Jawaabo abaalmariya waxtarka, ma aha isla-weynida',
    reactions: ['Waxtar leh', 'Macno leh', 'Dhiirrigelin', 'La fiirsaday'],
    imageAlt: 'Bulshada Niyyah: su’aal magac la’aan oo goobta Weydii walaalaha gabdhaha.',
  },

  mockPost: {
    space: 'Weydii walaalaha gabdhaha',
    author: 'Walaal gabadh magac la’aan',
    category: 'Guur',
    text: 'Sidee ugu sheegteen waalidkiinna inaad lamaane ka raadinaysaan ab? Sidee ka falceliyeen?',
    reviewed: 'Kormeere ayaa eegay',
  },

  languages: {
    title: 'Boggan luqaddaada, abka sagaal luqad.',
    lead:
      'Boggan waxaad ku akhrisanaysaa Soomaali. Abka laftiisa, iimaylada iyo ogeysiisyada waxay ku yaalaan sagaal luqad: Bosniyaan, Ingiriis, Jarmal, Turki, Carabi, Indoneesiyaan, Urdu, Malay iyo Faransiis. Carabi iyo Urdu waxay socdaan midig ilaa bidix. Haddii aad joogto Muqdisho, Hargeysa, Sarajevo ama Minneapolis.',
  },


  pricing: {
    kicker: 'Bilaash iyo qadaadiic',
    title: 'Waxa ku ilaaliya waa bilaash.',
    lead: 'Maxram, su’aalaha wadahadalka ka hor, chat-ka xidhan iyo kormeerka waxay u furan yihiin qof walba. Badbaadada lacag kama qaadno. Qadaadiicdu waxay kaliya dedejiyaan — mana jirto rukummo.',
    freeTitle: 'Bilaash, qof walba',
    free: [
      'Profile iyo 30 profile maalintii Baadigoob',
      '20 jeclaysi maalintii',
      'Arag cidda ku jeclaatay: 1 qof maalintii',
      'Akhrinta dhammaan fariimaha laguu soo diro',
      'Isku-ekaanshooyin iyo wadahadal aan xadidnayn oo iyaga la leh',
      'Maxram wadahadalka ku jira',
      'Su’aalo wadahadalka ka hor',
      'Bulsho, sheekooyin iyo Su’aasha maanta',
      'Qadaadiic bilaash ah maalin kasta',
    ],
    premiumTitle: 'Qadaadiic, marka aad wax dheeraad doonto',
    premium: [
      'Arag dhammaan inta ku jeclaatay',
      'Super jeclaysi: jeclaysigaaga oo ugu sarreeya, magacaaga iyo sawirkaaga',
      'Fariimo toos ah (jeclaysi fariin wata)',
      'Jeclaysi iyo profile dheeraad ah maanta',
      'Soo celi profile aad ka boodday',
      'Ka jawaab sheekooyinka bulshada',
      'Boost: profile-kaaga ugu horreeya Baadigoob',
    ],
    extra:
      'Qadaadiicda sidoo kale bilaash ayaad ku heshaa: maalin kasta, toddoba maalmood oo isku xiga, markaad dhammaystirto profile-kaaga iyo markaad saaxiibo casuunto. Waxaad iibsataa kaliya haddii aad doonto, hal mar, App Store ama Google Play — rukummo iyo cusboonaysiin toos ah midna ma jiraan.',
  },


  about: {
    kicker: 'Nagu saabsan',
    quote:
      'Niyyah waxay u taagan tahay dadka lamaane guur raadinaya, ma aha madadaalo. Wax walba halkan waxaa lagu dhisay hal ujeeddo: profile oo wax dhab ah sheegaya, wadahadallo oo qoysku ku joogi karo, iyo xadduud oo adkaada iyadoo cidna aan ilaalin.',
    small:
      'Waxaan nahay koox yar oo bulshadeeda u dhisaysa, oo waxaan door bidnaa ab aamusan oo lagu kalsoonaan karo intii aan ahayn mid buuq iyo cidhiidhi leh.',
    made: 'Si taxaddar leh lagu sameeyay Bosnia iyo Herzegovina.',
  },

  faq: {
    title: 'Su’aalo inta badan nala weydiiyo',
    items: [
      {
        q: 'Niyyah sidee ku kala duwan tahay abyada kale ee shukaansiga?',
        a: 'Niyyah guur loo dhisay, wareejin maaha. Baadigoob wuxuu tusaa kaliya jinsiga ka duwan, wadahadalku wuxuu furmaa kaliya marka labadiinna is jeclaataan (ka hor intaas, hal fariin gaaban oo jeclaysi la socota oo kaliya, oo looga jawaabo kaliya jeclaysi celin), walaashuna waxay maxram ku darsan kartaa wadahadalladeeda. Profile wuxuu qaadaa waxa muhiim ah nikaaxa ka hor: salaadda, madhabta, qorshaha guurka, carruurta iyo u guurista.',
      },
      {
        q: 'Maxram waa maxay oo sidee u darsadaa?',
        a: 'Maxram waa xubin qoys ah oo lab ah oo guur la aan weligii bannaanayn, tusaale aabbe, walaal, adeer ama abti. Waaliyad sidoo kale waad casuumi kartaa. Dejimaha shid „Maxram u baahan“ oo casuun ilaa saddex qof. Casuumaddu waxay ku timaadaa iimayl, maxramkuna wuu ku aqbalaa abka. Albaabka maxramka wuxuu markaas arkaa wadahadalladaada iyo isku-ekaanshooyinkaada, wuxuuna wax qori karaa oo keliya oggolaanshahaaga ama kan qofka aad la hadlayso. Astaantan waxaa laga helaa profile-yada dumarka.',
      },
      {
        q: 'Niyyah ma xalaal baa?',
        a: 'Fatwo ma soo saarno oo ma sheegayno in hay’ad ansixisay. Waxa aan tusi karno waa xadduudka ku dhex dhisan abka: waxaad aragtaa kaliya jinsiga ka duwan, wadahadalku wuxuu furmaa kaliya marka labada dhinac xiiseeyaan (ka hor intaas, hal fariin gaaban oo jeclaysi la socota oo kaliya), maxramku wadahadallada wuu akhriyi karaa, kormeerayaalna bulshada way eegaan. Niyadda aad ku isticmaasho waa adiga iska leh. Haddii aad shakiyo, weydii imaam aad ku kalsoontahay.',
      },
      {
        q: 'Su’aalaha wadahadalka ka hor waa maxay?',
        a: 'Ikhtiyaar aad ku dhigto ilaa saddex su’aal oo adiga leh. Isku-ekaanshaha ka dib, dhinaca kale ayaa marka hore ka jawaabaya. Waad akhrisataa jawaabaha oo waad go’aamisaa: „Waan jeclaaday“ wadahadalka wuu furaa, „Ma jeclaan“ ma furo.',
      },
      {
        q: 'Yaa arki karo goobtayda?',
        a: 'Qofna ma arko goobtaada saxda ah. Khariidadda Baadigoob waxaad u muuqataa kaliya aag qiyaas ah, taasna oo kaliya haddii aad shidid. Markii aad damiso, khariidadda waad ka libdhaysaa. Xogta ku qarsoon sawirrada, sida goobta GPS, waxaa laga saaraa marka la soo geliyo.',
      },
      {
        q: 'Sidee ka ilaalisaan profile-yada beenta ah?',
        a: 'Calaamadda La xaqiijiyay waxay ka dhigan tahay in qofku ka gudbay hubinta wajiga: sawir toos ah oo isaga ah ayaa la barbardhigay sawirrada profile-kiisa. Cabashooyinka waxaa akhriya kormeerayaal dhab ah oo profile joojin ama mamnuucid kara, xannibaaddana labada dhinac ayay shaqaysaa. Akoon la mamnuucay si fudud ugama soo laaban karo iimayl cusub.',
      },
      {
        q: 'Yaa ka dambeeya Niyyah?',
        a: 'Niyyah waxaa maamula Puzzles IT OÜ, shirkad ka diiwaangashan Estonia (lambarka diiwaanka 16552842, Sepapaja tn 6, Tallinn). Iyadaa mas’uul ka ah xogtaada shakhsiga ah sida uu dhigayo sharciga Yurub ee ilaalinta xogta (GDPR). Su’aal kasta, nooga soo qor support@niyyahmarriage.com.',
      },
      {
        q: 'Xogtayda ma la wadaagtaan dad kale ama shirkadaha AI?',
        a: 'Xogta shakhsiga ah ma iibinno, xayeysiiyayaashana ma siinno. Waxaan isticmaalnaa oo kaliya adeegyada uusan abku shaqayn karin la’aantood, sida server-yada, ogeysiisyada, iibsashada, iimaylka iyo hubinta wajiga ee tooska ah, mid kastana wuxuu helaa oo kaliya waxa qaybtiisu u baahan tahay. Dhammaantood magacooda ayaa lagu sheegay siyaasadda asturnaanta. Midkoodna uma oggolaanno inuu xogtaada abka u isticmaalo tababarka moodeellada AI, qalabka AI ee kooxdu ku isticmaasho shaqadeedana arrintan waa ka damsan tahay.',
      },
      {
        q: 'Kooxda dhexdeeda yaa arki kara xogtayda?',
        a: 'Kaliya dadka shaqadoodu u baahan tahay, kormeerayaasha iyo taageerada, taasna kaliya inta ay u baahan yihiin si ay u ansixiyaan profile, u xalliyaan cabasho ama kuugu jawaabaan. Wadahadallada gaarka ah si caadi ah uma akhrinno: kormeeruhu wuxuu arkaa fariimaha marka laga cabtay ama hubinta tooska ahi calaamadisay. Akoonnada shaqaalaha waxaa lagu ilaaliyaa gelitaan laba-tallaabo ah.',
      },
      {
        q: 'Maxaa bilaash ah, maxaase qadaadiic lagu bixiyaa?',
        a: 'Wax walba oo ku ilaaliya waa bilaash: maxram, su’aalaha wadahadalka ka hor, chat-ka xidhan iyo kormeerka, iyo 30 profile iyo 20 jeclaysi maalintii, hal qof maalintii oo ka mid ah inta ku jeclaatay, akhrinta dhammaan fariimaha laguu soo diro iyo wadahadal aan xadidnayn oo isku-ekaanshooyinkaada. Qadaadiic waxaad ku arki kartaa dhammaan inta ku jeclaatay, waxaad ku diri kartaa super jeclaysi (jeclaysigaaga oo ugu sarreeya, la muujiyay, magacaaga iyo sawirkaaga) ama fariin toos ah (jeclaysi fariin wata oo qofka kale bilaash ku akhriyo), waxaad ku heli kartaa profile iyo jeclaysi dheeraad ah maalintaas, waxaadna uga jawaabi kartaa sheekooyinka. Wadahadalku wuxuu furmaa oo keliya marka aad labadiinuba is jeclaataan. Qadaadiic bilaash ah ayaad heshaa maalin kasta, waxaadna sidoo kale iibsan kartaa hal mar. Rukummo ma jirto, sidaas darteed ma jiro wax aad joojiso.',
      },
      {
        q: 'Profile-kayga ma qarin karaa muddo?',
        a: 'Haa. Jooji Baadigoob, profile-kaagana wuu ka libdhaa Baadigoob isagoon tirtirmin. Isku-ekaanshooyinka iyo wadahadallada way sii jiraan, profile-kana waad soo celisaa mar kasta oo aad doonto.',
      },
      {
        q: 'Abka luqaddee ku yaal?',
        a: 'Sagaal: Bosniyaan, Ingiriis, Jarmal, Turki, Carabi, Indoneesiyaan, Urdu, Malay iyo Faransiis. Qalabka Kirowaadiyaan iyo Seerbiyaan si iskeed ah waxay helaan Bosniyaan.',
      },
    ],
  },

  final: {
    title: 'Ku bilow niyad.',
    leadLaunched: 'Samee profile-kaaga oo la kulan dad si dhab ah doonaya inay wax dhab ah dhisaan.',
    leadWaitlist:
      'Ka tag iimaylkaaga, waanan ku ogeysiinaynaa isla marka Niyyah furmo. Kadibna samee profile-kaaga oo la kulan dad si dhab ah doonaya inay wax dhab ah dhisaan.',
  },

  consent: {
    title: 'Cabbirka xayeysiiska',
    more: 'Waxa ay tan macneheedu tahay',
    details:
      'Pixel ka socda Facebook wuxuu tiriyaa inta qof ee xayeysiiskeennu halkan keeno iyo cidda isdiiwaangelisa, Google Analytics-na wuxuu tiriyaa inta qof ee booqata bogga iyo waxa ay eegaan. Iimaylkaaga midkoodna waligeen uma dirno. Haddii aad diiddo, waxba gabi ahaanba lama soo dejiyo.',
    close: 'Xir',
    body:
      'Waxaan cabbirnaa inta qof ee xayeysiisyadeennu halkan keenaan iyo inta booqata bogga. Wax kale ma jiro, iimaylkaaguna waligiis kama sii gudbo.',
    accept: 'Waan oggolahay',
    decline: 'Maya, mahadsanid',
    label: 'Cabbirka xayeysiiska',
    change: 'Doorashada cabbirka',
  },

  // Mišljenja članova (vlasnik, 5.11.2026): samo odobrena, s pristankom,
  // ime i zamućena slika. Izjava o 50 coinsa mora stajati uz njih.
  testimonials: {
    // Engleski dok ne stigne prijevod (vlasnik, 5.11.2026).
    kicker: 'Members',
    title: 'What members say',
    disclosure: 'Opinions of real Niyyah members. A member receives 50 coins for writing an opinion, whatever the rating.',
    rating: 'Rating: {n} out of 5',
    photoAlt: 'Blurred photo of the member',
    prev: 'Hore',
    next: 'Xiga',
    more: 'Akhri wax badan',
    less: 'Muuji wax yar',
    play: '{rating} Google Play · {count} qiimeyn',
  },

  footer: {
    tagline: 'Guur, oo niyad lagu raadiyo.',
    made: 'Si taxaddar leh lagu sameeyay Bosnia iyo Herzegovina.',
    language: 'Luqad',
  },
}
