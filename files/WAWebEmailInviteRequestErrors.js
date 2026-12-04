__d(
  "WAWebEmailInviteRequestErrors",
  ["WAWebBackendErrors"],
  function (t, n, r, o, a, i, l) {
    var e = 400,
      s = 401,
      u = 403,
      c = 404,
      d = 405,
      m = 423,
      p = 429,
      _ = 436,
      f = 486;
    function g(t) {
      return t instanceof o("WAWebBackendErrors").MexServerStatusCodeError
        ? t.statusCode === s
          ? "not_admin"
          : t.statusCode === e ||
              t.statusCode === u ||
              t.statusCode === c ||
              t.statusCode === d ||
              t.statusCode === m ||
              t.statusCode === _ ||
              t.statusCode === f
            ? "unavailable"
            : t.statusCode === p
              ? "rate_limited"
              : "failed"
        : "failed";
    }
    function h(e) {
      return (
        e instanceof o("WAWebBackendErrors").MexServerStatusCodeError &&
        (e.statusCode === s || e.statusCode === u)
      );
    }
    function y(e) {
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError
        ? String(e.statusCode)
        : "unknown";
    }
    ((l.getEmailInviteRequestFailure = g),
      (l.isEmailInviteAccessDenied = h),
      (l.getEmailInviteStatusForLog = y));
  },
  98,
);
