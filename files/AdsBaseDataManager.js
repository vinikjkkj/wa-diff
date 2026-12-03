__d(
  "AdsBaseDataManager",
  ["AdsAbstractDataManager", "adsCoalesceLoads"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        var t;
        return (
          (t = e.call(this) || this),
          t.__getMultiple &&
            (t.load = r("adsCoalesceLoads")(
              t.__loadMultiple,
              t.__getBatchSize(),
            )),
          t
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__getBatchSize = function () {
          return null;
        }),
        t
      );
    })(r("AdsAbstractDataManager"));
    l.default = e;
  },
  98,
);
