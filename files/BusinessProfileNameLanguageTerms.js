__d(
  "BusinessProfileNameLanguageTerms",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        english: ["official"],
        spanish: ["oficial"],
        portuguese: ["oficial", "oficinal"],
        french: ["officiel"],
        italian: ["ufficiale"],
        german: ["offiziell"],
        chinese: ["\u5B98\u65B9"],
        japanese: ["\u30AA\u30D5\u30A3\u30B7\u30E3\u30EB"],
        korean: ["\uACF5\uC2DD"],
        arabic: ["\u0631\u0633\u0645\u064A"],
        russian: [
          "\u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439",
        ],
        greek: ["\u03B5\u03C0\u03AF\u03C3\u03B7\u03BC\u03BF\u03C2"],
        turkish: ["resmi"],
        vietnamese: ["ch\xEDnh th\u1EE9c"],
      },
      l = {
        english: ["verified"],
        spanish: ["verificado"],
        portuguese: ["verificado"],
        french: ["v\xE9rifi\xE9"],
        italian: ["verificato"],
        german: ["verifiziert"],
        swedish: ["verifierad"],
        chinese: ["\u5DF2\u9A8C\u8BC1"],
        japanese: ["\u691C\u8A3C\u6E08\u307F", "\u8A8D\u8A3C\u6E08\u307F"],
        korean: ["\uC778\uC99D", "\uAC80\uC99D\uB428"],
        arabic: [
          "\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642",
          "\u0645\u062D\u0642\u0642",
        ],
        russian: [
          "\u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439",
          "\u0432\u0435\u0440\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439",
        ],
        greek: [
          "\u03B5\u03C0\u03B1\u03BB\u03B7\u03B8\u03B5\u03C5\u03BC\u03AD\u03BD\u03BF\u03C2",
        ],
        turkish: ["do\u011Frulanm\u0131\u015F"],
        vietnamese: ["\u0111\xE3 x\xE1c minh"],
      },
      s = function (t) {
        return new RegExp("(?:" + Object.values(t).flat().join("|") + ")", "i");
      };
    ((i.OFFICIAL_TERMS = e), (i.VERIFIED_TERMS = l), (i.createTermsRegex = s));
  },
  66,
);
