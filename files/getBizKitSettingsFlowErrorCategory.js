__d(
  "getBizKitSettingsFlowErrorCategory",
  ["errorCode", "BAIUptimeErrorClassifier", "SecuredActionUtils"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new Set([
        "NetworkRequestError",
        "NetworkTimeoutError",
        "NetworkTransportError",
      ]),
      u = new Set([1675004, 1752238]),
      c = new Set([1690258, 1752236, 1752290, 2859009, 1373034, 2136001]);
    function d(e) {
      switch (e) {
        case "integrity":
          return "permission";
        case "user":
          return "validation";
        case "system":
          return "server";
        default:
          return "unknown";
      }
    }
    function m(t) {
      var n, r;
      if (!(t instanceof Error)) return "unknown";
      if (o("SecuredActionUtils").isSecuredActionError(t)) return "permission";
      if (e.has(t.name)) return "network";
      var a = t,
        i = (n = (r = a.source) == null ? void 0 : r.code) != null ? n : a.code;
      return i == null
        ? "unknown"
        : u.has(i)
          ? "rate_limit"
          : c.has(i)
            ? "permission"
            : d(o("BAIUptimeErrorClassifier").classifyErrorCode(i));
    }
    ((l.getBizKitSettingsFlowErrorCategoryFromBAICategory = d),
      (l.getBizKitSettingsFlowErrorCategory = m));
  },
  98,
);
