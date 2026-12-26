__d(
  "AdsPromoAdsStickySettingPublishStash",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(t, n, r) {
      e.set(t, { fields: n, isNewAdgroup: r });
    }
    function s() {
      return e;
    }
    function u() {
      e.clear();
    }
    ((i.stashAlwaysOnFields = l),
      (i.getStashedAlwaysOnEntries = s),
      (i.clearStash = u));
  },
  66,
);
