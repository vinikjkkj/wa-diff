__d(
  "multiMediaOptOutStatusFromRelay",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) return "NONE";
      switch (e) {
        case "OPTED_IN":
          return "OPTED_IN";
        case "OPTED_OUT":
          return "OPTED_OUT";
        default:
          return "NONE";
      }
    }
    l.default = e;
  },
  98,
);
