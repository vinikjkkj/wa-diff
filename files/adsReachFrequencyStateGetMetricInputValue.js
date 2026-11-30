__d(
  "adsReachFrequencyStateGetMetricInputValue",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      if (e.inputValue == null)
        switch (t) {
          case "budget":
            return e.budgetValue || 0;
          case "impression":
            return e.impression || 0;
          case "reach":
            return e.reachValue || 0;
        }
      return e.inputValue || 0;
    }
    i.default = e;
  },
  66,
);
