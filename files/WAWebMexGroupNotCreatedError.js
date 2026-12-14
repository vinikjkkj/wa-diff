__d(
  "WAWebMexGroupNotCreatedError",
  ["WAWebBackendErrors"],
  function (t, n, r, o, a, i, l) {
    var e = 500,
      s = 429;
    function u(t) {
      var n = t == null ? void 0 : t.rate_limited;
      if (n == null)
        return new (o("WAWebBackendErrors").ServerStatusCodeError)(
          e,
          "MEX group create response without a group",
        );
      var r = n.backoff,
        a = n.error_code,
        i = n.participant_limit,
        l = n.rate_limit_type,
        u = a != null ? a : s;
      if (i != null)
        return new (o(
          "WAWebBackendErrors",
        ).GroupAddParticipantCountRateLimitServerError)(u, i);
      var c =
        l === "RATE_LIMIT_TYPE_USER"
          ? "user"
          : l === "RATE_LIMIT_TYPE_GROUP"
            ? "group"
            : null;
      return r != null && c != null
        ? new (o(
            "WAWebBackendErrors",
          ).GroupAddParticipantTimeRateLimitServerError)(u, r, c)
        : new (o("WAWebBackendErrors").ServerStatusCodeError)(
            u,
            "MEX group create rate limited",
          );
    }
    l.getMexGroupNotCreatedError = u;
  },
  98,
);
