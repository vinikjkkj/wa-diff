__d(
  "getMAIBAGeoCampaignPlanWhyPlacement",
  ["MAIBAGeoRenderer", "parseMAIBAGeoServerBuiltCampaignPlan"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "MAIBAContentComponentCampaignPlan";
    function s(t) {
      var n = t.properties;
      if (
        t.type !== e ||
        n == null ||
        typeof n != "object" ||
        Array.isArray(n) ||
        r("parseMAIBAGeoServerBuiltCampaignPlan")(
          o("MAIBAGeoRenderer").getString(n.card_data),
          o("MAIBAGeoRenderer").getString(n.goal_context),
          o("MAIBAGeoRenderer").getString(n.reasons_in_rows),
        ) == null
      )
        return !1;
      var a = o("MAIBAGeoRenderer").getString(n.why_bullets);
      if (a == null || !a.includes("after_reply")) return !1;
      try {
        var i = JSON.parse(a);
        return (
          Array.isArray(i) &&
          i.some(function (e) {
            return e != null && typeof e == "object" && e.after_reply === !0;
          })
        );
      } catch (e) {
        return !1;
      }
    }
    function u(t, n) {
      var r, a;
      if (!t.some(s)) return t;
      var i = t.findLastIndex(function (t) {
          return t.type === e;
        }),
        l = t.findLast(function (e, t) {
          var n,
            r,
            a = e.properties,
            l =
              a != null && typeof a == "object" && !Array.isArray(a)
                ? o("MAIBAGeoRenderer").getPlainText(a.content)
                : null;
          return (
            t > i &&
            (((n =
              l == null
                ? void 0
                : l.startsWith(
                    "Still needed before you can approve this plan:",
                  )) != null
              ? n
              : !1) ||
              ((r =
                l == null
                  ? void 0
                  : l.startsWith("Still needed for the updated plan:")) != null
                ? r
                : !1))
          );
        }),
        u = l == null ? void 0 : l.properties,
        c =
          u != null &&
          typeof u == "object" &&
          !Array.isArray(u) &&
          ((r =
            (a = o("MAIBAGeoRenderer").getPlainText(u.content)) == null
              ? void 0
              : a.startsWith("Still needed for the updated plan:")) != null
            ? r
            : !1),
        d =
          l != null ||
          t.some(function (e, t) {
            return t > i && e.type === "MAIBAContentComponentSelectableCards";
          });
      return t.map(function (e, t) {
        if (!s(e)) return e;
        var r = e.properties;
        if (r == null || typeof r != "object" || Array.isArray(r)) return e;
        var o = t !== i || c ? "omit" : n && !d ? "rows_pending" : "rows";
        return babelHelpers.extends({}, e, {
          properties: babelHelpers.extends({}, r, { why_placement: o }),
        });
      });
    }
    l.default = u;
  },
  98,
);
