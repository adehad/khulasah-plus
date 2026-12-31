import { rightOfThoseWhoAsk } from "@/data/shared/hadith";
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
    title: "Supplication for Leaving the House",
    instruction:
      "Remember the etiquettes and supplications when leaving the house, walking to the mosque, entering it, and exiting from it.",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(
            ...occasion(
              shamelaPage("ibnSunni", "p. 75", 158),
              ...hadith("ahmad", "471"),
              shamelaPage("wabilSayyib", "p. 261", 308),
              shamelaPage("adhkar", "p. 78", 95),
              ...hadith("hisn", "16"),
              ...hadith("riyadussalihin", "83"),
              shamelaPage("kalimTayyib", "p. 36", 23),
            ),
          ),
          ...occasion(archivePage("maslakQarib", "p. 83", 82)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "بِسْمِ اللَّهِ آمَنتُ بِاللَّهِ، تَوَكَّلتُ عَلَى اللَّهِ، ولَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
            translit:
              "Bismillāhi āmantu billāh, tawakkaltu ‘alallāhi, wa lā ḥawla wa lā quwwata illā billāhil ‘aliyyil ‘aẓīm.",
            translation:
              "In the name of Allāh. I believe in Allāh, I put my trust in Allāh, and there is no power and no strength except with Allāh, the Most High, the Magnificent.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Supplication for Walking to the Mosque and Any Act of Obedience",
    entries: [
      new DhikrModel({
        citations: [
          ...occasion(...rightOfThoseWhoAsk),
          ...partial(...occasion(archivePage("maslakQarib", "p. 84", 83))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِحَقِّ السَّائِلِينَ عَلَيْكَ",
            translit: "Allāhumma innī as’aluka biḥaqqis sā’ilīna ‘alayka",
            translation:
              "O Allāh! I beseech You in the name of those who have a right to ask You",
          }),
          new DhikrEntryModel({
            arabic: "وَبِحَقِّ الرَّاغِبِينَ إِلَيْكَ",
            translit: "wa biḥaqqir rāghibīna ilayka",
            translation: "and by the right of those who turn to You",
          }),
          new DhikrEntryModel({
            arabic: "وَبِحَقِّ مَمْشَايَ هَذَا إِلَيْكَ",
            translit: "wa biḥaqqi mamshāya hādhā ilayka",
            translation: "and by the right of this walk of mine towards You",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنِّي لَمْ أَخْرُجْ أَشَرًا وَلَا بَطَرًا وَلَا رِيَاءً وَلَا سُمْعَةً",
            translit:
              "Fa'innī lam akhruj ashiran wa lā baṭiran wa lā riyā'an wa lā sum'atan",
            translation:
              "for I did not set out in arrogance, nor in insolence, nor for show, nor for reputation",
          }),
          new DhikrEntryModel({
            arabic: "بَلْ خَرَجتُ اتِّقَاءَ سَخَطِكَ وَابْتِغَاءَ مَرْضَاتِكَ",
            translit: "bal kharajtu ittiqā'a sakhaṭika wabtighā'a marḍātika",
            translation:
              "but I set out seeking to ward off Your anger and to seek Your pleasure",
          }),
          new DhikrEntryModel({
            arabic: "أَسْأَلُكَ أَن تُعِيذَنِي مِنَ النَّارِ",
            translit: "as'aluka an tu'īdhanī minannāri",
            translation: "I ask You to protect me from the Fire",
          }),
          new DhikrEntryModel({
            arabic: "وَتُدْخِلَنِي الْجَنَّةَ",
            translit: "wa tudkhilanil jannata",
            translation: "and to admit me into Paradise",
          }),
          new DhikrEntryModel({
            arabic: "وَتَغْفِرَ لِي ذُنُوبِي",
            translit: "wa taghfira lī dhunūbī",
            translation: "and to forgive my sins",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
            translit: "fa'innahū lā yaghfirudh dhunūba illā anta.",
            translation: "for none forgives sins but You",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Supplication for Entering the Mosque",
    entries: [
      new DhikrModel({
        citations: partial(
          ...occasion(
            ...hadith("ibnmajah", "771"),
            ...hadith("tirmidhi", "314"),
            shamelaPage("ihya", "1/323", 323),
            shamelaPage("kalimTayyib", "p. 38", 25),
            shamelaPage("adhkar", "p. 79", 96),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic:
              "بِسْمِ اللَّهِ، اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِه، اللَّهُمَّ اغْفِرْ لِي ذُنُوبِي وَافْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
            translit:
              "Bismillāhi. Allāhumma ṣalli ‘alā sayyidinā Muḥammadin wa ‘alihī. Allāhummaghfir lī dhunūbī waftaḥ lī abwāba raḥmatika.",
            translation:
              "In the name of Allāh. O Allāh, bless our master Muḥammad and his family. O Allāh, forgive me my sins and open for me the gates of Your mercy.",
          }),
        ],
      }),
      new DhikrModel({
        instruction:
          "Enter with your right foot, with the intention of i‛tikāf, and do not speak except if it is for the good.",
      }),
    ],
  }),
  new WirdModel({
    title: "Supplication for Exiting the Mosque",
    entries: [
      new DhikrModel({
        instruction: "Exit with the left foot and say:",
        citations: partial(
          ...occasion(
            shamelaPage("ibnSunni", "p. 133", 292),
            ...hadith("ibnmajah", "771"),
            ...hadith("tirmidhi", "314"),
            shamelaPage("adhkar", "p. 79", 96),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ وَجُنُودِه",
            translit: "A‛ūdhu billāhi minash shayṭānir rajīmi wa junūdihī.",
            translation:
              "I seek refuge in Allah from the accursed Satan and his hosts",
          }),
          new DhikrEntryModel({
            arabic: "بِسْمِ اللَّهِ",
            translit: "Bismillāh.",
            translation: "In the name of Allah",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِه",
            translit: "Allāhumma ṣalli ‛alā sayyidinā Muḥammadin wa ālihī.",
            translation:
              "O Allah, bestow blessings upon our master Muhammad and upon his family",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ اغْفِرْ لِي ذُنُوبِي وَافْتَحْ لِي أَبْوَابَ فَضْلِكَ",
            translit: "Allāhummaghfir lī dhunūbī waftaḥ lī abwāba faḍlika.",
            translation:
              "O Allah, forgive my sins and open for me the doors of Your bounty",
          }),
        ],
      }),
    ],
  }),
];
