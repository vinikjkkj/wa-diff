__d(
  "AdsReasonBindings",
  ["DateConsts"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = o("DateConsts")).SEC_PER_DAY * e.MS_PER_SEC,
      u = e.SEC_PER_HOUR + e.SEC_PER_MIN,
      c = u * e.MS_PER_SEC;
    function d(e, t) {
      return e && t ? Math.floor((t.getTime() - e.getTime() + c) / s) : 0;
    }
    l.getDaysBetween = d;
  },
  98,
);
