__d(
  "WAWebCustomerManagerUserPrefs",
  [
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerListViewColumns",
    "WAWebUICustomizationStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "customer_manager_hidden_columns",
      s = "customer_manager_column_order",
      u = "customer_manager_sort_config",
      c = "customer_manager_column_widths",
      d = "customer_manager_dismissed_trial_banner",
      m = "customer_manager_trial_banner_view_days",
      p = new Map(
        o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS.map(
          function (e) {
            return [e, e];
          },
        ),
      );
    function _(e) {
      if (typeof e != "string") return null;
      var t = p.get(e);
      if (t != null) return t;
      var n = o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(e);
      return n != null
        ? o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(n)
        : null;
    }
    function f(e) {
      if (!Array.isArray(e)) return null;
      var t = e.map(_).filter(function (e) {
        return e != null;
      });
      return t.length === 0 ? null : t;
    }
    function g(e) {
      if (!Array.isArray(e)) return null;
      var t = new Set(e),
        n = o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS.filter(
          function (e) {
            return t.has(e);
          },
        ),
        r = new Set(n);
      for (var a of e) {
        var i = _(a);
        i != null &&
          o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(i) !=
            null &&
          !r.has(i) &&
          (r.add(i), n.push(i));
      }
      return n;
    }
    function h(t) {
      var n = o("WAWebUICustomizationStore").getCustomization(e, g, []);
      return n.includes(t);
    }
    function y() {
      return o("WAWebUICustomizationStore").getCustomization(e, g, []);
    }
    function C() {
      var t = new Set(
        o("WAWebUICustomizationStore").getCustomization(e, g, []),
      );
      return o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS.filter(
        function (e) {
          return (
            o(
              "WAWebCustomerManagerListViewColumns",
            ).ALWAYS_VISIBLE_COLUMNS.includes(e) || !t.has(e)
          );
        },
      );
    }
    function b(t, n) {
      var r = new Set(t),
        a = new Set(n != null ? n : []),
        i = []
          .concat(
            o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS,
            n != null ? n : [],
          )
          .filter(function (e) {
            return !r.has(e);
          }),
        l = o("WAWebUICustomizationStore").getCustomization(e, g, []);
      for (var s of l) {
        var u = o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(
          s,
        );
        u != null &&
          !a.has(o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(u)) &&
          !r.has(s) &&
          !i.includes(s) &&
          i.push(s);
      }
      o("WAWebUICustomizationStore").saveCustomization(e, i);
    }
    function v(e) {
      var t = f(e);
      if (t == null) return null;
      var n = new Set(t),
        r = o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS.filter(
          function (e) {
            return !n.has(e);
          },
        );
      return r.length === 0 ? t : [].concat(t, r);
    }
    function S() {
      return o("WAWebUICustomizationStore").getCustomization(
        s,
        v,
        o("WAWebCustomerManagerListViewColumns").ALL_COLUMN_KEYS,
      );
    }
    function R(e) {
      o("WAWebUICustomizationStore").saveCustomization(s, [].concat(e));
    }
    function L(e) {
      if (!Array.isArray(e) || e.length !== 2) return null;
      var t = e[0],
        n = e[1],
        r = o("WAWebCustomerManagerListViewColumns").SORTABLE_COLUMN_KEYS.find(
          function (e) {
            return e === t;
          },
        ),
        a =
          typeof t == "string" &&
          o("WAWebCustomerManagerGating").customerManagerCustomFieldsEnabled()
            ? o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(t)
            : null,
        i =
          r != null
            ? r
            : a != null
              ? o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(a)
              : null;
      return i == null || (n !== "asc" && n !== "desc")
        ? null
        : { direction: n, key: i };
    }
    function E() {
      return o("WAWebUICustomizationStore").getCustomization(u, L, null);
    }
    function k(e) {
      o("WAWebUICustomizationStore").saveCustomization(
        u,
        e == null ? null : [e.key, e.direction],
      );
    }
    function I(e) {
      if (!Array.isArray(e)) return null;
      var t = new Map();
      for (var n of e)
        if (Array.isArray(n)) {
          var r = n[0],
            o = n[1],
            a = _(r);
          a != null &&
            typeof o == "number" &&
            Number.isFinite(o) &&
            o > 0 &&
            t.set(a, o);
        }
      return Array.from(t);
    }
    function T() {
      return o("WAWebUICustomizationStore").getCustomization(c, I, []);
    }
    function D(e) {
      o("WAWebUICustomizationStore").saveCustomization(c, [].concat(e));
    }
    function x(t) {
      var n,
        r = o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(t),
        a = o("WAWebUICustomizationStore").getCustomization(e, g, []);
      a.includes(r) &&
        o("WAWebUICustomizationStore").saveCustomization(
          e,
          a.filter(function (e) {
            return e !== r;
          }),
        );
      var i = S();
      i.includes(r) &&
        R(
          i.filter(function (e) {
            return e !== r;
          }),
        );
      var l = T();
      (l.some(function (e) {
        var t = e[0];
        return t === r;
      }) &&
        D(
          l.filter(function (e) {
            var t = e[0];
            return t !== r;
          }),
        ),
        ((n = E()) == null ? void 0 : n.key) === r && k(null));
    }
    function $(e) {
      return e === "trial_halfway" || e === "trial_ending" ? e : null;
    }
    function P() {
      return o("WAWebUICustomizationStore").getCustomization(d, $, null);
    }
    function N(e) {
      o("WAWebUICustomizationStore").saveCustomization(d, e);
    }
    function M(e) {
      if (!Array.isArray(e) || e.length !== 3) return null;
      var t = e[0],
        n = e[1],
        r = e[2],
        o = $(t);
      return o != null && typeof n == "number" && typeof r == "string"
        ? { count: n, lastDay: r, stage: o }
        : null;
    }
    function w() {
      return o("WAWebUICustomizationStore").getCustomization(m, M, null);
    }
    function A(e) {
      var t = e.count,
        n = e.lastDay,
        r = e.stage;
      o("WAWebUICustomizationStore").saveCustomization(m, [r, t, n]);
    }
    function F() {
      (o("WAWebUICustomizationStore").saveCustomization(d, null),
        o("WAWebUICustomizationStore").saveCustomization(m, null));
    }
    ((l.isColumnHidden = h),
      (l.getHiddenColumns = y),
      (l.getVisibleColumns = C),
      (l.saveVisibleColumns = b),
      (l.getColumnOrder = S),
      (l.saveColumnOrder = R),
      (l.getSortConfig = E),
      (l.saveSortConfig = k),
      (l.getColumnWidths = T),
      (l.saveColumnWidths = D),
      (l.forgetCustomFieldColumn = x),
      (l.getDismissedTrialBanner = P),
      (l.saveDismissedTrialBanner = N),
      (l.getTrialBannerViewDays = w),
      (l.saveTrialBannerViewDays = A),
      (l.resetTrialBanner = F));
  },
  98,
);
