__d(
  "WAWebCustomerManagerCustomFieldDisplay",
  [
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerDateFormatUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "\u2014",
      s,
      u,
      c = new Map(),
      d = new Map(),
      m = new Set();
    function p(t, n) {
      var r;
      if (t == null) return e;
      var a =
        t.fieldType === "DATE"
          ? g(t.dateValue)
          : t.fieldType === "NUMERIC"
            ? h(t.numericValue)
            : t.fieldType === "MONEY"
              ? y(t.moneyAmount, t.currencyDecimalPlaces)
              : t.fieldType === "ENUM"
                ? (r = f(t, n)) != null
                  ? r
                  : e
                : t.fieldType === "BOOLEAN" && t.booleanValue != null
                  ? String(
                      o(
                        "WAWebCustomerManagerCustomFieldLabels",
                      ).getBooleanValueLabel(t.booleanValue),
                    )
                  : null;
      return a != null ? a : t.value !== "" ? t.value : e;
    }
    function _(e) {
      var t;
      return (t = g(e)) != null ? t : e;
    }
    function f(e, t) {
      var n = e.enumOptionKey;
      if (n == null) return null;
      var r = t != null ? t : e,
        o = r.enumValues[r.enumOptionKeys.indexOf(n)];
      return o != null && o !== "" ? o : null;
    }
    function g(e) {
      var t = e == null ? void 0 : e.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (t == null) return null;
      var n = Number(t[2]) - 1,
        r = Number(t[3]),
        a = new Date(0);
      a.setUTCFullYear(Number(t[1]), n, r);
      var i = a.getTime();
      return a.getUTCMonth() !== n || a.getUTCDate() !== r
        ? null
        : ((s = o(
            "WAWebCustomerManagerDateFormatUtils",
          ).getWAWebLocaleDateFormatter(s, {
            day: "numeric",
            month: "short",
            timeZone: "UTC",
            year: "numeric",
          })),
          s.formatter.format(i));
    }
    function h(e) {
      if (e == null) return null;
      var t =
        u != null
          ? u
          : new Intl.NumberFormat(void 0, { maximumFractionDigits: 20 });
      return ((u = t), t.format(e));
    }
    function y(e, t) {
      var n;
      if (e == null || t == null || !Number.isInteger(t) || t < 0 || t > 20)
        return null;
      var r =
        (n = c.get(t)) != null
          ? n
          : new Intl.NumberFormat(void 0, {
              maximumFractionDigits: t,
              minimumFractionDigits: t,
            });
      return (c.set(t, r), r.format(e / Math.pow(10, t)));
    }
    function C(e, t, n, r) {
      var o,
        a = (o = t == null ? void 0 : t.id) != null ? o : r,
        i = e.find(function (e) {
          return e.fieldId === a;
        });
      if (i != null && !v(i, t)) return i;
      if (!n || (t == null ? void 0 : t.requiredDefault) == null) return null;
      var l = S(t, t.requiredDefault);
      return v(l, t) ? null : l;
    }
    function b(e, t) {
      var n = new Map(
        e.map(function (e) {
          return [e.fieldId, e];
        }),
      );
      for (var r of t) {
        var o = C(e, r, !0);
        o != null ? n.set(r.id, o) : n.delete(r.id);
      }
      return Array.from(n.values());
    }
    function v(e, t) {
      return (
        e.fieldType === "ENUM" &&
        t != null &&
        e.enumOptionKey != null &&
        !t.enumOptionKeys.includes(e.enumOptionKey)
      );
    }
    function S(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        u = {
          booleanValue: (n = t.boolean_value) != null ? n : null,
          dateValue: (r = t.date_value) != null ? r : null,
          enumOptionKey: (a = t.enum_option_key) != null ? a : null,
          moneyAmount: (i = t.money_amount) != null ? i : null,
          numericValue: (l = t.numeric_value) != null ? l : null,
          textValue: (s = t.text_value) != null ? s : null,
        };
      return babelHelpers.extends({}, u, {
        currency: e.currency,
        currencyDecimalPlaces: e.currencyDecimalPlaces,
        enumOptionKeys: e.enumOptionKeys,
        enumValues: e.enumValues,
        fieldId: e.id,
        fieldName: e.name,
        fieldType: e.type,
        requiredDefault: e.requiredDefault,
        value: o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).formatCustomFieldExportValue(
          babelHelpers.extends({}, u, {
            currencyDecimalPlaces: e.currencyDecimalPlaces,
            enumLabels: e.enumValues,
            enumOptionKeys: e.enumOptionKeys,
            fieldType: e.type,
          }),
        ),
      });
    }
    function R(t, n, r) {
      (n === void 0 && (n = d), r === void 0 && (r = m));
      var o = new Set();
      for (var a of t)
        if (!r.has(a.fieldId)) {
          a.value !== "" && a.fieldType !== "ENUM" && o.add(a.value);
          var i = p(a, n.get(a.fieldId));
          i !== e && o.add(i);
        }
      return Array.from(o);
    }
    ((l.formatCustomFieldDisplayValue = p),
      (l.formatCustomFieldDate = _),
      (l.getEnumOptionLabel = f),
      (l.getShownCustomFieldValue = C),
      (l.withRequiredDefaults = b),
      (l.getCustomFieldSearchValues = R));
  },
  98,
);
