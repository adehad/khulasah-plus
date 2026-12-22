import { salawatTahannun, tasbihAdadaKhalqih } from "@/data/shared/hadith";
import { ahzab_56_verse } from "@/data/shared/quran-partial";
import { hadith, occasion, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Ṣalātul Ibrāhīmiyya",
    entries: [
      new DhikrModel({
        citations: partial(shamelaPage("shifa", "2/72", 455)),
        entries: [
          ahzab_56_verse(),
          new DhikrEntryModel({
            arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ",
            translit: "Labbayk Allāhumma labbayk…",
            translation: "Here I am, O Allāh, here I am…",
          }),
        ],
      }),
      new DhikrModel({
        citations: [...hadith("bukhari", "3370"), ...hadith("ibnmajah", "906")],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
            translit:
              "Allāhumma ṣalli ‛alā Muḥammadin wa ‛alā āli Muḥammad, kamā ṣallayta ‛alā Ibrāhīma wa ‛alā āli Ibrāhīma innaka ḥamīdun majīd",
            translation:
              "O Allāh! Bestow blessings and peace upon Muḥammad and his family, as You have sent blessings and peace upon Ibrāhīm and his family. Verily, You are Most Praiseworthy, Most Glorious.",
          }),
        ],
      }),
      new DhikrModel({
        citations: hadith("bukhari", "3370"),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
            translit:
              "Allāhumma bārik ‛alā Muḥammadin wa ‛alā āli Muḥammad, kamā bārakta ‛alā Ibrāhīma wa ‛alā āli Ibrāhīma innaka ḥamīdun majīd",
            translation:
              "O Allāh! Bless Muḥammad and his family as you have blessed Ibrāhīm and his family. Verily, You are Most Praiseworthy, Most Glorious.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(...hadith("adab", "641")),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ وَتَرَحَّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا تَرَحَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
            translit:
              "Allāhumma taraḥḥam ‛alā Muḥammadin wa ‛alā āli Muḥammad, kamā taraāḥamta ‛alā Ibrāhīma wa ‛alā āli Ibrāhīma innaka ḥamīdun majīd",
            translation:
              "O Allāh! Bestow Your mercy upon Muḥammad and his family as You have bestowed mercy upon Ibrāhīm and his family. Verily, You are the Most Praiseworthy, Most Glorious.",
          }),
        ],
      }),
      new DhikrModel({
        citations: salawatTahannun,
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ وَتَحَنَّنْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا تَحَنَّنْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ",
            translit:
              "Allāhumma taḥannan ‛alā Muḥammadin wa ‛alā āli Muḥammad, kamā taḥannanta ‛alā Ibrāhīma wa ‛alā āli Ibrāhīma innaka ḥamīdun majīd",
            translation:
              "O Allāh! Show divine tenderness to Muḥammad and his family, as You have shown divine tenderness to Ibrāhīm and his family. Verily, You are Most Praiseworthy, Most Glorious.",
          }),
        ],
      }),
      new DhikrModel({
        citations: salawatTahannun,
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ وَسَلِّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا سَلَّمْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
            translit:
              "Allāhumma wa sallim ‛alā Muḥammadin wa ‛alā āli Muḥammad, kamā sallamta ‛alā Ibrāhīma wa ‛alā āli Ibrāhīma innaka ḥamīdun majīd",
            translation:
              "O Allāh! Send salutations on Muḥammad and his family, as You have sent salutations on Ibrāhīm and his family. Verily, You are the Most Praiseworthy, Most Glorious.",
          }),
        ],
      }),
      new DhikrModel({
        citations: tasbihAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic:
              "فِي كُلِّ لَحْظَةٍ أَبَدًا، عَدَدَ خَلْقِكَ وَرِضَى نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ كَلِمَاتِكَ",
            translit:
              "Fī kulli laḥẓatin abadan, ‛adada khalqika, wa riḍā nafsika, wa zinata ‛arshika, wa midāda kalimātika.",
            translation:
              "in every moment forever, to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
    ],
  }),
  new WirdModel({
    title:
      "Ṣalāt at-Tāj (The Prayer of the Crown) by Sayyiduna Shaykh Abu Bakr bin Salim (P1)",
    entries: [
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ",
            translit: "Allāhumma ṣalli wa sallim",
            translation: "O Allāh! Bestow blessings",
          }),
          new DhikrEntryModel({
            arabic: "وَبَارِكْ وَكَرِّمْ",
            translit: "wa bārik wa karrim",
            translation: "peace, grace and honour",
          }),
          new DhikrEntryModel({
            arabic: "بِقَدْرِ عَظَمَةِ ذَاتِكَ الْعَلِيَّة",
            translit: "biqadri ‛aẓamati dhātikal ‛aliyyah",
            translation: "with the greatness of Your Highest Essence",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ وَقْتٍ وَحِينٍ أَبَدًا",
            translit: "fī kulli waqtin wa ḥīnin abadā",
            translation: "in each and every moment, forever",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ مَا عَلِمْتَ وَزِنَةَ مَا عَلِمْتَ وَمِلْءَ مَا عَلِمْتَ",
            translit:
              "‛adada mā ‛alimta wa zinata mā ‛alimta wa mil’a mā ‛alimta",
            translation:
              "the number of what You know, and the weight of what You know, and the fullness of what You know",
          }),
          new DhikrEntryModel({
            arabic: "عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ",
            translit: "‛alā sayyidinā wa mawlānā Muḥammad",
            translation: "upon our master and leader Muḥammad",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِ سَيِّدِنَا وَمَوْلَانَا مُحَمَّد",
            translit: "wa ‛alā āli sayyidinā wa mawlānā Muḥammad",
            translation: "and on the family of our master and leader Muḥammad",
          }),
          new DhikrEntryModel({
            arabic: "صَاحِبِ التَّاجِ وَالْمِعْرَاجِ وَالْبُرَاقِ وَالْعَلَم",
            translit: "ṣāḥibit tāj, wal mi‛rāj, wal burāq, wal ‛alam",
            translation:
              "the owner of the crown, the ascent, the burāq, and the flag;",
          }),
          new DhikrEntryModel({
            arabic: "وَدَافِعِ الْبَلَاءِ وَالْوَبَاءِ وَالْمَرَضِ وَالْأَلَم",
            translit: "wa dāfi‛il balā’, wal wabā’, wal maraḍ, wal alam",
            translation:
              "and the remover of calamities, contagious sicknesses, illnesses, and pain.",
          }),
          new DhikrEntryModel({
            arabic: "جِسْمُهُ مُطَهَّرٌ مُعَطَّرٌ مُنَوَّر",
            translit: "jismuhū muṭahharun mu‛aṭṭarun munawwar",
            translation: "His body is purified, perfumed, and illuminated;",
          }),
          new DhikrEntryModel({
            arabic: "مَنِ اسْمُهُ مَكْتُوبٌ مَرْفُوعٌ مَوْضُوعٌ عَلَى اللَّوْحِ وَالْقَلَم",
            translit:
              "man ismuhū maktūbun marfū‛un mawḍū‛un ‛alal lawḥi wal qalam",
            translation:
              "he, whose name is written, elevated, placed on the Preserved Tablet and the Pen;",
          }),
          new DhikrEntryModel({
            arabic: "شَمْسِ الضُّحَى بَدْرِ الدُّجَى نُورِ الْهُدَى مِصْبَاحِ الظُّلَم",
            translit: "shamsiḍ ḍuḥā, badrid dujā, nūril hudā, miṣbāḥiẓ ẓulam",
            translation:
              "the morning sun, the moon lighting the darkness, the light of guidance, and the lamp lighting the darkness",
          }),
          new DhikrEntryModel({
            arabic: "أَبِي الْقَاسِمِ سَيِّدِ الْكَوْنَيْنِ وَشَفِيعِ الثَّقَلَيْن",
            translit: "Abil Qāsimi sayyidil kawnayni wa shafī‛ith thaqalayn",
            translation:
              "the father of al-Qāsim, the master of the two universes, the intercessor of both humans and jinn",
          }),
          new DhikrEntryModel({
            arabic: "أَبِي الْقَاسِمِ سَيِّدِنَا مُحَمَّدِ بنِ عَبْدِ اللَّهِ سَيِّدِ الْعَرَبِ وَالْعَجَم",
            translit:
              "Abil Qāsimi sayyidinā Muḥammadibni ‛Abdillāhi sayyidil ‛arabi wal ‛ajam",
            translation:
              "Abūl Qāsim, our master, Muḥammad, son of Abdullah, master of the Arabs and the non Arabs",
          }),
          new DhikrEntryModel({
            arabic: "نَبِيِّ الْحَرَمَيْنِ مَحْبُوبٍ عِنْدَ رَبِّ الْمَشْرِقَيْنِ وَالْمَغْرِبَيْن",
            translit:
              "nabiyyil ḥaramayn, maḥbūbin ‛inda rabbil mashriqayni wal maghribayn",
            translation:
              "the Prophet of the two Holy Sanctuaries, beloved of the Lord of the two easts and the two wests.",
          }),
          new DhikrEntryModel({
            arabic: "يَا أَيُّهَا الْمُشْتَاقُونَ لِنُورِ جَمَالِهِ صَلُّوْا عَلَيْهِ وَسَلِّمُوا تَسَلِيما",
            translit:
              "yā ayyuhal mushtāqūna li nūri jamālihī ṣallū ‛alayhi wa sallimū taslīmā",
            translation:
              "O those who are yearning for the light of his beauty, bestow prayers and salutations upon him.",
          }),
        ],
      }),
      new DhikrModel({
        repeat: 3,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم بِجَمِيعِ الصَّلَوَاتِ كُلِّهَا عَدَدَ مَا فِي عِلْمِ اللَّهِ",
            translit:
              "Allāhumma ṣalli wa sallim bijamī‛iṣ ṣalawāti kullihā ‛adada mā fī ‛ilmillāh",
            translation:
              "O Allāh! Bestow all blessings and peace, the number of which is in the knowledge of Allāh,",
          }),
          new DhikrEntryModel({
            arabic: "عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ وَمَنْ وَالَاهُ",
            translit: "‛alā sayyidinā Muḥammadin wa ālihī wa man wālāhu",
            translation:
              "upon our master Muḥammad, his family and his followers,",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ لَحْظَةٍ أَبَدًا بِكُلِّ لِسَانٍ لِأَهْلِ الْمَعْرِفَةِ بِاللَّهِ",
            translit:
              "fī kulli laḥẓatin abadan bikulli lisānin li’ahlil ma‛rifati billāhi.",
            translation:
              "in every moment, forever, with the tongue of every Gnostic knower of Allah",
          }),
        ],
      }),
      new DhikrModel({
        citations: tasbihAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic: "عَدَدَ خَلقِكَ وَرِضَى نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ كَلِمَاتِكَ",
            translit:
              "‛adada khalqika, wa riḍā nafsika, wa zinata ‛arshika, wa midāda kalimātika.",
            translation:
              "to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
      new DhikrModel({
        repeat: 3,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ وَالْأَصْحَاب",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin wa ‛alā āli sayyidinā Muḥammadin wal’aṣḥābi",
            translation:
              "O Allāh! Bestow blessings and peace on our master Muḥammad, and on the family of our master Muḥammad, and on his companions",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً وَسَلَامًا تَرْفَعُ بِهِمَا بَيْنِي وَبَيْنَهُ الْحِجَاب",
            translit:
              "ṣalātan wa salāman turfa‛u bihimā baynī wa baynahul ḥijāb",
            translation:
              "blessings and peace that will remove the veil between me and him",
          }),
          new DhikrEntryModel({
            arabic: "وَتُدْخِلُنِي بِهِمَا عَلَيْهِ مِنْ أَوْسَعِ بَاب",
            translit: "wa tudkhilunī bihimā ‛alayhi min awsa‛i bāb",
            translation:
              "that will enter me into his company from the vastest door",
          }),
          new DhikrEntryModel({
            arabic: "وَتَسْقِينِي بِهِمَا بِيَدِهِ الشَّرِيفَةِ أَعْذَبَ الْكُؤُوسِ مِنْ أَحْلَى شَرَاب",
            translit:
              "wa tasqīnī bihimā biyadihish sharīfati a‛dhabal ku’ūsi min aḥlā sharāb",
            translation:
              "that will quench my thirst by giving me through his honoured hand the sweetest drink from the purest glass (water from the fountain of the Prophet)",
          }),
        ],
      }),
      new DhikrModel({
        citations: tasbihAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic: "عَدَدَ خَلقِكَ وَرِضَى نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ كَلِمَاتِكَ",
            translit:
              "‛adada khalqika, wa riḍā nafsika, wa zinata ‛arshika, wa midāda kalimātika.",
            translation:
              "to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
      new DhikrModel({
        repeat: 3,
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَى سَيِّدِنَا مُحَمَّدٍ نُورِكَ السَّارِي",
            translit:
              "Allāhumma ṣalli wa sallim ‛alā sayyidinā Muḥammadin nūrikas sārī",
            translation:
              "O Allah, bestow prayers and peace upon our Master Muhammad, Your light which spreads",
          }),
          new DhikrEntryModel({
            arabic: "وَمَدَدِكَ الْجَارِي",
            translit: "wa madadikal jārī",
            translation:
              "and Your assistance which flows (throughout creation)",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْمَعْنِي بِهِ فِي كُلِّ أَطْوَارِي",
            translit: "wajma‛nī bihī fī kulli aṭwārī",
            translation: "and join me with him in all my states",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِهِ وَصَحْبِهِ يَا نُور",
            translit: "wa ‛alā ālihī wa ṣaḥbihī yā nūr",
            translation: "and upon his family and companions, O Light!",
          }),
        ],
      }),
      new DhikrModel({
        citations: tasbihAdadaKhalqih,
        entries: [
          new DhikrEntryModel({
            arabic: "عَدَدَ خَلقِكَ وَرِضَى نَفْسِكَ وَزِنَةَ عَرْشِكَ وَمِدَادَ كَلِمَاتِكَ",
            translit:
              "‛adada khalqika, wa riḍā nafsika, wa zinata ‛arshika, wa midāda kalimātika.",
            translation:
              "to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
      new DhikrModel({
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّم عَلَيْهِ وَعَلَى آلِهِ مِثْلَ ذَلِكَ",
            translit:
              "Allāhumma ṣalli wa sallim ‛alayhi wa ‛alā ālihī mithla dhālika",
            translation:
              "O Allāh! Bestow blessings and peace upon him and upon his family, similar to that",
            repeat: 50,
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
              "Fī kulli laḥẓatin abadan, ‛adada khalqika, wa riḍā nafsika, wa zinata ‛arshika, wa midāda kalimātika.",
            translation:
              "in every moment forever, to the number of His creation, to the extent of His pleasure, to the weight of His Throne, and the ink that it would take to write His Words.",
          }),
        ],
      }),
      new DhikrModel({
        citations: partial(
          ...occasion(
            shamelaPage("qutAlQulub", "1/121", 115),
            shamelaPage("mughniIraqi", "p. 220", 570),
          ),
        ),
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ النَّبِيِّ الْأُمِّي وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّم تَسلِيمًا",
            translit:
              "Allāhumma ṣalli ‛alā sayyidinā Muḥammadin ‛abdika wa rasūlikan nabiyyil ummiyyi wa ‛alā ālihī wa ṣaḥbihī wa sallim taslīmā.",
            translation:
              "O Allāh! Bestow blessings and peace upon our master Muḥammad, your servant and Messenger, the unlettered Prophet, and upon his family and his companions.",
            repeat: 80,
          }),
        ],
        instruction: "Recite 80 or 100 times:",
      }),
    ],
  }),
  new WirdModel({
    title:
      "Ṣalāt at-Tāj (The Prayer of the Crown) by Sayyiduna Shaykh Abu Bakr bin Salim (P2)",
    entries: [
      new DhikrModel({
        repeat: 7,
        citations: [
          ...partial(...occasion(shamelaPage("qutAlQulub", "1/121", 115))),
          ...partial(...hadith("bukhari", "614")),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ وَكَرِّمْ",
            translit: "Allāhumma ṣalli wa sallim wa bārik wa karrim",
            translation: "O Allāh! Bestow blessings, peace, grace and honour",
          }),
          new DhikrEntryModel({
            arabic: "بِقَدْرِ عَظَمَةِ ذَاتِكَ الْعَلِيَّة",
            translit: "biqadri ‛aẓamati dhātikal ‛aliyyah",
            translation:
              "as great in magnitude as the greatness of Your Lofty Essence",
          }),
          new DhikrEntryModel({
            arabic: "فِي كُلِّ وَقْتٍ وَحِينٍ أَبَدًا",
            translit: "fī kulli waqtin wa ḥīnin abadā",
            translation: "in every moment, forever",
          }),
          new DhikrEntryModel({
            arabic: "عَدَدَ مَا عَلِمْتَ وَزِنَةَ مَا عَلِمْتَ وَمِلْءَ مَا عَلِمْتَ",
            translit:
              "‛adada mā ‛alimta wa zinata mā ‛alimta wa mil’a mā ‛alimta",
            translation:
              "equal to the number of what You know, equal to the weight of what You know, and equal to what fills [the depth] of what You know",
          }),
          new DhikrEntryModel({
            arabic: "عَلَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّد",
            translit: "‛alā sayyidinā wa mawlānā Muḥammad",
            translation: "upon our leader and master Muḥammad",
          }),
          new DhikrEntryModel({
            arabic: "وَعَلَى آلِ سَيِّدِنَا وَمَوْلَانَا مُحَمَّد",
            translit: "wa ‛alā āli sayyidinā wa mawlānā Muḥammad",
            translation:
              "and upon the family of our leader and master Muḥammad",
          }),
          new DhikrEntryModel({
            arabic: "صَلَاةً تَكُونُ لَكَ رِضَى",
            translit: "ṣalātan takūnu laka riḍā",
            translation: "a blessing that satisfies You",
          }),
          new DhikrEntryModel({
            arabic: "وَلِحَقِّهِ أَدَاء",
            translit: "wa liḥaqqihī adā’",
            translation: "and which is a fulfillment of his right",
          }),
          new DhikrEntryModel({
            arabic: "وَأَعْطِهِ الْوَسِيلَةَ وَالْفَضِيلَة",
            translit: "wa a‛ṭihil wasīlata wal faḍīlah",
            translation: "and grant him the station of intercession and favour",
          }),
          new DhikrEntryModel({
            arabic: "وَالشَّرَفَ وَالدَّرَجَةَ الْعَالِيَةَ الرَّفِيعَة",
            translit: "wash sharafa wad darajatal ‛āliyatar rafī‛ah",
            translation: "and high lofty status",
          }),
          new DhikrEntryModel({
            arabic: "وَابْعَثْهُ الْمَقَامَ الْمَحْمُودَ الَّذِي وَعَدْتَه",
            translit: "wab‛athhul maqāmal maḥmūdal ladhī wa‛adtah",
            translation:
              "and give him the honoured station, which You have promised him",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْزِهِ عَنَّا مَا هُوَ أَهْلُه",
            translit: "wajzihī ‛annā mā huwa ahluh",
            translation: "and reward him on our behalf with what he deserves",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْزِهِ أَفْضَلَ مَا جَزَيْتَ نَبِيًّا عَنْ أُمَّتِه",
            translit: "wajzihī afḍala mā jazayta nabiyyan ‛an ummatih",
            translation:
              "and reward him with the best You have rewarded a prophet on behalf of his nation",
          }),
          new DhikrEntryModel({
            arabic: "وَصَلِّ عَلَى جَمِيعِ إِخْوَانِهِ مِنَ النَّبِيِّينَ وَالصَّالِحِينَ",
            translit:
              "wa ṣalli ‛alā jamī‛i ikhwānihī minan nabiyyīna waṣ ṣāliḥīn",
            translation:
              "and send blessings on all his brethren from the prophets and the righteous",
          }),
          new DhikrEntryModel({
            arabic: "إِلَى يَوْمِ الدِّين يَا أَرْحَمَ الرَّاحِمِين",
            translit: "ilā yawmid dīn, yā arḥamar rāḥimīn",
            translation: "until the Day of Judgement, O Most Merciful.",
          }),
        ],
      }),
    ],
  }),
];
