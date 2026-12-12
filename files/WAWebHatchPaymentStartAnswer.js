__d(
  "WAWebHatchPaymentStartAnswer",
  ["WAWebHatchJsonReaders", "WAWebHatchPaymentPage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Ok" &&
          "value" in e
        ) {
          var t = e.value;
          return s(t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected" &&
          "statusCode" in e
        ) {
          var n = e.statusCode;
          if (c(n))
            return {
              kind: "retry",
              reason: "rejected." + (n != null ? n : "none"),
            };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "Rejected"
        )
          return { kind: "no_page", reason: "refused" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "kind" in e
        ) {
          var r = e.kind;
          return { kind: "retry", reason: r.toLowerCase() };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function s(e) {
      return (function (t) {
        return t === "ready"
          ? u(o("WAWebHatchPaymentPage").toHatchPaymentPage(e))
          : t === "preparing"
            ? { kind: "ask_again" }
            : t === "unavailable"
              ? { kind: "no_page", reason: "unavailable" }
              : { kind: "no_page", reason: "unknown_status" };
      })(o("WAWebHatchJsonReaders").readString(e, "status"));
    }
    function u(e) {
      return e != null
        ? { kind: "page", page: e }
        : { kind: "no_page", reason: "rejected_page" };
    }
    function c(e) {
      return e === 408 || e === 429 || (e != null && e >= 500 && e <= 599);
    }
    l.classifyHatchPaymentStartAnswer = e;
  },
  98,
);
