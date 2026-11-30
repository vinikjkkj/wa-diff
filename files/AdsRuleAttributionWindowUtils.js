__d(
  "AdsRuleAttributionWindowUtils",
  [
    "fbt",
    "invariant",
    "AdsInsightsAttributionWindowUtil",
    "GeoTooltip.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react"));
    function d(e) {
      return {
        clickAttributionWindow:
          e === "c28_only" ||
          e === "web_launch" ||
          e === "app_launch" ||
          e === "ct_vt_code_ready_dep"
            ? "7d_click"
            : "28d_click",
        viewAttributionWindow:
          !e || e === "app_launch" || e === "no_dep" ? "1d_view" : "none_view",
        useDefault: !0,
      };
    }
    function m() {
      return ["none_click", "1d_click", "7d_click", "28d_click"];
    }
    function p() {
      return ["none_view", "1d_view", "7d_view", "28d_view"];
    }
    function _(e) {
      if (e === "none_click" || e === "none_view") {
        var t = "";
        return (
          e === "none_click"
            ? (t = s._(/*BTDS*/ ""))
            : e === "none_view" && (t = s._(/*BTDS*/ "")),
          s._(/*BTDS*/ "", [
            s._param(
              "tooltip",
              c.jsx(r("GeoTooltip.react"), { content: t, position: "right" }),
            ),
          ])
        );
      }
      var n = f(e);
      return o("AdsInsightsAttributionWindowUtil").getDaysLabel(n);
    }
    function f(e) {
      switch (e) {
        case "1d_view":
          return "1d_view";
        case "7d_view":
          return "7d_view";
        case "28d_view":
          return "28d_view";
        case "1d_click":
          return "1d_click";
        case "7d_click":
          return "7d_click";
        case "28d_click":
          return "28d_click";
        case "none_click":
        case "none_view":
          break;
        default:
      }
      return u(!1, "unsupported attribution window %s", e);
    }
    function g(e) {
      var t = e.clickAttributionWindow,
        n = e.viewAttributionWindow;
      return t !== "none_click" || n !== "none_view" ? null : s._(/*BTDS*/ "");
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.getDefaultAttributionWindow = d),
      (l.getClickIDs = m),
      (l.getViewIDs = p),
      (l.getDaysLabel = _),
      (l.getErrorMessage = g));
  },
  226,
);
