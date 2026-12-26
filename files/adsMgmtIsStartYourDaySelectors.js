__d(
  "adsMgmtIsStartYourDaySelectors",
  [
    "adsCreateSelector",
    "adsMgmtIsStartYourDaySelectorsUtils",
    "adsPEManageAdsSectionSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [r("adsPEManageAdsSectionSelector")],
      function (t) {
        return o(
          "adsMgmtIsStartYourDaySelectorsUtils",
        ).adsMgmtIsStartYourDaySection(t);
      },
      { name: i.id + ".adsMgmtIsStartYourDaySectionSelector" },
    );
    l.adsMgmtIsStartYourDaySectionSelector = e;
  },
  98,
);
