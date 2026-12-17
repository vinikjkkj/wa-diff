__d(
  "MAIBASearchSettingsFieldsResolver",
  [
    "AdsGenericFilterFieldConfigUtil",
    "AdsInsightsBreakdownEntries",
    "AdsPEFilterFieldConfig",
    "AdsPEFilterFields",
    "AdsPETypeaheadFilterDropdownUtils",
    "MAIBASearchSettingsFields",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case "CURRENCY":
          return "currency";
        case "NUMBER":
        case "NUMBER_RANGE":
        case "NUMBER_SET":
        case "DURATION":
          return "number";
        case "PERCENTAGE":
          return "percentage";
        case "STRING_SET":
        case "BOOLEAN":
          return "enum";
        default:
          return "string";
      }
    }
    function s(t) {
      var n = r("AdsPEFilterFields")[t];
      if (n == null) return null;
      var o = r("AdsGenericFilterFieldConfigUtil").getConfigByFieldOrNull(
        r("AdsPEFilterFieldConfig"),
        n,
      );
      if (o == null) return null;
      var a = e(n.type),
        i = [];
      if (Array.isArray(o.operators))
        for (var l of o.operators)
          l != null && typeof l.operator == "string" && i.push(l.operator);
      var s = [],
        u = o.values;
      if (Array.isArray(u))
        for (var c of u)
          c != null &&
            typeof c == "object" &&
            typeof c.value == "string" &&
            s.push({ description: c.value, value: c.value });
      return {
        field_name: t,
        filter_operators: i,
        filter_value_format: a,
        filter_value_options: s,
      };
    }
    function u(e, t, n) {
      var a = o("AdsPETypeaheadFilterDropdownUtils").getColumnsWithFilters(
          e,
          !1,
          n,
        ),
        i = new Set();
      for (var l of Object.values(a)) {
        var u = r("AdsPEFilterFields")[l];
        u != null && i.add(u.name);
      }
      var c = [];
      for (var d of t) {
        var m = s(d);
        m != null && c.push(m);
      }
      return c.filter(function (e) {
        return !!(
          i.has(e.field_name) ||
          e.filter_value_format === "enum" ||
          e.filter_value_format === "string"
        );
      });
    }
    function c(e) {
      return {
        l3: u("campaign", o("MAIBASearchSettingsFields").L3_FIELDS, e),
        l2: u("ad_set", o("MAIBASearchSettingsFields").L2_FIELDS, e),
        l1: u("ad", o("MAIBASearchSettingsFields").L1_FIELDS, e),
      };
    }
    function d(e) {
      var t = new Set(),
        n = ["campaign", "ad_set", "ad"];
      for (var r of n)
        for (var a of Object.keys(
          o("AdsPETypeaheadFilterDropdownUtils").getColumnsWithFilters(
            r,
            !1,
            e,
          ),
        ))
          t.add(a);
      return Array.from(t).sort();
    }
    function m() {
      var e = [];
      for (var t of o("AdsInsightsBreakdownEntries").getAllEntries()) {
        var n = o("AdsInsightsBreakdownEntries").getConfigOrNull(t);
        if (!(n == null || n.breakdowns.length === 0)) {
          var r = String(n.name);
          r !== "" && e.push({ id: t, label: r });
        }
      }
      return e;
    }
    function p(e) {
      return e === "ad"
        ? "L1"
        : e === "ad_set"
          ? "L2"
          : e === "campaign"
            ? "L3"
            : null;
    }
    function _(e, t) {
      t === void 0 && (t = !1);
      var n = c(t),
        r = d(t),
        o = function (t) {
          return t.map(function (e) {
            var t = e.filter_value_options.map(function (e) {
              return { value: e.value, description: e.description };
            });
            return {
              field_name: e.field_name,
              filter_operators: [].concat(e.filter_operators),
              filter_value_format: e.filter_value_format,
              filter_value_options: t,
            };
          });
        };
      return {
        breakdowns: m(),
        current_level: p(e),
        l1_filter_fields: o(n.l1),
        l2_filter_fields: o(n.l2),
        l3_filter_fields: o(n.l3),
        sorting_columns: [].concat(r),
      };
    }
    ((l.getResolvedSortingColumns = d),
      (l.getBreakdowns = m),
      (l.getSearchSettingsContext = _));
  },
  98,
);
