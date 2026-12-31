import { archivePage, hadith, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Aqidah of Shaykh Ali ibn Abu Bakr as-Sakran",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(...hadith("muslim", "8a")),
          archivePage("mukhkhIbadah", "p. 257", 256),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
            translit: "Ashhadu an lā ilāha illallāhu waḥdahū lā sharīka lah",
            translation:
              "I bear witness that there is no god but Allah, alone, without partner,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَشْهَدُ أَنَّ سَيِّدَنَا مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
            translit: "Wa ashhadu anna sayyidanā Muḥammadan ‛abduhū wa rasūluh",
            translation:
              "and I bear witness that our master Muhammad is His servant and Messenger.",
          }),
          new DhikrEntryModel({
            arabic: "آمَنْتُ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ",
            translit:
              "Āmantu billāhi wa malā’ikatihī wa kutubihī wa rusulihī wal yawmil ākhir",
            translation:
              "I believe in Allah, His angels, His books, His messengers and the Last Day,",
          }),
          new DhikrEntryModel({
            arabic: "وَبِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
            translit: "wa bil qadari khayrihī wa sharrih",
            translation: "and in destiny, its good and its evil.",
          }),
          new DhikrEntryModel({
            arabic: "صَدَقَ اللَّهُ وَصَدَقَ رَسُولُهُ",
            translit: "Ṣadaqallāhu wa ṣadaqa rasūluh",
            translation:
              "Allah has spoken the truth, and His Messenger has spoken the truth.",
          }),
          new DhikrEntryModel({
            arabic: "صَدَقَ اللَّهُ وَصَدَقَ رُسُلُهُ",
            translit: "Ṣadaqallāhu wa ṣadaqa rusuluh",
            translation:
              "Allah has spoken the truth, and His messengers have spoken the truth.",
          }),
          new DhikrEntryModel({
            arabic: "آمَنْتُ بِالشَّرِيعَةِ",
            translit: "Āmantu bish sharī‛ah",
            translation: "I believe in the Sacred Law,",
          }),
          new DhikrEntryModel({
            arabic: "وَصَدَّقْتُ بِالشَّرِيعَةِ",
            translit: "wa ṣaddaqtu bish sharī‛ah",
            translation: "and I affirm the truth of the Sacred Law.",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كُنْتُ قُلْتُ شَيْئًا خِلَافَ الْإِجْمَاعِ رَجَعْتُ عَنْهُ",
            translit: "Wa in kuntu qultu shay’an khilāfal ijmā‛ raja‛tu ‛anh",
            translation:
              "If I have said anything contrary to the consensus, I retract it,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَبَرَّأْتُ مِنْ كُلِّ دِينٍ يُخَالِفُ دِينَ الْإِسْلَامِ",
            translit: "wa tabarra’tu min kulli dīnin yukhālifu dīnal islām",
            translation:
              "and I disassociate myself from every religion that contradicts the religion of Islam.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أُؤْمِنُ بِمَا تَعْلَمُ أَنَّهُ الْحَقُّ عِنْدَكَ",
            translit: "Allāhumma innī u’minu bimā ta‛lamu annahul ḥaqqu ‛indak",
            translation:
              "O Allah, I believe in what You know to be the truth with You,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَبْرَأُ إِلَيْكَ مِمَّا تَعَلَمُ أَنَّهُ الْبَاطِلُ عِنْدَكَ",
            translit: "wa abra’u ilayka mimmā ta‛lamu annahul bāṭilu ‛indak",
            translation:
              "and I disown before You what You know to be falsehood with You,",
          }),
          new DhikrEntryModel({
            arabic: "فَخُذْ مِنِّي جُمَلًا وَلَا تُطَالِبنِي بِالتَّفْصِيلِ",
            translit: "fa khudh minnī jumalan wa lā tuṭālibnī bit tafṣīl",
            translation:
              "so accept from me my belief in general terms and do not hold me to account for the details.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            ...hadith("tirmidhi", "3577"),
            ...hadith("bukhari", "6307"),
          ),
          archivePage("mukhkhIbadah", "p. 257", 256),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
            translit: "Astaghfirullāhal ‛aẓīma wa atūbu ilayh",
            translation:
              "I seek forgiveness of Allah, the Magnificent, and I repent to Him.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("ibnmajah", "4252")),
          archivePage("mukhkhIbadah", "p. 257", 256),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "نَدِمْتُ مِنْ كُلِّ شَرٍّ",
            translit: "Nadimtu min kulli sharr",
            translation: "I regret every evil.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("bukhari", "3435")),
          archivePage("mukhkhIbadah", "p. 257", 256),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
            translit: "Ashhadu an lā ilāha illā Allāhu waḥdahu lā sharīka lah",
            translation:
              "I bear witness that there is no god but Allah, alone, without partner,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَشْهَدُ أَنَّ سَيِّدَنَا مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
            translit: "wa ashhadhu anna Muḥammadan ʿabduhu wa rasūluh",
            translation:
              "and I bear witness that our master Muhammad is His servant and Messenger,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ عِيسَى عَبْدُ اللَّهِ وَرَسُولُهُ وَابْنُ أَمَتِهِ",
            translit: "wa anna ʿĪsā ʿabdu l-Lāhi wa rasūluh wa ibnu amatih",
            translation:
              "and that Jesus is the servant of Allah and His Messenger, the son of His maidservant,",
          }),
          new DhikrEntryModel({
            arabic: "وَكَلِمَتُهُ أَلْقَاهَا إِلَى مَرْيَمَ وَرُوحٌ مِنْهُ",
            translit: "wa kalimatuhu alqāhā ilā Maryam wa rūḥun minh",
            translation:
              "and His Word which He cast to Mary, and a spirit from Him,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ الْجَنَّةَ حَقٌ",
            translit: "wa anna al-Jannata ḥaqq",
            translation: "and that Paradise is true,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ النَّارَ حَقٌ",
            translit: "wa anna an-Nāra ḥaqq",
            translation: "and that the Fire is true,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ كُلَّ مَا أَخْبَرَ بِهِ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ حَقٌّ",
            translit:
              "wa anna kulla mā akhbara bihī rasūlullāhi ṣallallāhu ‛alayhi wa ālihī wa sallama ḥaqq",
            translation:
              "and that everything the Messenger of Allah, may Allah bless him and his family and grant them peace, informed of is true,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ خَيْرَ الدُّنْيَا وَالْآخِرَةِ فِي تَقْوَى اللَّهِ وَطَاعَتِهِ",
            translit:
              "a anna khayra al-dunyā wa al-ākhirati fī taqwā Allāhi wa ṭāʿatih",
            translation:
              "and that the best of this world and the Hereafter lies in fearing Allah and obeying Him,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ شَرَّ الدُّنْيَا وَالْآخِرَةِ فِي مَعْصِيَةِ اللَّهِ وَمُخَالَفَتِهِ",
            translit:
              "wa anna sharra al-dunyā wa al-ākhirati fī maʿṣiyati lLāhi wa mukhālafatih",
            translation:
              "and that the worst of this world and the Hereafter lies in disobeying Allah and opposing Him,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ السَّاعَةَ آتِيَةٌ لَا رَيْبَ فِيهَا",
            translit: "wa anna al-sāʿah ātīyatun lā rayba fīhā",
            translation:
              "and that the Hour is coming, there is no doubt about it,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنَّ اللَّهَ يَبْعَثُ مَنْ فِي الْقُبُورِ",
            translit: "wa anna Allāha yabʿathu man fī l-qubūr.",
            translation: "and that Allah will resurrect those in the graves.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            shamelaPage("ihya", "4/508", 1667),
            shamelaPage("tabaraniDua", "p. 131", 357),
            ...hadith("muslim", "234b"),
          ),
          archivePage("mukhkhIbadah", "p. 258", 257),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
            translit: "Ashhadu an lā ilāha illā Allāhu waḥdahu lā sharīka lah,",
            translation:
              "I bear witness that there is no god but Allah, alone, without partner,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَشْهَدُ أَنَّ سَيِّدَنَا مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
            translit: "wa ashhadhu anna Muḥammadan ʿabduhu wa rasūluh.",
            translation:
              "and I bear witness that our master Muhammad is His servant and Messenger.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ أُفْنِي بِهَا عُمْرِي",
            translit: "Lā ilāha illā Allahu ufnī bihā ʿumrī.",
            translation: "There is no god but Allah; with it I spend my life.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ أَدْخُلُ بِهَا قَبْرِي",
            translit: "Lā ilāha illā Allāhu adkhulu bihā qabrī.",
            translation: "There is no god but Allah; with it I enter my grave.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ أَخْلُو بِهَا وَحْدِي",
            translit: "Lā ilāha illā Allāhu akhlū bihā waḥdī.",
            translation:
              "There is no god but Allah; with it I am alone by myself.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ أَلْقَى بِهَا رَبِّي",
            translit: "Lā ilāha illā Allāhu alqā bihā Rabbī.",
            translation: "There is no god but Allah; with it I meet my Lord.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ قَبْلَ كُلِّ شَيْءٍ",
            translit: "Lā ilāha illā Allāhu qabla kulli shayʾ.",
            translation: "There is no god but Allah, before everything.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ بَعْدَ كُلِّ شَيْءٍ",
            translit: "Lā ilāha illā Allāhu baʿda kulli shayʾ.",
            translation: "There is no god but Allah, after everything.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ يَبْقَى رَبُّنَا وَيَفْنَى كُلُّ شَيْءٍ",
            translit:
              "Lā ilāha illā Allāhu yabqā Rabbunā wa yafnā kullu shayʾ.",
            translation:
              "There is no god but Allah; our Lord remains and everything perishes.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ نَسْتَغْفِرُ اللَّهَ",
            translit: "Lā ilāha illā Allāhu, nastaghfiru l-Lāh.",
            translation:
              "There is no god but Allah; we seek forgiveness of Allah.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ نَسْتَغْفِرُ اللَّهَ",
            translit: "Lā ilāha illā Allāhu, nastaghfiru l-Lāh.",
            translation:
              "There is no god but Allah; we seek forgiveness of Allah.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ نَسْتَغْفِرُ اللَّهَ",
            translit: "Lā ilāha illā Allāhu, nastaghfiru l-Lāh.",
            translation:
              "There is no god but Allah; we seek forgiveness of Allah.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ نَتُوبُ إِلَى اللَّهِ",
            translit: "Lā ilāha illā Allāhu natūbu ilā Allāh.",
            translation: "There is no god but Allah; we repent to Allah.",
          }),
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ صَلَّى اللَّهَ عَلَيْهِ وَآلِهِ وَسَلَّمَ",
            translit:
              "Lā ilāha illā Allāhu, Muḥammadun rasūlu Allāh, ṣallā Allāhu ʿalayhi wa ālihi wa sallim.",
            translation:
              "There is no god but Allah; Muhammad is the Messenger of Allah, may Allah bless him and his family and grant them peace.",
          }),
        ],
      }),
    ],
  }),
];
