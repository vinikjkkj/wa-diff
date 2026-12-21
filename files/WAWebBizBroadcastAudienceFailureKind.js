__d(
  "WAWebBizBroadcastAudienceFailureKind",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      if (e instanceof DOMException) {
        var t = e.name;
        return t === "AbortError" ||
          t === "InvalidStateError" ||
          t === "NotFoundError" ||
          t === "QuotaExceededError" ||
          t === "TransactionInactiveError"
          ? t
          : "DOMException";
      }
      return e instanceof TypeError ? "TypeError" : "unknown";
    }
    i.getAudienceFailureKindForLogging = e;
  },
  66,
);
