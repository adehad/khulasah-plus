import { hadith, occasion, partial, shamelaPage } from "@/models/citation";

/** "O Most Merciful of those who show mercy" */
export const arhamarRahimin = [shamelaPage("hakim", "3/117", 1328)];

/** Asking forgiveness three times on finishing the prayer */
export const istighfarAfterPrayer = [
  ...occasion(...hadith("muslim", "591")),
  ...partial(
    ...occasion(
      ...hadith("abudawud", "1513"),
      ...hadith("tirmidhi", "300"),
      ...hadith("nasai", "1337"),
      ...hadith("ibnmajah", "928"),
    ),
  ),
];

/** "To the number of His creation", taught to Juwayriyah */
export const adadaKhalqih = [
  ...hadith("muslim", "2726a"),
  ...hadith("abudawud", "1503"),
  ...partial(
    ...hadith("muslim", "2726b"),
    ...hadith("tirmidhi", "3555"),
    ...hadith("nasai", "1352"),
    ...hadith("ibnmajah", "3808"),
  ),
];

/** Al-Ṣāffāt 180-182 recited after the prayer */
export const saffatAfterPrayer = occasion(
  shamelaPage("abdIbnHumayd", "2/108", 469),
  shamelaPage("tuhfatDhakirin", "p. 186", 182),
);

/** "At every moment, forever, to the number of His creation" */
export const adadaKhalqihEveryMoment = partial(
  ...hadith("muslim", "2726a", "2726b"),
  ...hadith("abudawud", "1503"),
  ...hadith("tirmidhi", "3555"),
  ...hadith("nasai", "1352"),
  ...hadith("ibnmajah", "3808"),
);

/** "There is no power and no strength except with Allāh", a treasure of Paradise */
export const hawqalah = [
  ...hadith("ibnmajah", "3878"),
  ...partial(...occasion(...hadith("muslim", "594a"))),
  ...partial(
    ...hadith("bukhari", "6409", "6610"),
    ...hadith("muslim", "2704a"),
    ...hadith("abudawud", "1526"),
    ...hadith("tirmidhi", "3601"),
    ...hadith("ibnmajah", "3825"),
  ),
];

/** Allah's Greatest Name is in al-Baqarah 163 */
export const greatestNameInBaqarah163 = [
  ...hadith("abudawud", "1496"),
  ...hadith("tirmidhi", "3478"),
  ...hadith("ibnmajah", "3855"),
];

/** Āyat al-Kursī after every obligatory prayer */
export const kursiAfterPrayer = occasion(
  shamelaPage("nasaiKubra", "9/44", 13565),
  ...hadith("hisn", "71"),
);

/** "There is no god but Allāh, Muḥammad is the Messenger of Allāh" */
export const twoTestimonies = partial(...hadith("bukhari", "8"));

/** "There is no god but Allāh" is the best remembrance */
export const bestRemembrance = [
  ...hadith("tirmidhi", "3383"),
  ...hadith("ibnmajah", "3800"),
];

/** "We entrust You with the protection of our religion" */
export const entrustToAllah = partial(
  shamelaPage("futuhatRabbaniyya", "5/111", 1631),
  ...hadith("tirmidhi", "3443"),
  shamelaPage("ahmad", "9/431", 4310),
);

/** "Beautify us with health and well-being" */
export const beautifyWithAfiyah = partial(
  shamelaPage("ianatAlTalibin", "4/393", 1562),
);

/** Salawāt on "Your servant and Messenger" */
export const servantAndMessengerSalawat = partial(...hadith("bukhari", "6358"));

/** Al-Ṣāffāt 180-182 followed by "to the number of His creation" */
export const saffatWithAdadaKhalqih = partial(
  shamelaPage("abdIbnHumayd", "2/108", 469),
  ...hadith("muslim", "2726a"),
);

