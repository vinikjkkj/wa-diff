__d(
  "adsReachFrequencyStateGetTimezoneID",
  ["Timezone", "getByPath"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("getByPath")(
        e,
        ["accountInfo", "timezone_id"],
        o("Timezone").UTC,
      );
    }
    l.default = e;
  },
  98,
);
