import { salawatMiftahRahmah } from "@/data/shared/hadith";
import { fabricated, hadith, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Prayer of Shaykh Abu Bakr bin Salim",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(
            shamelaPage("hashiyatJamal", "2/348", 963),
            ...hadith("muslim", "2278"),
          ),
          ...fabricated(
            ...partial(shamelaPage("ziyadatMawduat", "2/611", 795)),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم فِي كُلِّ لَحْظَةٍ أَبَدًا عَلَى عَبْدِكَ الْمُصْطَفَى",
            translit:
              "Allāhumma ṣalli wa sallim fī kulli laḥẓatin abadan ‛alā ‛abdikal muṣṭafā",
            translation:
              "O Allāh, send blessings and peace in every moment, forever, upon Your chosen servant,",
          }),
          new DhikrEntryModel({
            arabic: "وَنَبِيِّكَ الْمُجْتَبَى",
            translit: "wa nabiyyikal mujtabā",
            translation: "and Your Prophet, the Chosen,",
          }),
          new DhikrEntryModel({
            arabic: "وَشَفِيعِكَ الْمُبْتَغَى",
            translit: "wa shafī‛ikal mubtaghā",
            translation: "and Your intercessor, the Sought-after,",
          }),
          new DhikrEntryModel({
            arabic: "وَحَبِيبِكَ الْمُنْتَقَى",
            translit: "wa ḥabībikal muntaqā",
            translation: "and Your beloved, the Select,",
          }),
          new DhikrEntryModel({
            arabic: "سَيِّدِ أَهْلِ الْأَرْضِ وَسَيِّدِ أَهْلِ السَّمَاءِ",
            translit: "sayyidi ahlil arḍi wa sayyidi ahlis samā’",
            translation:
              "master of the people of the earth and master of the people of the heavens,",
          }),
          new DhikrEntryModel({
            arabic: "سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ",
            translit: "sayyidinā wa mawlānā Muḥammad",
            translation: "our master and our patron Muḥammad,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ مِلْءَ الْمِيزَانِ",
            translit: "wa ‛alā ālihi wa ṣaḥbihi mil’al mīzān",
            translation:
              "and upon his family and Companions, to the fullness of the scale,",
          }),
          new DhikrEntryModel({
            arabic: "وَمُنْتَهَى الْعِلْمِ",
            translit: "wa muntahal ‛ilm",
            translation: "and to the utmost limit of knowledge,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَدَدَ النِّعَمِ",
            translit: "wa ‛adadan ni‛am",
            translation: "and the number of blessings,",
          }),
          new DhikrEntryModel({
            arabic: "وَمَبْلَغَ الرِّضَى",
            translit: "wa mablaghar riḍā",
            translation: "and the utmost extent of satisfaction,",
          }),
          new DhikrEntryModel({
            arabic: "وَزِنَةَ الْعَرْشِ",
            translit: "wa zinatal ‛arsh",
            translation: "and the weight of the Throne.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Prayer of Imam Abdullah bin Alawi al-Haddad",
    entries: [
      new DhikrModel({
        citations: partial(
          ...hadith("tirmidhi", "3433"),
          ...hadith("abudawud", "4859"),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ",
            translit: "Subḥānakallāhumma rabbanā wa biḥamdik",
            translation:
              "Glory be to You, O Allāh, our Lord, and praise be to You.",
          }),
          new DhikrEntryModel({
            arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ",
            translit: "Ashhadu an lā ilāha illā ant",
            translation: "I bear witness that there is no god but You;",
          }),
          new DhikrEntryModel({
            arabic: "أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
            translit: "astaghfiruka wa atūbu ilayk",
            translation:
              "I seek Your forgiveness and turn to You in repentance,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْأَلُكَ أَنْ تُصَلِّيَ وَتُسَلِّمَ عَلَى عَبْدِكَ وَرَسُولِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ",
            translit:
              "wa as’aluka an tuṣalliya wa tusallima ‛alā ‛abdika wa rasūlika sayyidinā Muḥammadin wa ‛alā ālih",
            translation:
              "and I ask You to bestow blessings and peace upon Your servant and Messenger, our master Muḥammad, and upon his family,",
          }),
          new DhikrEntryModel({
            arabic: "أَفْضَلَ وَأَتَمَّ مَا صَلَّيتَ وَسَلَّمتَ عَلَى أَحَدٍ مِنْ عِبَادِكَ الْمُصْطَفَيْنَ",
            translit:
              "afḍala wa atamma mā ṣallayta wa sallamta ‛alā aḥadim min ‛ibādikal muṣṭafayn",
            translation:
              "in the most excellent and complete manner of the blessings and peace You have bestowed upon any of Your chosen servants.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Prayer of Habib Ali bin Muhammad al-Habashi",
    entries: [
      new DhikrModel({
        citations: salawatMiftahRahmah,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin wa ‛alā āli sayyidinā Muḥammad",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad, and upon the family of our master Muḥammad,",
          }),
          new DhikrEntryModel({
            arabic: "مِفْتَاحِ بَابِ رَحِمَةِ اللَّهِ",
            translit: "miftāḥi bābi raḥmatillāh",
            translation: "who is the key to the door of Allāh's mercy,",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ مَا فِي عِلْمِ اللَّهِ",
            translit: "‛adada mā fī ‛ilmillāh",
            translation: "as vast as Your knowledge;",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً وَسَلَامًا دَائِمَينِ بِدَوَامِ مُلْكِ اللَّهِ",
            translit: "ṣalātan wa salāman dā’imayni bidawāmi mulkillāh",
            translation:
              "blessings and peace that are perpetual with the perpetuity of the kingdom of Allāh.",
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Alternatively, you may read:",
        citations: salawatMiftahRahmah,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ مِفْتَاحِ بَابِ رَحِمَةِ اللَّهِ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin miftāḥi bābi raḥmatillāh",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad, who is the key to the door of Allāh's mercy,",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ مَا فِي عِلْمِ اللَّهِ",
            translit: "‛adada mā fī ‛ilmillāh",
            translation: "as vast as Your knowledge;",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً وَسَلَامًا دَائِمَينِ بِدَوَامِ مُلْكِ اللَّهِ",
            translit: "ṣalātan wa salāman dā’imayni bidawāmi mulkillāh",
            translation:
              "blessings and peace that are perpetual with the perpetuity of the kingdom of Allāh,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ",
            translit: "wa ‛alā ālihi wa ṣaḥbih",
            translation: "and upon his family and his companions.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Prayer of Imam Muhammad bin Abil Hasan al-Bakri",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ",
            translit: "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammad",
            translation:
              "O Allah, send blessings and peace upon our master Muhammad,",
          }),
          new DhikrEntryModel({
            arabic: "الْفَاتِحِ لِمَا أُغْلِقَ",
            translit: "al-fātiḥi limā ughliq",
            translation: "the opener of what was closed,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْخَاتِمِ لِمَا سَبَقَ",
            translit: "wal khātimi limā sabaq",
            translation: "the seal of what had preceded,",
          }),
          new DhikrEntryModel({
            arabic: "نَاصِرِ الْحَقِّ بِالْحَقِّ",
            translit: "nāṣiril ḥaqqi bil ḥaqq",
            translation: "the helper of the truth by the Truth,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ",
            translit: "wal hādī ilā ṣirāṭikal mustaqīm",
            translation: "and the guide to Your straight path;",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ",
            translit: "wa ‛alā ālihi wa ṣaḥbih",
            translation: "and upon his family and companions;",
          }),
          new DhikrEntryModel({
            arabic: "حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ",
            translit: "ḥaqqa qadrihi wa miqdārihil ‛aẓīm",
            translation:
              "as is truly merited by his greatness and magnificent rank.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Prayers by some of the righteous",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ سَيِّدِ أَهْلِ الشُّهُودِ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin sayyidi ahlish shuhūd",
            translation:
              "O Allāh, bestow blessings and peace upon our master Muḥammad, the master of the people of witnessing,",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً وَسَلَامًا نَرْقَى بِهِمَا فِي مَعَارِجِ الْقُرْبِ إِلَى الْمَعْبُودِ",
            translit:
              "ṣalātan wa salāman narqā bihimā fī ma‛ārijil qurbi ilal ma‛būd",
            translation:
              "blessings and peace by which we ascend the stairways of nearness to the One who is worshipped,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ وَالتَّابِعِينَ لَهُمْ بِإِحْسَانٍ إِلَى الْيَوْمِ الْمَوْعُودِ",
            translit:
              "wa ‛alā ālihi wa ṣaḥbihi wat tābi‛īna lahum bi iḥsānin ilal yawmil maw‛ūd",
            translation:
              "and upon his family and Companions and those who follow them in goodness until the Promised Day.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(shamelaPage("jabartiAjaib", "1/454", 503)),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْكَامِلِ وَعَلَى آلِهِ",
            translit:
              "Allāhumma ṣalli wa sallim wa bārik ‛alā sayyidinā Muḥammadin nabiyyil kāmili wa ‛alā ālih",
            translation:
              "O Allāh! Bestow blessings and peace upon our Master Muhammad, the perfect Prophet, and his family,",
          }),
          new DhikrEntryModel({
            arabic: "كَمَا لَا نِهَايَةَ لِكَمَالِكَ وَعَدَدَ كَمَالِهِ",
            translit: "kamā lā nihāyata likamālika wa ‛adada kamālih",
            translation:
              "to the extent of the infinitude of Your Perfection and equal to the number of his perfections.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ حَبِيبِ الرَّحْمَنِ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin ḥabībir raḥmān",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad, the beloved of the Most Merciful,",
          }),
          new DhikrEntryModel({
            arabic: "وَسَيِّدِ الْأَكْوَانِ",
            translit: "wa sayyidil akwān",
            translation: "and the master of the universes,",
          }),
          new DhikrEntryModel({
            arabic: "الْحَاضِرِ مَعَ مَنْ صَلَّى عَلَيْهِ فِي كُلِّ زَمَانٍ وَمَكَانٍ",
            translit:
              "al-ḥāḍiri ma‛a man ṣallā ‛alayhi fī kulli zamānin wa makān",
            translation:
              "who is present with whosoever sends blessings upon him in each time and place,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ فِي كُلِّ آنٍ",
            translit: "wa ‛alā ālihi wa ṣaḥbihi wa sallama fī kulli ān",
            translation: "and upon his family and companions at all times.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin wa ‛alā āli sayyidinā Muḥammadin fī kulli lamḥatin wa nafasin bi‛adadi kulli ma‛lūmin lak",
            translation:
              "O Allāh, send blessings and peace upon our master Muḥammad and upon the family of our master Muḥammad, with every glance and breath, to the number of all that is known to You.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Prayers by the Compiler of the Khulasah",
    entries: [
      new DhikrModel({
        citations: partial(...hadith("bukhari", "3569")),
        entries: [
          new DhikrEntryModel({
            arabic: "يَا حَيُّ يَا قَيُّومُ لَا يَنَامُ",
            translit: "Yā Ḥayyu yā Qayyūmu lā yanām",
            translation:
              "O the Ever-Living, O the Self-Subsisting who never sleeps;",
          }),
          new DhikrEntryModel({
            arabic: "صَلِّ عَلَى مَنْ قَلْبُهُ لَا يَنَامُ",
            translit: "ṣalli ‛alā man qalbuhu lā yanām",
            translation:
              "bestow Blessings and Peace on him whose heart never sleeps,",
          }),
          new DhikrEntryModel({
            arabic: "حَبِيبِكَ سَيِّدِنَا مُحَمَّدٍ",
            translit: "ḥabībika sayyidinā Muḥammad",
            translation: "Your beloved, our master Muḥammad;",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً تَسْتَيْقِظُ بِهَا قُلُوبُنَا مِنَ الْمَنَامِ",
            translit: "ṣalātan tastayqiẓu bihā qulūbunā minal manām",
            translation:
              "(such) blessings with which our hearts will awake from sleep,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُدْرِكُ بِهَا غَايَةَ الْمَرَامِ",
            translit: "wa nudriku bihā ghāyatal marām",
            translation:
              "and by which we achieve the object of our aspirations,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَجْمَعُ لَنَا بِهَا خَيْرَاتِ الدُّنْيَا وَالْقِيَامِ",
            translit: "wa tajma‛u lanā bihā khayrātid dunyā wal qiyām",
            translation:
              "and by which You gather for us the good of this world and the Hereafter;",
          }),
          new DhikrEntryModel({
            arabic: "وَنَنَالُ بِهَا شَرِيفَ الْمُحَادَثَةِ بِأَعْذَبِ الْكَلَامِ",
            translit: "wa nanālu bihā sharīfal muḥādathati bi’a‛dhabil kalām",
            translation:
              "and by which we attain the most honourable conversation with the sweetest words",
          }),
          new DhikrEntryModel({
            arabic: "فِي دَارِ الْمَقَامِ",
            translit: "fī dāril maqām",
            translation: "in the abode of permanence,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ عَنَّا رَاضٍ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
            translit: "wa anta ‛annā rāḍin yā dhal jalāli wal ikrām",
            translation:
              "whilst You are pleased with us, O the Lord of Sublimity and Honour;",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ تَسْلِيمًا",
            translit: "wa ‛alā ālihi wa ṣaḥbihi wa sallama taslīmā",
            translation:
              "(bestow Blessings and Peace) upon his family and his Companions, and salute them.",
          }),
          new DhikrEntryModel({
            arabic: "والْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
            translit: "Wal ḥamdu lillāhi rabbil ‛ālamīn",
            translation: "Praise be to Allāh, the Lord of the Worlds.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(...hadith("ibnmajah", "906")),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى خَاتَمِ أَنْبِيَائِكَ",
            translit: "Allāhumma ṣalli wa sallim ‛alā khātami anbiyā’ik",
            translation:
              "O Allāh, bestow blessings and peace upon the seal of Your prophets,",
          }),
          new DhikrEntryModel({
            arabic: "وَسَيِّدِ رُسُلِكَ",
            translit: "wa sayyidi rusulik",
            translation: "and the master of Your messengers,",
          }),
          new DhikrEntryModel({
            arabic: "وَإِمَامِ أَهْلِ حَقِيقَةِ تَوْحِيدِكَ",
            translit: "wa imāmi ahli ḥaqīqati tawḥīdik",
            translation:
              "and the leader of those who realise the truth of Your oneness,",
          }),
          new DhikrEntryModel({
            arabic: "وَصَفْوَتِكَ مِنْ خَلْقِكَ",
            translit: "wa ṣafwatika min khalqik",
            translation: "and Your chosen one from among Your creation,",
          }),
          new DhikrEntryModel({
            arabic: "سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ",
            translit: "sayyidinā Muḥammadin wa ‛alā ālihi wa ṣaḥbihi wa sallim",
            translation:
              "our master Muḥammad, and upon his family and Companions, and grant them peace.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى جَامِعِ الْمَحَامِدِ",
            translit: "Allāhumma ṣalli wa sallim ‛alā jāmi‛il maḥāmid",
            translation:
              "O Allah, bestow prayers and peace upon the possessor of all praiseworthy attributes",
          }),
          new DhikrEntryModel({
            arabic: "مَنْ بِهِ تُفَرِّجُ الْكُرُوبَ وَتَكْشِفُ الشَّدَائِد",
            translit: "man bihi tufarrijul kurūba wa takshifush shadā’id",
            translation:
              "the one through whom tribulations are removed and hardships relieved",
          }),
          new DhikrEntryModel({
            arabic: "سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ",
            translit: "sayyidinā Muḥammadin wa ‛alā ālihi wa ṣaḥbih",
            translation:
              "our Master Muhammad and upon his Family and Companions",
          }),
          new DhikrEntryModel({
            arabic: "يَا حَيُّ يَا قَيُّومُ يَا وَاحِدُ",
            translit: "Yā Ḥayyu yā Qayyūmu yā Wāḥid",
            translation: "O Living, O Everlasting, O One!",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ الَّذِي شَرَحْتَ لَهُ صَدْرَهُ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadinil ladhī sharaḥta lahu ṣadrah",
            translation:
              "O Allāh, bestow blessings and peace upon our master Muḥammad, whose chest You expanded,",
          }),
          new DhikrEntryModel({
            arabic: "وَوَضَعْتَ عَنْهُ وِزْرَهُ",
            translit: "wa waḍa‛ta ‛anhu wizrah",
            translation: "and whose burden You removed,",
          }),
          new DhikrEntryModel({
            arabic: "وَرَفَعْتَ لَهُ ذِكْرَهُ",
            translit: "wa rafa‛ta lahu dhikrah",
            translation: "and whose mention You raised high,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ",
            translit: "wa ‛alā ālihi wa ṣaḥbih",
            translation: "and upon his family and Companions;",
          }),
          new DhikrEntryModel({
            arabic: "وَاشْرَحْ لِي بِهِ صَدْرِي",
            translit: "washraḥ lī bihi ṣadrī",
            translation: "and expand my chest through him,",
          }),
          new DhikrEntryModel({
            arabic: "وَضَعْ عَنِّي بِهِ وِزْرِي",
            translit: "wa ḍa‛ ‛annī bihi wizrī",
            translation: "and remove my burden through him,",
          }),
          new DhikrEntryModel({
            arabic: "وَيَسِّرْ لِي بِهِ أَمْرِي",
            translit: "wa yassir lī bihi amrī",
            translation: "and ease my affair through him,",
          }),
          new DhikrEntryModel({
            arabic: "بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "biraḥmatika yā arḥamar rāḥimīn",
            translation:
              "by Your mercy, O Most Merciful of those who show mercy.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم بِجَمَالِكَ وَجَلَالِكَ وَكَمَالِكَ",
            translit:
              "Allāhumma ṣalli wa sallim bijamālika wa jalālika wa kamālik",
            translation:
              "O Allāh, bestow blessings and peace, by Your beauty, Your majesty and Your perfection,",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ لَمْحَةٍ وَنَفَسٍ",
            translit: "fī kulli lamḥatin wa nafas",
            translation: "in every glance and every breath,",
          }),
          new DhikrEntryModel({
            arabic: "عَلَى أَكْرَمِ عَبِيدِكَ",
            translit: "‛alā akrami ‛abīdik",
            translation: "upon the most noble of Your servants,",
          }),
          new DhikrEntryModel({
            arabic: "سَيِّدِ أَهْلِ حَقِيقَةِ تَوْحِيدِكَ",
            translit: "sayyidi ahli ḥaqīqati tawḥīdik",
            translation:
              "the master of those who realise the truth of Your oneness,",
          }),
          new DhikrEntryModel({
            arabic: "مَوْلَانَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ صَلَاةً وَسَلَامًا تَجْمَعُنِي بِهِمَا عَلَيْهِ",
            translit:
              "mawlānā Muḥammadin wa ‛alā ālihi wa ṣaḥbihi ṣalātan wa salāman tajma‛unī bihimā ‛alayh",
            translation:
              "our patron Muḥammad, and upon his family and Companions, blessings and peace by which You unite me with him,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُوصِلُنِي بِهِمَا إِلَيْهِ",
            translit: "wa tūṣilunī bihimā ilayh",
            translation: "and bring me to him,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَجْعَلُنِي بِهِمَا مِنَ الْحَاضِرِينَ لَكَ بَيْنَ يَدَيْهِ",
            translit: "wa taj‛alunī bihimā minal ḥāḍirīna laka bayna yadayh",
            translation:
              "and make me, through them, among those who are present for You in his presence,",
          }),
          new DhikrEntryModel({
            arabic: "حُضُورًا أَجْتَمِعُ بِهِ عَلَيْكَ جَمْعًا",
            translit: "ḥuḍūran ajtami‛u bihi ‛alayka jam‛ā",
            translation:
              "a presence through which I am gathered upon You in union,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْعَى بِهِ إِلَى حَضْرَتِكَ أَكْرَمَ مَسْعَى",
            translit: "wa as‛ā bihi ilā ḥaḍratika akrama mas‛ā",
            translation:
              "and through which I strive towards Your Presence in the most noble striving,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَجْمَعُ لِي بِذَلِكَ جَمِيعَ الْمَنَافِعِ",
            translit: "wa tajma‛u lī bidhālika jamī‛al manāfi‛",
            translation: "and thereby gather for me all benefits,",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ قَرِيبٍ وَشَاسِعٍ",
            translit: "fī kulli qarībin wa shāsi‛",
            translation: "in everything near and far.",
          }),
          new DhikrEntryModel({
            arabic: "يَا وَهَّابُ يَا وَاسِعُ",
            translit: "Yā Wahhābu yā Wāsi‛",
            translation: "O Bestower, O Boundless,",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "يَا فَاتِحُ صَلِّ عَلَى الْفَاتِحِ",
            translit: "Yā Fātiḥu ṣalli ‛alal fātiḥ",
            translation: "O Opener, bestow blessings upon the opener,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ عَلَيْنَا بِهِ",
            translit: "waftaḥ ‛alaynā bih",
            translation: "and open for us through him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ لَنَا فِيهِ",
            translit: "waftaḥ lanā fīh",
            translation: "and open for us in him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ عَلَيْنَا فِيهِ",
            translit: "waftaḥ ‛alaynā fīh",
            translation: "and open upon us in him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ لَنَا بِهِ",
            translit: "waftaḥ lanā bih",
            translation: "and open for us by him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ عَلَيْنَا مِنْهُ",
            translit: "waftaḥ ‛alaynā minh",
            translation: "and open upon us from him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ عَلَيْنَا لَهُ",
            translit: "waftaḥ ‛alaynā lah",
            translation: "and open upon us for him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْ لَنَا لَهُ",
            translit: "waftaḥ lanā lah",
            translation: "and open for us for him,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَحْنَا بِهِ",
            translit: "waftaḥnā bih",
            translation: "and open us through him,",
          }),
          new DhikrEntryModel({
            arabic: "وَفَاتِحْنَا بِهِ مُفَاتَحَةً تَجْمَعُ لَنَا بِهَا أَسْرَارَ الْفَاتِحَةِ",
            translit:
              "wa fātiḥnā bihi mufātaḥatan tajma‛u lanā bihā asrāral fātiḥah",
            translation:
              "and grant us an opening through him by which You gather for us the secrets of al-Fātiḥah.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic:
              "يَا رَبَّ كُلِّ شَيْءٍ، صَلِّ عَلَى مَنْ سَوَّدْتَهُ عَلَى كُلِّ شَيْءٍ، وَأَصْلِحْ لَنَا بِهِ كُلَّ شَيْءٍ",
            translit:
              "Yā Rabba kulli shay’in, ṣalli ‛alā man sawwadtahu ‛alā kulli shay’in, wa aṣliḥ lanā bihi kulla shay’",
            translation:
              "O Lord of everything, bestow blessings upon the one whom You made master over everything, and set everything right for us through him.",
          }),
        ],
      }),
    ],
  }),
];
