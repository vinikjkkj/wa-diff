__d(
  "WAWebReportHatchPaymentViewClosed",
  [
    "WALogger",
    "WAWebHatchJsonReaders",
    "WAWebHatchPaymentPage",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "WAWebNullFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    async function u(t, n) {
      var r;
      if (
        !o("WAWebHatchPaymentPage").isHatchPaymentVerificationId(
          (r = n == null ? void 0 : n.ref) != null ? r : t,
        )
      )
        return c(n != null ? "bad_ref" : "bad_approval_id");
      var a = await o("WAWebHatchVmConnection")
        .connectHatchVmApi()
        .catch(o("WAWebNullFunc").returnNull);
      if (a == null) return c("no_session");
      var i =
          n != null
            ? { ref: n.ref, result: "closed" }
            : { approval_id: t, result: "closed" },
        l = await a
          .request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths
              .WALLET_PAYMENT_VERIFICATION_CALLBACK,
            { body: new TextEncoder().encode(JSON.stringify(i)) },
          )
          .catch(o("WAWebNullFunc").returnNull);
      if ((l == null ? void 0 : l.kind) === "Ok") {
        var s = o("WAWebHatchJsonReaders").readBool(l.value, "recorded");
        s == null
          ? c("malformed_ack")
          : s ||
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-payment-verification: callback not recorded",
                ])),
            );
        return;
      }
      c(
        (function (e) {
          if (e == null) return "threw";
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "Rejected" &&
            "statusCode" in e
          ) {
            var t = e.statusCode;
            return "rejected." + (t != null ? t : "none");
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            "kind" in e
          ) {
            var n = e.kind;
            return n.toLowerCase();
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(l),
      );
    }
    function c(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-payment-verification: callback failed reason=",
              "",
            ])),
          e,
        )
        .sendLogs("hatch-payment-verification-callback-failed");
    }
    l.reportHatchPaymentViewClosed = u;
  },
  98,
);
