__d(
  "WAWebCustomerManagerCustomFieldDisplay",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "\u2014",
      l,
      s,
      u = new Map(),
      c = new Map(),
      d = new Set();
    function m(t, n) {
      var r;
      if (t == null) return e;
      var o =
        t.fieldType === "DATE"
          ? f(t.dateValue)
          : t.fieldType === "NUMERIC"
            ? g(t.numericValue)
            : t.fieldType === "MONEY"
              ? h(t.moneyAmount, t.currencyDecimalPlaces)
              : t.fieldType === "ENUM"
                ? (r = _(t, n)) != null
                  ? r
                  : e
                : null;
      return o != null ? o : t.value !== "" ? t.value : e;
    }
    function p(e) {
      var t;
      return (t = f(e)) != null ? t : e;
    }
    function _(e, t) {
      var n = e.enumOptionKey;
      if (n == null) return null;
      var r = t != null ? t : e,
        o = r.enumValues[r.enumOptionKeys.indexOf(n)];
      return o != null && o !== "" ? o : null;
    }
    function f(e) {
      var t = e == null ? void 0 : e.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (t == null) return null;
      var n = Number(t[2]) - 1,
        r = Number(t[3]),
        o = Date.UTC(Number(t[1]), n, r),
        a = new Date(o);
      if (a.getUTCMonth() !== n || a.getUTCDate() !== r) return null;
      var i =
        l != null
          ? l
          : new Intl.DateTimeFormat(void 0, {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
              year: "numeric",
            });
      return ((l = i), i.format(o));
    }
    function g(e) {
      if (e == null) return null;
      var t =
        s != null
          ? s
          : new Intl.NumberFormat(void 0, { maximumFractionDigits: 20 });
      return ((s = t), t.format(e));
    }
    function h(e, t) {
      var n;
      if (e == null || t == null || !Number.isInteger(t) || t < 0 || t > 20)
        return null;
      var r =
        (n = u.get(t)) != null
          ? n
          : new Intl.NumberFormat(void 0, {
              maximumFractionDigits: t,
              minimumFractionDigits: t,
            });
      return (u.set(t, r), r.format(e / Math.pow(10, t)));
    }
    function y(t, n, r) {
      (n === void 0 && (n = c), r === void 0 && (r = d));
      var o = new Set();
      for (var a of t)
        if (!r.has(a.fieldId)) {
          a.value !== "" && a.fieldType !== "ENUM" && o.add(a.value);
          var i = m(a, n.get(a.fieldId));
          i !== e && o.add(i);
        }
      return Array.from(o);
    }
    ((i.formatCustomFieldDisplayValue = m),
      (i.formatCustomFieldDate = p),
      (i.getEnumOptionLabel = _),
      (i.getCustomFieldSearchValues = y));
  },
  66,
);
