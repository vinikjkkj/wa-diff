__d(
  "WAWebCustomerManagerCustomFieldTypes",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["TEXT", "NUMERIC", "MONEY", "DATE", "ENUM"];
    function l(e) {
      return e === "NUMERIC"
        ? "NUMERIC"
        : e === "MONEY"
          ? "MONEY"
          : e === "TEXT"
            ? "TEXT"
            : e === "DATE"
              ? "DATE"
              : e === "ENUM"
                ? "ENUM"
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
      h = Math.pow(2, 31) - 1,
      y = 1e4,
      C = Math.pow(2, 53) - 1,
      b = /^(\d{4})-(\d{2})-(\d{2})$/;
    function v(e) {
      var t = b.exec(e);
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
    var S = /^-?(\d+(\.\d*)?|\.\d+)$/;
    function R(e) {
      if (!S.test(e)) return null;
      var t = Number(e);
      return t === 0 ? 0 : t;
    }
    function L(e) {
      if (!Number.isFinite(e)) return !1;
      var t = e * y;
      if (Math.abs(t) > C) return !1;
      var n = Math.sign(t) * Math.round(Math.abs(t));
      return n / y === e;
    }
    function E(e, t) {
      var n, r;
      if (t == null) return null;
      var o = e.match(/^(\d*)(?:\.(\d*))?$/),
        a = (n = o == null ? void 0 : o[1]) != null ? n : "",
        i = (r = o == null ? void 0 : o[2]) != null ? r : "";
      if (o == null || (a === "" && i === "")) return null;
      var l = Number(a + i.padEnd(t, "0").slice(0, t));
      return !Number.isSafeInteger(l) || l > h ? null : l;
    }
    function k(e, t) {
      var n = t.trim();
      if (n === "") return null;
      var r = e.id;
      e: {
        if (e.type === "TEXT")
          return new TextEncoder().encode(n).length <= g
            ? { custom_field_id: r, text_value: n }
            : null;
        if (e.type === "DATE")
          return v(n) ? { custom_field_id: r, date_value: n } : null;
        if (e.type === "NUMERIC") {
          var o = R(n);
          return o != null && L(o)
            ? { custom_field_id: r, numeric_value: o }
            : null;
        }
        if (e.type === "MONEY") {
          var a = E(n, e.currencyDecimalPlaces);
          return a == null ? null : { custom_field_id: r, money_amount: a };
        }
        if (e.type === "ENUM")
          return e.enumOptionKeys.includes(n)
            ? { custom_field_id: r, enum_option_key: n }
            : null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e.type,
        );
      }
    }
    function I(e, t) {
      var n = k(e, t),
        r = n == null ? void 0 : n.numeric_value;
      return r != null && !Number.isInteger(r) ? null : n;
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
      (i.MAX_CUSTOM_FIELD_MONEY_AMOUNT = h),
      (i.CUSTOM_FIELD_NUMERIC_SCALE = y),
      (i.MAX_CUSTOM_FIELD_NUMERIC_SCALED = C),
      (i.toServerCustomFieldFilter = k),
      (i.toServerCustomFieldValue = I));
  },
  66,
);
