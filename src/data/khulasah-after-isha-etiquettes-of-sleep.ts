import { saveFromPunishment } from "@/data/shared/hadith";
import { falaq, ikhlas, kafirun, nas } from "@/data/shared/quran";
import {
  archivePage,
  hadith,
  occasion,
  partial,
  shamelaPage,
} from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Supplication for Sleep",
    instruction: "Do not forget the etiquettes and supplications of sleep.",
    entries: [
      new DhikrModel({
        instruction:
          "Perform ablution. Come to your bed. Beat the dust off it (3 times). Lie on your right side facing the qibla, with a pure heart, free of deceit and malice, and say repentantly:",
        citations: [
          ...partial(
            ...occasion(
              ...hadith("bukhari", "6320"),
              ...hadith("tirmidhi", "3401"),
              ...hadith("riyadussalihin", "1460"),
              shamelaPage("adhkar", "p. 176", 223),
              shamelaPage("tuhfatDhakirin", "p. 128", 124),
              ...hadith("hisn", "102"),
              shamelaPage("kalimTayyib", "p. 27", 14),
              shamelaPage("wabilSayyib", "p. 249", 296),
            ),
          ),
          ...partial(...occasion(archivePage("maslakQarib", "p. 312", 311))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي",
            translit: "Bismika rabbi waḍa’tu jambī,",
            translation: "I lie down in Your Name, my Lord",
          }),
          new DhikrEntryModel({
            arabic: "وَبِاسْمِكَ أَرْفَعُهُ",
            translit: "wa bismika arfa’uhū,",
            translation: "and I rise (in the morning) in Your Name",
          }),
          new DhikrEntryModel({
            arabic: "فَاغْفِرْ لِي ذَنْبِي",
            translit: "faghfir lī dhambī.",
            translation: "so forgive my sins",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنْ أَمْسَكْتَ نَفْسِيِ فَارْحَمْهَا",
            translit: "Allāhumma in amsakta nafsī farḥamhā,",
            translation:
              "O Allāh! If You should take my soul (during sleep), have mercy upon it",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
            translit:
              "wa in arsaltahā faḥfaẓhā bimā taḥfaẓu bihī ‘ibādakaṣ ṣāliḥīn.",
            translation:
              "and if You should return it (to my body in the morning), then preserve it as You have preserved the souls of Your righteous servants.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...saveFromPunishment,
          ...occasion(archivePage("maslakQarib", "p. 314", 313)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
            translit: "Allāhumma qinī ‘adhābaka yawma tab’athu ‘ibādak.",
            translation:
              "O Allāh! Save me from Your punishment the day Your servants are resurrected.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          ...occasion(
            ...hadith("muslim", "2713a"),
            ...hadith("abudawud", "5051"),
            ...hadith("bukhari", "6324"),
            shamelaPage("ihya", "1/327", 327),
            shamelaPage("wabilSayyib", "p. 253", 300),
            shamelaPage("kalimTayyib", "p. 30", 17),
            ...hadith("hisn", "107"),
            shamelaPage("tuhfatDhakirin", "p. 134", 130),
            shamelaPage("adhkar", "p. 180", 227),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ بِاسْمِكَ أَحْيَا وَأَمُوتُ",
            translit: "Allāhumma bismika aḥyā wa amūt",
            translation: "O Allāh! By Your Name do I live and die",
          }),
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ ذِي شَرٍّ",
            translit: "a’ūdhu bika min sharri kulli dhī sharrin",
            translation:
              "I seek refuge in You from the viciousness of the evildoer",
          }),
          new DhikrEntryModel({
            arabic: "وَمِنْ شَرِّ كُلِّ دَابَّةٍ أَنْتَ آخِذٌ بِنَاصِيَتِهَا",
            translit: "wa min sharri kulli dābbatin anta ākhidhum bināṣiyatihā",
            translation:
              "and from any moving creature that You take by the forelock",
          }),
          new DhikrEntryModel({
            arabic: "إِنَّ رَبِّي عَلَى صِرَاطٍ مُسْتَقِيمٍ. أَنْتَ الْأَوَّلُ فَلَيْسَ قَبلَكَ شَيْءٌ",
            translit:
              "inna rabbi ‘alā ṣirāṭim mustaqīm. Antal awwalu falaysa qablaka shay’un",
            translation:
              "Verily, Allāh's path is the only straight path; You are the First, nothing has come before You",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ",
            translit: "wa antal ākhiru falaysa ba’daka shay’un",
            translation: "and You are the Last, nothing will come after You",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ",
            translit: "wa antaẓ ẓāhiru falaysa fawqaka shay’un",
            translation: "You are the Most High and nothing may rise above You",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ",
            translit: "wa antal bāṭinu falaysa dūnaka shay’un",
            translation: "and You are the Most Near, no one is nearer than You",
          }),
          new DhikrEntryModel({
            arabic: "اِقْضِ عَنَّا الدَّيْنَ وَاغْنِنَا مِنَ الْفَقْرِ",
            translit: "iqḍi ‘annad dīna wa aghninā minal faqri.",
            translation: "settle all our debts and save us from poverty.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          ...occasion(
            ...hadith("muslim", "2712"),
            ...hadith("bukhari", "6320"),
            shamelaPage("ihya", "1/327", 327),
            shamelaPage("wabilSayyib", "p. 252", 299),
            shamelaPage("tuhfatDhakirin", "p. 132", 128),
            shamelaPage("adhkar", "p. 183", 230),
            shamelaPage("kalimTayyib", "p. 29", 16),
            ...hadith("hisn", "103"),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ أَنْتَ خَلَقْتَ نَفْسِي وَأَنْتَ تَتَوَفَّاهَا",
            translit: "Allāhumma anta khalaqta nafsī wa anta tatawaffāhā",
            translation:
              "O Allāh! You created my soul and You can withdraw it;",
          }),
          new DhikrEntryModel({
            arabic: "لَكَ مَمَاتُهَا وَمَحْيَاهَا",
            translit: "laka mamātuhā wa maḥyāhā",
            translation: "You can cause it to die and You can give it life",
          }),
          new DhikrEntryModel({
            arabic: "إِنْ أَمَتَّهَا فَاغْفِرْ لَهَا",
            translit: "in amattahā faghfir lahā",
            translation: "if You should withdraw it, then forgive it",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ أَحْيَيْتَهَا فَاحْفَظْهَا بِمَا تَحفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
            translit:
              "wa in aḥyaytahā faḥfaẓhā bimā taḥfaẓu bihī ‛ibādakaṣ ṣāliḥīn.",
            translation:
              "and if You should give it life, then preserve it as You have preserved that (the souls) of Your righteous servants.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(shamelaPage("ihya", "1/327", 327))),
          ...partial(
            shamelaPage("firdaws", "1/495", 491),
            ...hadith("abudawud", "5074"),
          ),
          ...partial(...occasion(archivePage("maslakQarib", "p. 316", 315))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ",
            translit: "Allāhumma innī as’alukal ‛afwa wal ‛āfiyah",
            translation: "O Allāh! I seek Your forgiveness and protection",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ أَيْقِظْنِي فِي أَحَبِّ السَّاعَاتِ إِلَيْكَ",
            translit: "Allāhumma ayqiẓnī fī aḥabbis sā‛āti ilayka",
            translation:
              "O Allāh! Wake me up in the hours that are favourable to You",
          }),
          new DhikrEntryModel({
            arabic: "وَاسْتَعْمِلْنِي بِأَحَبِّ الْأَعْمَالِ إِلَيْكَ",
            translit: "wasta‛milnī bi’aḥabbil a‛māli ilayka",
            translation: "use me to perform the best actions for You",
          }),
          new DhikrEntryModel({
            arabic: "لِتُقَرِّبَنِي إِلَيْكَ زُلْفَى",
            translit: "lituqarribanī ilayka zulfā",
            translation: "so that I can become close to You in rank",
          }),
          new DhikrEntryModel({
            arabic: "وَتُبْعِدَنِي مِنْ سَخَطِكَ بُعْدًا",
            translit: "wa tub‛idanī min sakhaṭika bu‛dā",
            translation: "distance me from Your anger",
          }),
          new DhikrEntryModel({
            arabic: "أَسْأَلُكَ فَتُعْطِيَنِي",
            translit: "as’aluka fatu‛ṭīnī",
            translation:
              "O Allāh, I beseech You to grant me (of Your blessings)",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْتَغْفِرُكَ فَتَغْفِرَ لِي",
            translit: "wa’astaghfiruka fataghfiru lī",
            translation: "I seek Your forgiveness, so forgive me",
          }),
          new DhikrEntryModel({
            arabic: "وَأَدْعُوكَ فَتَسْتَجِيبَ لِي",
            translit: "wa ad‛ūka fastajību lī.",
            translation: "and when I call You, (then please) answer me.",
          }),
        ],
      }),
      ikhlas(
        11,
        "Then recite Sūrah al-Ikhlāṣ, Sūrah al-Falaq and Sūrah an-Nās while your palms are joined together (but open, facing heaven). Then blow into your palms, and rub them over whatever part of your body you can, starting from the top of your head, drawing them over your face, and down to the rest of what you can reach of your body (3 times).",
      ),
      falaq(),
      nas(),
      new DhikrModel({
        repeat: 3,
        citations: [
          ...partial(
            ...occasion(
              ...hadith("tirmidhi", "3397"),
              ...hadith("bukhari", "6318"),
              ...hadith("muslim", "2727a"),
              shamelaPage("wabilSayyib", "p. 252", 299),
              shamelaPage("ihya", "1/311", 311),
              shamelaPage("kalimTayyib", "p. 29", 16),
            ),
          ),
          ...partial(...occasion(archivePage("maslakQarib", "p. 314", 313))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ اللَّهِ",
            translit: "Subḥānallāh",
            translation: "Glory be to Allāh",
            repeat: 33,
          }),
          new DhikrEntryModel({
            arabic: "الْحَمْدُ لِلَّهِ",
            translit: "Alḥamdu lillāh",
            translation: "Praise be to Allāh",
            repeat: 33,
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُ أَكْبَر",
            translit: "Allāhu akbar",
            translation: "Allāh is the Greatest",
            repeat: 34,
          }),
          new DhikrEntryModel({
            arabic:
              "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ",
            translit:
              "Astaghfirullāhal ‛aẓīmal ladhī lā ilāha illā huwal ḥayyal qayyūma wa atūbu ilayh",
            translation:
              "I ask forgiveness of Allāh, the Mighty; there is no god, but He; He is the Ever-Living, the Self-Subsisting, and I turn to Him (in repentance).",
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Then place your right hand under your cheek and say:",
        citations: [
          ...saveFromPunishment,
          ...occasion(archivePage("maslakQarib", "p. 314", 313)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
            translit: "Allāhumma qinī ‛adhābaka yawma tab‛athu ‛ibādaka.",
            translation:
              "O Allāh! Save me from Your punishment the day You will resurrect Your servants",
            repeat: 3,
          }),
        ],
      }),
      kafirun(1, "Then recite Sūrah al-Kāfirūn."),
      new DhikrModel({
        instruction: "Let the last thing you say be:",
        citations: [
          ...occasion(
            ...hadith("bukhari", "6313"),
            ...hadith("tirmidhi", "3394"),
            shamelaPage("adhkar", "p. 178", 225),
            ...hadith("riyadussalihin", "813"),
            shamelaPage("kalimTayyib", "p. 30", 17),
            ...hadith("hisn", "111"),
            shamelaPage("ihya", "1/327", 327),
          ),
          ...partial(
            ...occasion(
              ...hadith("bukhari", "6311"),
              ...hadith("muslim", "2710a"),
              shamelaPage("wabilSayyib", "p. 253", 300),
            ),
          ),
          ...occasion(archivePage("maslakQarib", "p. 315", 314)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ",
            translit: "Allāhumma aslamtu nafsī ilayka",
            translation: "O Allāh! I submit my soul to You",
          }),
          new DhikrEntryModel({
            arabic: "وَفَوَّضْتُ أَمْرِي إِلَيْكَ",
            translit: "wa fawwaḍtu amrī ilayka",
            translation: "and I delegate my matters to You",
          }),
          new DhikrEntryModel({
            arabic: "وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ",
            translit: "wa alja’tu ẓahrī ilayka",
            translation: "and I seek refuge in You",
          }),
          new DhikrEntryModel({
            arabic: "رَغْبَةً وَرَهْبَةً إِلَيْكَ",
            translit: "raghbatan wa rahbatan ilayka",
            translation: "out of love and fear for You",
          }),
          new DhikrEntryModel({
            arabic: "لَا مَلْجَأَ ولَا مَنْجَى مِنْكَ إِلَّا إِلَيْكَ",
            translit: "lā malja’a wa lā manjā minka illā ilayka",
            translation: "there is no refuge and no safety except in You",
          }),
          new DhikrEntryModel({
            arabic: "آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ",
            translit: "āmantu bikitābikalladhī anzalta",
            translation: "I believe in Your Book that You have revealed",
          }),
          new DhikrEntryModel({
            arabic: "وَنَبِيِّكَ الَّذِي أَرْسَلْتَ",
            translit: "wa nabiyyikalladhī arsalta.",
            translation: "and Your Prophet that You have sent.",
          }),
        ],
      }),
    ],
  }),
];
