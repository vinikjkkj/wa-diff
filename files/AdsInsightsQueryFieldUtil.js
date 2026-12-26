__d(
  "AdsInsightsQueryFieldUtil",
  ["AdsInsightsQueryField", "GraphAPIFieldUtils", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      (t === void 0 && (t = !1),
        r("observeRuntimeType")(
          e,
          "AdsInsightsQueryFieldUtil.toAPIFieldsMap.fields",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsQueryFieldUtil.toAPIFieldsMap.removeFieldExpansion",
        ));
      var n = {};
      return (
        t
          ? e.forEach(function (e) {
              if (typeof e == "string") n[e.split(".")[0]] = e;
              else {
                var t = s(e.subfields);
                n[e.field.split(".")[0]] = o(
                  "GraphAPIFieldUtils",
                ).getFieldWithSubfields(e.field, t);
              }
            })
          : e.forEach(function (e) {
              if (typeof e == "string") n[e] = e;
              else {
                var t = s(e.subfields);
                n[e.field] = o("GraphAPIFieldUtils").getFieldWithSubfields(
                  e.field,
                  t,
                );
              }
            }),
        r("observeRuntimeType")(
          n,
          "AdsInsightsQueryFieldUtil.toAPIFieldsMap.return",
        )
      );
    }
    function s(e) {
      var t = e.map(function (e) {
        if (typeof e == "string") return e;
        var t = s(e.subfields);
        return o("GraphAPIFieldUtils").getFieldWithSubfields(e.field, t);
      });
      return (t.sort(), t);
    }
    function u(e) {
      var t = Object.keys(e);
      return (
        t.sort(),
        t.map(function (t) {
          var n = e[t];
          return n instanceof o("AdsInsightsQueryField").QueryFieldMap
            ? o("GraphAPIFieldUtils").getFieldWithSubfields(t, u(n))
            : t;
        })
      );
    }
    function c(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsQueryFieldUtil.normalizeFields.fields",
      );
      var t = Object.keys(e),
        n = {};
      return (
        t.forEach(function (e) {
          n[e] = null;
        }),
        r("observeRuntimeType")(
          n,
          "AdsInsightsQueryFieldUtil.normalizeFields.return",
        )
      );
    }
    ((l.toAPIFieldsMap = e),
      (l.toAPIFields = s),
      (l.toAPIParam = u),
      (l.normalizeFields = c));
  },
  98,
);
