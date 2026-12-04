__d(
  "WAWebPendingEmailInviteMessages",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === "not_admin"
        ? s._(/*BTDS*/ "")
        : e === "unavailable"
          ? s._(/*BTDS*/ "")
          : e === "rate_limited"
            ? s._(/*BTDS*/ "")
            : e === "failed"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function u(e) {
      var t = e.notSentCount + e.invalidEmails.length;
      return t > 0
        ? s._(/*BTDS*/ "", [s._plural(t, "number")])
        : e.unconfirmedCount > 0
          ? s._(/*BTDS*/ "", [s._plural(e.unconfirmedCount, "number")])
          : e.sentCount > 0
            ? s._(/*BTDS*/ "", [s._plural(e.sentCount, "number")])
            : e.alreadyInvitedCount > 0
              ? s._(/*BTDS*/ "", [s._plural(e.alreadyInvitedCount, "number")])
              : null;
    }
    function c(e) {
      return e === "reminded"
        ? s._(/*BTDS*/ "")
        : e === "send_failed"
          ? s._(/*BTDS*/ "")
          : e === "limit_reached"
            ? s._(/*BTDS*/ "")
            : e === "not_allowed"
              ? s._(/*BTDS*/ "")
              : e === "not_found"
                ? s._(/*BTDS*/ "")
                : e === "rate_limited"
                  ? s._(/*BTDS*/ "")
                  : e === "not_admin"
                    ? s._(/*BTDS*/ "")
                    : e === "unavailable"
                      ? s._(/*BTDS*/ "")
                      : e === "failed"
                        ? s._(/*BTDS*/ "")
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                e,
                            );
                          })();
    }
    ((l.getEmailInviteRequestFailureMessage = e),
      (l.getEmailInvitesSentMessage = u),
      (l.getRemindOutcomeMessage = c));
  },
  226,
);
