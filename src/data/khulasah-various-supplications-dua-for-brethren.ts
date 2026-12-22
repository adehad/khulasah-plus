import { increaseInReligion } from "@/data/shared/hadith";
import { hadith, partial } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Dua for your brethren for the sake of Allah",
    entries: [
      new DhikrModel({
        citations: partial(
          ...hadith("muslim", "2732a"),
          ...hadith("tirmidhi", "2390", "3483"),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ لَكَ الْحَمْدُ عَلَى نِعْمَةِ الْأُخُوَّةِ فِيكَ",
            translit: "Allāhumma lakal-ḥamdu ‛alā ni‛matil-ukhuwwati fīk",
            translation:
              "O Allah, all praise be to You for the blessing of brotherhood for Your sake.",
          }),
          new DhikrEntryModel({
            arabic: "وَصَلِّ اللَّهُمَّ وَسَلِّم عَلَى وَاسِطَتِهَا سَيِّدِنَا مُحَمَّدٍ وَآلِهِ",
            translit:
              "Wa ṣalli Allāhumma wa sallim ‛alā wāsiṭatihā sayyidinā Muḥammadin wa ālih",
            translation:
              "O Allah, bestow blessings and peace upon its intermediary, our master Muhammad, and his family.",
          }),
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ اجْعَلْ صِلَتِي بِإِخْوَانِي فِيكَ لَكَ وَمِنْ أَجْلِكَ وَلَا تَشُوبُهَا شَائِبَةٌ مِنْ إِرَادَةِ سِوَاكَ",
            translit:
              "Allāhummaj-‛al ṣilatī bi-ikhwānī fīka laka wa min ajlik, wa lā tashūbuhā shā’ibatun min irādati siwāk",
            translation:
              "O Allah, let my bond with my brethren be solely for Your sake, untainted by any desire other than You.",
          }),
          new DhikrEntryModel({
            arabic: "اِجْعَلْهَا مَقْبُولَةً لَدَيْكَ",
            translit: "Ij-‛alhā maqbūlatan ladayk",
            translation: "Accept it,",
          }),
          new DhikrEntryModel({
            arabic: "تَرفَعُنَا بِهَا عِنْدَكَ إِلَى أَعْلَى دَرَجَاتِ الْمُتَحَابِّينَ فِيكَ",
            translit:
              "tarfa‛unā bihā ‛indaka ilā a‛lā darajātil-mutaḥābbīna fīk",
            translation:
              "and elevate us with it to the highest ranks of those who love one another for Your sake.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ قَوِّ بَيْنَنَا هَذَا التَّحَابُبَ وَوَثِّق بَيْنَنَا التَّرَابُطَ",
            translit:
              "Allāhumma qawwi baynanā hādhat-taḥābuba wa wathhiq baynanat-tarābuṭ",
            translation:
              "O Allah, strengthen this mutual affection among us, solidify our bond,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَدِمْ بَيْنَنَا الْوُدَّ الْكَامِلَ الْهَنِيَّ",
            translit: "wa adim baynanal-wuddal-kāmilal-hanī",
            translation: "perpetuate sincere and complete love among us,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْمَحَبَّةَ الْخَالِصَةَ الصَّافِيَةَ",
            translit: "wal-maḥabbatal-khāliṣataṣ-ṣāfiyah",
            translation: "and the pure, unadulterated affection.",
          }),
          new DhikrEntryModel({
            arabic:
              "وَأَبْعِد عَنَّا كُلَّ مَا يُوهِنُ عُرَى ذَلِكَ التَّحَابُبِ وَالتَّوَادِّ وَالِاجْتِمَاعِ عَلَى طَاعَتِكَ",
            translit:
              "Wa ab‛id ‛annā kulla mā yūhinu ‛uran dhālikat-taḥābubi wat-tawāddi wal-ijtimā‛i ‛alā ṭā‛atik",
            translation:
              "Keep away from us everything that weakens the foundations of this affection, love, and coming together in obedience to You.",
          }),
          new DhikrEntryModel({
            arabic: "وَعَرِّفنِي اللَّهُمَّ حُقُوقَ إِخْوَانِي فِيكَ",
            translit: "Wa ‛arrifnī Allāhumma ḥuqūqa ikhwānī fīk",
            translation: "O Allah, teach me the rights of my brethren,",
          }),
          new DhikrEntryModel({
            arabic: "وَوَفِّقنِي لِلْقِيَامِ بِهَا",
            translit: "wa waffiqnī lil-qiyāmi bihā",
            translation: "and grant me the ability to fulfill them.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تُلْهِمَهُمْ رُشْدَهُمْ فِي جَمِيعِ شُؤُونِهِمْ",
            translit:
              "Allāhumma innī as’aluka an tulhimahum rushdahum fī jamī‛i shu’ūnihim",
            translation:
              "O Allah, I ask You to inspire them with proper guidance in all their affairs,",
          }),
          new DhikrEntryModel({
            arabic:
              "وَتَحفَظَهُمْ مِنْ كُلِّ سُوءٍ ظَاهِرٍ وَبَاطِنٍ فِي أَدْيَانِهِمْ وَأَبْدَانِهِمْ وَقُلُوبِهِمْ وَأَفْكَارِهِمْ وَعُقُولِهِمْ وَإِرَادَاتِهِمْ وَأَهْلِيهِمْ وَأَوْلَادِهِمْ وَخَوَاتِيمِهِمْ وَقُبُورِهِمْ وَبَرَازِخِهِمْ وَآخِرَتِهِمْ",
            translit:
              "wa taḥfaẓahum min kulli sū’in ẓāhirin wa bāṭinin fī adyānihim wa abdānihim wa qulūbihim wa afkārihim wa ‛uqūlihim wa irādātihim wa ahlīhim wa awlādihim wa khawātīmihim wa qubūrihim wa barāzikhihim wa ākhiratihim",
            translation:
              "and to protect them from all manifest and hidden harm in their religion, bodies, hearts, thoughts, minds, desires, families, offspring, their end moments, their graves, their state in the barzakh, and their hereafter.",
          }),
          new DhikrEntryModel({
            arabic: "يَارَبَّ الْعَالَمِين",
            translit: "Yā rabbal-‛ālamīn",
            translation: "O Lord of the worlds.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          ...hadith("muslim", "2732a"),
          ...hadith("bukhari", "660"),
          ...hadith("tirmidhi", "2677"),
          ...hadith("abudawud", "4291"),
        ),
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ ثَبِّتْنَا وَإِيَّاهُمْ عَلَى الْمَنْهَجِ الَّذِي يُرْضِيكَ",
            translit:
              "Allāhumma thabbitnā wa iyyāhum ‛alal-manhajil-ladhī yurḍīk",
            translation:
              "O Allah, keep us and them steadfast upon the path that pleases You,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَدِمِ اسْتِمْسَاكَنَا بِحَبْلِ طَاعَتِكَ وَحُسْنِ الْإِقْبَالِ عَلَيْكَ",
            translit:
              "wa adimistimsākanā biḥabli ṭā‛atika wa ḥusnil-iqbāli ‛alayk",
            translation:
              "and let us always hold fast to the rope of obedience to You and turn to You in the best manner,",
          }),
          new DhikrEntryModel({
            arabic: "وَارْزُقْنَا كَمَالَ التَّقْوَى",
            translit: "war-zuqnā kamālat-taqwā",
            translation: "and grant us perfect God-consciousness,",
          }),
          new DhikrEntryModel({
            arabic: "وَحُسْنَ مَخَافَتِكَ وَمُرَاقَبَتِكَ فِي السِّرِّ وَالنَّجْوَى",
            translit:
              "wa ḥusna makhāfatika wa murāqabatika fis-sirri wan-najwā",
            translation:
              "and the best fear of You and awareness of You, in private and in whispered conversation.",
          }),
          new DhikrEntryModel({
            arabic: "وَادْفَعِ اللَّهُمَّ عَنَّا كَيْدَ الْكَائِدِين",
            translit: "Wad-fa‛i Allāhumma ‛annā kaydal-kā’idīn",
            translation:
              "O Allah, repel from us the scheming of those who scheme,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَذَى الْمُؤْذِين",
            translit: "wa adhal-mu’dhīn",
            translation: "the harm of those who cause harm,",
          }),
          new DhikrEntryModel({
            arabic: "وَشَرَّ كُلِّ ذِي شَرٍّ مِنَ الْخَلقِ أَجْمَعِين. وَسَخِّرِ اللَّهُمَّ لَنَا الْأَسْبَابَ",
            translit:
              "wa sharra kulli dhī sharrin minal-khalqi ajma‛īn. Wa sakhkhiri Allāhumma lanal-asbāb",
            translation:
              "and the evil of every evildoer among all creation. O Allah, make the means subservient to us,",
          }),
          new DhikrEntryModel({
            arabic: "وَسَخِّر لَنَا الْقُلُوبَ وَالْعُقُولَ وَالْأَفْكَارَ وَالْخَوَاطِرَ",
            translit:
              "wa sakhkhir lanal-qulūba wal-‛uqūla wal-afkāra wal-khawāṭir",
            translation:
              "and make hearts, minds, thoughts and inclinations subservient to us.",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْعَلْنَا مَرْعِيِّينَ فِي جَمِيعِ أَحْوَالِنَا بِجَمِيلِ رِعَايَتِكَ",
            translit:
              "Waj-‛alnā mar‛iyyīna fī jamī‛i aḥwālinā bijamīli ri‛āyatik",
            translation:
              "Place us under Your care in all our circumstances, through Your beautiful guardianship,",
          }),
          new DhikrEntryModel({
            arabic: "مَحْفُوظِينَ بِعَظِيمِ عِنَايَتِكَ",
            translit: "maḥfūẓīna bi‛aẓīmi ‛ināyatik",
            translation: "protected by Your great concern for us.",
          }),
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ ارْزُقْنِي وَإِيَّاهُم الصِّدْقَ فِي وِجْهَتِنَا",
            translit: "Allāhumar-zuqnī wa iyyāhumuṣ-ṣidqa fī wijhatinā",
            translation:
              "O Allah, grant me and them sincerity in our direction,",
          }),
          new DhikrEntryModel({
            arabic: "وَحَقِّق لَنَا آمَالَنَا",
            translit: "wa ḥaqqiq lanā āmālanā",
            translation: "fulfil our hopes for us,",
          }),
          new DhikrEntryModel({
            arabic: "وَهَبنَا فَوْقَ آمَالِنَا",
            translit: "wa hab lanā fawqa āmālinā",
            translation: "and give us more than we hope for.",
          }),
          new DhikrEntryModel({
            arabic: "وَانْصُرْنَا بِنَصْرِ الشَّرِيعَة",
            translit: "wan-ṣurnā binaṣrish-sharī‛ah",
            translation: "Grant us victory through the victory of the Sharia,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَيِّدنَا بِتَأْيِيدِكَ الَّذِي لَا يُغْلَبُ",
            translit: "wa ayyidnā bita’yīdikal-ladhī lā yughlab",
            translation:
              "and support us with Your support which is never overcome.",
          }),
          new DhikrEntryModel({
            arabic: "وَأَدِمْ لَنَا عَوَافِيَكَ وَلَا تَشْغَلنَا بِسِوَاكَ",
            translit: "wa adim lanā ‛awāfiyaka wa lā tashghalnā bisiwāk",
            translation:
              "Make Your well-being last for us, and do not occupy us with anything other than You.",
          }),
          new DhikrEntryModel({
            arabic: "وَوَفِّقنَا أَكْمَلَ التَّوْفِيقِ لِإِنْجَازِ الْوَعْدِ",
            translit: "wa waffiqnā akmalat-tawfīqi li-injāzil-wa‛d",
            translation:
              "Grant us the most complete success in fulfilling the promise,",
          }),
          new DhikrEntryModel({
            arabic: "وَالْوَفَاءِ بِالْعَهْدِ",
            translit: "wal-wafā’i bil-‛ahd",
            translation: "keeping the covenant,",
          }),
          new DhikrEntryModel({
            arabic: "وَإِنْفَاذِ الْعَقْدِ",
            translit: "wa infādhil-‛aqd",
            translation: "and carrying out the pact.",
          }),
          new DhikrEntryModel({
            arabic: "وَصَرِّف أَعْمَارَنَا وَأَوْقَاتَنَا فِي خَيْرِ مَا يُرْضِيكَ عَنَّا",
            translit:
              "wa ṣarrif a‛māranā wa awqātanā fī khayri mā yurḍīka ‛annā",
            translation:
              "Direct our lives and our time towards the best of what pleases You,",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْعَلْنَا مِنْ أَنْفَعِ الْمُسْلِمِينَ لِلْمُسْلِمِينَ",
            translit: "waj-‛alnā min anfa‛il-muslimīna lil-muslimīn",
            translation:
              "and make us among the most beneficial of Muslims to the Muslims,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَبرَكِ الْمُسْلِمِينَ عَلَى الْمُسْلِمِين",
            translit: "wa abrakil-muslimīna ‛alal-muslimīn",
            translation: "and the most blessed of Muslims for the Muslims.",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْعَلْنَا مِمَّنْ تَجمَعُ بِهِمْ شَملَ هَذِهِ الْأُمَّةِ",
            translit: "waj-‛alnā mimman tajma‛u bihim shamla hādhihil-ummah",
            translation:
              "Make us among those through whom You bring together the unity of this community,",
          }),
          new DhikrEntryModel({
            arabic: "وَتُجَدِّدُ بِهِمْ دِينَهَا",
            translit: "wa tujaddidu bihim dīnahā",
            translation: "and through whom You renew its religion.",
          }),
          new DhikrEntryModel({
            arabic: "وَأَحْيِ بِنَا آثَارَ شَرِيعَتِكَ",
            translit: "wa aḥyi binā āthāra sharī‛atik",
            translation: "Revive through us the traces of Your Law,",
          }),
          new DhikrEntryModel({
            arabic: "وَمَا أَمَاتَ النَّاسُ مِنْ سُنَّةِ نَبِيِّكَ",
            translit: "wa mā amātan-nāsu min sunnati nabiyyik",
            translation:
              "and whatever of the Sunnah of Your Prophet people have let die.",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْمَعْنِي اللَّهُمَّ وَإِخْوَانِي هَؤُلَاءِ فِي ظِلِّ عَرْشِكَ فِي زُمْرَةِ نَبِيِّكَ",
            translit:
              "wajma‛nī Allāhumma wa ikhwānī hā’ulā’i fī ẓilli ‛arshika fī zumrati nabiyyik",
            translation:
              "O Allah, gather me and these brethren of mine in the shade of Your Throne, in the company of Your Prophet,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَوْرِدنَا حَوْضَهُ",
            translit: "wa awridnā ḥawḍah",
            translation: "let us come to his Pool,",
          }),
          new DhikrEntryModel({
            arabic: "وَاسْقِنَا بِكَأْسِهِ بِيَدِهِ",
            translit: "was-qinā bika’sihī biyadih",
            translation: "and give us to drink from his cup, from his hand,",
          }),
          new DhikrEntryModel({
            arabic: "وَأَسْعِدنَا بِمُرَافَقَتِهِ",
            translit: "wa as‛idnā bimurāfaqatih",
            translation: "and make us happy in his companionship.",
          }),
          new DhikrEntryModel({
            arabic: "يَا كَرِيمُ يَا مَنَّانُ فِي أَعْلَى فَرَادِيسِ جَنَّتِكَ",
            translit: "Yā karīmu yā mannānu fī a‛lā farādīsi jannatik",
            translation:
              "O Generous One, O Bestower, in the highest gardens of Your Paradise.",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "Yā arḥamar-rāḥimīna yā arḥamar-rāḥimīn",
            translation:
              "O Most Merciful of those who show mercy, O Most Merciful of those who show mercy.",
          }),
        ],
      }),
      new DhikrModel({
        citations: increaseInReligion,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ اجْعَلْنَا فِتْيَةً آمَنُوا بِرَبِّهِمْ وَزِدْنَا هُدًى",
            translit:
              "Allāhummaj-‛alnā fityatan āmanū birabbihim wa zidnā hudā",
            translation:
              "O Allah, make us young men who believe in their Lord, and increase us in guidance,",
          }),
          new DhikrEntryModel({
            arabic: "وَارْبُطْ عَلَى قُلُوبِنَا حَتَّى تَجْمَعَنَا فِي سَاحَةِ النَّظَرِ إِلَى وَجْهِكَ الْكَرِيمِ",
            translit:
              "war-buṭ ‛alā qulūbinā ḥattā tajma‛anā fī sāḥatin-naẓari ilā wajhikal-karīm",
            translation:
              "and strengthen our hearts until You gather us in the courtyard of gazing upon Your noble Face.",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "Yā arḥamar-rāḥimīn",
            translation: "O Most Merciful of those who show mercy.",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَرْحَمَ الرَّاحِمِينَ",
            translit: "Yā arḥamar-rāḥimīn",
            translation: "O Most Merciful of those who show mercy.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ وَسَلَّمَ",
            translit:
              "Wa ṣallallāhu ‛alā sayyidinā Muḥammadin wa ālihī wa ṣaḥbihī wa sallam",
            translation:
              "And may the blessings and peace of Allāh be upon our master Muhammad, his family, and his companions.",
          }),
        ],
      }),
    ],
  }),
];
