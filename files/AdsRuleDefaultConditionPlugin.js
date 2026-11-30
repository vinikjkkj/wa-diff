__d(
  "AdsRuleDefaultConditionPlugin",
  [
    "fbt",
    "AdsGenericFilterFieldConfigUtil",
    "AdsGenericFilterOperatorConfigUtil",
    "AdsGenericFilterValueTextUtil",
    "AdsRuleConditionConverstionStabilityWarning.react",
    "AdsRuleConditionObjectTypeError.react",
    "AdsRuleConditionUtils",
    "CometPlaceholder.react",
    "GeoGlimmer.react",
    "JSResource",
    "lazyLoadComponent",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("lazyLoadComponent")(
        r("JSResource")(
          "AdsRuleConditionStabilityTooltipContent.react",
        ).__setRef("AdsRuleDefaultConditionPlugin"),
      );
    function d(e, t, n, a) {
      var i = e.filterSet,
        l = [];
      o("AdsRuleConditionUtils").needsSemistableRecommendation(i) &&
        !o("AdsRuleConditionUtils").hasSemistableClause(i) &&
        l.push({
          type: "recommend",
          contents: u.jsx(
            r("AdsRuleConditionConverstionStabilityWarning.react"),
            { accountInfo: t, filterSet: i, onChange: n },
          ),
        });
      var c = o("AdsRuleConditionUtils").getInvalidConditionsFromObjectType(
        a,
        i,
      );
      return (
        c.forEach(function (e) {
          var n = m(e, t) || s._(/*BTDS*/ "", [s._param("name", e.field.name)]);
          l.push({
            type: "warn",
            contents: u.jsx(r("AdsRuleConditionObjectTypeError.react"), {
              conditionName: n,
              impactedObjectType: a,
            }),
          });
        }),
        l
      );
    }
    function m(e, t) {
      var n,
        a = o("AdsRuleConditionUtils").localizeGlobalFieldConfig(t),
        i = r("AdsGenericFilterFieldConfigUtil").getConfigByFieldOrNull(
          a,
          e.field,
        );
      if (i == null) return null;
      var l = o("AdsGenericFilterOperatorConfigUtil").getConfigByOperator(
          e.operator,
        ),
        u = i.text,
        c = l.text || "",
        d = o("AdsGenericFilterValueTextUtil").getValueText(e, i),
        m = e.prefixes,
        p = (n = i.supportedPrefixes) != null ? n : [],
        _ = p.map(function (e, t) {
          if (t >= m.length) return "";
          var n = m[t];
          if (typeof n != "string") return "";
          var r = e.prefixes.find(function (e) {
            return e.prefix === n;
          });
          return r ? r.text.toString() + " " : "";
        });
      return _.find(function (e) {
        return e !== "";
      })
        ? s._(/*BTDS*/ "", [
            s._param("prefixes", _),
            s._param("field", u),
            s._param("operator", c),
            s._param("value", d),
          ])
        : s._(/*BTDS*/ "", [
            s._param("field", u),
            s._param("operator", c),
            s._param("value", d),
          ]);
    }
    function p(e, t, n) {
      if (o("AdsRuleConditionUtils").isSemistableClause(e)) {
        var a = o("AdsRuleConditionUtils").needsSemistableWarning(t, e),
          l = a ? "recommend" : "notify";
        return {
          type: l,
          render: function () {
            return u.jsx(r("CometPlaceholder.react"), {
              fallback: u.jsx(r("GeoGlimmer.react"), {
                height: 8,
                width: 360,
                loggingName: i.id,
              }),
              name: i.id,
              children: u.jsx(c, { accountInfo: n, clause: e, filterSet: t }),
            });
          },
        };
      }
      return null;
    }
    ((l.getMessagesForCondition = d),
      (l.getDescriptionForClause = m),
      (l.getTooltipForClause = p));
  },
  226,
);
