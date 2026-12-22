import { hadith, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Supplication For All Muslims",
    entries: [
      new DhikrModel({
        citations: partial(
          shamelaPage("dawatKabir", "1/558", 466),
          ...hadith("muslim", "2732b"),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "يَا رَبَّ الْعَالَمِيْنَ يَا أَكْرَمَ الْأَكْرَمِينَ",
            translit: "Yā Rabbal ʻālamīna. Yā akramal akramīna.",
            translation: "O Lord of the Worlds, O Most Generous!",
          }),
          new DhikrEntryModel({
            arabic: "تَعَبَّدْتَنَا بِدُعَائِكَ لِعِبَادِكَ",
            translit: "Taʻabbadtanā bi duʻā-ika li ʻibādika,",
            translation:
              "You have made supplicating to You on behalf of Your servants an act of worship.",
          }),
          new DhikrEntryModel({
            arabic: "وَالْأَمْرُ كُلُّهُ بِيَدِكَ",
            translit: "wal-amru kulluhu bi Yadika,",
            translation: "As everything is under Your control,",
          }),
          new DhikrEntryModel({
            arabic: "فَنَسْأَلُكَ الصِّدْقَ فِي الْقِيَامِ بِهَذَا الْأَمْرِ",
            translit: "fa nas-alukaṣ ṣidqa fil qiyāmi bi hadhal amri,",
            translation:
              "we ask You for truthfulness in carrying out this matter",
          }),
          new DhikrEntryModel({
            arabic: "وَفِي امْتِثَالِ هَذَا الطَّلَبِ",
            translit: "wa fimtithāli hadhāṭ ṭalabi,",
            translation: "and complying with Your command.",
          }),
          new DhikrEntryModel({
            arabic: "وَنَتَوَجَّهُ إِلَيْكَ بِمَا دَعَاكَ بِهِ أَنْبِيَاؤُكَ وَأَوْلِيَاؤُكَ وَأَهْلُ رِضَاكَ",
            translit:
              "wa natawajjahu ilayka bi mā daʻāka bi hi anbiyā-uka wa awliyā-uka wa ahlu riḍāka,",
            translation:
              "We turn to You with the supplications of Your Prophets, saints, and those whom You are pleased with,",
          }),
          new DhikrEntryModel({
            arabic: "مِنْ أَهْلِ أَرْضِكَ وَسَمَاكَ",
            translit: "min ahli arḍika wa samāka,",
            translation: "from the people of Your earth and Your heavens,",
          }),
          new DhikrEntryModel({
            arabic: "أَنْ تُنْقِذَنَا وَالْمُسْلِمِينَ",
            translit: "an tunqidhanā wal muslimīna,",
            translation: "to save us and the Muslims,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَرحَمَنَا وَالْمُسْلِمِينَ",
            translit: "wa tarḥamanā wal muslimīna,",
            translation: "have mercy on us and the Muslims,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَتَتَدَارَكَ إِخْوَانَنَا الْمُسْلِمِينَ فِي مَشَارِقِ الْأَرْضِ وَمَغَارِبِهَا أَجْمَعِينَ. فَرِّجْ كَرْبَهُمْ",
            translit:
              "wa tatadāraka ikhwānanal muslimīna fī mashāriqil arḍi wa maghāribihā ajmaʻīna. Farrij karbahum,",
            translation:
              "and rescue all our Muslim brothers and sisters in the East and West. Relieve their distress,",
          }),
          new DhikrEntryModel({
            arabic: "اِدْفَعِ الْآفَاتِ عَنْهُمْ أَجْمَعِينَ",
            translit: "idfaʻil āfāti ʻanhum ajmaʻīna,",
            translation: "repel afflictions from them all,",
          }),
          new DhikrEntryModel({
            arabic: "اِجْمَعْ شَمْلَهُمْ",
            translit: "ijmaʻ shamlahum,",
            translation: "unite them,",
          }),
          new DhikrEntryModel({
            arabic: "لُمَّ شَعْثَهُمْ",
            translit: "lumma shaʻthahum,",
            translation: "bring their scattered ones together,",
          }),
          new DhikrEntryModel({
            arabic: "أَلِّفْ ذَاتَ بَيْنِهِمْ",
            translit: "allif dhāta baynihim,",
            translation: "unite their hearts,",
          }),
          new DhikrEntryModel({
            arabic: "وَفِّقْ لِلتَّوْبَةِ عَاصِيَهُمْ",
            translit: "waffiq lit tawbati ʻāṣiyahum,",
            translation: "enable their sinners to repent,",
          }),
          new DhikrEntryModel({
            arabic: "وَتَقَبَّلِ التَّوْبَةَ مِنْ تَائِبِهِمْ",
            translit: "wa taqabbalit tawbata min tā-ibihim,",
            translation: "accept the repentance of those who turn to You,",
          }),
          new DhikrEntryModel({
            arabic: "عَلِّمْ جَاهِلَهُمْ",
            translit: "ʻallim jāhilahum,",
            translation: "educate their ignorant,",
          }),
          new DhikrEntryModel({
            arabic: "وَانْفَعْ بِالْعِلْمِ عَالِمَهُمْ",
            translit: "wānfaʻ bil ʻilmi ʻālimahum,",
            translation: "benefit their scholars with the knowledge they have,",
          }),
          new DhikrEntryModel({
            arabic: "اِشْفِ مَرِيضَهُمْ",
            translit: "ishfi marīḍahum,",
            translation: "cure their sick,",
          }),
          new DhikrEntryModel({
            arabic: "عَافِ مُبْتَلَاهُمْ",
            translit: "ʻāfi mubtalāhum,",
            translation: "heal their afflicted ones,",
          }),
          new DhikrEntryModel({
            arabic: "اِدْفَعِ الشَّدَائِدَ عَنْهُمْ",
            translit: "idfaʻish shadā-ida ʻanhum,",
            translation: "alleviate their hardships,",
          }),
          new DhikrEntryModel({
            arabic: "اِرْحَمْهُمْ يَا رَاحِمُ",
            translit: "irḥamhum Yā Rāḥimu,",
            translation: "and have mercy on them, O Merciful!",
          }),
          new DhikrEntryModel({
            arabic: "اُنْصُرهُمْ يَا نَاصِرُ",
            translit: "unṣurhum Yā Nāṣiru,",
            translation: "Help them, O Helper!",
          }),
          new DhikrEntryModel({
            arabic: "تَوَلَّهُمْ يَا مُتَوَلِّي",
            translit: "tawallahum Yā Mutawallī,",
            translation: "Take care of them, O Most Exalted!",
          }),
          new DhikrEntryModel({
            arabic: "كُنْ لَهُمْ يَا كَرِيمُ",
            translit: "kun lahum Yā Karīmu,",
            translation: "Be for them, O Generous!",
          }),
          new DhikrEntryModel({
            arabic: "اِرْحَمْهُمْ يَا رَحِيمُ",
            translit: "irḥamhum Yā Raḥīmu",
            translation: "Have mercy on them, O Compassionate!",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ إِنَّا نَسْأَلُكَ نَظْرَةً مِنْ نَظَرَاتِكَ الْعَلِيَّةِ فِي سَاعَاتِنَا هَذِهِ تَعُمُّ خَيْرَاتُهَا الْبَرِيَّةَ وَالْأُمَّةَ الْمُحَمَّدِيَّةَ فِي الظَّاهِرَةِ وَالْخَفِيَّةِ",
            translit:
              "Allahumma innā nas-aluka naẓratan min naẓarātikal ʻalīyati fī sāʻātinā hadhihi taʻummu khayrātuhal barīyata wal ummatal Muḥammadīyata fiẓ ẓāhirati wal khafīyati.",
            translation:
              "O Allah, we ask You for a gaze from Your exalted gazes right now, which will envelop all of creation and the Muhammadan community in both the visible and the hidden realms with goodness.",
          }),
          new DhikrEntryModel({
            arabic: "يَا مُجِيبَ الدَّعَوَاتِ",
            translit: "Yā Mujībad daʻawāti,",
            translation: "O Answerer of prayers,",
          }),
          new DhikrEntryModel({
            arabic: "وَيَا سَامِعَ الْأَصْوَاتِ",
            translit: "Wa Yā sāmiʻal aṣwāti,",
            translation: "O Hearer of voices,",
          }),
          new DhikrEntryModel({
            arabic: "وَيَا قَاضِيَ الْحَاجَاتِ",
            translit: "wa Yā Qāḍiyal ḥājāti,",
            translation: "O Fulfiller of needs!",
          }),
          new DhikrEntryModel({
            arabic: "وَتُبْ عَلَيْنَا وَعَلَى الْحَاضِرِينَ تَوْبَةً نَصُوحًا",
            translit: "wa tub ʻalaynā wa ʻalal ḥāḍirīna tawbatan naṣūḥan,",
            translation: "Grant us and those present sincere repentance,",
          }),
          new DhikrEntryModel({
            arabic: "زَكِّنَا بِهَا قَلْبًا وَجِسْمًا وَرُوحًا",
            translit: "zakkinā bi hā qalban wa jisman wa rūḥan,",
            translation: "by which You purify our hearts, bodies and souls.",
          }),
          new DhikrEntryModel({
            arabic:
              "وَاجْعَلْنَا مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ. بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ",
            translit:
              "wajʻalnā minal ladhīna yastamiʻūnal qawla fa yattabiʻūna aḥsanahu. Bi raḥmatika Yā Arḥamar rāḥimīna",
            translation:
              "Make us of those who listen to what is said and follow what is best. By Your mercy, O Most Merciful!",
          }),
        ],
      }),
    ],
  }),
];
