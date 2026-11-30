__d(
  "AdsBaseListDataManager",
  ["AdsAbstractDataManager", "abstractMethod", "adsCoalesceLoads"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        var t;
        return (
          (t = e.call(this) || this),
          (t.$AdsBaseListDataManager$p_1 = t.__getMultiple
            ? r("adsCoalesceLoads")(t.__loadMultiple)
            : null),
          t
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.loadFor = function (t) {
          var e = this.$AdsBaseListDataManager$p_1;
          if (e != null) {
            e(t);
            return;
          }
          r("abstractMethod")("AdsBaseListDataManager", "loadFor");
        }),
        t
      );
    })(r("AdsAbstractDataManager"));
    l.default = e;
  },
  98,
);
