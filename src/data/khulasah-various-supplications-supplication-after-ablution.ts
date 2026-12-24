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
    title: "Supplication After Ablution",
    entries: [
      new DhikrModel({
        citations: [
          ...occasion(
            shamelaPage("wabilSayyib", "p. 383", 430),
            shamelaPage("adhkar", "p. 72", 87),
            shamelaPage("tuhfatDhakirin", "p. 147", 143),
          ),
          ...partial(
            ...occasion(
              ...hadith("muslim", "234b"),
              shamelaPage("nasaiKubra", "9/37", 13542),
              ...hadith("riyadussalihin", "1032"),
              ...hadith("hisn", "13"),
            ),
          ),
          ...occasion(archivePage("maslakQarib", "p. 20", 19)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
            translit: "Ash-hadu allā ilāha illallāh waḥdahū lā sharīka lahū",
            translation:
              "I bear witness that there is no god but Allāh alone. He has no partner.",
          }),
          new DhikrEntryModel({
            arabic: "وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
            translit: "wa ash-hadu anna Muḥammadan ‛abduhū wa rasūluh",
            translation:
              "And I bear witness that Muḥammad is His servant and Messenger.",
          }),
          new DhikrEntryModel({
            arabic:
              "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
            translit:
              "subḥānakallāhumma wa biḥamdika ash-hadu allā ilāha illāanta astaghfiruka wa atūbu ilayka.",
            translation:
              "Glory be to You and praise be to You. I bear witness that there is no god, but You; and I ask You for forgiveness and turn to You in repentance.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(shamelaPage("muqaddimaHadramiyya", "p. 32", 13)),
          ...partial(
            ...occasion(
              ...hadith("tirmidhi", "55"),
              shamelaPage("wabilSayyib", "p. 382", 429),
              shamelaPage("adhkar", "p. 72", 87),
              ...hadith("hisn", "14"),
              ...hadith("riyadussalihin", "1032"),
              shamelaPage("tuhfatDhakirin", "p. 147", 143),
            ),
          ),
          ...occasion(archivePage("maslakQarib", "p. 20", 19)),
        ],
        entries: [
          new DhikrEntryModel({
            arabic:
              "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ",
            translit:
              "Allāhum maj‛alnī minat tawwābīna, waj‛alnī minal mutaṭahhirīna, wal‛alnī min ‛ibādikaṣṣāliḥīn.",
            translation:
              "O Allāh! Place me among those who return to You, and place me among those who are purified, and place me among Your righteous servants.",
          }),
        ],
      }),
    ],
  }),
];
