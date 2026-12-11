__d(
  "WAWebCustomerManagerCustomFieldTypes",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["TEXT", "NOTES", "NUMERIC", "MONEY", "DATE", "ENUM", "BOOLEAN"];
    function l(e) {
      return e === "NUMERIC"
        ? "NUMERIC"
        : e === "MONEY"
          ? "MONEY"
          : e === "TEXT"
            ? "TEXT"
            : e === "NOTES"
              ? "NOTES"
              : e === "DATE"
                ? "DATE"
                : e === "ENUM"
                  ? "ENUM"
                  : e === "BOOLEAN"
                    ? "BOOLEAN"
                    : null;
    }
    function s(e, t) {
      return e.length !== t.length
        ? e.length - t.length
        : e.localeCompare(t, "en");
    }
    var u = 50,
      c = 50,
      d = 50,
      m = 20,
      p = "custom:";
    function _(e) {
      return p + e;
    }
    function f(e) {
      return e.startsWith(p) && e.length > p.length ? e.slice(p.length) : null;
    }
    var g = 100,
      h = 2048,
      y = Math.pow(2, 31) - 1,
      C = 1e4,
      b = 900719925474,
      v = Math.pow(2, 53) - 1;
    function S(e) {
      return e === "NOTES" ? h : g;
    }
    var R = /^(\d{4})-(\d{2})-(\d{2})$/;
    function L(e) {
      var t = R.exec(e);
      if (t == null) return !1;
      var n = Number(t[1]),
        r = Number(t[2]),
        o = Number(t[3]);
      if (n < 1 || n > 32767) return !1;
      var a = new Date(0);
      return (
        a.setUTCFullYear(n, r - 1, o),
        a.getUTCFullYear() === n &&
          a.getUTCMonth() === r - 1 &&
          a.getUTCDate() === o
      );
    }
    var E = /^-?(\d+(\.\d*)?|\.\d+)$/;
    function k(e) {
      if (!E.test(e)) return null;
      var t = Number(e);
      return t === 0 ? 0 : t;
    }
    function I(e) {
      if (!Number.isFinite(e)) return !1;
      var t = e * C;
      if (Math.abs(t) > v) return !1;
      var n = Math.sign(t) * Math.round(Math.abs(t));
      return n / C === e;
    }
    function T(e, t) {
      var n, r;
      if (t == null) return null;
      var o = e.match(/^(\d*)(?:\.(\d*))?$/),
        a = (n = o == null ? void 0 : o[1]) != null ? n : "",
        i = (r = o == null ? void 0 : o[2]) != null ? r : "";
      if (o == null || (a === "" && i === "")) return null;
      var l = Number(a + i.padEnd(t, "0").slice(0, t));
      return !Number.isSafeInteger(l) || l > y ? null : l;
    }
    function D(e, t) {
      var n = t.trim();
      if (n === "") return null;
      var r = e.id;
      e: {
        if (e.type === "TEXT" || e.type === "NOTES")
          return new TextEncoder().encode(n).length <= S(e.type)
            ? { custom_field_id: r, text_value: n }
            : null;
        if (e.type === "DATE")
          return L(n) ? { custom_field_id: r, date_value: n } : null;
        if (e.type === "NUMERIC") {
          var o = k(n);
          return o != null && I(o)
            ? { custom_field_id: r, numeric_value: o }
            : null;
        }
        if (e.type === "MONEY") {
          var a = T(n, e.currencyDecimalPlaces);
          return a == null ? null : { custom_field_id: r, money_amount: a };
        }
        if (e.type === "ENUM")
          return e.enumOptionKeys.includes(n)
            ? { custom_field_id: r, enum_option_key: n }
            : null;
        if (e.type === "BOOLEAN")
          return n === "true" || n === "false"
            ? { custom_field_id: r, boolean_value: n === "true" }
            : null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e.type,
        );
      }
    }
    function x(e, t) {
      var n = t.trim();
      if (e.type === "MONEY")
        return w(e, n) ? null : T(n, e.currencyDecimalPlaces);
      var r = k(n);
      return r != null && I(r) ? r : null;
    }
    function $(e, t) {
      var n = t.min.trim() !== "",
        r = t.max.trim() !== "";
      if (!n && !r) return null;
      var o = n ? x(e, t.min) : null,
        a = r ? x(e, t.max) : null;
      if (
        (n && o == null) ||
        (r && a == null) ||
        (o != null && a != null && o > a)
      )
        return "invalid";
      var i = e.id;
      return o != null && o === a
        ? e.type === "MONEY"
          ? { custom_field_id: i, money_amount: o }
          : { custom_field_id: i, numeric_value: o }
        : e.type === "MONEY"
          ? {
              custom_field_id: i,
              money_amount_max: a != null ? a : void 0,
              money_amount_min: o != null ? o : void 0,
            }
          : {
              custom_field_id: i,
              numeric_max: a != null ? a : void 0,
              numeric_min: o != null ? o : void 0,
            };
    }
    function P(e, t, n) {
      if (e.type !== "DATE" || !L(t) || !L(n)) return null;
      var r = e.id;
      return t === n
        ? { custom_field_id: r, date_value: t }
        : t < n
          ? { custom_field_id: r, date_max: n, date_min: t }
          : { custom_field_id: r, date_max: t, date_min: n };
    }
    function N(e, t) {
      if (w(e, t)) return null;
      var n = D(e, t),
        r = n == null ? void 0 : n.numeric_value;
      return r != null && (!Number.isInteger(r) || Math.abs(r) > b) ? null : n;
    }
    function M(e) {
      return { custom_field_id: e.id };
    }
    function w(e, t) {
      var n,
        r,
        o =
          (n = t.trim().split(".")[1]) == null ? void 0 : n.replace(/0+$/, "");
      return (
        e.type === "MONEY" &&
        o != null &&
        o.length > ((r = e.currencyDecimalPlaces) != null ? r : 0)
      );
    }
    ((i.CUSTOM_FIELD_TYPES = e),
      (i.toCustomFieldType = l),
      (i.compareFieldIds = s),
      (i.MAX_CUSTOM_FIELD_NAME_LENGTH = u),
      (i.MAX_CUSTOM_FIELD_ENUM_VALUES = c),
      (i.MAX_CUSTOM_FIELD_ENUM_VALUE_LENGTH = d),
      (i.MAX_CUSTOM_FIELDS = m),
      (i.CUSTOM_FIELD_KEY_PREFIX = p),
      (i.customFieldKey = _),
      (i.customFieldIdFromKey = f),
      (i.MAX_CUSTOM_FIELD_TEXT_LENGTH = g),
      (i.MAX_CUSTOM_FIELD_NOTES_LENGTH = h),
      (i.MAX_CUSTOM_FIELD_MONEY_AMOUNT = y),
      (i.CUSTOM_FIELD_NUMERIC_SCALE = C),
      (i.MAX_CUSTOM_FIELD_NUMERIC_VALUE = b),
      (i.MAX_CUSTOM_FIELD_NUMERIC_SCALED = v),
      (i.getMaxTextLength = S),
      (i.toServerCustomFieldFilter = D),
      (i.toServerCustomFieldRangeFilter = $),
      (i.toServerCustomFieldDateRangeFilter = P),
      (i.toServerCustomFieldValue = N),
      (i.toServerCustomFieldClear = M));
  },
  66,
);
