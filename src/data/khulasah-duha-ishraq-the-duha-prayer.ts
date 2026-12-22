import { duhaBrightness, tasbihAdadaKhalqih } from "@/data/shared/hadith";
import { hadith, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "The Duha prayer",
    instruction:
      "Do not neglect the prayer after sunrise (Ḍuḥā) as its virtue is great. It consists of two raka‛āt or more; up to 8 or 12 raka‛āt. Imam Muslim narrated in his Sahih from Abu Dharr (may Allah be pleased with him) that the Messenger of Allah (peace and blessings be upon him and his family) said: Charity is due on account of every joint of a person's body, each morning. Every saying of ‘Glory be to Allah’ is charity. Every saying of ‘Praise be to Allah’ is charity. Every saying of ‘There is no god but Allah’ is charity. Every saying of ‘Allah is the Greatest’ is charity. Enjoining good is charity. Forbidding evil is charity. And what suffices for that are two rak`ahs of Duha.",
    entries: [],
  }),
  new WirdModel({
    title: "Supplication after the Ḍuḥā prayer",
    entries: [
      new DhikrModel({
        repeat: 3,
        citations: partial(shamelaPage("nafhAlTib", "2/55", 764)),
        entries: [
          new DhikrEntryModel({
            arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
            translit: "Alḥamdulillāhi rabbil ‛ālamīn.",
            translation: "Praise be to Allāh, Lord of the Worlds",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ وَسَلِّم",
            translit:
              "Allāhumma ṣalli ‛alā sayyidinā Muḥammadin wa ālihī wa sallim",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad and his family.",
          }),
          new DhikrEntryModel({
            arabic:
              "يَا اللَّهُ يَا وَاحِدُ يَا أَحَدُ يَا وَاجِدُ يَا جَوَادُ؛ انفَحنَا مِنْكَ بِنَفْحَةِ خَيرٍ",
            translit:
              "yā allāhu, yā waḥidu, yā aḥadu, yā wājidu, yā jawwād; infaḥnā minka bi nafḥati khayrin",
            translation:
              "O Allāh, the One and the Unique, O Creator, O the Most Generous; blow upon us from Yourself a breeze of goodness.",
          }),
        ],
      }),
      new DhikrModel({
        citations: tasbihAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic:
              "فِي كُلِّ لَحْظَةٍ أَبَدًا، عَدَدَ خَلقِكَ وَرِضَى نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ كَلِمَاتِكَ",
            translit:
              "Fī kulli laḥẓatin abadan, ‛adada khalqihī, wa riḍā nafsihī, wa zinata ‛arshihī, wa midāda kalimātihī.",
            translation:
              "in every moment forever, to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Then say, while raising up your hands:",
        entries: [
          new DhikrEntryModel({
            arabic: "يَا بَاسِطُ",
            translit: "Yā bāsiṭu",
            translation: "O the Releaser of Abundance",
            repeat: 10,
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Then bring your hands together, saying:",
        citations: partial(...hadith("adab", "699")),
        entries: [
          new DhikrEntryModel({
            arabic: "ابْسُط عَلَيْنَا الْخَيْرَ وَالرِّزْقَ",
            translit: "Ubsuṭ ‛alaynal khayra war razqa",
            translation: "Expand for us our good and our sustenance;",
          }),
          new DhikrEntryModel({
            arabic: "وَوَفِّقنَا لِإِصَابَةِ الصَّوَابِ وَالْحَقِّ",
            translit: "wa waffiqnā li’iṣābatiṣ ṣawābi wal ḥaqq",
            translation:
              "grant us success to determine what is right and what is the truth;",
          }),
          new DhikrEntryModel({
            arabic: "وَزَيِّنَّا بِالْإِخْلَاصِ وَالصِّدْقِ",
            translit: "Wa zayyinnā bil’ikhlāṣi waṣṣidqi",
            translation: "beautify us with sincerity and truthfulness;",
          }),
          new DhikrEntryModel({
            arabic: "وَأَعِذْنَا مِنْ شَرِّ الْخَلقِ",
            translit: "wa a‛idhnā min sharril khalqi",
            translation: "protect us from the evils of creation,",
          }),
          new DhikrEntryModel({
            arabic: "وَاخْتِمْ لَنَا بِالْحُسْنَى فِي لُطْفٍ وَعَافِيَةٍ",
            translit: "wakhtim lanā bilḥusnā fī luṭfin wa ‛āfiyatin.",
            translation:
              "and end our lives with a good result, in kindness and well-being.",
          }),
        ],
      }),
      new DhikrModel({
        citations: duhaBrightness,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ",
            translit: "Allāhumma innaḍḍuḥā ḍuḥā’uka",
            translation:
              "O Allāh! The brightness of the morning is Your morning;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْبَهَاءَ بَهَاؤُكَ",
            translit: "walbahā’a bahā’uka",
            translation: "and the radiance is Your radiance;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْجَمَالَ جَمَالُكَ",
            translit: "waljamāla jamāluka",
            translation: "and the beauty is Your beauty;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْقُوَّةَ قُوَّتُكَ",
            translit: "walquwwata quwwatuka",
            translation: "and the power is Your power;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْقُدْرَةَ قُدْرَتُكَ",
            translit: "walqudrata qudratuka",
            translation: "and the might is Your might;",
          }),
          new DhikrEntryModel({
            arabic: "وَالسُّلْطَانَ سُلْطَانُكَ",
            translit: "wassulṭāna sulṭānuka",
            translation: "and the authority is Your authority;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْعَظَمَةَ عَظَمَتُكَ",
            translit: "wal‛aẓamata ḥaẓamatuka",
            translation: "and the magnificence is Your magnificence;",
          }),
          new DhikrEntryModel({
            arabic: "وَالْعِصْمَةَ عِصْمَتُكَ",
            translit: "wal ‛iṣmata ‛iṣmatuka.",
            translation: "and the protection is Your protection.",
          }),
        ],
      }),
      new DhikrModel({
        citations: duhaBrightness,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِن كَانَ رِزْقِي وَأَحْبَابِي وَالْمُسْلِمِينَ أَبَدًا فِي السَّمَاءِ فَأَنْزِلهُ",
            translit:
              "Allāhumma in kāna rizqī wa aḥbābī wal muslimīna abadan fissamā’i fa’anzilhu",
            translation:
              "O Allāh! If my sustenance, and that of my loved ones, and the Muslims, is ever in heaven, then send it down;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجهُ",
            translit: "wa in kāna fil arḍi fa’akhrijhu",
            translation: "and if it is in the earth, then extract it;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ بَعِيدًا فَقَرِّبهُ",
            translit: "wa in kāna ba‛īdan faqarribhu",
            translation: "and if it is far away, then bring it closer;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ قَلِيلًا فَكَثِّرهُ",
            translit: "wa in kāna qalīlan fa kath-thirhu",
            translation: "and if it is little, then increase it;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ مَعْدُومًا فَأَوجِدهُ",
            translit: "wa in kāna ma‛dūman fa’awjadhu",
            translation: "and if it is non-existent, then create it;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ حَرَامًا فَطَهِّرهُ",
            translit: "wa in kāna ḥarāman faṭahhirhu",
            translation: "and if it is forbidden, then purify it;",
          }),
          new DhikrEntryModel({
            arabic:
              "بِحَقِّ ضُحَائِكَ وَبَهَائِكَ وَجَمَالِكَ وَقُوَّتِكَ وَقُدْرَتِكَ وَسُلْطَانِكَ وَعَظَمَتِكَ وَعِصْمَتِكَ",
            translit:
              "biḥaqqi ḍuḥā’ika wa bahā’ika wa jamālika wa quwwatika wa qudratika wa sulṭānika wa ‛aẓamatika wa ‛iṣmatika.",
            translation:
              "in the Name of Your brightness, radiance, beauty, power, might, authority, magnificence and protection.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          shamelaPage("nasaiKubra", "9/41", 13556),
          shamelaPage("ibnSunni", "p. 95", 200),
          shamelaPage("hakim", "2/9", 623),
        ),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ آتِنَا فِي كُلِّ حِينٍ أَفضَلَ مَا آتَيْتَ أَوْ تُؤتِي عِبَادَكَ الصَّالِحِينَ، مَعَ الْعَافِيَةِ التَّامَّةِ فِي الدَّارَيْنِ. أَمِين",
            translit:
              "Allāhumma ātinā fī kulli ḥīnin afḍala mā ātayta aw tu’tī ‛ibādakaṣ ṣāliḥīna, ma‛al ‛āfiyatit tāmmati fiddārayni āmīn.",
            translation:
              "O Allāh! Grant us in every instant, the best of what You granted, and still grant, Your righteous servants, with perfect well-being in this world and the next. Āmīn.",
          }),
        ],
      }),
    ],
  }),
];