/** Seeking refuge in the All-Hearing, the All-Knowing */
export const istiadhahSamiAlim = [
  ...occasion(
    ...hadith("tirmidhi", "2922"),
    shamelaPage("tuhfatDhakirin", "p. 96", 92),
    shamelaPage("adhkar", "p. 165", 208),
  ),
  ...hadith("abudawud", "775"),
];

/** "I take refuge in the complete words of Allah" */
export const kalimatTammat = [
  ...occasion(
    ...hadith("tirmidhi", "3604b"),
    ...hadith("abudawud", "3898"),
    ...hadith("hisn", "97"),
    shamelaPage("adhkar", "p. 159", 202),
    shamelaPage("tuhfatDhakirin", "p. 95", 91),
  ),
  ...hadith("muslim", "2708a"),
  ...partial(...occasion(shamelaPage("ihya", "1/328", 328))),
];

/** "In the Name of Allah, with whose Name nothing can harm" */
export const bismillahLaYadurr = occasion(
  ...hadith("abudawud", "5088"),
  ...hadith("tirmidhi", "3388"),
  shamelaPage("tuhfatDhakirin", "p. 94", 90),
  ...hadith("riyadussalihin", "1457"),
  ...hadith("hisn", "86"),
  shamelaPage("kalimTayyib", "p. 23", 10),
  shamelaPage("wabilSayyib", "p. 243", 290),
  shamelaPage("adhkar", "p. 160", 203),
);

/** The tasbīḥ "equal to the number of His creation" */
export const tasbihAdadaKhalqih = partial(
  ...hadith("muslim", "2726a"),
  ...hadith("abudawud", "1503"),
);

/** Praise equal to what He created in the heavens and the earth */
export const praiseByCreation = [
  ...partial(...occasion(...hadith("tirmidhi", "3568"))),
  ...partial(...hadith("abudawud", "1500")),
];

/** The salawāt "the key to the door of Allāh's mercy" */
export const salawatMiftahRahmah = partial(
  shamelaPage("thabatBalawi", "p. 325", 220),
);

/** "I say over myself, my religion, my family" */
export const bismillahOverSelf = partial(
  shamelaPage("ibnSunni", "p. 307", 657),
  shamelaPage("ibnSad", "5/342", 2127),
);

/** Seeking refuge from the evil of others */
export const refugeFromEvilOfOthers = partial(...hadith("abudawud", "1537"));

/** "I have hidden myself in the treasuries of: In the name of Allāh" */
export const treasuriesOfBismillah = partial(...hadith("bukhari", "4563"));

/** "Allāh is sufficient for us, and He is the best Guardian" */
export const hasbunallah = [
  ...hadith("bukhari", "4563"),
  ...hadith("tirmidhi", "3243"),
];

/** "O Possessor of mighty authority", opening the wird of Shaykh Abū Bakr bin Sālim */
export const azimSultan = partial(shamelaPage("tasbihMunajat", "p. 172", 166));

/** "To You belongs all praise, in gratitude" */
export const praiseInGratitude = partial(
  shamelaPage("tabaraniKabir", "19/144", 19416),
);

/** "I fear those who do not fear You" */
export const fearOfThoseWhoFear = partial(shamelaPage("ruhAlBayan", "1/5", 4));

/** "Save us from those who do not fear You" */
export const saveFromThoseWhoDoNotFear = partial(...hadith("tirmidhi", "3502"));

/** "Guard us with Your eye that never sleeps" */
export const eyeThatNeverSleeps = partial(
  shamelaPage("alaiRasail", "1/357", 336),
  shamelaPage("farajBadShidda", "1/319", 245),
);

/** Closing salawāt "to the number of His creation" */
export const closingSalawatAdadaKhalqih = partial(...hadith("muslim", "2726a"));

/** "We ask You for increase in religion, blessing in life" */
export const increaseInReligion = partial(...hadith("nasai", "1305"));

