__d(
  "AdsGenericFilterValueTextUtil",
  [
    "fbt",
    "invariant",
    "AdsGenericFilterFieldType",
    "AdsMgmtUsability2025H2SRExperimentUtils",
    "AdsPETypeaheadFilterUtils",
    "SearchableEntry",
    "adsPECustomLabelFilterUtils",
    "intlList",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = function (t) {
      return t;
    };
    function c(t, n, a) {
      a === void 0 && (a = !0);
      var i = n || {},
        l = t.value,
        s = "",
        c = typeof i.valueRenderer == "function" ? i.valueRenderer : e;
      if (typeof l == "string" || typeof l == "number") s = c(String(l));
      else if (i.valueSetRenderer != null) {
        var d = i.valueSetRenderer;
        (r("observeRuntimeType")(l, "AdsGenericFilterValueTextUtil.value"),
          r("observeRuntimeType")(
            i == null ? void 0 : i.values,
            "AdsGenericFilterValueTextUtil.fieldConfig.values",
          ),
          (s =
            !a &&
            o(
              "AdsMgmtUsability2025H2SRExperimentUtils",
            ).getIsAccountInStandardizeAMFilterTokens()
              ? r("intlList")(
                  l.map(function (e) {
                    return c(e);
                  }),
                  r("intlList").CONJUNCTIONS.OR,
                  r("intlList").DELIMITERS.COMMA,
                )
              : d(c, i.values, l)));
      } else if (i.getTokenTextByValue != null) s = i.getTokenTextByValue(l);
      else if (Array.isArray(l)) {
        var p = !!i.applyOnly;
        o("AdsPETypeaheadFilterUtils").shouldUseUpdatedIDFilterModal(
          i == null ? void 0 : i.field,
        ) && (p = !1);
        var _ = !!i.isDateInMS;
        s = m(l, c, t, p, _);
      } else u(0, 12253, l);
      return s;
    }
    function d(e) {
      return s._(/*BTDS*/ "", [s._param("count", e.length)]);
    }
    function m(e, t, n, a, i) {
      var l = "";
      if (a) l = d(e);
      else {
        var s = e;
        if (
          s.length === 2 &&
          n.field.type === r("AdsGenericFilterFieldType").DATE_RANGE
        ) {
          var u = i === !0 ? 1e3 : 1,
            c = Math.max(Number(s[0]), Number(s[1]) - u);
          s = [s[0], "" + c];
        }
        switch (
          ((s = s.map(function (e) {
            var n = String(e);
            return (
              e instanceof r("SearchableEntry") && (n = e.getTitle()),
              t(n)
            );
          })),
          n.operator)
        ) {
          case "IN_RANGE":
          case "NOT_IN_RANGE":
            l = s.join(" - ");
            break;
          case "ALL":
          case "CONTAINS_ALL":
            l = r("intlList")(s, r("intlList").CONJUNCTIONS.AND);
            break;
          case "NONE":
            l = r("intlList")(s, r("intlList").CONJUNCTIONS.NONE);
            break;
          case "EQUAL":
            l = r("intlList")(
              s,
              o("adsPECustomLabelFilterUtils").isCustomLabelFilterFieldName(
                n.field.name,
              )
                ? r("intlList").CONJUNCTIONS.AND
                : r("intlList").CONJUNCTIONS.OR,
            );
            break;
          default:
            l = r("intlList")(s, r("intlList").CONJUNCTIONS.OR);
        }
      }
      return l;
    }
    ((l.getValueText = c),
      (l.getMultiSelectedFilterCount = d),
      (l.getArrayValueText = m));
  },
  226,
);
