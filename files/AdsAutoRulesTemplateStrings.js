__d(
  "AdsAutoRulesTemplateStrings",
  ["fbt", "invariant", "GeoBaseText.react", "react"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = {
        CAMPAIGN: "ad sets",
        CAMPAIGN_GROUP: "campaigns",
        ADGROUP: "ad",
        NONE: "",
      };
    function m(e) {
      var t = e
          .toArray()
          .filter(function (e) {
            return e !== "NONE";
          })
          .map(function (e) {
            return d[e];
          }),
        n = t.pop();
      return s._(/*BTDS*/ "", [
        s._param("valid levels", t.join(", ")),
        s._param("last level", n),
      ]);
    }
    function p(e) {
      return e != null && e.templateRuleName != null
        ? c.jsx(r("GeoBaseText.react"), {
            color: "placeholder",
            display: "block",
            maxLines: 2,
            size: "valueDescription",
            children: e.templateRuleName,
          })
        : null;
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e, t) {
      if (e === "EMAIL")
        return s._(/*BTDS*/ "", [
          s._enum(t, {
            ADGROUP: "ads",
            CAMPAIGN: "ad sets",
            CAMPAIGN_GROUP: "campaigns",
          }),
        ]);
      if (e === "PAUSE")
        return s._(/*BTDS*/ "", [
          s._enum(t, {
            ADGROUP: "ads",
            CAMPAIGN: "ad sets",
            CAMPAIGN_GROUP: "campaigns",
          }),
        ]);
      if (e === "DYNAMIC") return s._(/*BTDS*/ "");
      u(0, 4537, e);
    }
    ((l.getTemplateDisabledMessage = m),
      (l.getRuleTemplateName = p),
      (l.getCreateRuleDescription = _));
  },
  226,
);