/** "Save me from Your punishment the day Your servants are resurrected" */
export const saveFromPunishment = [
  ...occasion(
    ...hadith("abudawud", "5045"),
    ...hadith("tirmidhi", "3399"),
    shamelaPage("wabilSayyib", "p. 250", 297),
    shamelaPage("tuhfatDhakirin", "p. 129", 125),
    ...hadith("riyadussalihin", "1464"),
    ...hadith("hisn", "104"),
    shamelaPage("adhkar", "p. 180", 227),
    shamelaPage("kalimTayyib", "p. 28", 15),
  ),
  ...hadith("muslim", "709a"),
  ...partial(...occasion(shamelaPage("ihya", "1/327", 327))),
];

/** The supplication of istikhārah */
export const istikharah = occasion(
  ...hadith("bukhari", "1166"),
  ...hadith("tirmidhi", "480"),
  ...hadith("hisn", "74"),
  shamelaPage("wabilSayyib", "p. 293", 340),
  shamelaPage("tuhfatDhakirin", "p. 205", 201),
  shamelaPage("kalimTayyib", "p. 55", 42),
  ...hadith("riyadussalihin", "717"),
  shamelaPage("adhkar", "p. 229", 295),
);

/** "The brightness of the morning is Your morning" */
export const duhaBrightness = partial(
  ...occasion(shamelaPage("ianatAlTalibin", "1/295", 289)),
);

/** The salawāt "show divine tenderness to Muḥammad" */
export const salawatTahannun = [shamelaPage("hakimMarifa", "p. 32", 66)];

/** "I seek forgiveness of Allah, besides whom there is no god" */
export const istighfarHayyQayyum = partial(
  ...hadith("abudawud", "1517"),
  ...hadith("tirmidhi", "3577"),
);

/** Asking forgiveness for the believing men and women */
export const istighfarForBelievers = partial(
  shamelaPage("majmaAlZawaid", "10/210", 3272),
);

/** "Grant me sincere faith, and certainty after which there is no disbelief" */
export const sincereFaith = [
  ...hadith("tirmidhi", "3419"),
  ...partial(...occasion(shamelaPage("ihya", "1/314", 314))),
];

/** "I ask You for patience at the time of decree" */
export const patienceAtDecree = [
  ...occasion(shamelaPage("ihya", "1/314", 314)),
  ...partial(...hadith("tirmidhi", "3419")),
];

/** "Glory and praise be to Allāh; glory be to Allāh, the Most Great" */
export const tasbihAzim = [
  ...hadith("bukhari", "6682"),
  ...hadith("muslim", "2694"),
  ...partial(...occasion(shamelaPage("adhkar", "p. 158", 201))),
];

/** The four phrases most beloved to Allah */
export const fourPhrases = hadith("muslim", "2137a");

/** "O You Who are Subtle with His creation" */
export const latifanBiKhalqih = [shamelaPage("madkhalYaqubi", "p. 284", 275)];

/** "O Allāh, bestow blessings upon Muhammad" */
export const shortSalawat = [
  ...partial(...occasion(shamelaPage("majmaAlZawaid", "10/120", 3182))),
  ...partial(...hadith("bukhari", "6357")),
];

/** "O Allah, with a good ending" */
export const goodEnding = partial(...hadith("bukhari", "6607"));

/** "By the right of those who ask You" */
export const rightOfThoseWhoAsk = partial(
  ...hadith("ibnmajah", "778"),
  shamelaPage("ihya", "1/323", 323),
);

/** Āyat al-Kursī at a time its report does not name */
export const kursiOtherTimes = [shamelaPage("nasaiKubra", "9/44", 13565)];

/** Asking forgiveness at a time its reports do not name */
export const istighfarOtherTimes = [
  ...hadith("muslim", "591"),
  ...partial(
    ...hadith("abudawud", "1513"),
    ...hadith("tirmidhi", "300"),
    ...hadith("nasai", "1337"),
    ...hadith("ibnmajah", "928"),
  ),
];
