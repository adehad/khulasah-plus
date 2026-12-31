import {
  beautifyWithAfiyah,
  bestRemembrance,
  bismillahLaYadurr,
  entrustToAllah,
  fourPhrases,
  goodEnding,
  hasbunallah,
  istiadhahSamiAlim,
  istighfarOtherTimes,
  kalimatTammat,
  latifanBiKhalqih,
  shortSalawat,
  tasbihAzim,
} from "@/data/shared/hadith";
import {
  baqarah_285_286,
  fatihah_1,
  fatihah_2,
  fatihah_3,
  fatihah_4,
  fatihah_5,
  fatihah_6,
  fatihah_7,
  hashr_21,
  hashr_22,
  hashr_23,
  hashr_24_verse,
  saffat_180,
  saffat_181,
  saffat_182,
} from "@/data/shared/quran-partial";
import {
  archivePage,
  fabricated,
  hadith,
  occasion,
  partial,
  shamelaPage,
} from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Ratib al-Attas",
    instruction: "The Ratib of al-Imam Umar bin Abdurrahman al-Attas",
    entries: [
      new DhikrModel({
        citations: [...partial(archivePage("mukhkhIbadah", "p. 243", 242))],
        entries: [
          new DhikrEntryModel({
            arabic: "الْفَاتِحَة إِلَى حَضْرَةِ النَّبِيِّ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيهِ وَسَلَّمَ",
            translit:
              "Alfātiḥatu ilā ḥaḍratin nabiyyi sayyidinā Muḥammadin ṣallallāhu ‛alayhi wa ālihī wa sallam",
            translation:
              "The Fātiḥah to the presence of the Prophet, our master Muhammad, may Allāh bless him and grant him peace.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("bukhari", "5006"), ...hadith("muslim", "806")),
          archivePage("mukhkhIbadah", "p. 244", 243),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ",
            translit: "A‛ūdhu billāhi minash-shayṭānir rajīm.",
            translation: "I seek refuge in Allāh from the accursed Satan.",
          }),
          fatihah_1(),
          fatihah_2(),
          fatihah_3(),
          fatihah_4(),
          fatihah_5(),
          fatihah_6(),
          fatihah_7(),
          new DhikrEntryModel({
            arabic: "آمِين",
            translit: "Āmīn",
            translation: "Āmīn.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...istiadhahSamiAlim,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 244", 243),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِٱللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيم",
            translit: "A‛ūdhu billāhis samī‛il ‛alīmi minash-shayṭānir rajīm.",
            translation:
              "I seek refuge in Allāh, the All-Hearing, the All-Knowing, from the accursed Satan.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            ...occasion(
              ...hadith("tirmidhi", "2922"),
              shamelaPage("ahmad", "33/421", 16725),
              shamelaPage("adhkar", "p. 166", 209),
            ),
          ),
          archivePage("mukhkhIbadah", "p. 244", 243),
          ...partial(archivePage("qirtas", "p. 112", 112)),
        ],
        entries: [hashr_21(), hashr_22(), hashr_23(), hashr_24_verse()],
      }),
      new DhikrModel({
        citations: [
          ...istiadhahSamiAlim,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِٱللَّهِ السَّمِيعِ الْعَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
            translit: "A‛ūdhu billāhis samī‛il ‛alīmi minash-shayṭānir rajīm.",
            translation:
              "I seek refuge in Allāh, the All-Hearing, the All-Knowing, from the accursed Satan.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...kalimatTammat,
          archivePage("qirtas", "p. 2", 2),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَق",
            translit: "A‛ūdhu bikalimātillāhit tāmmāti min sharri mā khalaq.",
            translation:
              "I seek refuge in the perfect words of Allāh from the evil of what He has created.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...bismillahLaYadurr,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "بِسْمِ ٱللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَىْءٌ فِى الْأَرْضِ وَلَا فِى السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيم",
            translit:
              "Bismillāhilladhī lā yaḍurru ma‛asmihī shay’un fil’arḍi wa lā fissamā’i wa huwas samī‛ul ‛alīm.",
            translation:
              "In the name of Allāh, with Whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...fabricated(shamelaPage("ibnSunni", "p. 298", 638)),
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّهِ الْعَلِيِّ الْعَظِيم",
            translit:
              "Bismillāhir raḥmānir raḥīm, wa lā ḥawla wa lā quwwata illā billāhil ‛aliyyil ‛aẓīm.",
            translation:
              "In the name of Allāh, the Most Gracious, the Most Merciful. There is no might and no power except with Allāh, the Most High, the Most Great.",
            repeat: 10,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
            translit: "Bismillāhir raḥmānir raḥīm.",
            translation:
              "In the name of Allāh, the Most Gracious, the Most Merciful.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("abudawud", "5095"), ...hadith("ahmad", "471")),
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "بِسْمِ ٱللَّهِ تَحَصَّنَّا بِٱللَّهِ بِسْمِ ٱللَّهِ تَوَكَّلْنَا بِٱللَّهِ",
            translit:
              "Bismillāhi taḥaṣṣanā billāh, Bismillāhi tawakkalnā billāh.",
            translation:
              "In the name of Allāh we take shelter in Allāh; in the name of Allāh we place our trust in Allāh.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("ahmad", "471")),
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "بِسْمِ ٱللَّهِ آمَنَّا بِٱللَّهِ وَمَنْ يُؤْمِنْ بِٱللَّهِ لَا خَوْفٌ عَلَيْه",
            translit:
              "Bismillāhi āmannā billāh, wa mayyu’mim billāhi lā khawfun ‛alayhi.",
            translation:
              "In the name of Allāh we believe in Allāh; and whoever believes in Allāh, there is no fear upon him.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ٱللَّهِ عَزَّ ٱللَّه سُبْحَانَ ٱللَّهِ جَلَّ ٱللَّه",
            translit: "Subḥānallāhi ‛azzallāh, subḥānallāhi jallallāh.",
            translation:
              "Glory be to Allāh, Allāh is mighty; glory be to Allāh, Allāh is majestic.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...tasbihAzim,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ سُبْحَانَ ٱللَّهِ الْعَظِيم",
            translit: "Subḥānallāhi wa biḥamdihī, subḥānallāhil ‛aẓīm.",
            translation:
              "Glory and praise be to Allāh; glory be to Allāh, the Most Great.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...fourPhrases,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ٱللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا ٱللَّهُ وَٱللَّهُ أَكْبَر",
            translit:
              "Subḥānallāhi walḥamdulillāhi wa lā ilāha illallāhu wallāhu akbar.",
            translation:
              "Glory be to Allāh, and praise be to Allāh, and there is no god but Allāh, and Allāh is the Greatest.",
            repeat: 4,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...latifanBiKhalqih,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "يَا لَطِيفًا بِخَلْقِهِ يَا عَلِيمًا بِخَلْقِهِ يَا خَبِيرًا بِخَلْقِهِ اُلْطُفْ بِنَا يَا لَطِيفُ يَا عَلِيمُ يَا خَبِير",
            translit:
              "Yā laṭīfam bikhalqihī, yā ‛alīmam bikhalqihī, yā khabīram bikhalqihī; ulṭuf binā yā laṭīfu yā ‛alīmu, yā khabīru.",
            translation:
              "O You Who are Subtle with His creation, O You Who are All-Knowing of His creation, O You Who are All-Aware of His creation; be subtle with us, O Subtle One, O All-Knowing One, O All-Aware One.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(shamelaPage("nuzhatMajalis", "2/169", 382)),
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 245", 244),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "يَا لَطِيفًا لَمْ يَزَلْ اُلْطُفْ بِنَا فِيمَا نَزَلْ إِنَّكَ لَطِيفٌ لَمْ تَزَلْ اُلْطُفْ بِنَا وَالْمُسْلِمِين",
            translit:
              "Yā laṭīfal lam yazal ulṭuf binā fīmā nazala innaka laṭīful lam tazal ulṭuf binā wal muslimīn.",
            translation:
              "O You Who have always been Subtle, be subtle with us in what has befallen us. Indeed You are Subtle and have never ceased to be; be subtle with us and with the Muslims.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...bestRemembrance,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "لَآ إِلَٰهَ إِلَّا ٱللَّهُ",
            translit: "Lā ilāha illallāh",
            translation: "There is no god but Allāh.",
            repeat: 40,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            archivePage("qirtas", "p. 113", 113),
            archivePage("mukhkhIbadah", "p. 246", 245),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "مُحَمَّدٌ رَسُوْلُ ٱللَّهِ صَلَّى ٱللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ",
            translit:
              "Muḥammadur Rasūlullāhi ṣallallāhu ‛alayhi wa ālihī wa sallam.",
            translation:
              "Muhammad is the Messenger of Allāh, may Allāh bless him and his family and grant them peace.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...hasbunallah,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "حَسْبُنَا ٱللَّهُ وَنِعْمَ الْوَكِيلُ",
            translit: "Ḥasbunallāha wa ni‛mal wakīl.",
            translation:
              "Allāh is sufficient for us, and He is the best Disposer of affairs.",
            repeat: 7,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...shortSalawat,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ عَلَّى مُحَمَّد اللَّهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ",
            translit:
              "Allāhumma ṣalli ‛alā Muḥammad, Allāhumma ṣalli ‛alayhi wa sallim.",
            translation:
              "O Allāh, bestow blessings upon Muhammad. O Allāh, bestow blessings and peace upon him.",
            repeat: 10,
          }),
        ],
      }),
      new DhikrModel({
        citations: [archivePage("mukhkhIbadah", "p. 246", 245)],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ عَلَّى مُحَمَّد يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ",
            translit:
              "Allāhumma ṣalli ‛alā Muḥammad, Yā Rabbi ṣalli ‛alayhi wa sallim.",
            translation:
              "O Allāh, bestow blessings upon Muhammad. O Lord, bestow blessings and peace upon him.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...istighfarOtherTimes,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَسْتَغْفِرُ ٱللَّهَ",
            translit: "Astaghfirullāh",
            translation: "I seek forgiveness from Allāh.",
            repeat: 11,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          archivePage("mukhkhIbadah", "p. 246", 245),
          ...partial(archivePage("qirtas", "p. 113", 113)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "تَائِبُونَ إِلَى ٱللَّه",
            translit: "Tā’ibūna ilallāh.",
            translation: "We repent to Allāh.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...goodEnding,
          archivePage("qirtas", "p. 113", 113),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "يَا ٱللَّهُ بِهَا يَا ٱللَّهُ بِهَا يَا ٱللَّهُ بِحُسْنِ الْخَاتِمَةِ",
            translit:
              "Yā Allāhu bihā, Yā Allāhu bihā, Yā Allāhu biḥusnil khātimah.",
            translation:
              "O Allāh, by it; O Allāh, by it; O Allāh, with a good ending.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(...hadith("bukhari", "4008"))),
          ...partial(...hadith("muslim", "806", "126")),
          archivePage("qirtas", "p. 114", 114),
          archivePage("mukhkhIbadah", "p. 246", 245),
        ],
        entries: [...baqarah_285_286()],
      }),
      new DhikrModel({
        instruction: "Then read:",
        citations: [archivePage("mukhkhIbadah", "p. 247", 246)],
        entries: [
          new DhikrEntryModel({
            arabic:
              "الْفَاتِحَة إِلَى رُوحِ سَيِّدِنَا وَحَبِيبِنَا وَشَفِيْعِنَا رَسُولِ ٱللَّهِ مُحَمَّدِ بْنِ عَبْدِ ٱللَّهِ",
            translit:
              "Alfātiḥata ilā rūḥi sayyidinā wa ḥabībinā wa shafī‛inā rasūlillāh, Muḥammadibni ‛abdillāh,",
            translation:
              "The Fātiḥah to the soul of our master, our beloved and our intercessor, the Messenger of Allāh, Muhammad son of ‛Abdullāh,",
          }),
          new DhikrEntryModel({
            arabic: "وَآلِهِ وَأَصْحَابِهِ وَأَزْوَاجِهِ وَذُرِّيَّـتِهِ",
            translit: "wa ālihī wa aṣḥābihī wa azwājihī wa dhurriyyatihī,",
            translation:
              "and to his family, his companions, his wives and his descendants,",
          }),
          new DhikrEntryModel({
            arabic:
              "أَنَّ ٱللَّهَ يُعْلِي دَرَجَاتِهِمْ فِى الْجَنَّةِ وَيَنْفَعُنَا بِأَسْرَارِهِمْ وَأَنْوَارِهِمْ وَعُلُومِهِمْ فِي الدِّينِ وَالدُّنْـيَا وَالْآخِرَةِ",
            translit:
              "annallāha yu‛lī darajātihim fil jannah, wa yanfa‛unā bi’asrārihim wa anwārihim wa ‛ulūmihim fiddīni waddunyā wal’ākhirati,",
            translation:
              "that Allāh raise their ranks in Paradise and benefit us through their secrets, their lights and their knowledge in this world, in religion and in the Hereafter;",
          }),
          new DhikrEntryModel({
            arabic:
              "وَيَجْعَلُنَا مِنْ حِزْبِهِمْ وَيَرْزُقُنَا مَحَبَّتَهُمْ وَيَتَوَفَّانَا عَلَى مِلَّتِهِمْ وَيَحْشُرُنَا فِى زُمْرَتِهِمْ فِي خَيْرٍ وَلُطْفٍ وَعَافِـيَةٍ [بِسِرِّ الْفَاتِحَة]",
            translit:
              "wa yaj‛alunā min ḥizbihim, wa yarzuqunā maḥabbatahum, wa yatawaffānā ‛alā millatihim wa yaḥshurunā fī zumratihim fī khayrin wa luṭfin wa ‛āfiyatin [bisirril fātiḥah].",
            translation:
              "that He make us of their party, grant us love for them, cause us to die upon their path and gather us in their company, in goodness, gentleness and well-being, by the secret of the Fātiḥah.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [archivePage("mukhkhIbadah", "p. 247", 246)],
        entries: [
          new DhikrEntryModel({
            arabic: "الْفَاتِحَة إِلَى رُوحِ سَيِّدِنَا الْمُهَاجِرِ إِلَى ٱللَّهِ أَحْمَدِ بْنِ عِيْسَى",
            translit:
              "Alfātiḥata ilā rūḥi sayyidinal muhājiri ilallāhi Aḥmadabni ‛īsā",
            translation:
              "The Fātiḥah to the soul of our master, the one who migrated to Allāh, Aḥmad son of ‛Īsā,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَإِلَى رُوحِ سَيِّدِنَا الْأُسْتَاذِ الْأَعْظَمِ الْفَقِيهِ الْمُقَدَّمِ مُحَمَّدِ بْنِ عَلِي بَا عَلَوِي",
            translit:
              "wa ilā rūḥi sayyidinal ustādhil a‛ẓamil faqīhil muqaddami Muḥammadinibni ‛aliyyin bā‛alawī",
            translation:
              "and to the soul of our master, the greatest teacher, the jurist and leader, Muhammad son of ‛Alī Bā ‛Alawī,",
          }),
          new DhikrEntryModel({
            arabic: "وَأُصُوْلِهِمَا وَفُرُوْعِهِمْ وَذَوِي الْحُقُوقِ عَلَيْهِمْ أَجْمَعِيْن",
            translit:
              "wa uṣūlihimā wa furū‛ihim, wa dhawil ḥuqūqi ‛alayhim ajma‛īna",
            translation:
              "and to their forebears, their descendants and all those who have rights over them,",
          }),
          new DhikrEntryModel({
            arabic: "أَنَّ ٱللَّهَ يَغْفِرُ لَهُمْ وَيَرْحَمُهُمْ وَيُعْلِي دَرَجَاتِهِمْ فِي الْجَنَّةِ",
            translit:
              "annallāha yaghfiru lahum wa yarḥamuhum wa yu‛lī darajātihim fil jannah,",
            translation:
              "that Allāh forgive them, have mercy on them and raise their ranks in Paradise,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَيَنْفَعُنَا بِأَسْرَارِهِمْ وَأَنْوَارِهِمْ وَعُلُومِهِمْ فِي الدِّينِ وَالدُّنْـيَا وَالْآخِرَة [الْفَاتِحَة]",
            translit:
              "wa yanfa‛unā bi’asrārihim wa anwārihim wa ‛ulūmihim fiddīni waddunyā wal’ākhirati [al fātiḥah]",
            translation:
              "and benefit us through their secrets, their lights and their knowledge in this world, in religion and in the Hereafter.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [...partial(archivePage("mukhkhIbadah", "p. 247", 246))],
        entries: [
          new DhikrEntryModel({
            arabic:
              "الْفَاتِحَة إِلَى رُوحِ سَيِّدِنَا وَحَبِيبِنَا وَبَرَكَتِنَا صَاحِبِ الرَّاتِبِ قُطْبِ الْأَنْفَاسِ الْحَبِيبِ عُمَر بن عَبْدِ الرَّحْمَنِ الْعَطَّاس",
            translit:
              "Alfātiḥata ilā rūḥi sayyidinā wa ḥabībinā wa barakatinā ṣāḥibir rātibi quṭbil anfāsil ḥabībi ‛Umarabni ‛Abdirraḥmānil ‛Aṭṭāsi",
            translation:
              "The Fātiḥah to the soul of our master, our beloved and our blessing, the author of the Rātib, the Pole of the breaths, the beloved ‛Umar son of ‛Abd ar-Raḥmān al-‛Aṭṭās;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى رُوحِ الشَّيْخِ عَلِي بن عَبْدِ ٱللَّهِ بَا رَاس",
            translit: "wa ilā rūḥish shaykhi ‛Aliyyibni ‛Abdillāhi Bārāsi",
            translation:
              "and to the soul of the Shaykh ‛Alī son of ‛Abdullāh Bā Rās;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى رُوحِ الْحَبِيبِ عَبْدِ الرَّحْمَنِ بن عَقِيلِ الْعَطَّاس",
            translit: "wa ilā rūḥil ḥabībi ‛Abdir raḥmānibni ‛Aqīlil ‛Aṭṭās",
            translation:
              "and to the soul of the beloved ‛Abd ar-Raḥmān son of ‛Aqīl al-‛Aṭṭās;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى رُوحِ حُسَيْن بن عُمَر الْعَطَّاسِ وَإِخْوَانِهِ",
            translit: "wa ilā rūḥi Ḥusaynibni ‛Umaral ‛Aṭṭāsi wa ikhwānihī",
            translation:
              "and to the soul of Ḥusayn son of ‛Umar al-‛Aṭṭās and his brothers;",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ إِلَى رُوحِ عَقِيل وَعَبْدِ ٱللَّهِ وَصَالِح بَنِي عَبْدِ الرَّحْمَنِ الْعَطَّاس",
            translit:
              "thumma ilā rūḥi ‛Aqīlin wa ‛Abdillāhi wa Ṣāliḥibni ‛Abdirraḥmānil ‛Aṭṭāsi",
            translation:
              "then to the souls of ‛Aqīl, ‛Abdullāh and Ṣāliḥ, the sons of ‛Abd ar-Raḥmān al-‛Aṭṭās;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى رُوحِ الْحَبِيبِ عَلِي بن حَسَنِ الْعَطَّاسِ",
            translit: "wa ilā rūḥil ḥabībi ‛Aliyyibni Ḥasanil ‛Aṭṭāsi",
            translation:
              "and to the soul of the beloved ‛Alī son of Ḥasan al-‛Aṭṭās;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى رُوحِ الْحَبِيبِ أَحْمَدِ بن حَسَنِ الْعَطَّاسِ",
            translit: "wa ilā rūḥil ḥabībi Aḥmadabni Ḥasanil ‛Aṭṭāsi",
            translation:
              "and to the soul of the beloved Aḥmad son of Ḥasan al-‛Aṭṭās;",
          }),
          new DhikrEntryModel({
            arabic: "وَأُصُولِهِمْ وَفُرُوعِهِمْ وَذَوِي الْحُقُوقِ عَلَيْهِمْ أَجْمَعِينَ",
            translit:
              "wa uṣūlihim wa furū‛ihim wa dhawil ḥuqūqi ‛alayhim ajma‛īna",
            translation:
              "and to their forebears, their descendants and all those who have rights over them,",
          }),
          new DhikrEntryModel({
            arabic: "أَنَّ ٱللَّهَ يَغْفِرُ لَهُمْ وَيَرْحَمُهُمْ وَيُعْلِي دَرَجَاتِهِمْ فِي الْجَنَّةِ",
            translit:
              "annallāha yaghfiru lahum wa yarḥamuhum wa yu‛lī darajātihim fil jannah,",
            translation:
              "that Allāh forgive them, have mercy on them and raise their ranks in Paradise,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَيَنْفَعُنَا بِأَسْرَارِهِمْ وَأَنْوَارِهِمْ وَعُلُومِهِمْ وَنَفَحَـاتِهِمْ فِي الدِّينِ وَالدُّنْـيَا وَالْآخِرَة [الْفَاتِحَة]",
            translit:
              "wa yanfa‛unā bi’asrārihim wa anwārihim wa ‛ulūmihim fiddīni waddunyā wal’ākhirati, [al fātiḥah]",
            translation:
              "and benefit us through their secrets, their lights, their knowledge and their gifts in this world, in religion and in the Hereafter.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [archivePage("mukhkhIbadah", "p. 248", 247)],
        entries: [
          new DhikrEntryModel({
            arabic:
              "الْفَاتِحَة إِلَى أَرْوَاحِ الْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَالْأَئِمَّةِ الرَّاشِدِينَ",
            translit:
              "Alfātiḥata ilā arwāḥil awliyā’i wash-shuhadā’i waṣṣāliḥīna wal a’immatir rāshidīna,",
            translation:
              "The Fātiḥah to the souls of the saints, the martyrs, the righteous and the rightly guided leaders,",
          }),
          new DhikrEntryModel({
            arabic: "وَإِلَى أَرْوَاحِ وَالِدِينَا وَمَشَائِخِنَا وَذَوِي الْحُقُوقِ عَلَيْهِمْ أَجْمَعِين",
            translit:
              "wa ilā arwāḥi wālidīnā wa mashā’ikhinā wa dhawil ḥuqūqi ‛alayhim ajma‛īn,",
            translation:
              "and to the souls of our parents, our teachers and all those who have rights over them;",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ إِلَى أَرْوَاحِ أَمْوَاتِ أَهْلِ هَذِهِ الْبَلْدَةِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ",
            translit:
              "Thumma ilā arwīḥi amwāti ahli hādhihil baldati minal muslimīna wal muslimāti",
            translation:
              "then to the souls of the deceased Muslim men and women of this town,",
          }),
          new DhikrEntryModel({
            arabic: "أَنَّ ٱللَّهَ يَغْفِرُ لَهُمْ وَيَرْحَمُهُمْ وَيُعْلِي دَرَجَاتِهِمْ فِي الْجَنَّةِ",
            translit:
              "annallāha yaghfiru lahum wa yarḥamuhum wa yu‛lī darajātihim fil jannah,",
            translation:
              "that Allāh forgive them, have mercy on them and raise their ranks in Paradise,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَيَنفَعُنَا بِأَسْرَارِهِمْ وَأَنْوَارِهِمْ وَعُلُوْمِهِمْ فِي الدِّينِ وَالدُّنْيَا وَالْآخِرَة [الْفَاتِحَة]",
            translit:
              "wa yanfa‛unā bi’asrārihim wa anwārihim wa ‛ulūmihim fiddīni waddunyā wal’ākhirati, [al fātiḥah]",
            translation:
              "and benefit us through their secrets, their lights and their knowledge in this world, in religion and in the Hereafter.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            ...hadith("muslim", "2721a"),
            ...hadith("tirmidhi", "3489"),
          ),
          archivePage("mukhkhIbadah", "p. 249", 248),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "الْفَاتِحَة بِالْقَبُولِ وَتَمَامِ كُلِّ سُولٍ وَمَأْمُولٍ وَصَلَاحِ الشَّأْنِ ظَاهِرًا وَبَاطِنًا فِي الدِّينِ وَالدُّنْـيَا وَالْآخِرَة دَافِعَةً لِكُلِّ شَرٍّ جَـالِبَةً لِكُلِّ خَيْرٍ لَنَا",
            translit:
              "Alfātiḥata bil qabūli wa tamāmi kulli sūlin wa ma’mūlin wa ṣalāḥish-sha’ni ẓāhiraw wa baṭinan fiddīni waddunyā wal’ākhirata, dāfi‛atal likulli sharrin jālibatan likulli khayr, lanā",
            translation:
              "Al-Fātiḥah, for acceptance, for the fulfilment of every request and hope, and for the soundness of our affairs outwardly and inwardly in religion, this world and the Hereafter, repelling every evil and drawing every good, for us",
          }),
          new DhikrEntryModel({
            arabic:
              "وَلِوَالِدِينَا وَأَوْلَادِنَا وَأَحْبَابِنَا وَمَشَائِخِنَا فِي الدِّينِ مَعَ اللُّطْفِ وَالْعَافِيَةِ",
            translit:
              "wa liwālidīnā wa awlādinā wa aḥbābinā wa mashā’ikhinā fiddīn, ma‛al luṭfi wal ‛āfiyati,",
            translation:
              "and for our parents, our children, our loved ones and our teachers in religion, with gentleness and well-being;",
          }),
          new DhikrEntryModel({
            arabic:
              "وَعَلَى نِيَّةِ أَنَّ ٱللَّهَ يُنَوِّرُ قُلُوبَنَا وَقَوَالِبَنَا مَعَ الْهُدَى وَالتُّـقَى وَالْعَفَافِ وَالْغِنَى",
            translit:
              "wa ‛alā niyyatin annallāha yunawwiru qulūbanā wa qawālibanā ma‛al hudā wattuqā wal ‛afāfi wal ghinā,",
            translation:
              "and with the intention that Allāh illumines our hearts and our bodies with guidance, piety, chastity and sufficiency,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَالْمَوْتِ عَلَى دِينِ الْإِسْلَامِ وَالْإِيمَانِ بِلَا مِحْنَةٍ وَلَا امْتِحَانٍ بِحَقِّ سَيِّدِ وَلَدِ عَدْنَان",
            translit:
              "wal mawti ‛alā dīnil islāmi wal īmāni bilā miḥnatin wa lā imtiḥānin, biḥaqqi sayyidi waladi ‛adnān,",
            translation:
              "and death upon the religion of Islam and faith, without trial or tribulation, by the right of the master of the children of ‛Adnān;",
          }),
          new DhikrEntryModel({
            arabic:
              "وَعَلَى كُلِّ نِيَّةٍ صَالِحَةٍ وَإِلَى حَضْرَةِ النَّبِيِّ (مُحَمَّدٍ صَلَّى ٱللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ) [الْفَاتِحَة]",
            translit:
              "wa ‛alā kulli niyyatin ṣāliḥatin; wa ilā ḥaḍratin nabiyyi (Muḥammadin ṣallallāhu ‛alayhi wa ālihī wa sallam [al fātiḥah].",
            translation:
              "and upon every righteous intention, and to the presence of the Prophet (Muḥammad, may Allāh bless him and his family and grant them peace). [Al-Fātiḥah]",
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Then say:",
        citations: [
          ...partial(
            ...occasion(
              shamelaPage("nataijAlAfkar", "3/287", 1365),
              shamelaPage("adhkar", "p. 217", 279),
            ),
          ),
          ...partial(...hadith("ibnmajah", "3801"), ...hadith("muslim", "486")),
          archivePage("mukhkhIbadah", "p. 250", 249),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ",
            translit:
              "Bismillāhir raḥmānir raḥīm. Alḥamdulillāhi rabbil ‛ālamīna ḥamdan yuwāfī ni‛amahū wa yukāfi’u mazīdah,",
            translation:
              "In the name of Allāh, the Most Gracious, the Most Merciful. Praise be to Allāh, Lord of the worlds, a praise that matches His blessings and compensates for His increase.",
          }),
          new DhikrEntryModel({
            arabic: "يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ",
            translit:
              "yā rabbanā lakal ḥamdu kamā yambaghī li jalāli wajhika wa ‛aẓīmi sulṭānik,",
            translation:
              "Our Lord, to You belongs praise as befits the majesty of Your Face and the greatness of Your authority.",
          }),
          new DhikrEntryModel({
            arabic:
              "سُبْحَانَكَ لَا نُحْصِي ثَنَاءً عَلَيْكَ أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ فَلَكَ الْحَمْدُ حَتَّى تَرْضَى",
            translit:
              "subḥānaka lā nuḥṣī thanā’an ‛alayka anta kamā athnayta ‛alā nafsik, falakal ḥamdu ḥattā tarḍā,",
            translation:
              "Glory be to You; we cannot count Your praises; You are as You have praised Yourself. To You belongs praise until You are pleased,",
          }),
          new DhikrEntryModel({
            arabic: "وَلَكَ الْحَمْدُ اِذَا رَضِيتَ وَلَكَ الْحَمْدُ بَعْدَ الرِّضَى",
            translit: "walakal ḥamdu idhā raḍīta wa lakal ḥamdu ba‛dar riḍā.",
            translation:
              "to You belongs praise when You are pleased, and to You belongs praise after being pleased.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...fabricated(...partial(shamelaPage("dorrManzud", "p. 95", 89))),
          ...partial(archivePage("mukhkhIbadah", "p. 250", 249)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ فِي الْأَوَّلِينَ وَصَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ فِي الْآخِرِينَ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin fil awwalīn, wa ṣalli wa sallim ‛alā sayyidinā Muḥammadin fil ākhirīn,",
            translation:
              "O Allāh, bestow blessings and peace upon our master Muhammad among the first, and bestow blessings and peace upon our master Muhammad among the last,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَصَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ فِي كُلِّ وَقْتٍ وَحِينٍ وَصَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ فِى الْمَلَاءِ الْأَعْلَى إِلَى يَوْمِ الدِّينِ",
            translit:
              "wa ṣalli wa sallim ‛alā sayyidinā Muḥammadin fī kulli waqtiw wa ḥīn, Wa ṣalli wa sallim ‛alā sayyidinā Muḥammadin fil mala’il a‛lā ilā yawmid dīn,",
            translation:
              "and bestow blessings and peace upon our master Muhammad at every time and moment, and bestow blessings and peace upon our master Muhammad in the highest assembly until the Day of Judgement,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَصَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ حَتَّى تَرِثَ الْأَرْضَ وَمَنْ عَلَيْهَا وَأَنْتَ خَيْرُ الْوَارِثِين",
            translit:
              "wa ṣalli wa sallim ‛alā sayyidinā Muḥammadin ḥattā tarithal arḍa wa man ‛alayhā wa anta khayrul wārithīn.",
            translation:
              "and bestow blessings and peace upon our master Muhammad until You inherit the earth and all upon it, for You are the best of inheritors.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...entrustToAllah,
          archivePage("mukhkhIbadah", "p. 250", 249),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ إِنَّا نَسْتَحْفِظُكَ وَنَسْتَوْدِعُكَ أَدْيَانَنَا وَأَنْفُسَنَا وَأَمْوَالَنَا وَأَهْـلَنَا وَكُلَّ شَيْءٍ أَعْطَيْتَنَا",
            translit:
              "Allāhumma innā nastaḥfiẓuka wa nastawdi‛uka adyānanā wa anfusanā wa amwālanā wa ahlanā, wa kulla shay’in a‛ṭaytanā",
            translation:
              "O Allāh, we ask You to guard and we entrust to You our religion, our selves, our wealth, our families and everything You have given us.",
          }),
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ اجْعَلْنَا وَإِيَّاهُمْ فِي كَنَفِكَ وَأَمَانِكَ وَعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيدٍ وَجَبَّارٍ عَنِيدٍ وَذِي عَيْنٍ وَذِي بَغْيٍ وَذِي حَسَدٍ وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ إِنَّكَ عَلَى كُلِّ شَيْىءٍ قَدِيرٌ",
            translit:
              "Allāhummaj‛alnā wa iyyāhum fī kanafika wa amānika wa ‛iyādhika min kulli shayṭānim marīd, wa jabbārin ‛anīd, wa dhī ‛aynin wa dhī baghyin wa dhī ḥasadin, wa min sharri kulli dhī sharr, innaka ‛alā kulli shay’in qadīr.",
            translation:
              "O Allāh, place us and them in Your protection, Your safety and Your refuge from every rebellious devil, every obstinate tyrant, the evil eye, the transgressor and the envier, and from the evil of everyone who does evil. Indeed You have power over all things.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...beautifyWithAfiyah,
          archivePage("mukhkhIbadah", "p. 251", 250),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ جَمِّلْنَا بِالْعَافِيَةِ وَالسَّلَامَةِ وَحَقِّـقْنَا بِالتَّقْوَى وَالْإِسْتِقَامَةِ وَأَعِذْنَا مِنْ مُوْجِبَاتِ النَّدَامَةِ فِي الْحَالِ وَالْمَآلِ إِنَّــكَ سَمِيعُ الدُّعَاء",
            translit:
              "Allāhumma jammilnā bil ‛āfiyati wassalāmah, wa ḥaqqiqnā bittaqwā wal istiqāmah, wa a‛idhnā min mūjibātin nadāmati fil ḥāli wal ma’āl, innaka samī‛ud du‛ā.",
            translation:
              "O Allāh, adorn us with well-being and safety, make us true in God-consciousness and steadfastness, and protect us from whatever leads to regret, now and in the end. Indeed You are the Hearer of supplication.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(shamelaPage("abdIbnHumayd", "2/108", 469))),
          archivePage("mukhkhIbadah", "p. 251", 250),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "وَصَلِّ اللَّهُمَّ بِجَلَالِكَ وَجَمَالِكَ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ وَارْزُقْنَا كَمَالَ الْمُتَابَعَةِ لَهُ ظَاهِرًا وَبَاطِنًا يَا أَرْحَمَ الرَّاحِمِين بِفَضْلِ",
            translit:
              "Wa ṣallillāhumma bijalālika wa jamālika ‛alā sayyidinā Muḥammadin wa ‛alā ālihī wa ṣaḥbihī ajma‛īn, warzuqnā kamālal mutāba‛ati lahū ẓāhiran wa bāṭinan yā arḥamar rāḥimīn, bifaḍli",
            translation:
              "And O Allāh, by Your majesty and Your beauty, bestow blessings upon our master Muhammad and upon all his family and companions, and grant us perfect following of him, outwardly and inwardly, O Most Merciful of the merciful, by the grace of",
          }),
          saffat_180(),
          saffat_181(),
          saffat_182(),
        ],
      }),
    ],
  }),
];
