__d(
  "adsMgmtViewportInfoSelectorUtils",
  ["AdsObjectTypes", "gkx", "isFalsey"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o, a, i, l) {
      if (r("gkx")("16210") && l) return null;
      var s = null;
      if (e.objectType === r("AdsObjectTypes").ACCOUNT) {
        if (r("isFalsey")(i)) return null;
        s = [i];
      } else
        e.objectType === r("AdsObjectTypes").CAMPAIGN_GROUP
          ? (s = n)
          : e.objectType === r("AdsObjectTypes").CAMPAIGN
            ? (s = o)
            : e.objectType === r("AdsObjectTypes").ADGROUP && (s = a);
      return s == null || s.length === 0
        ? null
        : { view: e, viewport: t, visibleIDs: s };
    }
    l.adsMgmtViewportInfo = e;
  },
  98,
);
