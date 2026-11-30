__d(
  "AdsBidConstraintsUtils",
  [
    "AdsAPIBidConstraints",
    "AdsAPIBidStrategies",
    "AdsAPIOptimizationGoals",
    "AdsBulkValueUtils",
    "AdsEmptyValue",
    "AdsUniformMixedNullableBulkValueTypes",
    "AdsUniformValue",
    "AdsVolumeROASUtils",
    "BidConstraintAppliedAdjustment.facebook",
    "immutable",
    "intlNumUtils",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = 3,
      u = 1e4,
      c = 4,
      d = 10,
      m = 1e7;
    function p(e, t) {
      return !t && e;
    }
    function _(e) {
      var t;
      if (o("AdsBulkValueUtils").isNullValue(e))
        t = r("AdsEmptyValue").instance();
      else {
        var n = [];
        (e.getValues().forEach(function (e) {
          if (r("immutable").Map.isMap(e)) {
            var t = r("nullthrows")(e).get(
              r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR,
            );
            typeof t == "number" ? n.push(t) : n.push(null);
          } else n.push(null);
        }),
          n.length === 0
            ? (t = r("AdsEmptyValue").instance())
            : (t = o("AdsBulkValueUtils").aggregate(n)));
      }
      return t;
    }
    function f(e) {
      var t = !1;
      return (
        o("AdsBulkValueUtils").isNullValue(e) ||
          (t = e.getValues().some(function (e) {
            return (
              e != null &&
              r("immutable").Map.isMap(e) &&
              e.has(r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR)
            );
          })),
        t
      );
    }
    function g(e) {
      var t = new (r("AdsUniformValue"))(r("immutable").Map());
      if (o("AdsBulkValueUtils").isNullValue(e)) return t;
      var n = [],
        a = e.getValues();
      return (
        a.forEach(function (e) {
          r("immutable").Map.isMap(e) &&
            n.push(
              r("nullthrows")(e).delete(
                r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR,
              ),
            );
        }),
        (t = o("AdsBulkValueUtils").aggregate(
          n,
          r("AdsUniformMixedNullableBulkValueTypes"),
        )),
        t
      );
    }
    function h() {
      return e;
    }
    function y() {
      return s;
    }
    function C() {
      return d;
    }
    function b() {
      return m;
    }
    function v() {
      return c;
    }
    function S() {
      return {
        formattedMin: (d / u).toString(),
        formattedMax: (m / u).toString(),
      };
    }
    function R(e) {
      return e.getValues().some(function (e) {
        return (
          e === r("AdsAPIOptimizationGoals").VALUE ||
          e === r("AdsAPIOptimizationGoals").ADVERTISER_SILOED_VALUE
        );
      });
    }
    function L(e) {
      return o("AdsVolumeROASUtils").isVolumeROASEnabled()
        ? e != null &&
            e.getValues().some(function (e) {
              return e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS;
            })
        : !1;
    }
    function E(e, t) {
      return (
        e.includes(r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS) ||
        (!e.some(function (e) {
          return e != null;
        }) &&
          t.some(function (e) {
            return e != null;
          }))
      );
    }
    function k(e, t) {
      var n =
        t != null &&
        t.getValues().some(function (e) {
          return e === r("AdsAPIBidStrategies").COST_CAP;
        });
      return (R(e) && !n) || L(t);
    }
    function I(e) {
      return k(e);
    }
    function T(e) {
      if (e) return e.roas_average_floor;
    }
    function D(e) {
      return o("intlNumUtils").formatNumber(e / u, s);
    }
    function x(e) {
      var t = e.getValues().filter(function (e) {
        return typeof e == "number";
      });
      return o("AdsBulkValueUtils").aggregate(t);
    }
    function $(e) {
      if (e == null || !r("immutable").Map.isMap(e)) return null;
      var t = e.get(r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR);
      if (t == null || !r("immutable").Map.isMap(t)) return null;
      var n = t.get("adjustments");
      return n == null || !r("immutable").List.isList(n)
        ? []
        : n
            .toArray()
            .map(function (e) {
              return r("BidConstraintAppliedAdjustment.facebook").cast(e);
            })
            .filter(Boolean);
    }
    function P(e) {
      return e.some(function (e) {
        return (e == null ? void 0 : e.roas_average_floor) != null;
      });
    }
    function N(e) {
      return new (r("AdsUniformValue"))(
        r("immutable")
          .Map()
          .set(
            r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR,
            r("immutable").Map().set("adjustments", r("immutable").List(e)),
          ),
      );
    }
    function M(e, t, n, a) {
      var i = r("immutable").Map();
      return (
        a instanceof r("AdsEmptyValue") ||
          (i = o("AdsBulkValueUtils").getUniformValueOrDefault(
            a,
            r("immutable").Map(),
          )),
        e
          ? new (r("AdsUniformValue"))(i.delete(t))
          : new (r("AdsUniformValue"))(i.set(t, n))
      );
    }
    function w(e) {
      return Math.pow(10, e);
    }
    function A(e, t, n) {
      var o,
        a = t != null ? t : v(),
        i = (o = n != null ? n : y()) != null ? o : 0;
      if (a) {
        var l = w(a),
          s = e / l;
        return r("intlNumUtils").formatNumberWithThousandDelimiters(s, i);
      }
      return r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0);
    }
    function F(e) {
      var t = v(),
        n = y();
      if (e && n && t) {
        var r = w(t),
          o = w(n);
        return Math.max(Math.round(e * o) * (r / o), d);
      }
      return Math.max(e, d);
    }
    function O(e) {
      return typeof e != "number" ? !1 : e >= C() && e <= b();
    }
    ((l.MIN_ROAS_AVERAGE_FLOOR = d),
      (l.shouldShowHighestValueBidStrategyField = p),
      (l.getROASAverageFloorBulk = _),
      (l.bulkBidConstraintsHaveROASAverageFloor = f),
      (l.deleteROASAveragefloorFrombulkBidConstraints = g),
      (l.getDefaultROASAverageFloor = h),
      (l.getDefaultROASDecimals = y),
      (l.getMinROASAverageFloor = C),
      (l.getMaxROASAverageFloor = b),
      (l.getROASDefaultScale = v),
      (l.getFormattedROASAverageFloorBounds = S),
      (l.bulkHasValueOptimizationGoal = R),
      (l.bulkHasMinROASBidStrategy = L),
      (l.hasEffectiveROASGoal = E),
      (l.shouldShowROASControls = k),
      (l.shouldUseNewBidStrategyHelpText = I),
      (l.getMinROASInReporting = T),
      (l.formatMinROASWithDecimals = D),
      (l.filterNullForRoasAverageFloor = x),
      (l.getRoasAverageFloorAdjustments = $),
      (l.hasPublishedROASGoal = P),
      (l.buildRoasAverageFloorAdjustmentsSpec = N),
      (l.updateRoasAverageFloorInBidConstraints = M),
      (l.getROASScaleFactor = w),
      (l.formatROASPercentage = A),
      (l.parseROASPercentage = F),
      (l.isValidROASAverageFloor = O));
  },
  98,
);
