import {
  beautifyWithAfiyah,
  entrustToAllah,
  servantAndMessengerSalawat,
} from "@/data/shared/hadith";
import { archivePage, occasion, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Dua after Surah Yasin",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ الْمُفَرِّجِ عَنْ كُلِّ مَحْزُون",
            translit: "Subḥāna almufarriji ʻan kulli maḥzūn",
            translation:
              "Glory be to the One who grants relief to all who are sad!",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ الْمُنَفِّسِ عَنْ كُلِّ مَدْيُون",
            translit: "subḥāna almunaffisi ʻan kulli madyūn",
            translation:
              "Glory be to the One who grants ease to all who are in debt!",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ مَنْ جَعَلَ خَزَائِنَهُ بَيْنَ الْكَافِ وَالنُّونِ",
            translit: "subḥāna man jaʻala khazāʼinahu bayna alkāfi wānnūni",
            translation:
              "Glory be to the One who placed His treasuries between the Kāf and the Nūn!",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ مَنْ أَمْرُهُ إِذَا أَرَادَ شَيْئًا إِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُون",
            translit:
              "subḥāna man amruhu idhā arāda shayʼan innamā yaqūlu lahu kun fayakūn",
            translation:
              "Glory be to the One who when He wills something to be, His way is to say, “Be” and it is!",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "يَا مُفَرِّج فَرِّجْ",
            translit: "Yā mufarrij farrij",
            translation: "O He Who grants relief, grant relief!",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "فَرِّجْ عَنَّا هُمُومَنَا وَغُمُومَنَا فَرَجًا عَاجِلًا بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِين",
            translit:
              "Farrij ʻannā humūmanā wa ghumūmanā farajan ʻājilan biraḥmatika yā arḥama arrāḥimīn",
            translation:
              "Swiftly relieve us of our worries and anxieties, by Your mercy, O Most Merciful!",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Imam al-Haddad's Dua after Surah Yasin",
    entries: [
      new DhikrModel({
        citations: [
          ...entrustToAllah,
          ...occasion(
            archivePage("maslakQarib", "p. 146", 145),
            archivePage("mukhkhIbadah", "p. 221", 220),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ إِنَّا نَسْتَحفِظُكَ وَنَسْتَوْدِعُكَ أَدْيَانَنَا وَأَبْدَانَنَا وَأَنْفُسَنَا وَأَهْلَنَا وَأَوْلَادَنَا وَأَمْوَالَنَا وَكُلَّ شَيْءٍ أَعْطَيتَنَا",
            translit:
              "Allāhumma innā nastaḥfiẓuka wa nastawdiʻuka adyānanā wa abdānanā wa anfusanā wa ahlanā wa awlādanā wa amwālanā wa kulla shayʼin aʻṭaytanā",
            translation:
              "O Allāh! We entrust You with the protection of our religion, our bodies, our souls, our families, our children, our wealth, and all that You have granted us.",
          }),
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ اجْعَلْنَا وَإِيَّاهُمْ فِي كَنَفِكَ وَأَمَانِكَ وعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيدٍ",
            translit:
              "Allāhummaj‛alnā wa iyyāhum fī kanafika wa amānika wa ‛iyādhika min kulli shayṭānim marīd",
            translation:
              "O Allāh! Place us and them in Your protection, Your safety, Your security, and Your sanctuary, from any rebellious Satan,",
          }),
          new DhikrEntryModel({
            arabic: "وَجَبَّارٍ عَنِيدٍ",
            translit: "wa jabbārin ‛anīd",
            translation: "and any obstinate tyrant,",
          }),
          new DhikrEntryModel({
            arabic: "وَذِي بَغْيٍ وَذِي حَسَدٍ",
            translit: "wa dhī baghyin wa dhī ḥasad",
            translation: "and from the one who is unjust and envious;",
          }),
          new DhikrEntryModel({
            arabic: "وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ",
            translit: "wa min sharri kulli dhī sharr",
            translation: "and from the evil of every evildoer.",
          }),
          new DhikrEntryModel({
            arabic: "إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            translit: "innaka ‛alā kulli shay'in qadīr.",
            translation: "You are capable of all things.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...beautifyWithAfiyah,
          ...occasion(
            archivePage("maslakQarib", "p. 147", 146),
            archivePage("mukhkhIbadah", "p. 222", 221),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ جَمِّلنَا بِالْعَافِيَةِ وَالسَّلَامَةِ",
            translit: "Allāhumma jammilnā bil‛āfiyati wassalāmah",
            translation: "O Allāh! Beautify us with health and well-being;",
          }),
          new DhikrEntryModel({
            arabic: "وَحَقِّقْنَا بِالتَّقْوَى وَالْإِسْتِقَامَةِ",
            translit: "wa ḥaqqiqnā bit taqwā wal’istiqāmah",
            translation: "and realize in us piety and righteousness;",
          }),
          new DhikrEntryModel({
            arabic: "وَأَعِذْنَا مِنْ مُوجِبَاتِ النَّدَامَةِ إِنَّكَ سَمِيعُ الدُّعَاءِ",
            translit: "wa a‛idhnā min mūjibātin nadāmati innaka samī‛ud du‛ā.",
            translation:
              "and protect us from all the causes of regret; You are the Hearer of all supplications.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(
            shamelaPage("musnadShamiyyin", "3/234", 2936),
            shamelaPage("majmaAlZawaid", "10/210", 3272),
          ),
          ...occasion(
            archivePage("maslakQarib", "p. 147", 146),
            archivePage("mukhkhIbadah", "p. 222", 221),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدِينَا وَأَوْلَادِنَا وَمَشَائِخِنَا وَإِخْوَانِنَا فِي الدِّينِ وَأَصْحَابِنَا وَلِمَنْ أَحَبَّنَا فِيكَ",
            translit:
              "Allāhummaghfir lanā wa liwālidīnā wa awlādinā wa mashāʼikhinā wa ikhwāninā fid dīni wa aṣḥābinā wa liman aḥabbanā fīk",
            translation:
              "O Allāh! Forgive us, our parents, our children, our religious teachers, our brothers in religion, our companions, and whoever loves us for Your sake,",
          }),
          new DhikrEntryModel({
            arabic: "وَلِمَنْ أَحْسَنَ إِلَيْنَا",
            translit: "wa liman aḥsana ilaynā",
            translation: "and whoever has done good for us,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
            translit: "wal muʼminīna wal muʼmināt",
            translation: "(and forgive) the male and female believers,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْمُسْلِمِينَ وَالْمُسلِمَاتِ يَا رَبَّ الْعَالَمِينَ",
            translit: "wal muslimīna wal muslimāti yā rabbal ʻālamīn",
            translation:
              "and the male and female Muslims, O Lord of the Worlds.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...servantAndMessengerSalawat,
          ...occasion(
            archivePage("maslakQarib", "p. 148", 147),
            archivePage("mukhkhIbadah", "p. 222", 221),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "وَصَلِّ اللَّهُمَّ عَلَى عَبْدِكَ وَرَسُولِكَ سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّم وَارْزُقْنَا كَمَالَ الْمُتَابَعَةِ لَهُ ظَاهِرًا وَبَاطِنًا فِي عَافِيَةٍ وَسَلَامَةٍ",
            translit:
              "Wa ṣallillāhumma ‛alā ‛abdika wa rasūlika sayyidinā wa mawlānā Muḥammadin wa ‛alā ālihī wa ṣaḥbihī wa sallim warzuqnā kamālal mutāba‛ati lahū ẓāhiraw wa bāṭinan fī ‛āfiyatin wa salāmatin",
            translation:
              "O Allāh! Bestow blessings and peace upon Your servant and Messenger, our master Muḥammad, and upon his family and his companions. Grant us (the strength) to completely follow him, outwardly and inwardly, in health and well-being,",
          }),
          new DhikrEntryModel({
            arabic: "بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "bi raḥmatika yā arḥamar rāḥimīn.",
            translation:
              "by Your mercy, O the Most Merciful of those who show mercy.",
          }),
        ],
      }),
    ],
  }),
];
