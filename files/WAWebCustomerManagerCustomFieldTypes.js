__d(
  "WAWebCustomerManagerCustomFieldTypes",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["TEXT", "NUMERIC", "MONEY", "DATE", "ENUM", "BOOLEAN"];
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
      d = 50;
    function m(e) {
      return Array.from(e).length;
    }
    var p = 20,
      _ = "custom:";
    function f(e) {
      return _ + e;
    }
    function g(e) {
      return e.startsWith(_) && e.length > _.length ? e.slice(_.length) : null;
    }
    var h = 100,
      y = Math.pow(2, 31) - 1,
      C = 1e4,
      b = 900719925474,
      v = Math.pow(2, 53) - 1,
      S = /^(\d{4})-(\d{2})-(\d{2})$/;
    function R(e) {
      var t = S.exec(e);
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
    var L = /^-?(\d+(\.\d*)?|\.\d+)$/;
    function E(e) {
      if (!L.test(e)) return null;
      var t = Number(e);
      return t === 0 ? 0 : t;
    }
    function k(e) {
      if (!Number.isFinite(e)) return !1;
      var t = e * C;
      if (Math.abs(t) > v) return !1;
      var n = Math.sign(t) * Math.round(Math.abs(t));
      return n / C === e;
    }
    function I(e, t) {
      var n, r;
      if (t == null) return null;
      var o = e.match(/^(\d*)(?:\.(\d*))?$/),
        a = (n = o == null ? void 0 : o[1]) != null ? n : "",
        i = (r = o == null ? void 0 : o[2]) != null ? r : "";
      if (o == null || (a === "" && i === "")) return null;
      var l = Number(a + i.padEnd(t, "0").slice(0, t));
      return !Number.isSafeInteger(l) || l > y ? null : l;
    }
    function T(e, t) {
      var n = t.trim();
      if (n === "") return null;
      var r = e.id;
      e: {
        if (e.type === "TEXT")
          return Array.from(n).length <= h
            ? { custom_field_id: r, text_value: n }
            : null;
        if (e.type === "DATE")
          return R(n) ? { custom_field_id: r, date_value: n } : null;
        if (e.type === "NUMERIC") {
          var o = E(n);
          return o != null && k(o)
            ? { custom_field_id: r, numeric_value: o }
            : null;
        }
        if (e.type === "MONEY") {
          var a = I(n, e.currencyDecimalPlaces);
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
    function D(e, t) {
      var n = t.trim();
      if (e.type === "MONEY")
        return M(e, n) ? null : I(n, e.currencyDecimalPlaces);
      var r = E(n);
      return r != null && k(r) ? r : null;
    }
    function x(e, t) {
      var n = t.min.trim() !== "",
        r = t.max.trim() !== "";
      if (!n && !r) return null;
      var o = n ? D(e, t.min) : null,
        a = r ? D(e, t.max) : null;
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
    function $(e, t, n) {
      if (e.type !== "DATE" || !R(t) || !R(n)) return null;
      var r = e.id;
      return t === n
        ? { custom_field_id: r, date_value: t }
        : t < n
          ? { custom_field_id: r, date_max: n, date_min: t }
          : { custom_field_id: r, date_max: t, date_min: n };
    }
    function P(e, t) {
      if (M(e, t)) return null;
      var n = T(e, t),
        r = n == null ? void 0 : n.numeric_value;
      return r != null && (!Number.isInteger(r) || Math.abs(r) > b) ? null : n;
    }
    function N(e) {
      return { custom_field_id: e.id };
    }
    function M(e, t) {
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
      (i.customFieldCharacterCount = m),
      (i.MAX_CUSTOM_FIELDS = p),
      (i.CUSTOM_FIELD_KEY_PREFIX = _),
      (i.customFieldKey = f),
      (i.customFieldIdFromKey = g),
      (i.MAX_CUSTOM_FIELD_TEXT_LENGTH = h),
      (i.MAX_CUSTOM_FIELD_MONEY_AMOUNT = y),
      (i.CUSTOM_FIELD_NUMERIC_SCALE = C),
      (i.MAX_CUSTOM_FIELD_NUMERIC_VALUE = b),
      (i.MAX_CUSTOM_FIELD_NUMERIC_SCALED = v),
      (i.toServerCustomFieldFilter = T),
      (i.toServerCustomFieldRangeFilter = x),
      (i.toServerCustomFieldDateRangeFilter = $),
      (i.toServerCustomFieldValue = P),
      (i.toServerCustomFieldClear = N));
  },
  66,
);
