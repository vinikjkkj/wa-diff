__d(
  "WAWebGroupEmailInviteSendLoggingUtils",
  ["WAWebEmailInviteLoggingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.numRecipients,
        n = e.origin,
        r = e.outcome,
        a = e.payload,
        i =
          (a == null ? void 0 : a.status) === "FAILURE"
            ? t
            : r.invalid.length +
              r.retry.length +
              r.skipped.length +
              r.unconfirmed.length;
      o("WAWebEmailInviteLoggingUtils").logEmailInviteServerSendResult({
        failedCount: i,
        numRecipients: t,
        origin: n,
        result: u(r, a),
        sentCount: t - i,
      });
    }
    function s(e) {
      var t = e.numRecipients,
        n = e.origin,
        r = e.outcome,
        a = r.kind === "completed" ? Math.max(0, Math.min(t, r.sentCount)) : 0;
      o("WAWebEmailInviteLoggingUtils").logEmailInviteServerSendResult({
        failedCount: t - a,
        numRecipients: t,
        origin: n,
        result: c(r, t, a),
        sentCount: a,
      });
    }
    function u(e, t) {
      return t == null || e.unconfirmed.length > 0
        ? "uncertain"
        : t.status === "FAILURE"
          ? t.error_reason === "NOT_AUTHORIZED"
            ? "not_authorized"
            : t.error_reason === "INVALID_EMAIL_BATCH"
              ? "invalid_batch"
              : "unavailable"
          : e.skipped.length > 0
            ? "skipped"
            : e.invalid.length > 0 || e.retry.length > 0
              ? "partial"
              : "success";
    }
    function c(e, t, n) {
      return e.kind === "request_failed"
        ? d(e.reason)
        : e.unconfirmedCount > 0
          ? "uncertain"
          : e.invalidEmails.length > 0 || e.notSentCount > 0
            ? "partial"
            : e.alreadyInvitedCount > 0 || n < t
              ? "skipped"
              : "success";
    }
    function d(e) {
      return e === "not_admin"
        ? "not_authorized"
        : e === "failed"
          ? "uncertain"
          : e === "rate_limited" || e === "unavailable"
            ? "unavailable"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.logGroupEmailInviteSendOutcome = e),
      (l.logM3GroupEmailInviteSendOutcome = s));
  },
  98,
);
