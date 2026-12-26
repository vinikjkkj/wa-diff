__d(
  "adsExperimentsDeleteFreeformStudy",
  [
    "AdStudyGraphAPIUtils",
    "adsExperimentsCreativemulticellClearPublishedAdgroups",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.error,
        n = e.setFreeformDuplicationTestError,
        a = e.studyID;
      try {
        (await o("AdStudyGraphAPIUtils").deleteAdStudy(a),
          r("adsExperimentsCreativemulticellClearPublishedAdgroups")(a),
          t && n(t));
      } catch (e) {
        n(r("getErrorSafe")(e));
      }
    }
    l.default = e;
  },
  98,
);
