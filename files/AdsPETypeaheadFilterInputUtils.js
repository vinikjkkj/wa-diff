__d(
  "AdsPETypeaheadFilterInputUtils",
  [
    "AdsGenericFilter",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterSet",
    "adsPECustomLabelFilterUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ",",
      s = 11,
      u = /^[\d\s,;]+$/;
    function c(e) {
      return e.length >= s && u.test(e);
    }
    function d(e, t) {
      return t != null && typeof t == "string" && (!m(e) || c(t));
    }
    function m(e) {
      return [
        "SEARCH_BY_CAMPAIGN_GROUP_ID",
        "SEARCH_BY_CAMPAIGN_ID",
        "SEARCH_BY_ADGROUP_ID",
        "FUNDING_PAGE_ID",
        "PRODUCT_CATALOG_ID",
      ].includes(e.name);
    }
    function p(e, t) {
      return (
        (["campaign_id", "adset_id", "ad_id"].includes(e.name) &&
          Array.isArray(t) &&
          !t.every(function (e) {
            return c(e);
          })) ||
        (m(e) && !d(e, t))
      );
    }
    function _(e) {
      var t = function (t) {
        return t == null || t === "";
      };
      return (
        Array.isArray(e) &&
        (e.length === 0 ||
          e.some(function (e) {
            return t(e);
          }))
      );
    }
    function f(e, t) {
      switch (t) {
        case "GREATER_THAN":
        case "IN_RANGE":
        case "NOT_IN_RANGE":
          return e < 0;
        case "LESS_THAN":
          return e <= 0;
      }
      return !1;
    }
    function g(e, t) {
      return (
        t != null &&
        ["IN_RANGE", "NOT_IN_RANGE"].includes(t) &&
        (e[0] < 0 || e[1] < 0)
      );
    }
    function h(e, t) {
      var n = function (t) {
        var e = new RegExp(/^(?!.*\.\d{3,})/);
        return !e.test(t.toString());
      };
      return typeof e == "number"
        ? n(e) || f(e, t)
        : Array.isArray(e)
          ? g(e, t)
          : !1;
    }
    function y(e, t) {
      return (
        (typeof e == "number" && e < 0) ||
        (Array.isArray(e) &&
          t != null &&
          ["IN_RANGE", "NOT_IN_RANGE"].includes(t) &&
          e.length === 2 &&
          (e[0] < 0 || e[1] < 0))
      );
    }
    function C(e, t, n) {
      var r = n.type === "CURRENCY",
        o = n.type === "NUMBER";
      return (
        e == null ||
        e === "" ||
        (typeof e == "string" && e.trim() === "") ||
        _(e) ||
        p(n, e) ||
        (r && h(e, t)) ||
        (o && y(e, t))
      );
    }
    function b(t) {
      if (Array.isArray(t))
        return t
          .map(function (e) {
            return String(e).trim();
          })
          .filter(Boolean);
      try {
        var n = t.trim();
        if (n === "") return [];
        var r = JSON.parse(n);
        return Array.isArray(r)
          ? r.map(function (e) {
              return String(e);
            })
          : typeof r == "number"
            ? [n]
            : [String(r)];
      } catch (n) {
        if (t.indexOf(e) === -1) return [t];
        var o = t.trim().split(e),
          a = [];
        return (
          o.forEach(function (e) {
            var t = e.trim();
            t === "" || a.includes(t) || a.push(t);
          }),
          a
        );
      }
    }
    function v(e) {
      return Array.isArray(e)
        ? e
            .map(function (e) {
              return String(e).trim();
            })
            .filter(Boolean)
        : b(e);
    }
    function S(e) {
      return [
        "SEARCH_BY_CAMPAIGN_GROUP_NAME",
        "SEARCH_BY_CAMPAIGN_NAME",
        "SEARCH_BY_ADGROUP_NAME",
      ].includes(e);
    }
    function R(e) {
      return (
        ["SEARCH_BY_LABEL"].includes(e) ||
        o("adsPECustomLabelFilterUtils").isCustomLabelFilterFieldName(e)
      );
    }
    function L(e) {
      return [
        "ADGROUP_ACTION_CATEGORIES",
        "CAMPAIGN_ACTION_CATEGORIES",
        "CAMPAIGN_GROUP_ACTION_CATEGORIES",
      ].includes(e);
    }
    function E(e) {
      return [
        "ADGROUP_ACTION_CATEGORIES",
        "CAMPAIGN_ACTION_CATEGORIES",
        "CAMPAIGN_GROUP_ACTION_CATEGORIES",
        "ADGROUP_ACTION_TYPES",
        "CAMPAIGN_ACTION_TYPES",
        "CAMPAIGN_GROUP_ACTION_TYPES",
      ].includes(e);
    }
    function k(e) {
      return [
        "SEARCH_BY_CAMPAIGN_GROUP_ID",
        "SEARCH_BY_CAMPAIGN_ID",
        "SEARCH_BY_ADGROUP_ID",
        "FUNDING_PAGE_ID",
        "PRODUCT_CATALOG_ID",
      ].includes(e);
    }
    function I(e) {
      if (Array.isArray(e))
        return e.length === 0
          ? ""
          : e.length === 1
            ? String(e[0])
            : e
                .map(function (e) {
                  return String(e);
                })
                .join(", ");
      var t = b(e);
      return t.length === 1 ? t[0] : t.length > 1 ? t.join(", ") : "";
    }
    function T() {
      var e;
      return (
        (e = {}),
        (e.CONTAIN = "CONTAINS_ALL"),
        (e.NOT_CONTAIN = "NOT_CONTAINS_ANY"),
        e
      );
    }
    function D() {
      return ["CONTAIN", "NOT_CONTAIN"];
    }
    function x(e, t, n, o) {
      e: {
        if (e === "CONTAIN" || e === "NOT_CONTAIN")
          return new (r("AdsGenericFilter"))(
            new (r("AdsGenericFilterField"))(
              t,
              r("AdsGenericFilterFieldType").STRING_SET,
            ),
            o,
            [n],
          );
        if (
          e === "CONTAINS_ANY" ||
          e === "CONTAINS_ALL" ||
          e === "NOT_CONTAINS_ANY"
        ) {
          var a = b(n);
          return a.length !== 1
            ? null
            : new (r("AdsGenericFilter"))(
                new (r("AdsGenericFilterField"))(
                  t,
                  r("AdsGenericFilterFieldType").STRING_SET,
                ),
                o,
                a,
              );
        }
        return null;
      }
    }
    function $(e) {
      var t = D(),
        n = T(),
        r = n[e.operator],
        o = e.field.name;
      return S(o) && t.includes(e.operator) && typeof e.value == "string"
        ? x(e.operator, o, e.value, r)
        : e;
    }
    function P(e) {
      var t = [];
      if (
        (e.forEach(function (e) {
          if (S(e.field.name)) {
            var n = $(e);
            n && t.push(n);
            return;
          }
          t.push(e);
        }),
        t.length === 0)
      )
        return null;
      var n = new (r("AdsGenericFilterSet"))(t);
      return n;
    }
    ((l.MIN_ID_LENGTH = s),
      (l.isIDs = c),
      (l.isValidStringInput = d),
      (l.isSearchByIDField = m),
      (l.isInvalidTypeaheadFilterInputForReplaceLegacyFilterModal = C),
      (l.parseFilterValueTokens = b),
      (l.parseNameFilterValues = v),
      (l.getIsNameFilter = S),
      (l.getIsTagsFilter = R),
      (l.getIsActionCategoriesFilter = L),
      (l.getIsActionFilter = E),
      (l.getIsIDFilter = k),
      (l.getTextForNameFilterInRecentlyUsed = I),
      (l.getSubstituteOperatorForIncompatibleOperators = T),
      (l.getIncompatibleOperators = D),
      (l.getFilterUsingNewOperator = x),
      (l.removeIncompatibleNameFiltersFromFilterSetHelper = P));
  },
  98,
);
