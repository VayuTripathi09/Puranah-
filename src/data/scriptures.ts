import type { Scripture } from '@/types/models';

export const SCRIPTURES: Scripture[] = [
  {
    id: 'bhagavad-gita',
    title: 'Bhagavad Gita',
    sanskritTitle: 'श्रीमद्भगवद्गीता',
    category: 'Gita & Philosophy',
    subtitle: 'The Song of the Divine',
    description:
      'A timeless 700-verse dialogue between Sri Krishna and Arjuna on Kurukshetra illuminating dharma, selfless action (Karma Yoga), devotion (Bhakti), and inner equanimity (Jnana).',
    tradition: 'Mahabharata — Bhishma Parva',
    eraNote: 'Core classical Vedantic synthesis',
    accentColor: '#A83216',
    coverSecondary: '#32111D',
    totalChaptersCount: 18,
    featuredInIntro: true,
    tags: ['Dharma', 'Karma Yoga', 'Bhakti', 'Equanimity'],
    estimatedMinutes: 18,
    chapters: [
      {
        id: 'bg-ch-2',
        number: 2,
        title: 'Sankhya Yoga',
        sanskritTitle: 'सांख्ययोगः',
        summary: 'The imperishable Self, steady wisdom (Sthitaprajna), and the path of selfless action.',
        readingMinutes: 8,
        verses: [
          {
            id: 'bg-2-20',
            number: '2.20',
            sanskrit:
              'न जायते म्रियते वा कदाचिन्\nनायं भूत्वा भविता वा न भूयः।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे॥',
            transliteration:
              'na jāyate mriyate vā kadācin\nnāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato ’yaṁ purāṇo\nna hanyate hanyamāne śarīre ||',
            english:
              'The Self is never born, nor does it ever die; having come to be, it does not cease to exist again. Unborn, eternal, changeless, and ancient, it is not slain when the body is slain.',
            hindi:
              'यह आत्मा किसी काल में भी न तो जन्मता है और न ही मरता है; यह अजन्मा, नित्य, शाश्वत और पुरातन है। शरीर के नष्ट होने पर भी यह नष्ट नहीं होता।',
            commentary:
              'Notice the word "purāṇaḥ" (ancient, timeless) — sharing its very root with PURANAH. Before instructing Arjuna on duty, Krishna anchors him in what cannot be shaken by circumstance.',
            glossary: [
              { term: 'ajaḥ', devanagari: 'अजः', meaning: 'unborn' },
              { term: 'nityaḥ', devanagari: 'नित्यः', meaning: 'eternal, constant' },
              { term: 'śāśvataḥ', devanagari: 'शाश्वतः', meaning: 'everlasting' },
              { term: 'purāṇaḥ', devanagari: 'पुराणः', meaning: 'ancient, primeval' },
            ],
          },
          {
            id: 'bg-2-47',
            number: '2.47',
            sanskrit:
              'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
            transliteration:
              'karmaṇy evādhikāras te mā phaleṣu kadācana |\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi ||',
            english:
              'You have a right to action alone, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction.',
            hindi:
              'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं। इसलिए कर्मफल के हेतु मत बनो और न ही अकर्म (कर्तव्यहीनता) में तुम्हारी आसक्ति हो।',
            commentary:
              'Often misread as indifference to excellence, this verse actually frees the mind from anxiety over outcomes so that effort becomes wholehearted, clear, and deeply joyful.',
            glossary: [
              { term: 'adhikāraḥ', devanagari: 'अधिकारः', meaning: 'right, rightful domain' },
              { term: 'phaleṣu', devanagari: 'फलेषु', meaning: 'in the fruits or results' },
              { term: 'saṅgaḥ', devanagari: 'सङ्गः', meaning: 'attachment' },
            ],
          },
          {
            id: 'bg-2-48',
            number: '2.48',
            sanskrit:
              'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥',
            transliteration:
              'yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya |\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate ||',
            english:
              'Established in yoga, perform your actions abandoning attachment, O Arjuna, remaining balanced in success and failure. Evenness of mind is called yoga.',
            hindi:
              'हे धनञ्जय! आसक्ति को त्यागकर तथा सिद्धि और असिद्धि में समभाव रखते हुए योग में स्थित होकर कर्म करो; यही समत्व योग कहलाता है।',
            commentary:
              'Krishna defines yoga concisely here as "samatvam" — emotional balance and clarity amidst both praise and setback.',
            glossary: [
              { term: 'yoga-sthaḥ', devanagari: 'योगस्थः', meaning: 'steadfast in inner union' },
              { term: 'samatvam', devanagari: 'समत्वम्', meaning: 'equanimity, balance' },
            ],
          },
        ],
      },
      {
        id: 'bg-ch-4',
        number: 4,
        title: 'Jnana Karma Sanyasa Yoga',
        sanskritTitle: 'ज्ञानकर्मसंन्यासयोगः',
        summary: 'The renewal of dharma across ages and the illuminating power of sacred knowledge.',
        readingMinutes: 6,
        verses: [
          {
            id: 'bg-4-7',
            number: '4.7',
            sanskrit:
              'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥',
            transliteration:
              'yadā yadā hi dharmasya glānir bhavati bhārata |\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham ||',
            english:
              'Whenever there is a decline in dharma and a rise of adharma, O Bharata, then I manifest Myself.',
            hindi:
              'हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ।',
            commentary:
              'This foundational promise weaves through the Puranas and Itihasas, inspiring hope that righteousness and compassion are always renewed.',
            glossary: [
              { term: 'dharmaḥ', devanagari: 'धर्मः', meaning: 'righteousness, cosmic harmony' },
              { term: 'glāniḥ', devanagari: 'ग्लानिः', meaning: 'decline, languishing' },
            ],
          },
          {
            id: 'bg-4-38',
            number: '4.38',
            sanskrit:
              'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति॥',
            transliteration:
              'na hi jñānena sadṛśaṁ pavitram iha vidyate |\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati ||',
            english:
              'Indeed, there is nothing in this world as purifying as knowledge. One perfected in yoga finds it within the Self in due time.',
            hindi:
              'इस संसार में ज्ञान के समान पवित्र करने वाला निःसन्देह कुछ भी नहीं है; योग में सिद्ध हुआ साधक समय के साथ इसे अपनी आत्मा में पाता है।',
            commentary:
              'Genuine learning transforms character rather than merely accumulating facts — it brings clarity, humility, and inner purity.',
          },
        ],
      },
    ],
  },
  {
    id: 'shiva-purana',
    title: 'Shiva Purana',
    sanskritTitle: 'शिवपुराणम्',
    category: 'Puranas',
    subtitle: 'Tales of Auspiciousness & Consciousness',
    description:
      'A revered Mahapurana celebrating Shiva as boundless consciousness, cosmic stillness, and compassionate grace, rich with legends, philosophy, and temple traditions.',
    tradition: 'Mahapurana — Tamasa/Shaiva Tradition',
    eraNote: 'Multi-samhita encyclopedic Purana',
    accentColor: '#3E2759',
    coverSecondary: '#1B0E2A',
    totalChaptersCount: 24,
    featuredInIntro: true,
    tags: ['Shiva', 'Meditation', 'Panchakshara', 'Cosmology'],
    estimatedMinutes: 12,
    chapters: [
      {
        id: 'sp-ch-1',
        number: 1,
        title: 'Vidyesvara Samhita — The Sacred Five Syllables',
        sanskritTitle: 'विद्येश्वरसंहिता',
        summary: 'Contemplation on the auspicious mantra Namaḥ Śivāya and the harmony of nature.',
        readingMinutes: 5,
        verses: [
          {
            id: 'sp-1-1',
            number: '1.1',
            sanskrit: 'ॐ नमः शिवाय॥',
            transliteration: 'oṁ namaḥ śivāya ||',
            english: 'I bow in reverence to Shiva — the auspicious inner consciousness.',
            hindi: 'मैं परम कल्याणकारी शिव (शुद्ध चैतन्य) को नमस्कार करता हूँ।',
            commentary:
              'The Panchakshara ("five-syllable") mantra na-maḥ-śi-vā-ya is traditionally contemplated as harmonizing the five great elements: earth, water, fire, air, and space.',
            glossary: [
              { term: 'namaḥ', devanagari: 'नमः', meaning: 'salutation, humble bowing' },
              { term: 'śivāya', devanagari: 'शिवाय', meaning: 'to the auspicious one' },
            ],
          },
          {
            id: 'sp-1-2',
            number: '1.2',
            sanskrit:
              'सत्यं शिवं सुन्दरम्।\nयतो वा इमानि भूतानि जायन्ते॥',
            transliteration: 'satyaṁ śivaṁ sundaram | yato vā imāni bhūtāni jāyante ||',
            english: 'Truth, Auspiciousness, and Beauty — the sacred source from which all beings arise.',
            hindi: 'सत्य, कल्याण और सौन्दर्य — वह परम स्रोत जिससे समस्त सृष्टि उत्पन्न होती है।',
            commentary:
              'A beloved devotional reflection summarizing the Shaiva aesthetic ideal: knowledge grounded in truth, ethics oriented toward welfare, and wonder expressed as beauty.',
          },
        ],
      },
    ],
  },
  {
    id: 'bhagavata-purana',
    title: 'Bhagavata Purana',
    sanskritTitle: 'श्रीमद्भागवतपुराणम्',
    category: 'Puranas',
    subtitle: 'The Ocean of Devotion & Lila',
    description:
      'Known as Srimad Bhagavatam, this poetic jewel of 18,000 verses illuminates Vishnu’s incarnations, Prahlada’s steadfast faith, and the joyful devotional heritage of Sri Krishna.',
    tradition: 'Mahapurana — Sattvika/Vaishnava Tradition',
    eraNote: '12 Skandhas of devotional poetry',
    accentColor: '#1D4E89',
    coverSecondary: '#14274E',
    totalChaptersCount: 12,
    featuredInIntro: true,
    tags: ['Bhakti', 'Krishna', 'Prahlada', 'Avataras'],
    estimatedMinutes: 14,
    chapters: [
      {
        id: 'bhp-ch-1',
        number: 1,
        title: 'Invocation to Supreme Truth',
        sanskritTitle: 'प्रथमस्कन्धः',
        summary: 'Opening meditation on the highest truth and the nature of joyful selfless devotion.',
        readingMinutes: 6,
        verses: [
          {
            id: 'bhp-1-1-1',
            number: '1.1.1',
            sanskrit: 'सत्यं परं धीमहि॥',
            transliteration: 'satyaṁ paraṁ dhīmahi ||',
            english: 'We meditate upon the Supreme Truth.',
            hindi: 'हम उस परम सत्य का ध्यान करते हैं।',
            commentary:
              'The concluding refrain of the Bhagavatam’s monumental opening verse echoes the Gayatri cadence ("dhīmahi"), uniting inquiry and devotion.',
          },
          {
            id: 'bhp-1-2-6',
            number: '1.2.6',
            sanskrit:
              'स वै पुंसां परो धर्मो यतो भक्तिरधोक्षजे।\nअहैतुक्यप्रतिहता ययात्मा सुप्रसीदति॥',
            transliteration:
              'sa vai puṁsāṁ paro dharmo yato bhaktir adhokṣaje |\nahaituky apratihatā yayātmā suprasīdati ||',
            english:
              'The highest dharma is that which awakens unmotivated, uninterrupted devotion toward the Transcendent, through which the heart becomes deeply serene.',
            hindi:
              'मानव का परम धर्म वही है जिससे परमात्मा में निष्काम और अबाधित भक्ति उत्पन्न हो, जिससे अन्तःकरण पूर्णतः प्रसन्न हो जाता है।',
            commentary:
              'Devotion is described not as transactional bargaining, but as an open-hearted love that brings lasting peace.',
          },
        ],
      },
    ],
  },
  {
    id: 'vishnu-purana',
    title: 'Vishnu Purana',
    sanskritTitle: 'विष्णुपुराणम्',
    category: 'Puranas',
    subtitle: 'Cosmic Order & Eternal Preservation',
    description:
      'One of the earliest and best-structured Mahapuranas, presented as a dialogue between Sage Parasara and Maitreya covering cosmic cycles, geography, sages, and stories of Dhruva and Prahlada.',
    tradition: 'Mahapurana — Panchalakshana Classic',
    eraNote: '6 Amshas (books)',
    accentColor: '#B88636',
    coverSecondary: '#3C2314',
    totalChaptersCount: 6,
    featuredInIntro: true,
    tags: ['Preservation', 'Cosmology', 'Dhruva', 'Dharma'],
    estimatedMinutes: 10,
    chapters: [
      {
        id: 'vp-ch-1',
        number: 1,
        title: 'The All-Pervading Sustainer',
        sanskritTitle: 'प्रथमांशः',
        summary: 'Sage Parasara describes how the universe arises, abides, and rests within Vishnu.',
        readingMinutes: 5,
        verses: [
          {
            id: 'vp-1-1-31',
            number: '1.1.31',
            sanskrit:
              'विष्णोः सकाशादुद्भूतं जगत्तत्रैव च स्थितम्।\nस्थितिसंयमकर्तासौ जगतोऽस्य जगच्च सः॥',
            transliteration:
              'viṣṇoḥ sakāśād udbhūtaṁ jagat tatraiva ca sthitam |\nsthiti-saṁyama-kartāsau jagato ’sya jagac ca saḥ ||',
            english:
              'This universe arises from Vishnu and abides within Him alone; He is its sustainer and resolver, and indeed He is the universe itself.',
            hindi:
              'यह जगत् श्रीविष्णु से ही उत्पन्न हुआ है और उन्हीं में स्थित है। वे ही इस जगत् की स्थिति और लय के कर्ता हैं, और वे स्वयं ही यह जगत् हैं।',
            commentary:
              'In the Vishnu Purana, reverence for the divine naturally translates into reverence for the entire natural world.',
          },
        ],
      },
    ],
  },
  {
    id: 'rigveda',
    title: 'Rigveda',
    sanskritTitle: 'ऋग्वेदः',
    category: 'Vedas',
    subtitle: 'Hymns of Dawn, Fire & Cosmic Truth',
    description:
      'The oldest surviving monument of Vedic literature — 1,028 poetic hymns (Suktas) organized across 10 Mandalas, contemplating light, truth (Rta), unity, and the mystery of creation.',
    tradition: 'Shruti — First of the Four Vedas',
    eraNote: '10 Mandalas · 1,028 Suktas',
    accentColor: '#F28C28',
    coverSecondary: '#4A1D12',
    totalChaptersCount: 10,
    featuredInIntro: true,
    tags: ['Vedic Hymns', 'Agni', 'Rta', 'Unity'],
    estimatedMinutes: 12,
    chapters: [
      {
        id: 'rv-ch-1',
        number: 1,
        title: 'Mandala 1 — Light & The One Truth',
        sanskritTitle: 'प्रथममण्डलम्',
        summary: 'The opening hymn to Agni and the celebrated declaration of unity in diversity.',
        readingMinutes: 6,
        verses: [
          {
            id: 'rv-1-1-1',
            number: '1.1.1',
            sanskrit:
              'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम्।\nहोतारं रत्नधातमम्॥',
            transliteration:
              'agnim īḷe purohitaṁ yajñasya devam ṛtvijam |\nhotāraṁ ratna-dhātamam ||',
            english:
              'I praise Agni, the sacred flame placed foremost, the radiant priest of the offering, who invokes harmony and bestows the finest treasures.',
            hindi:
              'मैं यज्ञ के पुरोहित, दिव्य प्रकाशरूप, ऋत्विज, होता और उत्तम रत्नों को धारण करने वाले अग्नि की स्तुति करता हूँ।',
            commentary:
              'The very first word of the Rigveda is "Agni" — fire, warmth, light, and transformative awareness leading the seeker forward.',
            glossary: [
              { term: 'agnim', devanagari: 'अग्निम्', meaning: 'sacred fire, illuminating light' },
              { term: 'purohitam', devanagari: 'पुरोहितम्', meaning: 'placed foremost, guide' },
              { term: 'yajñasya', devanagari: 'यज्ञस्य', meaning: 'of sacred offering/harmony' },
            ],
          },
          {
            id: 'rv-1-164-46',
            number: '1.164.46',
            sanskrit: 'एकं सद्विप्रा बहुधा वदन्ति॥',
            transliteration: 'ekaṁ sad viprā bahudhā vadanti ||',
            english: 'Truth is One; the wise speak of It by many names.',
            hindi: 'सत्य एक ही है; ज्ञानी जन उसे अनेक नामों से पुकारते हैं।',
            commentary:
              'One of humanity’s most cherished expressions of spiritual pluralism — recognizing deep unity across diverse paths and names.',
            glossary: [
              { term: 'ekam', devanagari: 'एकम्', meaning: 'one' },
              { term: 'sat', devanagari: 'सत्', meaning: 'Truth, Being' },
              { term: 'viprāḥ', devanagari: 'विप्राः', meaning: 'the wise, seers' },
              { term: 'bahudhā', devanagari: 'बहुधा', meaning: 'in many ways' },
            ],
          },
        ],
      },
      {
        id: 'rv-ch-3',
        number: 3,
        title: 'Mandala 3 — The Gayatri Invocation',
        sanskritTitle: 'तृतीयमण्डलम्',
        summary: 'Sage Vishvamitra’s radiant prayer awakening the light of clear understanding.',
        readingMinutes: 4,
        verses: [
          {
            id: 'rv-3-62-10',
            number: '3.62.10',
            sanskrit:
              'ॐ भूर्भुवः स्वः।\nतत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि।\nधियो यो नः प्रचोदयात्॥',
            transliteration:
              'oṁ bhūr bhuvaḥ svaḥ |\ntat savitur vareṇyaṁ bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt ||',
            english:
              'We meditate upon the adorable radiance of the Divine Sun, Savitr; may that sacred light illuminate and inspire our intellect.',
            hindi:
              'हम उस प्राणस्वरूप, दुःखनाशक, सुखस्वरूप परम तेजोमय परमात्मा का ध्यान करते हैं; वह हमारी बुद्धि को सन्मार्ग पर प्रेरित करे।',
            commentary:
              'Recited across generations at dawn, the Gayatri Mantra asks not for possessions, but for an illuminated, compassionate mind ("dhiyo yo naḥ pracodayāt").',
          },
        ],
      },
    ],
  },
  {
    id: 'yajurveda',
    title: 'Yajurveda',
    sanskritTitle: 'यजुर्वेदः',
    category: 'Vedas',
    subtitle: 'Prayers of Harmony & Living Peace',
    description:
      'The Veda of sacred action and mindful ritual (Yajus), culminating in the luminous Shanti Mantras and the Isha Upanishad — calling for peace across sky, earth, waters, and hearts.',
    tradition: 'Shruti — Shukla & Krishna Recensions',
    eraNote: '40 Adhyayas (Shukla Vajasaneyi)',
    accentColor: '#0E7C66',
    coverSecondary: '#0A2C26',
    totalChaptersCount: 40,
    featuredInIntro: true,
    tags: ['Shanti', 'Peace', 'Mindfulness', 'Vedas'],
    estimatedMinutes: 9,
    chapters: [
      {
        id: 'yv-ch-36',
        number: 36,
        title: 'Shanti Sukta — Universal Peace',
        sanskritTitle: 'शान्तिपाठः',
        summary: 'A majestic invocation of harmony throughout the cosmos.',
        readingMinutes: 5,
        verses: [
          {
            id: 'yv-36-17',
            number: '36.17',
            sanskrit:
              'ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः\nपृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः\nसर्वं शान्तिः शान्तिरेव शान्तिः\nसा मा शान्तिरेधि॥\nॐ शान्तिः शान्तिः शान्तिः॥',
            transliteration:
              'oṁ dyauḥ śāntir antarikṣaṁ śāntiḥ\npṛthivī śāntir āpaḥ śāntir oṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntir viśvedevāḥ śāntir brahma śāntiḥ\nsarvaṁ śāntiḥ śāntir eva śāntiḥ\nsā mā śāntir edhi ||',
            english:
              'May peace radiate through the heavens, the sky, and the earth. May peace flow in the waters, herbs, and forests. May all cosmic powers and the Supreme Reality be peaceful; may peace itself blossom within us.',
            hindi:
              'द्युलोक, अन्तरिक्ष, पृथ्वी, जल, औषधियाँ, वनस्पतियाँ, समस्त देवता, ब्रह्म और सम्पूर्ण जगत् शान्तिमय हो; वही शान्ति हमें प्राप्त हो।',
            commentary:
              'An ecological prayer centuries ahead of its time — recognizing that personal peace is inseparable from planetary harmony.',
          },
        ],
      },
    ],
  },
  {
    id: 'ramayana',
    title: 'Ramayana',
    sanskritTitle: 'श्रीमद्वाल्मीकिरामायणम्',
    category: 'Itihasa',
    subtitle: 'The Eternal Epic of Dharma & Devotion',
    description:
      'Composed by Adi Kavi Valmiki, this beloved epic traces the life of Sri Rama, Mata Sita, Lakshmana, and Hanuman — celebrating integrity, courage, family love, and selfless service.',
    tradition: 'Itihasa — 7 Kandas',
    eraNote: '24,000 Shlokas by Maharishi Valmiki',
    accentColor: '#C94524',
    coverSecondary: '#3E1112',
    totalChaptersCount: 7,
    featuredInIntro: true,
    tags: ['Rama', 'Sita', 'Hanuman', 'Integrity'],
    estimatedMinutes: 14,
    chapters: [
      {
        id: 'ram-ch-1',
        number: 1,
        title: 'Bala Kanda — The Quest for True Character',
        sanskritTitle: 'बालकाण्डम्',
        summary: 'Valmiki asks Sage Narada who embodies courage, truth, kindness, and steadfastness.',
        readingMinutes: 6,
        verses: [
          {
            id: 'ram-1-1-2',
            number: '1.1.2',
            sanskrit:
              'को न्वस्मिन्साम्प्रतं लोके गुणवान्कश्च वीर्यवान्।\nधर्मज्ञश्च कृतज्ञश्च सत्यवाक्यो दृढव्रतः॥',
            transliteration:
              'ko nv asmin sāmprataṁ loke guṇavān kaś ca vīryavān |\ndharmajñaś ca kṛtajñaś ca satya-vākyo dṛḍha-vrataḥ ||',
            english:
              'Who in this world today is virtuous and courageous, knower of dharma, grateful, truthful in speech, and firm in noble vows?',
            hindi:
              'इस संसार में आज कौन गुणवान, पराक्रमी, धर्मज्ञ, कृतज्ञ, सत्यवादी और दृढ़व्रती है?',
            commentary:
              'The Ramayana opens not with a question about power or conquest, but with a timeless inquiry into human character — placing gratitude ("kṛtajñaḥ") right beside truth and courage.',
            glossary: [
              { term: 'guṇavān', devanagari: 'गुणवान्', meaning: 'virtuous, noble' },
              { term: 'kṛtajñaḥ', devanagari: 'कृतज्ञः', meaning: 'grateful, remembering kindness' },
              { term: 'dṛḍha-vrataḥ', devanagari: 'दृढव्रतः', meaning: 'steadfast in vow' },
            ],
          },
          {
            id: 'ram-dh-1',
            number: '1.21',
            sanskrit: 'रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः॥',
            transliteration: 'rāmo vigrahavān dharmaḥ sādhuḥ satya-parākramaḥ ||',
            english: 'Rama is dharma embodied — gentle, righteous, and valiant in truth.',
            hindi: 'श्रीराम साक्षात् मूर्तिमान् धर्म हैं; वे साधुस्वभाव और सत्यपराक्रमी हैं।',
            commentary:
              'A concise portrait of leadership anchored in empathy and unwavering ethical clarity.',
          },
        ],
      },
    ],
  },
  {
    id: 'mahabharata',
    title: 'Mahabharata',
    sanskritTitle: 'महाभारतम्',
    category: 'Itihasa',
    subtitle: 'The Vast Saga of Human Choices & Wisdom',
    description:
      'Compiled by Sage Vyasa, the world’s longest epic weaves complex human stories with profound ethical dialogues — including the Bhagavad Gita, Vidura Niti, and the Yaksha Prashna.',
    tradition: 'Itihasa — 18 Parvas',
    eraNote: 'Often called the Fifth Veda',
    accentColor: '#8B2635',
    coverSecondary: '#260A14',
    totalChaptersCount: 18,
    featuredInIntro: true,
    tags: ['Vyasa', 'Yaksha Prashna', 'Ethics', 'Dharma'],
    estimatedMinutes: 15,
    chapters: [
      {
        id: 'mb-ch-1',
        number: 1,
        title: 'Yaksha Prashna — What Sustains Us?',
        sanskritTitle: 'वनपर्व — यक्षप्रश्नः',
        summary: 'Yudhishthira’s lucid answers at the enchanted lake on happiness, friendship, and dharma.',
        readingMinutes: 6,
        verses: [
          {
            id: 'mb-3-313',
            number: '3.313.128',
            sanskrit: 'धर्मो रक्षति रक्षितः॥',
            transliteration: 'dharmo rakṣati rakṣitaḥ ||',
            english: 'Dharma protects those who protect dharma.',
            hindi: 'जो धर्म की रक्षा करता है, धर्म उसकी रक्षा करता है।',
            commentary:
              'Spoken by Yudhishthira when tested on what sustains a society, reminding us that integrity is not a burden but a shield.',
          },
          {
            id: 'mb-ahimsa',
            number: '13.116.37',
            sanskrit: 'अहिंसा परमो धर्मः धर्महिंसा तथैव च॥',
            transliteration: 'ahiṁsā paramo dharmaḥ dharma-hiṁsā tathaiva ca ||',
            english: 'Non-harming (ahimsa) is the highest virtue; safeguarding righteousness stands alongside it.',
            hindi: 'अहिंसा परम धर्म है; और धर्म की रक्षा के लिए आवश्यक कर्तव्य भी उसी का अंग है।',
            commentary:
              'Invites nuanced ethical reflection: compassion is always primary, yet it must be paired with courage to protect the vulnerable.',
          },
        ],
      },
    ],
  },
  {
    id: 'isha-upanishad',
    title: 'Isha Upanishad',
    sanskritTitle: 'ईशावास्योपनिषद्',
    category: 'Upanishads',
    subtitle: 'Living Joyfully Without Possessiveness',
    description:
      'Eighteen razor-sharp verses forming the final chapter of the Shukla Yajurveda, inviting seekers to see sacred presence pervading every leaf, river, and heartbeat.',
    tradition: 'Principal Upanishad (Vedanta)',
    eraNote: '18 Mantras · Shukla Yajurveda Ch. 40',
    accentColor: '#1BA9A0',
    coverSecondary: '#0C2D36',
    totalChaptersCount: 1,
    featuredInIntro: false,
    tags: ['Vedanta', 'Oneness', 'Renunciation', 'Peace'],
    estimatedMinutes: 7,
    chapters: [
      {
        id: 'iu-ch-1',
        number: 1,
        title: 'The Sacred in Everything',
        sanskritTitle: 'ईशावास्यम्',
        summary: 'Seeing the divine in all beings and acting freely without greed.',
        readingMinutes: 5,
        verses: [
          {
            id: 'iu-1-1',
            number: '1.1',
            sanskrit:
              'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥',
            transliteration:
              'īśā vāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat |\ntena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||',
            english:
              'All this — whatever moves in this ever-changing universe — is enveloped by the Divine. Enjoy life with a spirit of letting go; do not covet anyone’s wealth.',
            hindi:
              'इस परिवर्तनशील जगत् में जो कुछ भी है, वह सब ईश्वर से व्याप्त है। त्यागपूर्वक उसका उपभोग करो; किसी के धन का लोभ मत करो।',
            commentary:
              'A timeless guide to sustainable, joyful living: gratitude replaces grasping when everything is experienced as a sacred trust.',
          },
        ],
      },
    ],
  },
];

export const DAILY_SHLOKA = {
  scriptureId: 'bhagavad-gita',
  chapterId: 'bg-ch-2',
  verseId: 'bg-2-47',
  sourceLabel: 'Bhagavad Gita 2.47',
};

export function getScriptureById(id: string): Scripture | undefined {
  return SCRIPTURES.find((s) => s.id === id);
}
