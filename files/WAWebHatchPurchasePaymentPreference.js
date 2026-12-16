__d(
  "WAWebHatchPurchasePaymentPreference",
  [
    "WALogger",
    "WAWebHatchJsonReaders",
    "WAWebHatchPurchasePaymentPickerDecoder",
    "WAWebHatchVmConnection",
    "WAWebNullFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 400,
      u = 500,
      c = 404,
      d = 408,
      m = 409,
      p = "payment_option_unavailable",
      _ = { retry: !0, unsent: "unknown" },
      f = { retry: !1, unsent: "refused" };
    function g(e) {
      return y(
        e,
        function (t) {
          return t.walletPreference(e);
        },
        _,
      );
    }
    function h(e, t) {
      var n = {
        approval_id: e,
        use_saved_cards: t.useSavedCards,
        wallet_option_id: t.walletOptionId,
      };
      return y(
        e,
        function (e) {
          return e.walletPreferenceSave(n);
        },
        f,
      );
    }
    async function y(e, t, n) {
      var r,
        a = n.retry,
        i = n.unsent,
        l = await o("WAWebHatchVmConnection")
          .connectHatchVmApi()
          .catch(o("WAWebNullFunc").returnNull);
      if (l == null) return R({ kind: i }, null);
      var s = await S(l, t);
      return (
        a &&
          ((r = s) == null ? void 0 : r.kind) === "Failure" &&
          (s = await S(l, t)),
        R(C(s, e), s)
      );
    }
    function C(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Ok" &&
          "value" in e
        ) {
          var n = e.value;
          return b(n, t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e &&
          e.statusCode === c &&
          "errorCode" in e &&
          e.errorCode === p
        )
          return { kind: "option_unavailable" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e &&
          e.statusCode === m
        )
          return { kind: "closed" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e &&
          "errorCode" in e
        ) {
          var r = e.statusCode,
            a = e.errorCode;
          if (o("WAWebHatchJsonReaders").nonBlank(a) != null && v(r))
            return { kind: "refused" };
        }
        return { kind: "unknown" };
      })(e);
    }
    function b(e, t) {
      var n = o(
        "WAWebHatchPurchasePaymentPickerDecoder",
      ).decodeHatchPurchasePaymentPicker(e, t);
      return n == null
        ? { kind: "unknown" }
        : {
            kind: "loaded",
            picker: n,
            snapshot: o("WAWebHatchJsonReaders").readField(e, "snapshot"),
          };
    }
    function v(e) {
      return e != null && e !== d && e >= s && e < u;
    }
    async function S(e, t) {
      try {
        return await t(e);
      } catch (e) {
        return null;
      }
    }
    function R(t, n) {
      if (t.kind === "refused" || t.kind === "unknown") {
        var r =
          (n == null ? void 0 : n.kind) === "Rejected" ? n.statusCode : null;
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-payment-preference: ",
                " status=",
                "",
              ])),
            t.kind,
            r != null ? r : "none",
          )
          .sendLogs("hatch-payment-preference-failed");
      }
      return t;
    }
    ((l.readHatchPurchasePaymentPreference = g),
      (l.saveHatchPurchasePaymentPreference = h));
  },
  98,
);
