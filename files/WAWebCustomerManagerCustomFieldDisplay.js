__d(
  "WAWebCustomerManagerCustomFieldDisplay",
  [
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomerProfileDecoders",
    "WAWebCustomerManagerDateFormatUtils",
    "WAWebL10N",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "\u2014",
      s,
      u,
      c,
      d = new Map(),
      m = new Map(),
      p = new Set();
    function _(t, n) {
      var r;
      if (t == null) return e;
      var a =
        t.fieldType === "DATE"
          ? h(t.dateValue)
          : t.fieldType === "NUMERIC"
            ? y(t.numericValue)
            : t.fieldType === "MONEY"
              ? C(t.moneyAmount, t.currencyDecimalPlaces)
              : t.fieldType === "ENUM"
                ? (r = g(t, n)) != null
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
    function f(e) {
      var t;
      return (t = h(e)) != null ? t : e;
    }
    function g(e, t) {
      var n = e.enumOptionKey;
      if (n == null) return null;
      var r = t != null ? t : e,
        o = r.enumValues[r.enumOptionKeys.indexOf(n)];
      return o != null && o !== "" ? o : null;
    }
    function h(e) {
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
    function y(e) {
      if (e == null) return null;
      var t = b(),
        n =
          c != null
            ? c
            : new Intl.NumberFormat(t, { maximumFractionDigits: 20 });
      return ((c = n), n.format(e));
    }
    function C(e, t) {
      var n;
      if (e == null || t == null || !Number.isInteger(t) || t < 0 || t > 20)
        return null;
      var r = b(),
        o =
          (n = d.get(t)) != null
            ? n
            : new Intl.NumberFormat(r, {
                maximumFractionDigits: t,
                minimumFractionDigits: t,
              });
      return (d.set(t, o), o.format(e / Math.pow(10, t)));
    }
    function b() {
      var e = r("WAWebL10N").getFullLocale();
      return (e !== u && ((u = e), (c = null), d.clear()), e);
    }
    function v(e, t, n, r) {
      var o,
        a = (o = t == null ? void 0 : t.id) != null ? o : r,
        i = e.find(function (e) {
          return e.fieldId === a;
        });
      if (i != null && !R(i, t)) return i;
      if (!n || (t == null ? void 0 : t.requiredDefault) == null) return null;
      var l = L(t, t.requiredDefault);
      return R(l, t) ? null : l;
    }
    function S(e, t) {
      var n = new Map(
        e.map(function (e) {
          return [e.fieldId, e];
        }),
      );
      for (var r of t) {
        var o = v(e, r, !0);
        o != null ? n.set(r.id, o) : n.delete(r.id);
      }
      return Array.from(n.values());
    }
    function R(e, t) {
      return (
        e.fieldType === "ENUM" &&
        t != null &&
        e.enumOptionKey != null &&
        !t.enumOptionKeys.includes(e.enumOptionKey)
      );
    }
    function L(e, t) {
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
    function E(t, n, r) {
      (n === void 0 && (n = m), r === void 0 && (r = p));
      var o = new Set();
      for (var a of t)
        if (!r.has(a.fieldId)) {
          a.value !== "" && a.fieldType !== "ENUM" && o.add(a.value);
          var i = _(a, n.get(a.fieldId));
          i !== e && o.add(i);
        }
      return Array.from(o);
    }
    ((l.formatCustomFieldDisplayValue = _),
      (l.formatCustomFieldDate = f),
      (l.getEnumOptionLabel = g),
      (l.getShownCustomFieldValue = v),
      (l.withRequiredDefaults = S),
      (l.getCustomFieldSearchValues = E));
  },
  98,
);
