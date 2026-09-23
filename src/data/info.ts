export type InfoSlide = {
  id: string;
  kind: "title" | "mantra" | "cards" | "story" | "quote" | "list" | "closing";
  kicker?: string;
  titleHi: string;
  titleEn: string;
  image?: string;
  bodyHi?: string;
  bodyEn?: string;
  quoteHi?: string;
  quoteEn?: string;
  quoteBy?: string;
  cards?: { hi: string; en: string; note?: string }[];
  points?: { hi: string; en: string }[];
};

export const introSlides: InfoSlide[] = [
  {
    id: "title",
    kind: "title",
    titleHi: "श्री हित चौरासी",
    titleEn: "Shri Hit Chaturasi",
    image: "/images/hero-yugal.jpg",
    kicker: "श्री हित हरिवंश महाप्रभु विरचित",
    bodyHi: "राधावल्लभ सम्प्रदाय का मूल ग्रन्थ — ब्रजभाषा के ८४ दिव्य पद",
    bodyEn: "The root scripture of the Radha Vallabh Sampradaya — 84 divine pads in Braj Bhasha",
  },
  {
    id: "mangal",
    kind: "mantra",
    kicker: "मंगलाचरण",
    titleHi: "वन्देऽहं श्रीहित हरिवंशम्",
    titleEn: "I bow to Shri Hit Harivansh",
    image: "/images/harivansh.jpg",
    quoteHi:
      "प्रेमानन्दोत्पुलकित गात्रौ, विद्युद्धाराधर सम कान्तिः। राधा कृष्णौ मनसि दधानं, वन्देहं श्रीहित हरिवंशम्॥",
    quoteEn:
      "Whose body thrills with the bliss of prema, whose splendour is like lightning and rain-cloud; who holds Radha-Krishna in the heart — I bow to Shri Hit Harivansh.",
    bodyHi:
      "लीला जुगल दरसि ज्यौं परी, तैसैं पद करि वरणन करी। — निकुंज में जैसा देखा, वैसा ही पदों में वर्णन किया।",
    bodyEn:
      "“As the Couple’s leela appeared before his eyes, so he described it in pads.” He wrote what he saw in the hidden groves.",
  },
  {
    id: "what",
    kind: "cards",
    kicker: "ग्रन्थ परिचय",
    titleHi: "श्री हित चौरासी क्या है?",
    titleEn: "What is Shri Hit Chaturasi?",
    image: "/images/lotus-gold.jpg",
    bodyHi:
      "हित चौरासी (हित-चौरासी / चतुरासी पद) श्री हित हरिवंश महाप्रभु (१५०२–१५५२ ई.) की ब्रजभाषा रचना है। प्रत्येक पद के अन्तिम चरण में रचयिता का नाम-मुद्रा है — यही प्रामाणिकता की पारम्परिक पहचान है।",
    bodyEn:
      "Hita-Caurasi (Caurasi Pad) is the Braj Bhasha hymnal of Shri Hit Harivansh Mahaprabhu (1502–1552 CE). Each pad closes with the poet’s name-seal — the traditional mark of authorship in Braj poetry.",
    cards: [
      { hi: "८४ पद", en: "Eighty-four complete hymns", note: "चौरासी = ८४" },
      { hi: "ब्रजभाषा", en: "Sacred speech of Braj", note: "नित्य धाम की भाषा" },
      { hi: "१४ राग", en: "Set in fourteen ragas", note: "समाज-गान" },
      { hi: "निकुंज लीला", en: "Hidden grove pastimes", note: "नित्य विहार" },
    ],
  },
  {
    id: "why84",
    kind: "list",
    kicker: "संख्या का रहस्य",
    titleHi: "चौरासी क्यों?",
    titleEn: "Why eighty-four?",
    points: [
      {
        hi: "चौरासी का अर्थ सीधा ८४ है — ग्रन्थ में ठीक ८४ स्वतन्त्र पद हैं, प्रत्येक अपने में पूर्ण।",
        en: "Chaurasi simply means 84 — the collection is exactly that many self-complete pads.",
      },
      {
        hi: "कुछ आचार्य कहते हैं — ८४ लाख योनियों के भ्रमण से मुक्ति हेतु ८४ पद। फल-स्तुति भी यही फल गाती है।",
        en: "Some teachers say the 84 pads free one from wandering through 84 lakh wombs. The phala-stuti sings this fruit.",
      },
      {
        hi: "यह चौरासी वैष्णवों की सूची नहीं है। शुद्ध रस-पद्धति के मुक्तक प्रेम-पद हैं।",
        en: "It is not a list of 84 Vaishnavas. It is a necklace of independent love-lyrics in shuddha rasa.",
      },
      {
        hi: "भावात्मक क्रम अनिवार्य नहीं — प्रातः विहार, रास, मान, मिलन, वर्षा, होरी — सब निकुंज के नित्य भाव।",
        en: "There is no forced narrative order — dawn-vihar, raas, maan, meeting, monsoon, Holi — all eternal grove-moods.",
      },
    ],
  },
  {
    id: "birth",
    kind: "story",
    kicker: "जीवन — जन्म",
    titleHi: "बाढ़ ग्राम, मथुरा — वैशाख शुक्ल एकादशी",
    titleEn: "Baad village, Mathura — Vaishakh Shukla Ekadashi",
    image: "/images/harivansh.jpg",
    bodyHi:
      "श्री हित हरिवंश का प्रादुर्भाव बाढ़ ग्राम (मथुरा से लगभग ५ मील, रावल के निकट) में वैशाख शुक्ल एकादशी, विक्रम संवत् १५५९ (लगभग १५०२ ई.) को हुआ। पिता श्री व्यास मिश्र — काश्यप गोत्र के गौर ब्राह्मण, देओबन्द निवासी, तत्कालीन दिल्ली नरेश के ज्योतिष-सलाहकार। माता तारा रानी। सम्राट के साथ ब्रज-प्रवास के समय बाढ़ के राजशिविर में यह दिव्य जन्म हुआ। अनुयायी इन्हें कृष्ण की वंशी का अवतार और श्री राधा की प्रिय सहचरी ‘हित सज्नी’ मानते हैं। नाम-संकेत: ह = हरि, र = राधा, व = वृन्दावन, श = सहचरी।",
    bodyEn:
      "He appeared at Baad village (about five miles from Mathura, near Rawal) on Vaishakh Shukla Ekadashi, Vikram Samvat 1559 (c. 1502 CE). Father: Shri Vyas Mishra, Gaur Brahmin of Kashyapa gotra from Deoband, court astrologer to the Delhi emperor. Mother: Tara Rani. The birth took place in the royal camp at Baad while the family accompanied the emperor in Braj. Followers revere him as the incarnation of Krishna’s flute and as Hit Sajni, Radha’s dearest sakhi. The name itself is read as Hari–Radha–Vrindavan–Sahchari.",
  },
  {
    id: "child",
    kind: "story",
    kicker: "बाल लीला",
    titleHi: "राधा सुधा निधि और रंगीलाल",
    titleEn: "Radha Sudha Nidhi and Rangilal",
    image: "/images/flute-vanshi.jpg",
    bodyHi:
      "छह मास की अवस्था में बालक के मुख से संस्कृत श्लोक आने लगे — निकुंज लीला के २७० श्लोक, जिन्हें नृसिंहाश्रम जी ने लिपिबद्ध कर ‘श्री राधा सुधा निधि’ नाम दिया। सात वर्ष की आयु में श्री राधा की आज्ञा से उद्यान-कूप से द्विभुज मुरलीधर विग्रह निकाला — श्री नव रंगीलाल जी, जो आज भी देओबन्द के पैतृक स्थान पर विराजते हैं। वह कूप ‘हरिवंश चाह’ कहलाता है। आठ वर्ष में उपनयन। सोलह वर्ष में रुक्मिणी देवी से विवाह। पुत्र — वनचन्द्र, कृष्णचन्द्र, गोपीनाथ; पुत्री साहिब दे।",
    bodyEn:
      "At six months, Sanskrit verses of nikunj leela began to flow from the child — 270 shlokas written down by Nrisimhashram Ji as Shri Radha Sudha Nidhi. At seven, by Radha’s command, he drew a two-armed muralidhara deity from a garden well — Shri Nav Rangilal, still served at the ancestral seat in Deoband. The well is called Harivansh Chah. Upanayana at eight. Marriage to Rukmini Devi at sixteen. Sons: Vanchandra, Krishnachandra, Gopinath; daughter: Sahib De.",
  },
  {
    id: "diksha",
    kind: "story",
    kicker: "दीक्षा — गुरु श्री राधा",
    titleHi: "श्री राधा ने दिया मन्त्र और ‘हित’ छाप",
    titleEn: "Radha Herself gave the mantra and the seal ‘Hit’",
    image: "/images/radha-supreme.jpg",
    bodyHi:
      "एक रात्रि स्वप्न में श्री राधा ने कहा — द्वार के पीपल की ऊँची डाल पर लाल पत्र है, उसमें युगल मन्त्र है; लेओ और रसिकों में प्रकाश करो। प्रातः वह पत्र उतार मन्त्र वितरित किया। इस प्रकार इनके गुरु स्वयं श्री राधा हैं। देओवन निवास काल में श्री राधा ने प्रकट होकर ‘हित’ (प्रेम) की छाप दी — तभी से नाम हित हरिवंश। गृहस्थ रहकर भी वे सन्तों के आदर्श बने — सम्प्रदाय संन्यास की प्रशंसा नहीं करता, गृही रसिकों का मार्ग है।",
    bodyEn:
      "One night Shri Radha said in a dream: on the highest branch of the peepal at your door is a red leaf bearing the Yugal mantra; take it and spread it among rasikas. At dawn he took the leaf and gave the mantra. Thus his guru is Shri Radha Herself. While he lived at Devavan, She appeared and sealed him with “Hit” (love) — hence Hit Harivansh. He remained a householder; the sampradaya does not praise sannyasa. The path is that of married rasikas.",
  },
  {
    id: "vrindavan",
    kind: "story",
    kicker: "वृन्दावन गमन — सं. १५९०",
    titleHi: "बत्तीस वर्ष की आयु में धाम-आज्ञा",
    titleEn: "At thirty-two, the command to dwell in the Dham",
    image: "/images/yamuna-moon.jpg",
    bodyHi:
      "बत्तीस वर्ष की आयु में श्री राधा ने वृन्दावन वास और प्रेम-उपासना के प्रचार की आज्ञा दी। मार्ग में चिरथावल ग्राम के आत्मदेव ब्राह्मण की दो कन्याओं कृष्णदासी और मनोहरदासी से, स्वप्नादेश अनुसार, विवाह हुआ। दहेज में श्री राधावल्लभ लाल का विग्रह मिला। फाल्गुन एकादशी सं. १५९० को वृन्दावन पहुँच मदन तीर (ऊँची ठौर) पर लता-कुंज में स्थापना की। ब्रजवासियों ने बाण छोड़ने को कहा — जहाँ बाण गिरा वह तीर घाट / चीर घाट हुआ। पंचकोसी वृन्दावन का सीमा-प्रकाशन इन्हीं के द्वारा माना जाता है।",
    bodyEn:
      "At thirty-two Shri Radha ordered him to live in Vrindavan and preach prema-upasana. On the way, by dream-command, he married Atmadev’s two daughters, Krishnadasi and Manoharidasi, at Chirthaval, and received the deity Shri Radhavallabh Lal as gift. He reached Vrindavan on Phalgun Ekadashi, Samvat 1590, and installed the Lord in a creeper-kunj at Madan Teer (Oonchi Thaur). Brajvasis asked him to shoot an arrow — where it fell became Tir Ghat / Cheer Ghat. The revealing of Panchkosi Vrindavan is credited to him.",
  },
  {
    id: "narvahan",
    kind: "story",
    kicker: "प्रथम शिष्य",
    titleHi: "नरवाहन — डाकू से रसिक राजा",
    titleEn: "Narvahan — from dacoit to rasika king",
    image: "/images/nikunj-morning.jpg",
    bodyHi:
      "उस काल वृन्दावन घना वन था। भाईगाँव का शक्तिशाली डाकू-जमींदार नरवाहन दिन में भी आने नहीं देता था। महाप्रभु के माधुर्य से हिंसक और ठग भी सेवा में जुट गए। जिज्ञासावश आए नरवाहन शिष्य बने। चौरासी के पद ११–१२ में ‘नरवाहन’ मुद्रा उनके नाम की है — गुरु ने शिष्य को अपनी वाणी में अमर कर दिया। नरवाहन ने नया मन्दिर बनवाया। कार्तिक शुक्ल त्रयोदशी सं. १५९१ को श्री राधावल्लभ लाल की प्रथम पदोत्सव स्थापना हुई — यही वृन्दावन प्रकटी उत्सव भी है।",
    bodyEn:
      "Vrindavan was then dense forest. Narvahan, a powerful dacoit-landlord of Bhaigaon, kept even daylight visitors away. By Mahaprabhu’s sweetness, violent men and thugs took to service. Curious, Narvahan came and became a disciple. Pads 11–12 of the Chaurasi carry the seal “Narvahan” — the guru immortalised the disciple in his own vani. Narvahan built a new temple. On Kartik Shukla Trayodashi, Samvat 1591, Shri Radhavallabh Lal was seated therein — also celebrated as Vrindavan Prakatya Utsav.",
  },
  {
    id: "antardhan",
    kind: "story",
    kicker: "अन्तर्धान — आश्विन पूर्णिमा सं. १६०९",
    titleHi: "मानसरोवर, भांडारवट, भँवरानी भवन",
    titleEn: "Mansarovar, Bhandirvat, Bhanvarani Bhavan",
    image: "/images/yamuna-moon.jpg",
    bodyHi:
      "आश्विन पूर्णिमा, संवत् १६०९ (परम्परा में १५५२ ई. के आसपास) को यमुना तट मानसरोवर के निकट भांडारवट के ‘भँवरानी भवन’ निकुंज में, शरद् राका के रात्रि विहार की सुगन्ध से खिंचे महाप्रभु ‘प्रिया जी कहाँ हो’ कहते निकुंज में प्रविष्ट हुए और नित्य लीला में लीन हो गए। हरिराम व्यास जी ने लिखा — ‘हुतौ रस रसिकन कौ आधार। बिनु हरिवंशहि सरस रीति कौ कापै चलिहै भार।’",
    bodyEn:
      "On Ashwin Purnima, Samvat 1609 (tradition places the year near 1552 CE), drawn by the fragrance of the Couple’s full-moon vihar in Bhanvarani Bhavan near Bhandirvat at Mansarovar, he entered the grove crying “Priya Ji, where are you?” and merged into nitya leela. Hariram Vyas wrote: “He was the rasikas’ rest of rasa. Without Harivansh, who will bear the weight of this juicy way?”",
  },
  {
    id: "sampradaya",
    kind: "cards",
    kicker: "राधावल्लभ सम्प्रदाय",
    titleHi: "पाँच विशिष्टताएँ — गाय ल. बेक",
    titleEn: "Five marks — after Guy L. Beck",
    image: "/images/temple-seva.jpg",
    cards: [
      {
        hi: "परात्पर तत्त्व श्री राधा",
        en: "Radha is the Supreme; Krishna is Her dearest sevak.",
      },
      {
        hi: "दार्शनिक मत से अनासक्त",
        en: "Unaffiliated with classical darshanas and the four Vaishnava sampradayas.",
      },
      {
        hi: "केवल प्रेम, न टीका-शास्त्र",
        en: "No theological commentaries — pure prema-bhakti.",
      },
      {
        hi: "गृहस्थ रसिक मार्ग",
        en: "Founder and followers live as householders; sannyasa is not praised.",
      },
      {
        hi: "मुक्ति = सखी रूप से नित्य लीला",
        en: "Liberation is not moksha or Vaikuntha, but sakhi-seva in the Couple’s play.",
      },
    ],
  },
  {
    id: "radha",
    kind: "quote",
    kicker: "तत्त्व",
    titleHi: "श्री राधा — एकमात्र परमदेवी",
    titleEn: "Shri Radha — the only Supreme Goddess",
    image: "/images/radha-supreme.jpg",
    quoteHi:
      "योगीन्द्र दुर्गमगतिर्मधुसूदनोऽपि तस्या नमोऽस्तु वृषभानुभुवो दिशेऽपि।",
    quoteEn:
      "Even Madhusudana, whose goal is hard for kings of yogis, feels fulfilled by the wind of Her veil. Bow even to the quarter where Vrishabhanu’s daughter stands.",
    quoteBy: "श्री राधा सुधा निधि — श्लोक १",
    bodyHi:
      "हित चौरासी में राधा रानी परात्पर हैं, कृष्ण उनके अनन्य सेवक और रसिक पति। मन्दिर में राधा की मूर्ति नहीं — श्री राधावल्लभ लाल के साथ खाली गद्दी (गद्दी सेवा) उनकी अमूर्त सर्वोपरिता का चिह्न है। जयदेव के गीतगोविन्द (१०.९) में कृष्ण का राधा के चरणों पर झुकना इसी दृष्टि का पूर्वाभास है।",
    bodyEn:
      "In Hit Chaturasi, Radha Rani is the Ultimate; Krishna is Her exclusive servant and rasika husband. The temple has no image of Radha — an empty throne (gaddi seva) beside Radhavallabh Lal marks Her formless supremacy. Krishna bowing at Radha’s feet in Jayadeva’s Gita Govinda 10.9 is read as a precursor of this view.",
  },
  {
    id: "sakhi",
    kind: "list",
    kicker: "उपासना",
    titleHi: "सहचरी भाव — हित सज्नी",
    titleEn: "Sahchari bhava — Hit Sajni",
    points: [
      {
        hi: "भक्त भगवान से सीधा नहीं मिलता — श्री राधा की सखी बनकर युगल सेवा करता है।",
        en: "The devotee does not approach God directly — she becomes Radha’s sakhi and serves the Pair.",
      },
      {
        hi: "अधिकांश पद एक सखी का दूसरी से कथन हैं — मान तोड़ना, केलि वर्णन, रूप-वर्णन।",
        en: "Most pads are one friend speaking to another — breaking maan, describing play, praising form.",
      },
      {
        hi: "महाप्रभु स्वयं हित सज्नी हैं — निकुंज की गोप्य सेवा का अधिकार।",
        en: "Mahaprabhu himself is Hit Sajni — entitled to the hidden service of the grove.",
      },
      {
        hi: "ललिता, विशाखा, चम्पक लता, चित्रा, तुंगविद्या, इन्दुलेखा, रंगदेवी, सुदेवी — अष्ट सखी।",
        en: "Lalita, Vishakha, Champaklata, Chitra, Tungavidya, Indulekha, Rangadevi, Sudevi — the eight sakhis.",
      },
    ],
  },
  {
    id: "works",
    kind: "cards",
    kicker: "रचनाएँ",
    titleHi: "चार वाणियाँ और दो पत्र",
    titleEn: "Four vanis and two letters",
    cards: [
      {
        hi: "श्री राधा सुधा निधि",
        en: "270 Sanskrit shlokas of nikunj rasa and Radha’s supremacy.",
        note: "संस्कृत",
      },
      {
        hi: "श्री हित चौरासी",
        en: "84 Braj pads — the mula granth of the sampradaya.",
        note: "ब्रजभाषा",
      },
      {
        hi: "यमुनाष्टक",
        en: "Nine Sanskrit verses in praise of Yamuna, kalindanandini.",
        note: "संस्कृत",
      },
      {
        hi: "स्फुट वाणी",
        en: "About 24–27 miscellaneous pads — siddhant, aarti, utsav.",
        note: "ब्रजभाषा",
      },
    ],
    bodyHi:
      "जूनागढ़ के शिष्य को लिखे दो ब्रज गद्य पत्र भी सुरक्षित हैं। बाद की परम्परा में विवाहुलौ उत्सव के पद और विशाल अप्रकाशित पदावली भी है।",
    bodyEn:
      "Two Braj prose letters to a disciple in Junagadh also survive. Later lineage preserves wedding-hymns (Vyahulau) and a large unpublished corpus.",
  },
  {
    id: "raag",
    kind: "list",
    kicker: "राग संख्या — फलस्तुति के अनुसार",
    titleHi: "चौदह रागों में बँधी वेद-वाणी",
    titleEn: "Veda-vani bound in fourteen ragas",
    quoteHi:
      "छः पद विभास माँझ, सात हैं विलावल में, टोड़ी में चतुर, आसावरी में द्वै बने। सप्त हैं धनाश्री में, जुगल बसंत केलि, देवगंधार पंच… सारंग में षोडस हैं, चार ही मलार, एक गौड़, नव गौरी, षट् कल्यान, निधि कान्हरे केदारे।",
    quoteEn:
      "Six in Vibhas, seven in Bilawal, four in Todi, two in Asavari, seven in Dhanashri, a pair in Basant, five in Devgandhar, sixteen in Sarang, four in Malhar, one in Gaud, nine in Gauri, six in Kalyan, and the rest in Nidhi, Kanhare and Kedara — fourteen ragas in all.",
    points: [
      {
        hi: "समाज-गान — ध्रुपद-धमार शैली का सामूहिक कीर्तन, राधावल्लभ का प्राण।",
        en: "Samaj-gayan — collective kirtan in dhrupad-dhamar, the breath of Radhavallabh worship.",
      },
      {
        hi: "सामवेद की वर्णमाला को राग-बद्ध कर महाप्रभु ने यह गान-पद्धति दी।",
        en: "Mahaprabhu bound Samavedic letters into specific tunes still kept by the lineage singers.",
      },
    ],
  },
  {
    id: "mahatmya",
    kind: "quote",
    kicker: "महिमा — गोस्वामी श्री हित वनचन्द्र",
    titleHi: "पढ़ै सुनै निशि-भोर",
    titleEn: "Recite and hear, night and dawn",
    image: "/images/closing-yugal.jpg",
    quoteHi:
      "भवजल निधि कौ नाव, काम पावक कौ पानी। प्रेम-भक्ति कौ मूल, मोद मंगल सुखदानी॥ निगम सार सिद्धान्त, सन्त विश्राम मधुर वर। रसिकनि कौ रस-सार, सकल अक्षर रस कौ घर॥ चौरासी श्रीहित हरिवंश कृत, पढ़ै सुनै निशि-भोर। छूटै चौरासी भ्रमनि तें, निरखै जुगल किशोर॥",
    quoteEn:
      "Boat on the sea of becoming, water on desire’s fire, root of prema-bhakti, giver of joy. Essence of Veda, rest of saints, rasikas’ rasa, every letter a home of rasa. Recite Hit Harivansh’s eighty-four night and dawn — leave the 84 wanderings and behold the youthful Pair.",
    quoteBy: "फल-स्तुति",
    bodyHi:
      "पाठ स्वयं पूर्ण प्रेम-साधना है। रसिक एक पद पर सप्ताहों समाधिस्थ रह जाते हैं। नियमित प्रेम-पाठ भव से पार करता है और लाड़लीलाल की निज सेवा का द्वार खोलता है।",
    bodyEn:
      "Recitation itself is complete prema-sadhana. Rasikas have sat for weeks on a single pad. Regular loving recitation crosses the world-ocean and opens the door to personal seva of Ladli-Lal.",
  },
];

