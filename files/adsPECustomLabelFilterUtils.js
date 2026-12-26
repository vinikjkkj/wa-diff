__d(
  "adsPECustomLabelFilterUtils",
  [
    "AdsGenericFilter",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterSet",
    "AdsMgmtCustomLabelLevels",
    "AdsMgmtCustomLabelsGatingUtils",
    "AdsPEFilterFieldsToAPIFieldsMap",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ":",
      s = /^\d+$/,
      u = ["CAMPAIGN_GROUP_CUSTOM_LABEL", "CAMPAIGN_CUSTOM_LABEL"];
    function c(t, n) {
      return t + e + n;
    }
    function d(e, t) {
      var n = o("AdsMgmtCustomLabelLevels").adsMgmtGetCustomLabelLevelFromAPI(
        t,
      );
      return n == null
        ? null
        : c(
            n === "ad_set"
              ? "CAMPAIGN_CUSTOM_LABEL"
              : "CAMPAIGN_GROUP_CUSTOM_LABEL",
            e,
          );
    }
    function m(t) {
      var n,
        r = (t != null ? t : "").split(e),
        o = r[0],
        a = r[1],
        i = babelHelpers.arrayLikeToArray(r).slice(2);
      return i.length > 0 || a == null || !s.test(a)
        ? null
        : (n = u.find(function (e) {
              return e === o;
            })) != null
          ? n
          : null;
    }
    function p(e) {
      return m(e) != null;
    }
    function _(e) {
      return (
        p(e) ||
        u.some(function (t) {
          return t === e;
        })
      );
    }
    function f(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.getValues().some(function (e) {
              return p(e.getField().name);
            })) != null
        ? t
        : !1;
    }
    function g(e) {
      var t = r("AdsPEFilterFieldsToAPIFieldsMap");
      return e.some(function (e) {
        var n = e.field;
        return u.some(function (e) {
          return t[e] === n;
        });
      });
    }
    function h(e, t) {
      var n = e.value;
      if (!p(e.field.name) || !Array.isArray(n)) return null;
      var r = t == null ? void 0 : t.valueRenderer;
      return n.map(function (e) {
        var t = String(e);
        return typeof r == "function" ? String(r(t)) : t;
      });
    }
    function y(e, t) {
      var n = e.getValues(),
        o = n.filter(function (e) {
          var n = e.getField().name;
          return !p(n) || t.has(n);
        });
      return o.length === n.length
        ? e
        : o.length === 0
          ? null
          : new (r("AdsGenericFilterSet"))(o);
    }
    function C(e) {
      var t = e.field,
        n = e.operator,
        a = e.value;
      return !p(t) ||
        !o(
          "AdsMgmtCustomLabelsGatingUtils",
        ).getIsAccountInCustomLabelsWithoutExposure() ||
        !Array.isArray(a) ||
        a.length === 0
        ? null
        : new (r("AdsGenericFilter"))(
            new (r("AdsGenericFilterField"))(
              t,
              r("AdsGenericFilterFieldType").STRING_SET,
            ),
            n,
            a,
          );
    }
    ((l.getCustomLabelFilterFieldName = c),
      (l.getCustomLabelFilterFieldNameForLabel = d),
      (l.getCustomLabelFilterBaseType = m),
      (l.isCustomLabelFilterFieldName = p),
      (l.isCustomLabelFilterField = _),
      (l.hasCustomLabelFilter = f),
      (l.hasCustomLabelFilterInAPISpec = g),
      (l.getCustomLabelTokenValueTexts = h),
      (l.removeDeletedCustomLabelFilters = y),
      (l.createCustomLabelFilterFromAPIObject = C));
  },
  98,
);
