import { closingSalawatAdadaKhalqih, istikharah } from "@/data/shared/hadith";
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
    title: "Supplication of Istikhārah",
    instruction:
      "The Messenger of Allāh, may the blessings and peace of Allāh be upon him and his family, said: When anyone of you has an important matter to decide, let him pray two raka‛āt, other than the compulsory prayer, and then say:",
    entries: [
      new DhikrModel({
        citations: [
          ...istikharah,
          ...occasion(archivePage("maslakQarib", "p. 232", 231)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ",
            translit: "Allāhumma innī astakhīruka bi ‛ilmika",
            translation: "O Allāh! I seek the counsel of Your knowledge;",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْتَقدِرُكَ بِقُدْرَتِكَ",
            translit: "wa astaqdiruka bi qudratika",
            translation: "I seek the help of Your omnipotence;",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ",
            translit: "wa as’aluka min faḍlikal ‛aẓīm",
            translation: "I beseech Your magnificent bounty.",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ",
            translit: "fa’innaka taqdiru wa lā aqdiru",
            translation: "Verily You are capable, and I am not;",
          }),
          new DhikrEntryModel({
            arabic: "وَتَعْلَمُ وَلَا أَعْلَمُ",
            translit: "wa ta‛lamu wa lā a‛lamu",
            translation: "You know, and I know not,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ عَلَّامُ الْغُيُوبِ",
            translit: "wa anta ‛allāmul ghuyūb.",
            translation: "for You are the Knower of the Unseen.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(
            ...hadith("bukhari", "6382", "1166"),
            ...hadith("nasai", "3253"),
            ...hadith("abudawud", "1538"),
            ...hadith("tirmidhi", "480"),
            ...hadith("ibnmajah", "1383"),
            shamelaPage("kalimTayyib", "p. 56", 43),
            shamelaPage("tuhfatDhakirin", "p. 206", 202),
            shamelaPage("adhkar", "p. 229", 295),
            ...hadith("riyadussalihin", "717"),
            ...hadith("hisn", "74"),
          ),
          ...partial(...occasion(shamelaPage("wabilSayyib", "p. 293", 340))),
          ...partial(...occasion(archivePage("maslakQarib", "p. 232", 231))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي",
            translit:
              "Allāhumma in kunta ta‛lamu anna hādhal amra khayrun lī fī dīnī wa ma‛āshī wa ‛āqibati amrī",
            translation:
              "O Allāh! If You know that this matter is good for me in my religion, in my life, and in the outcome of my affair,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَاجِلِهِ وَآجِلِهِ",
            translit: "wa ‛ājilihī wa ājilihī",
            translation: "now or in the future,",
          }),
          new DhikrEntryModel({
            arabic: "فَاقْدِرْهُ لِي وَيَسِّرْهُ لِي",
            translit: "faqdirhu lī wa yassirhu lī",
            translation: "then ordain it for me and make it easy for me,",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ بَارِكْ لِي فِيهِ",
            translit: "thumma bārik lī fīhi",
            translation: "and bless me with it.",
          }),
          new DhikrEntryModel({
            arabic:
              "وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي",
            translit:
              "wa’in kunta ta‛lamu anna hādhal amra sharrun lī fī dīnī wa ma‛āshī wa ‛āqibati amrī",
            translation:
              "But if You know that this matter is bad for me in my religion, in my life, and in the outcome of my affair,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَاجِلِهِ وَآجِلِهِ",
            translit: "wa ‛ājilihī wa ājilihī",
            translation: "now or in the future,",
          }),
          new DhikrEntryModel({
            arabic: "فَاصْرِفْهُ عَنِّي",
            translit: "faṣrifhu ‛annī",
            translation: "then ward it off from me,",
          }),
          new DhikrEntryModel({
            arabic: "وَاصْرِفْنِي عَنْهُ",
            translit: "waṣrifnī ‛anhu",
            translation: "and divert me from it.",
          }),
          new DhikrEntryModel({
            arabic: "وَاقْدِرْ لِي الْخَيْرَ حَيْثُ كَانَ",
            translit: "thummaqdir liyal khayra ḥaythu kāna",
            translation: "Ordain for me what is good wherever it is,",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ رَضِّنِي بِهِ",
            translit: "thumma raḍḍinī bihī.",
            translation: "and let me be contented with it.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Specific and General Supplications of Istikhārah",
    instruction:
      "Every day after the Ishrāq (sunrise) and ḍuḥā (early morning) prayers, four or two raka‛āt, with the intention of Istikhārah, should be performed. Then the supplicant says:",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِين",
            translit: "Alḥamdulillāhi rabbil ‛ālamīn.",
            translation: "Praise be to Allāh, Lord of the Worlds.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم فِي كُلِّ لَحْظَةٍ أَبَدًا بِجَمِيعِ الصَّلَوَاتِ كُلِّهَا",
            translit:
              "Allāhumma ṣalli wa sallim fī kulli laḥẓatin abadan bijamī‛iṣ ṣalawāti kullihā",
            translation:
              "O Allāh! Send blessings and peace in every moment, forever, with all blessings,",
          }),
          new DhikrEntryModel({
            arabic: "عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ",
            translit: "‛alā sayyidinā Muḥammadin wa ‛alā ālihī",
            translation: "on our master Muḥammad and upon his family,",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ نِعَمِ اللَّهِ وَإِفْضَالِهِ",
            translit: "‛adada ni‛amillāhi wa ifḍālihī.",
            translation: "like the vastness of Your bounties and favours.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...istikharah,
          ...occasion(archivePage("maslakQarib", "p. 232", 231)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ",
            translit: "Allāhumma innī astakhīruka bi ‛ilmika",
            translation: "O Allāh! I seek the counsel of Your knowledge,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْتَقدِرُكَ بِقُدْرَتِكَ",
            translit: "wa astaqdiruka bi qudratika",
            translation: "and the help of Your omnipotence;",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ",
            translit: "wa as’aluka min faḍlikal ‛aẓīm",
            translation: "I beseech Your magnificent bounty,",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنَّكَ تَقدِرُ وَلَا أَقدِرُ",
            translit: "fa’innaka taqdiru wa lā aqdiru",
            translation: "for surely You are capable, and I am not;",
          }),
          new DhikrEntryModel({
            arabic: "وَتَعلَمُ وَلَا أَعْلَمُ",
            translit: "wa ta‛lamu wa lā a‛lamu",
            translation: "You know, and I know not.",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ عَلَّامُ الْغُيُوبِ",
            translit: "wa anta ‛allāmul ghuyūb.",
            translation: "You are the Knower of the Unseen.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          ...occasion(
            ...hadith("tirmidhi", "480"),
            ...hadith("bukhari", "6382"),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ مَا عَلِمتَهُ أَبَدًا مِنْ سَائِرِ الْأُمُورِ وَالْأَشْيَاءِ خَيْرًا لِي وَلِذُرِّيَّتِي",
            translit:
              "Allāhumma mā ‛alimtahū abadan min sā’iril umūri wal ashyā’i khayran lī wa lidhurriyyatī",
            translation:
              "O Allāh! Whatever You know for eternity of all kinds of affairs and matters that are good for me and my progeny,",
          }),
          new DhikrEntryModel({
            arabic: "وَلِأَحْبَابِنَا وَلِلْمُسْلِمِينَ إِلَى يَوْمِ الدِّينِ",
            translit: "wa li’aḥbābinā wa lil muslimīna ilā yawmiddīn",
            translation:
              "and our beloved ones, and for all the Muslims until the Day of Judgement,",
          }),
          new DhikrEntryModel({
            arabic:
              "فِي دِينِنَا وَدُنْيَانَا وَأُخْرَانَا وَمَعَادِنَا وَمَعَاشِنَا وَعَاقِبَةِ أُمُورِنَا عَاجِلِهَا وَآجِلِهَا فَاقْدِرهُ لَنَا",
            translit:
              "fī dīninā wa dunyānā wa ukhrānā wa ma‛ādinā wa ma‛āshinā wa ‛āqibati umūrinā ‛ājilihā wa ājilihā faqdirhu lanā",
            translation:
              "in our religion, in our life, in the hereafter, in our ultimate return, and our livelihood, and the outcome of our affairs, now or later, then ordain it for us,",
          }),
          new DhikrEntryModel({
            arabic: "وَيَسِّرهُ لَنَا",
            translit: "wa yassirhu lanā",
            translation: "and make it easy for us,",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ بَارِك لَنَا فِيهِ",
            translit: "thumma bārik lanā fīhi.",
            translation: "and bless us with it, and bless it for us.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(...occasion(...hadith("bukhari", "1166"))),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ وَمَا عَلِمتَهُ أَبَدًا شَرًّا لَنَا فِي دِينِنَا وَدُنْيَانَا وَأُخْرَانَا وَمَعَادِنَا وَمَعَاشِنَا وَعَاقِبَةِ أُمُورِنَا عَاجِلِهَا وَآجِلِهَا",
            translit:
              "Allāhumma wa mā ‘alimtahū abadan sharran lanā fī dīninā wa dunyānā wa ukhrānā wa ma‘ādinā wa ma‘āshinā wa ‘āqibati umūrinā ‘ājilihā wa ājilihā",
            translation:
              "O Allāh! Whatever You know for eternity of all kinds of affairs and matters that are bad for us in our religion, in our life, in the hereafter, in our ultimate return, our livelihood, and the outcome of our affairs, now or later,",
          }),
          new DhikrEntryModel({
            arabic: "فَاصْرِفْهُ عَنَّا وَاصْرِفْنَا عَنْهُ وَاقْدِر لَنَا الْخَيْرَ حَيْثُ كَانَ",
            translit:
              "faṣrifhu ‘annā waṣrifnā ‘anhu, waqdir lanal khayra ḥaythu kāna",
            translation:
              "then ward them off from us and turn us away from them; then ordain for us whatever is good wherever it may be found,",
          }),
          new DhikrEntryModel({
            arabic: "ثُمَّ رَضِّنَا بِهِ",
            translit: "thumma raḍḍinā bihī",
            translation: "and help us to be contented with it.",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "yā arḥamar rāḥimīna",
            translation: "O the Most Merciful of those who show mercy,",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "yā arḥamar rāḥimīna",
            translation: "O the Most Merciful of those who show mercy,",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "yā arḥamar rāḥimīn.",
            translation: "O the Most Merciful of those who show mercy.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(...hadith("bukhari", "6382", "6311")),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنَّ عِلْمَ الْغَيْبِ عِنْدَكَ",
            translit: "Allāhumma inna ‘ilmal ghayba ‘indaka",
            translation:
              "O Allāh! Verily, the knowledge of the Unseen belongs to You,",
          }),
          new DhikrEntryModel({
            arabic: "وَهُوَ مَحْجُوبٌ عَنِّي",
            translit: "wa huwa maḥjūbun  ‘annī",
            translation: "and it is hidden from me;",
          }),
          new DhikrEntryModel({
            arabic: "وَلَا أَعْلَمُ أَمْرًا أَخْتَارُهُ لِنَفْسِي",
            translit: "wa lā a’lamu amran  akhtāruhū linafsī",
            translation:
              "and I do not know of any matter to choose for myself;",
          }),
          new DhikrEntryModel({
            arabic: "فَكُنْ أَنْتَ الْمُخْتَارَ لِي",
            translit: "fakun antal  mukhtāru lī",
            translation: "so be the One who chooses for me,",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنِّي فَوَّضْتُ إِلَيْكَ مَقَالِيدَ أَمْرِي",
            translit: "fa’innī fawwaḍtu  ilayka maqālīda amrī",
            translation:
              "for verily, I commit to You the management of my affairs,",
          }),
          new DhikrEntryModel({
            arabic: "وَرَجَوْتُكَ لِفَقْرِي وَفَاقَتِي",
            translit: "wa  rajawtuka lifaqrī wa fāqatī",
            translation:
              "and I beseech You (for assistance) for my poverty and my needs;",
          }),
          new DhikrEntryModel({
            arabic: "فَأَرْشِدْنِي إِلَى أَحَبِّ الْأُمُورِ إِلَيْكَ",
            translit: "fa’arshidnī ilā aḥabbil umūri  ilayka",
            translation:
              "so guide me to those matters that are most beloved to You,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَرْضَاهَا لَدَيْكَ",
            translit: "wa arḍāhā ladayka",
            translation: "and most pleasing to You,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَحْمَدِهَا عَاقِبَةً",
            translit: "wa  aḥmadahā ‘āqibatan",
            translation: "and the most praiseworthy in outcome,",
          }),
          new DhikrEntryModel({
            arabic: "فِي خَيْرٍ وَعَافِيَةٍ",
            translit: "fī khayrin  wa ‘āfiyatin",
            translation: "in goodness and well-being;",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنَّكَ تَفْعَلُ مَا تَشَاءُ",
            translit: "fa’innaka taf’alu mā tashā’",
            translation: "for verily, You do whatever You wish,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            translit: "wa anta ‘alā kulli shay’in qadīr.",
            translation: "and You are capable of all things.",
          }),
        ],
      }),
      new DhikrModel({
        citations: closingSalawatAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic: "وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ وَسَلَّمَ",
            translit:
              "Wa ṣallallāhu ‘alā sayyidinā Muḥammadin, wa ālihī wa ṣaḥbihī wa sallam.",
            translation:
              "And may the blessings and peace of Allāh be upon our master Muḥammad, and upon his family and his companions,",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ لَحْظَةٍ أَبَدًا",
            translit: "Fī kulli laḥẓatin abadan",
            translation: "in every moment forever,",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ خَلقِهِ وَرِضَى نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
            translit:
              "‘adada khalqihī wa riḍā nafsihī wa zinata ‘arshihī, wa midāda kalimātihī.",
            translation:
              "to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
    ],
  }),
];