export const extraSlides: InfoSlide[] = [
  {
    id: "ashtayam",
    kind: "list",
    kicker: "सेवा पद्धति",
    titleHi: "अष्टयाम सेवा — सात भोग, पाँच आरती",
    titleEn: "Ashtayam seva — seven bhogs, five aartis",
    points: [
      {
        hi: "वेद-विधि से नहीं, प्रेम-विधि से युगल की सेवा — महाप्रभु की देन।",
        en: "Service of the Couple by the law of love, not Vedic injunction — Mahaprabhu’s gift.",
      },
      {
        hi: "दिन के आठ पहरों में शृंगार, भोग, शयन — नित्य लीला का अनुकरण।",
        en: "Through eight watches: shringar, bhog, shayan — imitation of nitya leela.",
      },
      {
        hi: "उत्सवी सेवा — वसन्त, होली, हिंडोल, जलविहार, पावस, राधाष्टमी, हितोत्सव।",
        en: "Festival seva — Vasant, Holi, Hindol, Jalvihar, monsoon, Radhashtami, Hitotsav.",
      },
      {
        hi: "हितोत्सव — वैशाख शुक्ल एकादशी, ग्यारह दिन, महाप्रभु जयंती।",
        en: "Hitotsav — eleven days from Vaishakh Shukla Ekadashi, the appearance festival.",
      },
    ],
  },
  {
    id: "places",
    kind: "cards",
    kicker: "प्रकटित स्थल",
    titleHi: "पंचकोसी वृन्दावन के केलि-स्थल",
    titleEn: "Leela-places of Panchkosi Vrindavan",
    image: "/images/nikunj-morning.jpg",
    cards: [
      { hi: "रासमण्डल", en: "Chain Ghat / Govind Ghat — theatrical raas from c. 1592." },
      { hi: "सेवाकुंज", en: "Night nikunj of the Couple." },
      { hi: "वंशीवट", en: "Flute-banyan — pads 12, 55." },
      { hi: "धीर समीर", en: "Where the threefold breeze is still." },
      { hi: "मानसरोवर", en: "Antardhan-sthal, rasa’s lake." },
      { hi: "हिंडोल स्थल · शृंगारवट · वन विहार", en: "Swing, adornment-banyan, forest-play." },
    ],
  },
  {
    id: "shishya",
    kind: "list",
    kicker: "शिष्य परम्परा",
    titleHi: "रसिकानन्यमाल के नाम",
    titleEn: "Names from Rasikananyamal",
    bodyHi:
      "नरवाहन, हरिराम व्यास, छबीलेदास, नाहरमल, बीठलदास, मोहनदास, नवलदास, हरिदास तूलाधार, परमानन्ददास, प्रबोधानन्द सरस्वती, करमठी बाई, सेवक जी, खर्गसेन, गंगा, जमुना, पूरनदास, किशोर, सन्तादास, मनोहर, खेम, बालकृष्ण, ज्ञानु, गोपालदास नागर। मीराबाई के भाई मेड़ता नरेश जैमल राठौड़ भी शिष्य माने जाते हैं। वंश — विलास वंश और रस वंश के गोस्वामी आज भी श्री राधावल्लभ मन्दिर की सेवा करते हैं।",
    bodyEn:
      "Narvahan, Hariram Vyas, Chhabiledas, Naharmal, Beethaldas, Mohandas, Navaldas, Haridas Tuladhar, Parmananddas, Prabodhananda Saraswati, Karmathi Bai, Sevak Ji, Khargasena, Ganga, Jamuna, Purandas, Kishor, Santadas, Manohar, Khem, Balkrishna, Gyanu, Gopaldas Nagar. Jaimal Rathore of Merta, brother of Mirabai, is also counted a disciple. Goswamis of Vilas Vansh and Ras Vansh still serve Shri Radhavallabh Mandir.",
  },
  {
    id: "temple",
    kind: "story",
    kicker: "श्री राधावल्लभ मन्दिर",
    titleHi: "गद्दी सेवा — मूर्ति के बिना राधा",
    titleEn: "Gaddi seva — Radha without an image",
    image: "/images/temple-seva.jpg",
    bodyHi:
      "वृन्दावन का श्री राधावल्लभ मन्दिर सम्प्रदाय का मुख्य पीठ है। लाल जी मुरलीधर विराजते हैं, बगल में श्री राधा की गद्दी — क्योंकि परात्पर श्री जी मूर्ति में नहीं बाँधी जातीं। मन्दिर की मोटी दीवारें, त्रिफोरियम गैलरी — मध्यकालीन ब्रज स्थापत्य। औरंगजेब काल में विग्रह कामन (भरतपुर) ले जाया गया, फिर प्रतिष्ठा हुई। ज्येष्ठ गोस्वामी अधकारी सेवा चलाते हैं।",
    bodyEn:
      "Shri Radhavallabh Mandir, Vrindavan, is the chief seat. Lal Ji is muralidhara; beside Him stands Radha’s gaddi — the Supreme Lady is not confined in an image. Thick walls and a triforium gallery mark late medieval Braj architecture. During Aurangzeb’s time the deity was taken to Kaman (Bharatpur) and later restored. The senior goswami serves as adhikari.",
  },
  {
    id: "today",
    kind: "cards",
    kicker: "आज",
    titleHi: "वाणी जीवित है",
    titleEn: "The vani is still alive",
    cards: [
      {
        hi: "नित्य पाठ",
        en: "Chaurasi is recited daily in Radhavallabh temples and kunjs.",
      },
      {
        hi: "प्रेमानन्द गोविन्द शरण",
        en: "Diksha in this lineage from Hit Gaurangi Sharan Ji; the honorific Hit and Radha-naam stand on this ground.",
      },
      {
        hi: "रुपर्ट स्नेल · चार्ल्स व्हाइट",
        en: "Critical editions: Snell 1991 (SOAS/Motilal); White 1977 (Hawaii).",
      },
      {
        hi: "बाढ़ ग्राम",
        en: "Birth-temple and Hitotsav gathering still draw rasikas every Vaishakh Ekadashi.",
      },
    ],
  },
  {
    id: "jaykara",
    kind: "closing",
    kicker: "जयकारा",
    titleHi: "जय श्री राधावल्लभ लाल",
    titleEn: "Jai Shri Radhavallabh Lal",
    image: "/images/raas-leela.jpg",
    quoteHi:
      "॥ श्री ललिता जू की जय ॥ श्री विशाखा जू की जय ॥ श्री चम्पक लता जू की जय ॥ श्री चित्रा जू की जय ॥ श्री तुंगविद्या जू की जय ॥ श्री इन्दुलेखा जू की जय ॥ श्री रंगदेवी जू की जय ॥ श्री सुदेवी जू की जय ॥ समस्त सहचरी वृन्द की जय ॥ जय जय श्री गोस्वामी श्री हित हरिवंश चन्द्र ॥ श्री हित चौरासी जू की जय ॥",
    quoteEn:
      "Glory to Lalita, Vishakha, Champaklata, Chitra, Tungavidya, Indulekha, Rangadevi, Sudevi, and the whole host of sahcharis. Glory to Goswami Shri Hit Harivansh Chandra. Glory to Shri Hit Chaurasi.",
    bodyHi: "राधे राधे · वृन्दावन धाम की जय · युगल किशोर की जय",
    bodyEn: "Radhe Radhe · Glory to Vrindavan Dham · Glory to the youthful Pair",
  },
];

export const sections = [
  { id: "intro", labelHi: "परिचय", labelEn: "Introduction", start: 0 },
  { id: "life", labelHi: "जीवन", labelEn: "Life", start: 4 },
  { id: "tattva", labelHi: "तत्त्व", labelEn: "Teaching", start: 10 },
  { id: "pads", labelHi: "८४ पद", labelEn: "84 Pads", start: 16 },
  { id: "extra", labelHi: "सेवा व परम्परा", labelEn: "Seva & Lineage", start: 100 },
];
