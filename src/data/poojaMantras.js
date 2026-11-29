/**
 * Traditional Pre-Pooja Mantras in ritual order:
 * Shuddhikaran (Pavitrikaran), Achaman, Asana Shuddhi, Tilak, Deepak,
 * Gayatri/Pranayama, Kalash/Ganga Avahan, Ganesh Vandana, and Kshama Prarthana.
 */

export const POOJA_MANTRAS = [
  {
    id: 'shuddhikaran',
    step: 1,
    badge: { en: 'Purification', hi: 'शुद्धिकरण', sa: 'पवित्रीकरणम्' },
    title: {
      en: 'Shuddhikaran (Pavitrikaran) Mantra',
      hi: 'शुद्धिकरण / पवित्रीकरण मंत्र',
      sa: 'पवित्रीकरण-मन्त्रः',
    },
    instruction: {
      en: 'Hold clean water in your left palm and sprinkle lightly over yourself and puja items with a flower or Kusha grass.',
      hi: 'बाएँ हाथ में जल लेकर दाहिने हाथ से पुष्प या कुशा द्वारा अपने ऊपर व पूजा सामग्री पर जल छिड़कें।',
      sa: 'वामहस्ते जलं गृहीत्वा पुष्पेण कुशेन वा स्वशिरसि पूजनसामग्र्यां च प्रोक्षयेत्।',
    },
    sanskrit:
      'ॐ अपवित्रः पवित्रो वा सर्वावस्थां गतोऽपि वा।\nयः स्मरेत् पुण्डरीकाक्षं स बाह्याभ्यन्तरः शुचिः॥\nॐ पुनातु पुण्डरीकाक्षः पुनातु पुण्डरीकाक्षः पुनातु॥',
    transliteration:
      'Om Apavitrah Pavitro Va Sarvavastham Gato-pi Va |\nYah Smaret Pundarikaksham Sa Bahyabhyantarah Shuchih ||\nOm Punatu Pundarikakshah Punatu Pundarikakshah Punatu ||',
    meaning: {
      en: 'Whether pure or impure, in any state whatsoever, whoever remembers the lotus-eyed Lord Vishnu becomes purified both externally and internally.',
      hi: 'चाहे कोई पवित्र हो या अपवित्र, किसी भी अवस्था में हो, जो कमलनयन भगवान विष्णु का स्मरण करता है वह बाहर और भीतर दोनों से शुद्ध हो जाता है।',
      sa: 'पवित्रः अपवित्रो वा यः पुण्डरीकाक्षं श्रीहरिं स्मरति सः बाह्याभ्यन्तरतः शुचिः भवति।',
    },
  },
  {
    id: 'achaman',
    step: 2,
    badge: { en: 'Water Sipping', hi: 'आचमन', sa: 'आचमनम्' },
    title: {
      en: 'Achaman Mantra (Three Sacred Sips)',
      hi: 'आचमन मंत्र (तीन बार जल ग्रहण)',
      sa: 'आचमन-मन्त्रः',
    },
    instruction: {
      en: 'Sip a drop of water from the base of your right thumb three times reciting the first three names, then wash hands on the fourth.',
      hi: 'दाहिने हाथ के अँगूठे के मूल (ब्रह्मतीर्थ) से तीन बार एक-एक बूँद जल ग्रहण करें तथा चौथे नाम पर हाथ धो लें।',
      sa: 'दक्षिणहस्तस्य ब्रह्मतीर्थेन त्रिवारं जलं पीत्वा चतुर्थनाम्ना हस्तं प्रक्षालयेत्।',
    },
    sanskrit:
      'ॐ केशवाय नमः।\nॐ नारायणाय नमः।\nॐ माधवाय नमः।\nॐ गोविन्दाय नमः, हस्ते प्रक्षालयामि।',
    transliteration:
      'Om Keshavaya Namah |\nOm Narayanaya Namah |\nOm Madhavaya Namah |\nOm Govindaya Namah, Haste Prakshalayami ||',
    meaning: {
      en: 'Salutations to Lord Keshava, Narayana, Madhava, and Govinda — purifying body, speech, and mind before worship.',
      hi: 'भगवान केशव, नारायण, माधव और गोविन्द को नमन करते हुए तन, वाणी और मन की शुद्धि के लिए आचमन।',
      sa: 'श्रीकेशव-नारायण-माधव-गोविन्देभ्यः नमः — काय-वाङ्-मनःशुद्ध्यर्थम् आचमनम्।',
    },
  },
  {
    id: 'asana',
    step: 3,
    badge: { en: 'Seat Purity', hi: 'आसन शुद्धि', sa: 'आसनशुद्धिः' },
    title: {
      en: 'Asana Shuddhi (Prithvi Prarthana)',
      hi: 'आसन शुद्धि एवं पृथ्वी प्रार्थना',
      sa: 'आसनशुद्धि-मन्त्रः',
    },
    instruction: {
      en: 'Touch your sitting mat (Asana) and Earth gently with your right hand before sitting down for Puja.',
      hi: 'पूजा के आसन पर बैठने से पूर्व दाहिने हाथ से आसन व धरती को स्पर्श कर प्रणाम करें।',
      sa: 'पूजासने उपवेशनात् पूर्वं दक्षिणहस्तेन आसनं पृथिवीं च स्पृशेत्।',
    },
    sanskrit:
      'ॐ पृथ्वी त्वया धृता लोका देवि त्वं विष्णुना धृता।\nत्वं च धारय मां देवि पवित्रं कुरु चासनम्॥',
    transliteration:
      'Om Prithvi Tvaya Dhrita Loka Devi Tvam Vishnuna Dhrita |\nTvam Cha Dharaya Mam Devi Pavitram Kuru Chasanam ||',
    meaning: {
      en: 'O Mother Earth, you sustain all worlds and are sustained by Lord Vishnu. Please uphold me steadily and sanctify this seat.',
      hi: 'हे पृथ्वी देवी! आपने समस्त लोकों को धारण किया है और आपको भगवान विष्णु ने धारण किया है। आप मुझे भी धारण करें और मेरे इस आसन को पवित्र करें।',
      sa: 'हे पृथ्वि देवि! समस्तलोकधारिणि, मां धारय मम आसनं च पवित्रं कुरु।',
    },
  },
  {
    id: 'tilak',
    step: 4,
    badge: { en: 'Tilak / Chandan', hi: 'तिलक धारण', sa: 'तिलकधारणम्' },
    title: {
      en: 'Tilak / Chandan Dharana Mantra',
      hi: 'तिलक एवं चंदन धारण मंत्र',
      sa: 'तिलक-चन्दन-मन्त्रः',
    },
    instruction: {
      en: 'Apply Chandan, Kumkum, or Bhasma Tilak between the eyebrows with your right ring finger.',
      hi: 'दाहिने हाथ की अनामिका उँगली से मस्तक (भ्रूमध्य) पर चंदन या कुमकुम का तिलक लगाएँ।',
      sa: 'दक्षिणहस्तस्य अनामिकया भ्रूमध्ये चन्दनतिलकं धारयेत्।',
    },
    sanskrit:
      'चन्दनस्य महत्पुण्यं पवित्रं पापनाशनम्।\nआपदां हरते नित्यं लक्ष्मीस्तिष्ठति सर्वदा॥',
    transliteration:
      'Chandanasya Mahatpunyam Pavitram Papanashanam |\nApadam Harate Nityam Lakshmistishthati Sarvada ||',
    meaning: {
      en: 'Sacred sandalwood paste bestows great merit, purifies negativity, removes obstacles, and invites lasting auspiciousness.',
      hi: 'चंदन अत्यंत पुण्यदायी, पवित्र और पापनाशक है; यह संकटों को दूर करता है और सदैव शुभ लक्ष्मी का वास कराता है।',
      sa: 'चन्दनं परमं पुण्यं पवित्रं विघ्ननाशकं च अस्ति।',
    },
  },
  {
    id: 'deepak',
    step: 5,
    badge: { en: 'Lamp Lighting', hi: 'दीप प्रज्वलन', sa: 'दीपप्रज्वालनम्' },
    title: {
      en: 'Deepak Prajwalan (Lamp Prayer)',
      hi: 'दीप प्रज्वलन मंत्र',
      sa: 'दीपप्रज्वालन-मन्त्रः',
    },
    instruction: {
      en: 'Light the ghee or oil lamp (Diya) and offer folded hands in reverence.',
      hi: 'घी या तिल के तेल का दीपक प्रज्वलित करें और हाथ जोड़कर प्रणाम करें।',
      sa: 'घृतदीपं तैलदीपं वा प्रज्वाल्य नमस्कुर्यात्।',
    },
    sanskrit:
      'शुभं करोति कल्याणम् आरोग्यं धनसम्पदा।\nशत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते॥',
    transliteration:
      'Shubham Karoti Kalyanam Arogyam Dhanasampada |\nShatru-buddhi-vinashaya Dipajyotir Namo-stu Te ||',
    meaning: {
      en: 'Salutations to the sacred flame of the lamp, which brings auspiciousness, wellbeing, health, abundance, and dispels darkness.',
      hi: 'जो शुभ, कल्याण, आरोग्य और धन-संपदा प्रदान करती है तथा दुर्बुद्धि का नाश करती है, उस दीपज्योति को मेरा प्रणाम है।',
      sa: 'शुभकल्याणारोग्यप्रदायै अज्ञाननाशिकायै दीपज्योतिषे नमः।',
    },
  },
  {
    id: 'gayatri',
    step: 6,
    badge: { en: 'Mindful Breath', hi: 'गायत्री / प्राणायाम', sa: 'गायत्रीमन्त्रः' },
    title: {
      en: 'Pranayama & Gayatri Mantra',
      hi: 'प्राणायाम एवं गायत्री मंत्र',
      sa: 'गायत्री-मन्त्रः',
    },
    instruction: {
      en: 'Take three calm deep breaths and chant the Gayatri Mantra silently or aloud before taking Sankalp.',
      hi: 'तीन शांत गहरी साँसें लेकर मन को एकाग्र करें और संकल्प से पहले गायत्री मंत्र का उच्चारण करें।',
      sa: 'त्रिः प्राणायामं कृत्वा सङ्कल्पात् पूर्वं गायत्रीमन्त्रं जपेत्।',
    },
    sanskrit:
      'ॐ भूर्भुवः स्वः।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि।\nधियो यो नः प्रचोदयात्॥',
    transliteration:
      'Om Bhur Bhuvah Svah |\nTat Savitur Varenyam Bhargo Devasya Dhimahi |\nDhiyo Yo Nah Prachodayat ||',
    meaning: {
      en: 'We meditate upon the radiant divine light of Savitr (the Supreme Creator); may that light illuminate and inspire our intellect.',
      hi: 'हम सृष्टि के प्राणदाता, दुःखनाशक और तेजस्वी सविता देव के श्रेष्ठ तेज का ध्यान करते हैं; वह हमारी बुद्धि को सन्मार्ग पर प्रेरित करें।',
      sa: 'सवितुः देवस्य वरेण्यं तेजः ध्यायामः, सः अस्माकं धियः सन्मार्गे प्रचोदयतु।',
    },
  },
  {
    id: 'kalash',
    step: 7,
    badge: { en: 'Sacred Waters', hi: 'कलश / गंगा आवाहन', sa: 'कलश-तीर्थावाहनम्' },
    title: {
      en: 'Kalash & Sapta Nadi (Sacred River) Mantra',
      hi: 'कलश पूजन एवं सप्त नदी आवाहन मंत्र',
      sa: 'तीर्थावाहन-मन्त्रः',
    },
    instruction: {
      en: 'Touch the Kalash or Panchpatra water vessel to invoke all sacred rivers before commencing worship.',
      hi: 'पूजा कलश या जलपात्र को स्पर्श कर सभी पवित्र नदियों का आवाहन करें।',
      sa: 'कलशं जलपात्रं वा स्पृष्ट्वा सप्तपुण्यनदीः आवाहयेत्।',
    },
    sanskrit:
      'गङ्गे च यमुने चैव गोदावरि सरस्वति।\nनर्मदे सिन्धु कावेरि जलेऽस्मिन् सन्निधिं कुरु॥',
    transliteration:
      'Gange Cha Yamune Chaiva Godavari Sarasvati |\nNarmade Sindhu Kaveri Jale-smin Sannidhim Kuru ||',
    meaning: {
      en: 'O sacred Ganga, Yamuna, Godavari, Saraswati, Narmada, Sindhu, and Kaveri — kindly be present in this holy water.',
      hi: 'हे गंगा, यमुना, गोदावरी, सरस्वती, नर्मदा, सिंधु और कावेरी नदियों — कृपया इस पूजन जल में विराजमान हों।',
      sa: 'हे गङ्गादि-सप्तपुण्यनद्यः अस्मिन् पूजनजले सन्निहिताः भवन्तु।',
    },
  },
  {
    id: 'ganesh',
    step: 8,
    badge: { en: 'First Invocation', hi: 'प्रथम आराधना', sa: 'गणेशावाहनम्' },
    title: {
      en: 'Shri Ganesh Dhyana & Avahan Mantra',
      hi: 'श्री गणेश ध्यान एवं आवाहन मंत्र',
      sa: 'श्रीगणेश-प्रार्थना',
    },
    instruction: {
      en: 'Offer Akshata (unbroken rice) and flowers to Lord Ganesha at the start of every Pooja or Sanskar.',
      hi: 'किसी भी पूजा या संस्कार के प्रारंभ में अक्षत व पुष्प अर्पित कर विघ्नहर्ता श्री गणेश जी का आवाहन करें।',
      sa: 'सर्वपूजारम्भे अक्षतान् पुष्पाणि च समर्प्य श्रीगणेशम् आवाहयेत्।',
    },
    sanskrit:
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    transliteration:
      'Vakratunda Mahakaya Suryakoti Samaprabha |\nNirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||',
    meaning: {
      en: 'O Lord Ganesha of curved trunk, mighty form, and radiance of ten million suns — remove all obstacles from my sacred endeavors always.',
      hi: 'हे वक्रतुंड, विशालकाय, करोड़ों सूर्यों के समान तेजस्वी गणेश देव — मेरे सभी शुभ कार्यों को सदैव निर्विघ्न पूर्ण करें।',
      sa: 'हे विघ्नहर्तः गणेशदेव! मम सर्वाणि शुभकार्याणि सदा निर्विघ्नानि कुरु।',
    },
  },
  {
    id: 'swasti',
    step: 9,
    badge: { en: 'Peace & Blessing', hi: 'स्वस्तिवाचन', sa: 'शान्तिपाठः' },
    title: {
      en: 'Swasti Vachan (Universal Peace Mantra)',
      hi: 'स्वस्तिवाचन एवं शांति मंत्र',
      sa: 'स्वस्तिवाचन-मन्त्रः',
    },
    instruction: {
      en: 'Recite for harmony in the home, family, and environment right after Sankalp & Ganesh invocation.',
      hi: 'संकल्प एवं गणेश स्तुति के बाद घर, परिवार और वातावरण की शांति व मंगल के लिए पाठ करें।',
      sa: 'गृह-परिवार-शान्त्यर्थं मङ्गलार्थं च स्वस्तिवाचनं पठेत्।',
    },
    sanskrit:
      'ॐ स्वस्ति न इन्द्रो वृद्धश्रवाः स्वस्ति नः पूषा विश्ववेदाः।\nस्वस्ति नस्तार्क्ष्यो अरिष्टनेमिः स्वस्ति नो बृहस्पतिर्दधातु॥\nॐ शान्तिः शान्तिः शान्तिः॥',
    transliteration:
      'Om Svasti Na Indro Vriddhashravah Svasti Nah Pusha Vishvavedah |\nSvasti Nastarkshyo Arishtanemih Svasti No Brihaspatir Dadhatu ||\nOm Shantih Shantih Shantih ||',
    meaning: {
      en: 'May the cosmic forces of Indra, Pusha, Garuda, and Brihaspati bestow peace, protection, and auspicious wellbeing upon us all.',
      hi: 'इन्द्र, पूषा, गरुड़ और बृहस्पति देव हम सभी का कल्याण करें तथा त्रिविध तापों से शांति प्रदान करें।',
      sa: 'इन्द्र-पूषा-गरुड-बृहस्पतयः सर्वेभ्यः स्वस्ति शान्तिं च ददतु।',
    },
  },
  {
    id: 'kshama',
    step: 10,
    badge: { en: 'Closing Prayer', hi: 'क्षमा प्रार्थना', sa: 'क्षमाप्रार्थना' },
    title: {
      en: 'Kshama Prarthana (After Completing Pooja)',
      hi: 'पूजा समापन एवं क्षमा प्रार्थना मंत्र',
      sa: 'क्षमाप्रार्थना-मन्त्रः',
    },
    instruction: {
      en: 'Recite humbly at the conclusion of any Pooja, Aarti, or Vrat Katha.',
      hi: 'पूजा, आरती या व्रत कथा के समापन पर विनम्रता पूर्वक क्षमा प्रार्थना करें।',
      sa: 'पूजनस्य आरत्याः वा समाप्तेः अनन्तरं विनम्रतया क्षमां प्रार्थयेत्।',
    },
    sanskrit:
      'मन्त्रहीनं क्रियाहीनं भक्तिहीनं जनार्दन।\nयत्पूजितं मया देव परिपूर्णं तदस्तु मे॥\nआवाहनं न जानामि न जानामि विसर्जनम्।\nपूजां चैव न जानामि क्षमस्व परमेश्वर॥',
    transliteration:
      'Mantrahinam Kriyahinam Bhaktihinam Janardana |\nYatpujitam Maya Deva Paripurnam Tadastu Me ||\nAvahanam Na Janami Na Janami Visarjanam |\nPujam Chaiva Na Janami Kshamasva Parameshwara ||',
    meaning: {
      en: 'O Lord, whatever little worship I have offered lacking perfect mantras, rituals, or devotion — kindly accept it as complete and forgive any shortcomings.',
      hi: 'हे प्रभु! मुझसे मंत्र, विधि या भक्ति में जो भी त्रुटि हुई हो, उसे क्षमा करें और मेरी इस पूजा को पूर्ण स्वीकार करें।',
      sa: 'हे परमेश्वर! मया कृतं मन्त्र-क्रिया-हीनं पूजनं परिपूर्णं मन्यस्व, त्रुटिं च क्षमस्व।',
    },
  },
];
