__d(
  "SignalsWebsiteOptimizableSourceStatus",
  [
    "invariant",
    "AdsPixelStatusBase",
    "AdsPixelStatusEnum",
    "GeoStatusIndicator.react",
    "geoMargin",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this, t, r) || this),
            (o.$SignalsWebsiteOptimizedSourceStatus$p_1 = n),
            (o.$SignalsWebsiteOptimizedSourceStatus$p_2 = r),
            o
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getIcon = function (t) {
            var e = null,
              n = this.getStatus();
            if (t === !0) e = "inactive";
            else
              switch (n) {
                case r("AdsPixelStatusEnum").ACTIVE: {
                  e = "active";
                  break;
                }
                case r("AdsPixelStatusEnum").INACTIVE: {
                  e = "warning";
                  break;
                }
                case r("AdsPixelStatusEnum").NEVER_ACTIVE: {
                  e = "error";
                  break;
                }
                default:
                  s(0, 203, n);
              }
            return u.jsx(r("GeoStatusIndicator.react"), {
              density: "dense",
              status: e,
              variant: "filled",
              xstyle: r("geoMargin").end4,
            });
          }),
          (n.getStatus = function () {
            return this.$SignalsWebsiteOptimizedSourceStatus$p_1 == null
              ? e.prototype.getStatus.call(this)
              : this.$SignalsWebsiteOptimizedSourceStatus$p_1;
          }),
          (n.getOverrideStatus = function () {
            return this.$SignalsWebsiteOptimizedSourceStatus$p_1;
          }),
          (n.getOverrideMessage = function () {
            return null;
          }),
          t
        );
      })(r("AdsPixelStatusBase"));
    l.default = c;
  },
  98,
);
