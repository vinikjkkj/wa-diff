__d(
  "WAWebCustomerManagerCustomerProfileDecoders",
  [
    "WATimeUtils",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerProfileAcquisitionSource",
    "WAWebLeadStage",
    "WAWebNullFunc",
    "XFBWACustomerProfileAcquisitionSource.facebook",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null
        ? null
        : o("WAWebLeadStage").getLeadStageFromNumber(Number.parseInt(e, 10));
    }
    function s(e) {
      return (
        e != null && o("WAWebLeadStage").getLeadStageFromServerId(e) == null
      );
    }
    function u(e) {
      return String(e);
    }
    function c(e) {
      var t = m(e);
      return t != null
        ? r("XFBWACustomerProfileAcquisitionSource.facebook").getName(t)
        : null;
    }
    function d(e) {
      return e === "CTWA"
        ? o("WAWebCustomerProfileAcquisitionSource")
            .PROFILE_ACQUISITION_SOURCE_CTWA
        : e === "ORGANIC"
          ? o("WAWebCustomerProfileAcquisitionSource")
              .PROFILE_ACQUISITION_SOURCE_ORGANIC
          : e === "REFERRAL"
            ? o("WAWebCustomerProfileAcquisitionSource")
                .PROFILE_ACQUISITION_SOURCE_REFERRAL
            : e === "UNKNOWN"
              ? o("WAWebCustomerProfileAcquisitionSource")
                  .PROFILE_ACQUISITION_SOURCE_UNKNOWN
              : null;
    }
    function m(e) {
      return e ===
        o("WAWebCustomerProfileAcquisitionSource")
          .PROFILE_ACQUISITION_SOURCE_CTWA
        ? "CTWA"
        : e ===
            o("WAWebCustomerProfileAcquisitionSource")
              .PROFILE_ACQUISITION_SOURCE_ORGANIC
          ? "ORGANIC"
          : e ===
              o("WAWebCustomerProfileAcquisitionSource")
                .PROFILE_ACQUISITION_SOURCE_REFERRAL
            ? "REFERRAL"
            : e ===
                o("WAWebCustomerProfileAcquisitionSource")
                  .PROFILE_ACQUISITION_SOURCE_UNKNOWN
              ? "UNKNOWN"
              : null;
    }
    function p(e) {
      return e != null ? o("WATimeUtils").castToUnixTime(e) : null;
    }
    function _(e) {
      var t = 0;
      for (var n of e) n != null && n > t && (t = n);
      return o("WATimeUtils").castToUnixTime(t);
    }
    function f(e) {
      var t = new Map(),
        n = new Set();
      for (var r of e) {
        var o = r.fieldName,
          a = r.source,
          i = r.ts;
        if (!(o == null || n.has(o))) {
          n.add(o);
          var l = y(a);
          l != null && t.set(o, { author: l, ts: p(i) });
        }
      }
      return t;
    }
    var g = [
      "ORDER_PREFERENCES_SHIPPING",
      "ORDER_PREFERENCES_DELIVERY",
      "ORDER_PREFERENCES_PAYMENT",
      "ORDER_PREFERENCES_TRACKING",
    ];
    function h(e) {
      var t = g.map(o("WAWebNullFunc").returnNull),
        n = !1;
      for (var r of e) {
        var a = r.fieldName,
          i = r.itemKey,
          l = r.source,
          s = r.ts;
        if (!(a !== "order_preferences" || i == null)) {
          var u = g.indexOf(i),
            c = y(l);
          u === -1 || c == null || ((n = !0), (t[u] = { author: c, ts: p(s) }));
        }
      }
      return n ? t : null;
    }
    function y(e) {
      return e === "BIZAI" ? "AI" : e === "HUMAN" ? "HUMAN" : null;
    }
    function C(e) {
      var t, n;
      return e.fieldType === "TEXT"
        ? (t = e.textValue) != null
          ? t
          : ""
        : e.fieldType === "DATE"
          ? (n = e.dateValue) != null
            ? n
            : ""
          : e.fieldType === "NUMERIC"
            ? e.numericValue != null
              ? String(e.numericValue)
              : ""
            : e.fieldType === "MONEY"
              ? R(e)
              : e.fieldType === "ENUM"
                ? S(e)
                : "";
    }
    function b(e) {
      var t;
      return e.fieldType === "MONEY"
        ? v(e)
        : e.fieldType === "ENUM"
          ? (t = e.enumOptionKey) != null
            ? t
            : ""
          : C(e);
    }
    function v(e) {
      var t = e.currencyDecimalPlaces,
        n = e.moneyAmount;
      if (n == null || t == null) return "";
      var r = Math.abs(n),
        o = Math.min(Math.max(t, 0), 2),
        a = Math.pow(10, Math.max(t - 2, 0)),
        i = Math.floor(r / a) + (r % a >= a / 2 ? 1 : 0),
        l = n < 0 && i !== 0 ? "-" : "",
        s = L(i, o);
      return o === 0
        ? "" + l + s + ".00"
        : o === 1
          ? "" + l + s + "0"
          : "" + l + s;
    }
    function S(e) {
      var t,
        n = e.enumLabels,
        r = e.enumOptionKey,
        o = e.enumOptionKeys;
      return r == null ? "" : (t = n[o.indexOf(r)]) != null ? t : "";
    }
    function R(e) {
      var t = e.currencyDecimalPlaces,
        n = e.moneyAmount;
      if (n == null || t == null) return "";
      var r = n < 0 ? "-" : "";
      return "" + r + L(Math.abs(n), t);
    }
    function L(e, t) {
      if (t <= 0) return String(e);
      var n = String(e).padStart(t + 1, "0");
      return n.slice(0, -t) + "." + n.slice(-t);
    }
    function E(e) {
      var t,
        n,
        r,
        a,
        i =
          (e == null ? void 0 : e.field_type) != null
            ? o("WAWebCustomerManagerCustomFieldTypes").toCustomFieldType(
                e.field_type,
              )
            : null;
      return (e == null ? void 0 : e.id) == null || e.name == null || i == null
        ? null
        : {
            currency: (t = e.currency) != null ? t : null,
            currencyDecimalPlaces:
              (n = e.currency_decimal_places) != null ? n : null,
            enumOptionKeys: [].concat(
              (r = e.enum_option_keys) != null ? r : [],
            ),
            enumValues: [].concat((a = e.enum_values) != null ? a : []),
            id: e.id,
            name: e.name,
            type: i,
          };
    }
    ((l.toLeadStageType = e),
      (l.isUnparsableLeadStage = s),
      (l.toLeadStageFilterText = u),
      (l.toAcquisitionSourceFilterText = c),
      (l.toProfileAcquisitionSourceId = d),
      (l.fromProfileAcquisitionSourceId = m),
      (l.toOptionalUnixTime = p),
      (l.latestUpdateTs = _),
      (l.toFieldUpdates = f),
      (l.toOrderPreferenceSlotUpdates = h),
      (l.formatCustomFieldValue = C),
      (l.formatCustomFieldExportValue = b),
      (l.formatAbsoluteMoneyValue = L),
      (l.decodeCustomFieldDefinition = E));
  },
  98,
);
