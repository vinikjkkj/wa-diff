__d(
  "WAWebHatchVmDebugFormat",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = e.durationMs,
        n = e.outcome;
      return [
        l(n),
        t == null ? "" : t + " ms",
        "request " + u(e.requestBody) + " B",
        n.kind === "response" ? "response " + u(n.body) + " B" : "",
      ];
    }
    function l(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "pending"
        )
          return "pending";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "closed" &&
          "by" in e
        ) {
          var t = e.by;
          return "closed by " + t;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "response" &&
          "statusCode" in e
        ) {
          var n = e.statusCode;
          return "status " + n;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failure" &&
          "reason" in e &&
          "detail" in e
        ) {
          var r = e.reason,
            o = e.detail;
          return r == null ? o : r + " \xB7 " + o;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function s(e) {
      return e.kind === "response" ? e.body : null;
    }
    function u(e) {
      return e.kind === "none" ? 0 : e.byteLength;
    }
    ((i.attemptStats = e), (i.outcomeLabel = l), (i.responseBody = s));
  },
  66,
);
