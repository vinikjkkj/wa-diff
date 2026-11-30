__d(
  "AdsInsightsMetricAvailableLevelsNotes",
  ["fbt", "AdsInsightsMetricAvailableLevels", "enumObjectKeys", "intlList"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
      campaign: s._(/*BTDS*/ ""),
      adset: s._(/*BTDS*/ ""),
      ad: s._(/*BTDS*/ ""),
    };
    function u(e) {
      return (
        e === "quality_score_ectr" ||
        e === "quality_score_ecvr" ||
        e === "quality_score_organic"
      );
    }
    function c(t) {
      var n,
        o = Object.keys(e).filter(function (e) {
          return !t.includes(e);
        }),
        a = (n = r("intlList"))(
          t.map(function (t) {
            return e[t];
          }),
          n.CONJUNCTIONS.AND,
        ),
        i = n(
          o.map(function (t) {
            return e[t];
          }),
          n.CONJUNCTIONS.OR,
        );
      return s._(/*BTDS*/ "", [
        s._param("unsupported-levels", i),
        s._param("supported-levels", a),
      ]);
    }
    function d() {
      return s._(/*BTDS*/ "");
    }
    var m = r("enumObjectKeys")(r("AdsInsightsMetricAvailableLevels")).reduce(
        function (e, t) {
          return (
            (e[t] = u(t) ? d() : c(r("AdsInsightsMetricAvailableLevels")[t])),
            e
          );
        },
        {},
      ),
      p = m;
    l.default = p;
  },
  226,
);
