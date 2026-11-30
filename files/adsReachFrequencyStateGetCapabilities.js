__d(
  "adsReachFrequencyStateGetCapabilities",
  ["getByPath"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("getByPath")(e, ["accountInfo", "capabilities"]) || [];
    }
    l.default = e;
  },
  98,
);
