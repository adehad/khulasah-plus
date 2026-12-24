import {
  adadaKhalqihEveryMoment,
  patienceAtDecree,
  sincereFaith,
} from "@/data/shared/hadith";
import {
  archivePage,
  hadith,
  occasion,
  partial,
  shamelaPage,
} from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";
import { baqarah_255 } from "./shared/quran-partial";

export default [
  new WirdModel({
    title:
      "Invocations (Adhkār) Before Fajr (after the Adhān but before the sunnah ṣalāh)",
    entries: [
      new DhikrModel({
        citations: [
          ...occasion(
            shamelaPage("mughniIraqi", "p. 354", 980),
            shamelaPage("ihya", "1/299", 299),
          ),
          ...partial(...hadith("bukhari", "6682")),
          ...occasion(archivePage("maslakQarib", "p. 94", 93)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ أَسْتَغْفِرُ اللَّه",
            translit:
              "Subḥānallāhi wa biḥamdihī subḥānallāhil ‛aẓīm, astaghfirullāh.",
            translation:
              "Glory be to Allah and with His praise; glory be to Allah, the Magnificent; I seek forgiveness of Allah",
            repeat: 100,
          }),
        ],
      }),
      new DhikrModel({
        citations: adadaKhalqihEveryMoment,
        entries: [
          new DhikrEntryModel({
            arabic: "فِي كُلِّ لَحظَةٍ أَبَدًا عَدَدَ خَلقِهِ وَرِضَى نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
            translit:
              "Fī kulli laḥẓatin abadan, ‛adada khalqihī wa riḍā nafsihī wa zinata ‛arshihī wa midāda kalimātihī.",
            translation:
              "At every moment, forever, to the number of His creation, the extent of His good pleasure, the weight of His Throne, and the ink of His words.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title:
      "Supplication at Fajr (after the sunnah ṣalāh but before the Iqāmah)",
    instruction:
      "Do not forget to pray the two-rakaats sunnah of Fajr, as they have immense reward.",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ",
            translit: "Bismillāhir raḥmānir raḥīm.",
            translation:
              "In the name of Allah, the Most Gracious, the Most Merciful.",
          }),
          new DhikrEntryModel({
            arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
            translit: "Alḥamdulillāhi rabbil ‛ālamīn.",
            translation: "All praise is due to Allah, Lord of the worlds.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحبِهِ أَجمَعِينَ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī ajma‛īn.",
            translation:
              "O Allah, bestow blessings and peace upon our master Muhammad, and upon his family and all his companions.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(shamelaPage("ihya", "1/313", 313))),
          ...partial(
            ...hadith("tirmidhi", "3419"),
            shamelaPage("bayhaqiAsma", "1/413", 368),
          ),
          ...occasion(
            archivePage("maslakQarib", "p. 44", 43),
            archivePage("mukhkhIbadah", "p. 7", 6),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ رَحْمَةً مِنْ عِنْدِكَ تَهْدِي بِهَا قَلْبِي",
            translit:
              "Allāhumma innī as’aluka raḥmatan min ‛indika tahdī bihā qalbī",
            translation:
              "O Allah, I ask You for a mercy from You with which You guide my heart,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَجْمَعُ بِهَا شَمْلِي",
            translit: "wa tajma‛u bihā shamlī",
            translation: "and gather my scattered affairs,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَلُمُّ بِهَا شَعْثِي",
            translit: "wa talummu bihā sha‛athī",
            translation: "and mend my disorder,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَرُدُّ بِهَا أُلْفَتِي",
            translit: "wa taruddu bihā ulfatī",
            translation: "and restore my harmony,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُصْلِحُ بِهَا دِينِي",
            translit: "wa tuṣliḥu bihā dīnī",
            translation: "and set right my religion,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَحْفَظُ بِهَا غَائِبِي",
            translit: "wa taḥfaẓu bihā ghā’ibī",
            translation: "and protect what is absent from me,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَرْفَعُ بِهَا شَاهِدِي",
            translit: "wa tarfa‛u bihā shāhidī",
            translation: "and elevate what is present with me,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُزَكِّي بِهَا عَمَلِي",
            translit: "wa tuzakkī bihā ‛amalī",
            translation: "and purify my deeds,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُبَيِّضُ بِهَا وَجْهِي",
            translit: "wa tubayyiḍu bihā wajhī",
            translation: "and brighten my face,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُلْهِمُنِي بِهَا رُشْدِي",
            translit: "wa tulhimunī bihā rushdī",
            translation: "and inspire me with my right guidance,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَعْصِمُنِي بِهَا مِنْ كُلِّ سُوءٍ",
            translit: "wa ta‛ṣimunī bihā min kulli sū’in.",
            translation: "and protect me from every evil.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(shamelaPage("tabaraniAwsat", "6/118", 6272)),
          ...occasion(
            archivePage("maslakQarib", "p. 45", 44),
            archivePage("mukhkhIbadah", "p. 7", 6),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ إِيمَانًا دَائِمًا يُبَاشِرُ قَلْبِي",
            translit: "Allāhumma innī as’aluka īmānan dā’iman yubāshiru qalbī",
            translation:
              "O Allah, I ask You for lasting faith that enters my heart,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَأَسْأَلُكَ يَقِينًا صَادِقًا حَتَّى أَعْلَمَ أَنَّهُ لَنْ يُصِيبَنِي إِلَّا مَا كَتَبْتَهُ عَلَيَّ",
            translit:
              "wa as’aluka yaqīnan ṣādiqan ḥattā a‛lamu annahū lan yuṣībanī illā mā katabtahū ‛alayya",
            translation:
              "and I ask You for sincere certainty, until I know that nothing will befall me except what You have written for me,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَرْضِنِي بِمَا قَسَمْتَهُ لِي",
            translit: "warḍinī bimā qasamtahū lī.",
            translation:
              "and make me content with what You have apportioned for me.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(shamelaPage("ihya", "1/313", 313)),
          ...hadith("tirmidhi", "3419"),
          ...occasion(
            archivePage("maslakQarib", "p. 45", 44),
            archivePage("mukhkhIbadah", "p. 7", 6),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ أَعْطِنِي إِيمَانًا صَادِقًا، وَيَقِينًا لَيْسَ بَعْدَهُ كُفْرٌ، وَرَحْمَةً أَنَالُ بِهَا شَرَفَ كَرَامَتِكَ فِي الدُّنْيَا وَالْآخِرَةِ",
            translit:
              "Allāhumma a‛ṭinī īmānan ṣādiqan, wa yaqīnan laysa ba‛dahū kufrun, wa raḥmatan anālu bihā sharafa karāmatika fiddunyā wal ākhirati.",
            translation:
              "O Allah, grant me sincere faith, and certainty after which there is no disbelief, and a mercy by which I attain the honour of Your generosity in this world and the Hereafter.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(shamelaPage("ihya", "1/313", 313))),
          ...partial(...hadith("tirmidhi", "3419")),
          ...occasion(
            archivePage("maslakQarib", "p. 45", 44),
            archivePage("mukhkhIbadah", "p. 7", 6),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الصَّبْرَ عِنْدَ الْقَضَاءِ",
            translit: "Allāhumma innī as’alukaṣ ṣabra ‛indal qaḍā",
            translation:
              "O Allah, I ask You for patience at the time of decree,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْفَوْزَ عِنْدَ اللِّقَاءِ",
            translit: "wal fawza ‛indal liqā",
            translation: "and triumph at the meeting with You,",
          }),
          new DhikrEntryModel({
            arabic: "وَمَنَازِلَ الشُّهَدَاءِ",
            translit: "wa manāzilash shuhadā",
            translation: "and the stations of the martyrs,",
          }),
          new DhikrEntryModel({
            arabic: "وَعَيْشَ السُّعَدَاءِ",
            translit: "wa ‛ayshas-su‛adā",
            translation: "and the life of the blessed,",
          }),
          new DhikrEntryModel({
            arabic: "وَالنَّصْرَ عَلَى الْأَعْدَاءِ",
            translit: "wannaṣra ‛alal a‛dā’",
            translation: "and victory over the enemies,",
          }),
          new DhikrEntryModel({
            arabic: "وَمُرَافَقَةَ الْأَنْبِيَاءِ",
            translit: "wa murāfaqatal anbiyā.",
            translation: "and the companionship of the prophets.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...sincereFaith,
          ...occasion(
            archivePage("maslakQarib", "p. 46", 45),
            archivePage("mukhkhIbadah", "p. 8", 7),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أُنْزِلُ بِكَ حَاجَتِي وَإِنْ ضَعُفَ رَأْيِي",
            translit: "Allāhumma innī unzilu bika ḥājatī wa in ḍa‛afa ra’yī",
            translation:
              "O Allah, I present my need to You, even though my judgement is weak,",
          }),
          new DhikrEntryModel({
            arabic: "وَقَصُرَ عَمَلِي",
            translit: "wa qaṣura ‛amalī",
            translation: "and my deeds fall short,",
          }),
          new DhikrEntryModel({
            arabic: "وَافْتَقَرتُ إِلَى رَحْمَتِكَ",
            translit: "wa-ftaqartu ilā raḥmatik",
            translation: "and I am in need of Your mercy.",
          }),
          new DhikrEntryModel({
            arabic: "فَأَسْأَلُكَ يَا قَاضِيَ الْأُمُورِ",
            translit: "Fa’as’aluka yā qāḍiyal umūr",
            translation: "So I ask You, O Decreer of all matters,",
          }),
          new DhikrEntryModel({
            arabic: "وَيَا شَافِيَ الصُّدُورِ",
            translit: "wa yā shāfiyaṣ ṣudūr",
            translation: "and O Healer of hearts,",
          }),
          new DhikrEntryModel({
            arabic: "كَمَا تُجِيرُ بَيْنَ الْبُحُورِ",
            translit: "kamā tujīru baynal buḥūr",
            translation: "just as You grant safe passage across the seas,",
          }),
          new DhikrEntryModel({
            arabic: "أَنْ تُجِيرَنِي مِنْ عَذَابِ السَّعِيرِ",
            translit: "an tujīranī min ‛adhābis sa‛īr",
            translation: "to protect me from the punishment of the Blaze,",
          }),
          new DhikrEntryModel({
            arabic: "وَمِنْ دَعْوَةِ الثُّبُورِ",
            translit: "wa min da‛watith thubūr",
            translation: "and from the cry of destruction,",
          }),
          new DhikrEntryModel({
            arabic: "وَفِتْنَةِ الْقُبُورِ",
            translit: "wa fitnatil qubūr",
            translation: "and the trial of the graves.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...patienceAtDecree,
          ...occasion(
            archivePage("maslakQarib", "p. 47", 46),
            archivePage("mukhkhIbadah", "p. 8", 7),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ وَمَا ضَعُفَ عَنْهُ رَأْيِي",
            translit: "Allāhumma wa mā ḍa‛afa ‛anhu ra’yī",
            translation: "O Allah, whatever my judgement is too weak to grasp,",
          }),
          new DhikrEntryModel({
            arabic: "وَقَصُرَ عَنْهُ عَمَلِي",
            translit: "wa qaṣura ‛anhu ‛amalī",
            translation: "and my deeds fall short of,",
          }),
          new DhikrEntryModel({
            arabic: "وَلَمْ تَبْلُغْهُ نِيَّتِي وَأُمْنِيَتِي مِنْ خَيْرٍ وَعَدْتَهُ أَحَدًا مِنْ عِبَادِكَ",
            translit:
              "wa lam tablughhu niyyatī wa umniyyatī min khayrin wa‛adtahū aḥadan min ‛ibādik",
            translation:
              "and my intention and aspiration have not reached, of any good You have promised to any of Your servants,",
          }),
          new DhikrEntryModel({
            arabic: "أَوْ خَيْرٍ أَنْتَ مُعْطِيهِ أَحَدًا مِنْ خَلْقِكَ",
            translit: "aw khayrin anta mu‛ṭīhi aḥadan min khalqik",
            translation: "or any good You will give to any of Your creation,",
          }),
          new DhikrEntryModel({
            arabic: "فَإِنِّي رَاغِبٌ إِلَيْكَ فِيهِ",
            translit: "fa innī rāghibun ilayka fīh",
            translation: "I am eager for it from You,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْأَلُكَهُ يَا رَبَّ الْعَالَمِيْنَ",
            translit: "wa as’alukahū yā rabbal ‛ālamīn",
            translation: "and I ask You for it, O Lord of the worlds.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...sincereFaith,
          ...occasion(
            archivePage("maslakQarib", "p. 48", 47),
            archivePage("mukhkhIbadah", "p. 8", 7),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ اجْعَلْنَا هَادِينَ مُهْتَدِينَ",
            translit: "Allāhummaj‛alnā hādīna muhtadīna",
            translation: "O Allah, make us guides, rightly guided,",
          }),
          new DhikrEntryModel({
            arabic: "غَيْرَ ضَالِّينَ وَلَا مُضِلِّينَ",
            translit: "ghayra ḍāllīna wa lā muḍillīn",
            translation: "neither astray nor leading others astray,",
          }),
          new DhikrEntryModel({
            arabic: "حَرْبًا لِأَعْدَائِكَ",
            translit: "ḥarban li-a‛dā’ika",
            translation: "at war with Your enemies,",
          }),
          new DhikrEntryModel({
            arabic: "وَسِلْمًا لِأَوْلِيَائِكَ",
            translit: "wa silman li’awliyā’ika",
            translation: "and at peace with Your friends,",
          }),
          new DhikrEntryModel({
            arabic: "نُحِبُّ بِحُبِّكَ النَّاسَ",
            translit: "nuḥibbu biḥubbikan nās",
            translation: "loving people for the sake of Your love,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُعَادِي بِعَدَاوَتِكَ مَنْ خَالَفَكَ مِنْ خَلْقِكَ",
            translit: "wa nu‛ādī bi‛adāwatika man khālafaka min khalqika.",
            translation:
              "and opposing, out of enmity for You, whoever opposes You among Your creation.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...patienceAtDecree,
          ...occasion(
            archivePage("maslakQarib", "p. 48", 47),
            archivePage("mukhkhIbadah", "p. 8", 7),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ هَذَا الدُّعَاءُ وَمِنْكَ الْإِجَابَةُ",
            translit: "Allāhumma hādhad du‛ā’u wa minkal ijābah",
            translation:
              "O Allah, this is the supplication, and from You is the response,",
          }),
          new DhikrEntryModel({
            arabic: "وَهَذَا الْجُهْدُ وَعَلَيْكَ التُّكْلَانُ",
            translit: "wa hādhal juhdu wa ‛alaykat tuklān",
            translation: "and this is the effort, and upon You is reliance.",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
            translit: "wa innā lillāhi wa innā ilayhi rāji‛ūn",
            translation:
              "Indeed we belong to Allah, and to Him we shall return,",
          }),
          new DhikrEntryModel({
            arabic: "ولَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيم",
            translit: "wa lā ḥawla wa lā quwwata illā billāhil ‛aliyyil ‛aẓīm.",
            translation:
              "and there is no power and no strength except with Allah, the Most High, the Magnificent.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(shamelaPage("ihya", "1/314", 314)),
          ...hadith("tirmidhi", "3419"),
          ...occasion(
            archivePage("maslakQarib", "p. 49", 48),
            archivePage("mukhkhIbadah", "p. 9", 8),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ يَا ذَا الْحَبْلِ الشَّدِيدِ",
            translit: "Allāhumma yā ‛dhal ḥablishshadīd",
            translation: "O Allah, O Possessor of the firm cord,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْأَمْرِ الرَّشِيدِ",
            translit: "wal amrir rashīd",
            translation: "and the sound command,",
          }),
          new DhikrEntryModel({
            arabic: "أَسْأَلُكَ الْأَمْنَ يَوْمَ الْوَعِيدِ",
            translit: "as’alukal amna yawmal wa‛īd",
            translation: "I ask You for safety on the Day of the Threat,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْجَنَّةَ يَوْمَ الْخُلُودِ",
            translit: "wal jannata yawmal khulūd",
            translation: "and Paradise on the Day of Eternity,",
          }),
          new DhikrEntryModel({
            arabic: "مَعَ الْمُقَرَّبِينَ الشُّهُودِ",
            translit: "ma‛al muqarrabīnash-shuhūd",
            translation: "with those brought near, the witnesses,",
          }),
          new DhikrEntryModel({
            arabic: "الرُّكَّعِ السُّجُودِ",
            translit: "arrukka‛is sujūd",
            translation: "who bow and prostrate,",
          }),
          new DhikrEntryModel({
            arabic: "الْمُوفِينَ لَكَ بِالْعُهُودِ",
            translit: "wal mūfīna laka bil‛uhūd",
            translation: "who are faithful to You in their covenants.",
          }),
          new DhikrEntryModel({
            arabic: "إِنَّكَ رَحِيمٌ وَدُودٌ",
            translit: "innaka raḥīmun wadūd",
            translation: "Indeed You are Merciful and Loving,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَنْتَ تَفْعَلُ مَا تُرِيدُ",
            translit: "wa anta taf‛alu mā turīd.",
            translation: "and You do whatever You will.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...partial(...occasion(shamelaPage("ihya", "1/314", 314))),
          ...partial(...hadith("tirmidhi", "3419")),
          ...occasion(
            archivePage("maslakQarib", "p. 49", 48),
            archivePage("mukhkhIbadah", "p. 9", 8),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ مَنْ تَعَطَّفَ بِالْعِزِّ وَقَالَ بِهِ",
            translit: "Subḥāna man ta‛aṭṭafa bil‛izzi wa qāla bihī",
            translation:
              "Glory be to Him who wrapped Himself in might and spoke by it,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ مَنْ لَبِسَ الْمَجْدَ وَتَكَرَّمَ بِهِ",
            translit: "Subḥāna man labisal majda wa takarrama bihī",
            translation:
              "Glory be to Him who clothed Himself in glory and is generous through it,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ مَنْ لَا يَنْبَغِي التَّسْبِيحُ إِلَّا لَهُ",
            translit: "Subḥāna man lā yambaghittasbīḥu illā lahū",
            translation: "Glory be to Him to whom alone glorification is due,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ذِي الْفَضْلِ وَالنِّعَمِ",
            translit: "Subḥāna dhil faḍli wan ni‛am",
            translation: "Glory be to the Possessor of favour and blessings,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ذِي الْقُدْرَةِ وَالْكَرَمِ",
            translit: "Subḥāna dhil qudrati wal karam",
            translation: "Glory be to the Possessor of power and generosity,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ ذِي الْجَلَالِ وَالْإِكْرَامِ",
            translit: "Subḥāna dhil jalāli wal ikrām",
            translation: "Glory be to the Possessor of majesty and honour,",
          }),
          new DhikrEntryModel({
            arabic: "سُبْحَانَ الَّذِي أَحْصَى كُلَّ شَيْءٍ بِعِلْمِهِ",
            translit: "Subḥānalladhī aḥṣā kulla shay’in bi‛ilmihī.",
            translation:
              "Glory be to Him who has counted all things by His knowledge.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...hadith("tirmidhi", "3419"),
          ...partial(...occasion(shamelaPage("ihya", "1/314", 314))),
          ...partial(...hadith("muslim", "763a")),
          ...occasion(
            archivePage("maslakQarib", "p. 50", 49),
            archivePage("mukhkhIbadah", "p. 9", 8),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ اجْعَلْ لِي نُورًا فِي قَلْبِي",
            translit: "Allāhummaj‛al lī nūran fī qalbī",
            translation: "O Allah, place light in my heart,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي قَبْرِي",
            translit: "wa nūran fī qabrī",
            translation: "and light in my grave,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي سَمْعِي",
            translit: "wa nūran fī sam‛ī",
            translation: "and light in my hearing,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي بَصَرِي",
            translit: "wa nūran fī baṣarī",
            translation: "and light in my sight,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي شَعْرِي",
            translit: "wa nūran fī sha‛rī",
            translation: "and light in my hair,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي بَشَرِي",
            translit: "wa nūran fī basharī",
            translation: "and light in my skin,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي لَحْمِي",
            translit: "wa nūran fī laḥmī",
            translation: "and light in my flesh,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي دَمِي",
            translit: "wa nūran fī damī",
            translation: "and light in my blood,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي عِظَامِي",
            translit: "wa nūran fī ‛iẓāmī",
            translation: "and light in my bones,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا فِي عَصَبِي",
            translit: "wa nūran fī ‛aṣabī",
            translation: "and light in my nerves,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا مِنْ بَيْنِ يَدَيَّ",
            translit: "wa nūran min bayni yadayya",
            translation: "and light before me,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا مِنْ خَلْفِي",
            translit: "wa nūran min khalfī",
            translation: "and light behind me,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا عَنْ يَمِينِي",
            translit: "wa nūran ‛an yamīnī",
            translation: "and light on my right,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا عَنْ شِمَالِي",
            translit: "wa nūran ‛an shimālī",
            translation: "and light on my left,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا مِنْ فَوْقِي",
            translit: "wa nūran min fawqī",
            translation: "and light above me,",
          }),
          new DhikrEntryModel({
            arabic: "وَنُورًا مِنْ تَحْتِي",
            translit: "wa nūran min taḥtī.",
            translation: "and light below me.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(shamelaPage("ihya", "1/314", 314)),
          ...partial(...hadith("tirmidhi", "3419"), ...hadith("adab", "696")),
          ...occasion(archivePage("mukhkhIbadah", "p. 10", 9)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ زِدْنِي نُورًا، وَأَعْطِنِي نُورًا، وَاجْعَلْ لِي نُورًا",
            translit: "Allāhumma zidnī nūran, wa a‛ṭinī nūran, waj‛al lī nūran",
            translation:
              "O Allah, increase me in light, grant me light, and place light for me.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
            translit:
              "wa ṣallallāhu ‛alā sayyidinā Muḥammadin wa ‛alā ālihī wa ṣaḥbihī wa sallam.",
            translation:
              "And may Allāh bless our master Muḥammad, and his family and companions, and grant them peace.",
          }),
        ],
      }),
      new DhikrModel({
        instruction: "Then say:",
        citations: [
          ...occasion(shamelaPage("madarij", "2/78", 809)),
          shamelaPage("itisam", "2/93", 566),
          ...occasion(archivePage("maslakQarib", "p. 94", 93)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "يَا حَيُّ يَا قَيُّومُ لَا إِلَهَ إِلَّا أَنْتَ",
            translit: "Yā ḥayyu yā qayyūmu lā ilāha illā anta.",
            translation:
              "O Ever-Living, O Self-Sustaining, there is no god but You.",
            repeat: 40,
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          shamelaPage("nasaiKubra", "9/212", 14161),
          ...hadith("muslim", "2720"),
        ),
        entries: [
          new DhikrEntryModel({
            arabic:
              "يَا حَيُّ يَا قَيُّومُ أَحيِ الْقُلُوبَ تَحْيَا، وَأَصْلِح لَنَا الْأَعْمَالَ فِي الدِّينِ وَالدُّنْيَا",
            translit:
              "Yā ḥayyu yā qayyūmu iḥyil qulūba taḥyā, wa aṣliḥ lanal a‛māla fiddīni waddunyā.",
            translation:
              "O Ever-Living, O Self-Sustaining, give life to the hearts so that they live, and set right our deeds in religion and in this world.",
            repeat: 18,
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title: "Dhikr before the iqama",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(
            ...hadith("muslim", "2137a", "810"),
            ...hadith("bukhari", "2311"),
          ),
          ...partial(...occasion(archivePage("maslakQarib", "p. 95", 94))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "سُبْحَانَ اللَّه",
            translit: "Subḥānallāh",
            translation: "Glory be to Allāh",
            repeat: 10,
          }),
          new DhikrEntryModel({
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
            translit: "Lā ilāha illallāh",
            translation: "There is no god but Allāh",
            repeat: 10,
          }),
          new DhikrEntryModel({
            arabic: "الْحَمْدُ لِلَّه",
            translit: "Alḥamdulillāh",
            translation: "All praise be to Allāh",
            repeat: 10,
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُ أَكْبَر",
            translit: "Allāhu akbar",
            translation: "Allāh is the Greatest",
            repeat: 10,
          }),
          new DhikrEntryModel({
            arabic: "أَسْتَغْفِرُ اللَّه",
            translit: "Astaghfirullāh",
            translation: "I ask Allāh's forgiveness",
            repeat: 10,
          }),
          baqarah_255(),
        ],
      }),
    ],
  }),
];
