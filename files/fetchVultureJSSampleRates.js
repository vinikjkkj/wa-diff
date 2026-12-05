__d(
  "fetchVultureJSSampleRates",
  ["JSResource"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("JSResource")("VultureJSSampleRatesLoader")
        .__setRef("fetchVultureJSSampleRates")
        .load()
        .then(function (e) {
          return e.loadSampleRates();
        });
    }
    l.default = e;
  },
  98,
);
