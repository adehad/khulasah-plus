import { hadith, occasion, partial, shamelaPage } from "@/models/citation";
import { DhikrEntryModel, DhikrModel, WirdModel } from "@/models/recitation";

export default [
  new WirdModel({
    title: "Dua after sajda tilawa or sajda shukr",
    instruction:
      "Supplication made after sajda tilawa (prostration after a verse of the Holy Quran that necessitates prostration) or sajda shukr (prostration of thankfulness):",
    entries: [
      new DhikrModel({
        citations: [
          ...partial(
            ...occasion(
              ...hadith("abudawud", "1414"),
              ...hadith("tirmidhi", "3425"),
              ...hadith("hisn", "50"),
            ),
          ),
          ...partial(
            ...hadith("muslim", "771a"),
            ...hadith("tirmidhi", "3421"),
          ),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ لَكَ سَجَدتُ",
            translit: "Allāhumma laka sajadtu",
            translation: "O Allah, to You I have prostrated.",
          }),
          new DhikrEntryModel({
            arabic: "وَبِكَ آمَنتُ",
            translit: "Wa bika āmantu",
            translation: "In You, I have believed.",
          }),
          new DhikrEntryModel({
            arabic: "وَلَكَ أَسْلَمتُ",
            translit: "Wa laka aslamtu",
            translation: "To You, I have submitted.",
          }),
          new DhikrEntryModel({
            arabic: "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ",
            translit:
              "Sajada wajhiya lilladhī khalaqahū wa ṣawwarahū wa shaqqa sam‛ahū wa baṣarahū biḥawlihī wa quwwatih",
            translation:
              "My face fell prostrate before He who created it and brought forth its faculties of hearing and seeing by His might and power.",
          }),
          new DhikrEntryModel({
            arabic: "فَتَبَارَكَ اللَّهُ أَحسَنُ الْخَالِقِينَ",
            translit: "Fatabārakallāhu aḥsanul khāliqīn",
            translation: "Blessed is Allah, the best of creators.",
          }),
        ],
      }),
      new DhikrModel({
        citations: [
          ...occasion(
            ...hadith("tirmidhi", "579", "3424"),
            shamelaPage("tuhfatDhakirin", "p. 167", 163),
            ...hadith("hisn", "51"),
          ),
          ...partial(...occasion(...hadith("ibnmajah", "1053"))),
        ],
        entries: [
          new DhikrEntryModel({
            arabic: "اللَّهُمَّ اكْتُبْ لِي بِهَا عِنْدَكَ أَجْرًا",
            translit: "Allāhummaktub lī bihā ‛indaka ajra",
            translation:
              "O Allah, record for me a reward for this (prostration),",
          }),
          new DhikrEntryModel({
            arabic: "وَضَع عَنِّي بِهَا وِزْرًا",
            translit: "Wa ḍa‛ ‛annī bihā wizra",
            translation: "and remove from me a sin.",
          }),
          new DhikrEntryModel({
            arabic: "وَاجْعَلْهَا لِي عِنْدَكَ ذُخْرًا",
            translit: "Waj‛alhā lī ‛indaka dhukhra",
            translation: "Save it for me",
          }),
          new DhikrEntryModel({
            arabic: "وَاقْبَلْهَا مِنِّي كَمَا قَبِلتَهَا مِنْ عَبدِكَ دَاوُد",
            translit: "Waqbalhā minnī kamā qabiltahā min ‛abdika Dāwūd",
            translation:
              "and accept it from me just as You had accepted it from Your servant Dawud.",
          }),
        ],
      }),
    ],
  }),
];
