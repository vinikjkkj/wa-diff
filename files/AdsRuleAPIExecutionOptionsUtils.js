__d(
  "AdsRuleAPIExecutionOptionsUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      if (!t) return null;
      for (var n = 0; n < t.length; n++)
        if (t[n].field === e) return t[n].value;
      return null;
    }
    i.getValueFromExecutionOptionsOrNull = e;
  },
  66,
);
