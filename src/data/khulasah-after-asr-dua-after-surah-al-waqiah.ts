import { arhamarRahimin } from "@/data/shared/hadith";
import { saffat_180_182 } from "@/data/shared/quran-partial";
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
    title: "Dua after Surah al-Waqiah",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(
            shamelaPage("mujamUdaba", "5/1944", 1942),
            shamelaPage("tiraz", "1/65", 63),
          ),
          ...occasion(
            archivePage("maslakQarib", "p. 149", 148),
            archivePage("mukhkhIbadah", "p. 222", 221),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صُنْ وُجُوهَنَا بِالْيَسَارِ",
            translit: "Allāhumma ṣun wujūhanā bil yasār,",
            translation: "O Allāh! Protect us with solvency,",
          }),
          new DhikrEntryModel({
            arabic: "وَلَا تُوهِنَّا بِالْإِقْتَار",
            translit: "wa lā tūhinnā bil’iqtār;",
            translation: "and do not humiliate us with poverty;",
          }),
          new DhikrEntryModel({
            arabic: "فَنَسْتَرْزِقَ طَالِبِي رِزْقِكَ",
            translit: "fa nastarziqa ṭālabī rizqika,",
            translation: "so that we seek our livelihood from Your sustenance,",
          }),
          new DhikrEntryModel({
            arabic: "وَنَسْتَعْطِفَ شِرَارَ خَلْقِكَ",
            translit: "wa nasta‛ṭifa shirāra khalqika,",
            translation:
              "and we seek (Your) mercy from the evil of Your creation.",
          }),
          new DhikrEntryModel({
            arabic: "وَنَشْتَغِلَ بِحَمْدِ مَنْ أَعْطَانَا",
            translit: "wa nashtaghila biḥamdi man a‛ṭānā,",
            translation: "We busy ourselves by praising those who give us,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُبْتَلَى بِذَمِّ مَنْ مَنَعَنَا",
            translit: "wa nubtalā bidhammi man mana‛anā;",
            translation:
              "and we are tested through humiliation by those who withhold from us,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ مِنْ وَرَاءِ ذَلِكَ كُلِّهِ أَهْلُ الْعَطَاءِ وَالْمَنْعِ",
            translit:
              "wa anta miwwarā’i dhālika kullihī ahlul ‛aṭā’i wal man‛i.",
            translation:
              "while You are the true Causer behind all of that; the Owner of giving and withholding.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(shamelaPage("jamiAhmad", "6/160", 614)),
          ...occasion(
            archivePage("maslakQarib", "p. 150", 149),
            archivePage("mukhkhIbadah", "p. 223", 222),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ كَمَا صُنْتَ وُجُوهَنَا عَنِ السُّجُودِ إِلَّا لَكَ، فَصُنَّا عَنِ الْحَاجَةِ إِلَّا إِلَيْكَ، بِجُودِكَ وَكَرَمِكَ وَفَضْلِكَ",
            translit:
              "Allāhumma kamā ṣunta wujūhanā ‛anis sujūdi illā laka; faṣunnā ‛anil ḥājati illā ilayka, bijūdika wa karamika wa faḍlika",
            translation:
              "O Allāh! As You have protected our faces from prostration (to others), except You; so protect us from being in need (of others), but You, with Your generosity, magnanimity and bounty.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...arhamarRahimin,
          ...occasion(
            archivePage("maslakQarib", "p. 150", 149),
            archivePage("mukhkhIbadah", "p. 223", 222),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "Yā arḥamar rāḥimīn.",
            translation: "O the Most Merciful of those who show mercy.",
            repeat: 3,
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...hadith("tirmidhi", "3563")),
          ...occasion(archivePage("maslakQarib", "p. 150", 149)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اِغْنِنَا بِفَضْلِكَ عَمَّنْ سِوَاكَ، وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
            translit:
              "Ighninā bifaḍlika ‛amman siwāka, wa ṣallallāhu ‛alā sayyidinā Muḥammadin wa ‛alā ālihī wa ṣaḥbihī wa sallam.",
            translation:
              "Enrich us with Your bounties rather than the bounties of others. And may the blessings and peace of Allāh be upon our master Muḥammad, and upon his family and his companions.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          shamelaPage("dorrManzud", "p. 185", 179),
          shamelaPage("iqdThamin", "2/323", 734),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin wa ‛alā āli sayyidinā Muḥammad,",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad, and upon the family of our master Muḥammad;",
          }),
          new DhikrEntryModel({
            arabic:
              "وَهَبْ لَنَا بِهِ صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ مِنْ رِزْقِكَ الْحَلَالِ الطَّيِّبِ الْمُبَارَكِ مَا تَصُونُ بِهِ وُجُوهَنَا عَنِ التَّعَرُّضِ إِلَى أَحَدٍ مِنْ خَلْقِكَ",
            translit:
              "wa hab lanā bihī ṣallallāhu ‛alayhi wa ālihī wa sallama min rizqikal ḥalālit ṭayyibil mubāraki mā taṣūnu bihī wujūhanā ‛anit ta‛arruḍi ilā aḥadin min khalqik,",
            translation:
              "and grant us through him - may the blessings and peace of Allāh be upon him and his family - from Your lawful, good and blessed sustenance, such that You can save us from turning to anyone of Your creation.",
          }),
          new DhikrEntryModel({
            arabic:
              "وَاجْعَلِ اللَّهُمَّ لَنَا إِلَيْهِ طَرِيقًا سَهْلًا مِنْ غَيْرِ فِتْنَةٍ وَلَا مِحْنَةٍ وَلَا مِنَّةٍ وَلَا تَبِعَةٍ لِأَحَدٍ",
            translit:
              "waj‛alillāhumma lanā ilayhi ṭarīqan sahlan min ghayri fitnatin wa lā miḥnatin wa lā minnatin wa lā tabi‛atin li aḥad,",
            translation:
              "Pave, O Allāh, for us an easy way towards it, without any temptations, trials, or human favours, and without following anyone (other than the Prophet).",
          }),
          new DhikrEntryModel({
            arabic: "وَجَنِّبْنَا اللَّهُمَّ الْحَرَامَ حَيْثُ كَانَ",
            translit: "wa jannibnā Allāhummal ḥarāma ḥaythu kān,",
            translation:
              "And keep us away, O Allāh, from the unlawful, wherever it is,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَيْنَ كَانَ",
            translit: "wa ayna kān,",
            translation: "and whenever it is,",
          }),
          new DhikrEntryModel({
            arabic: "وَعِنْدَ مَنْ كَانَ",
            translit: "wa ‛inda man kān,",
            translation: "and with whosoever it is;",
          }),
          new DhikrEntryModel({
            arabic: "وَحُلْ بَيْنَنَا وَبَيْنَ أَهْلِهِ",
            translit: "wa ḥul baynanā wa bayna ahlih,",
            translation:
              "and come between us and those who commit the unlawful,",
          }),
          new DhikrEntryModel({
            arabic: "وَاقْبِضْ عَنَّا أَيْدِيَهُمْ",
            translit: "waqbiḍ ‛annā aydiyahum,",
            translation: "and safeguard us from their actions,",
          }),
          new DhikrEntryModel({
            arabic: "وَاصْرِفْ عَنَّا وُجُوهَهُمْ وَقُلُوبَهُمْ حَتَّى لَا نَتَقَلَّبَ إِلَّا فِيمَا يُرْضِيكَ",
            translit:
              "waṣrif ‛annā wujūhahum wa qulūbahum ḥattā lā nataqallaba illā fīmā yurḍīk,",
            translation:
              "and divert from us their faces and their hearts, so that we do not change except to that which pleases You;",
          }),
          new DhikrEntryModel({
            arabic: "وَلَا نَسْتَعِينَ بِنِعْمَتِكَ إِلَّا فِيمَا تُحِبُّهُ وَتَرْضَاهُ",
            translit:
              "wa lā nasta‛īna bini‛matika illā fīmā tuḥibbuhū wa tarḍāh,",
            translation:
              "and we do not ask You of Your bounty, except for that which You are pleased and satisfied with,",
          }),
          new DhikrEntryModel({
            arabic: "بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "biraḥmatika yā arḥamar rāḥimīn.",
            translation:
              "by Your mercy, O the Most Merciful of those who show mercy.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          shamelaPage("bayanTabyin", "3/183", 734),
          shamelaPage("mujalasa", "8/120", 3697),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنْ كَانَ رِزْقُنَا فِي السَّمَاءِ فَأَنْزِلْهُ",
            translit: "Allāhumma in kāna rizqunā fis samā’i fa anzilh,",
            translation:
              "O Allāh! If our sustenance is in the heaven, then send it down (to us);",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ",
            translit: "wa in kāna fil arḍi fa akhrijh,",
            translation: "and if it is in the earth, then extract it for us;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ مُعَسَّرًا فَيَسِّرْهُ",
            translit: "wa in kāna mu‛assaran fa yassirh,",
            translation:
              "and if it is difficult (to obtain), then make it easy for us (to obtain);",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ",
            translit: "wa in kāna ba‛īdan fa qarribh,",
            translation: "and if it is far away, then bring it closer to us;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ",
            translit: "wa in kāna ḥarāman fa ṭahhirh,",
            translation:
              "and if (the acquisition thereof) is forbidden, then purify it for us;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ قَلِيلًا فَكَثِّرْهُ",
            translit: "wa in kāna qalīlan fa kaththirh,",
            translation: "and if it is little, then increase it for us;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ مَعْدُومًا فَأَوجِدْهُ",
            translit: "wa in kāna ma‛dūman fa awjid-hu,",
            translation: "and if it is non-existent, then create it for us;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ مَوْقُوفًا فَأَجْرِهِ",
            translit: "wa in kāna mawqūfan fa ajrih.",
            translation:
              "and if it is suspended, then make it flow towards us.",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ ذَنْبًا فَاغْفِرْهُ",
            translit: "Wa in kāna dhanban faghfirh,",
            translation:
              "And if (the acquisition thereof) is a sin, then forgive it (the sin);",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ سَيِّئَةً فَامْحُهَا",
            translit: "wa in kāna sayyi’atan famḥuhā,",
            translation: "and if it is a wrongdoing, then erase it;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ خَطِيئَةً فَتَجَاوَزْ عَنْهَا",
            translit: "wa in kāna khaṭī’atan fa tajāwaz ‛anhā,",
            translation: "and if it is an abominable act, then remove it;",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْ كَانَ عَثْرَةً فَأَقِلْهَا",
            translit: "wa in kāna ‛athratan fa aqilhā,",
            translation:
              "and if it is a mistake, then overlook it; and if it is a slip, then minimize it;",
          }),
          new DhikrEntryModel({
            arabic: "وَبَارِك لَنَا فِي جَمِيعِ ذَلِكَ",
            translit: "wa bārik lanā fī jamī‛i dhālik,",
            translation: "and bless us in all of these,",
          }),
          new DhikrEntryModel({
            arabic: "إِنَّكَ مَلِيكٌ مُقْتَدِرٌ",
            translit: "innaka malīkun muqtadir,",
            translation:
              "for You are the Owner of everything, the Creator of all power,",
          }),
          new DhikrEntryModel({
            arabic: "وَمَا تَشَاؤُهُ مِنْ أَمْرٍ يَكُونُ",
            translit: "wa mā tashā’uhū min amrin yakūn.",
            translation: "and whatever You desire will be.",
          }),
          new DhikrEntryModel({
            arabic: "يَا مَنْ إِذَا أَرَادَ شَيْئًا إِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُونُ",
            translit:
              "Yā man idhā arāda shay’an innamā yaqūlu lahū kun fa yakūn.",
            translation:
              'O You Who, whenever You want something to be done, says: "Be, and it is."',
          }),
        ],
      }),
      saffat_180_182(1, "", false),
    ],
  }),
];
