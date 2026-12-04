__d(
  "WAWebPendingEmailInviteRemindActions",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebEmailInviteRequestErrors",
    "WAWebMexGroupEmailInvitesJob",
    "WAWebPendingEmailInviteListConfirmation",
    "WAWebPendingEmailInvitesActions",
    "WAWebPendingEmailInvitesStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n, r) {
      var a = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t);
      if (
        a.listState === "forbidden" ||
        a.remindingInviteIds.has(n) ||
        a.remindUnavailableInviteIds.has(n) ||
        a.removedInviteIds.has(n) ||
        a.unconfirmedRemindInviteIds.has(n)
      )
        return null;
      var i = a.accessGeneration,
        l = function () {
          return (
            o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
              .accessGeneration === i
          );
        };
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        t,
        function (e) {
          return babelHelpers.extends({}, e, {
            remindingInviteIds: m(e.remindingInviteIds, n),
          });
        },
      );
      var s, c;
      try {
        var d = await o(
          "WAWebMexGroupEmailInvitesJob",
        ).mexRemindGroupEmailInvite(t, n);
        if (!l()) return null;
        ((c = d.invite),
          (s =
            d.code === "OK"
              ? "reminded"
              : d.code === "NOT_ALLOWED"
                ? "not_allowed"
                : d.code === "NOT_FOUND"
                  ? "not_found"
                  : d.code === "REMIND_LIMIT_REACHED"
                    ? "limit_reached"
                    : d.code === "SEND_FAILED"
                      ? "send_failed"
                      : d.code === "UNKNOWN"
                        ? "failed"
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                d.code,
                            );
                          })()));
      } catch (n) {
        if (!l()) return null;
        if (
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[email-invites] remind failed: ",
                  "",
                ])),
              o("WAWebEmailInviteRequestErrors").getEmailInviteStatusForLog(n),
            )
            .sendLogs("group-email-invites-remind-failed"),
          (s = o("WAWebEmailInviteRequestErrors").getEmailInviteRequestFailure(
            n,
          )),
          o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(n))
        )
          return (
            o("WAWebPendingEmailInvitesActions").revokePendingEmailInviteAccess(
              t,
              s === "not_admin" ? "not_admin" : "unavailable",
            ),
            s
          );
      }
      var p = s === "reminded" || s === "send_failed" ? c : null;
      return (
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          t,
          function (e) {
            return u(e, n, s, p);
          },
        ),
        o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
          .listState !== "forbidden" &&
          o("WAWebPendingEmailInvitesActions").loadPendingEmailInvites(t, r),
        s
      );
    }
    function u(e, t, n, r) {
      var o = new Set(e.remindingInviteIds);
      return (
        o.delete(t),
        e.listState === "forbidden"
          ? babelHelpers.extends({}, e, { remindingInviteIds: o })
          : babelHelpers.extends({}, c(e, t, n, r), {
              remindingInviteIds: o,
              remindUnavailableInviteIds:
                n === "limit_reached"
                  ? m(e.remindUnavailableInviteIds, t)
                  : e.remindUnavailableInviteIds,
              unconfirmedRemindInviteIds: d(n, r)
                ? m(e.unconfirmedRemindInviteIds, t)
                : e.unconfirmedRemindInviteIds,
            })
      );
    }
    function c(e, t, n, r) {
      return n === "not_found"
        ? babelHelpers.extends({}, e, {
            invites: e.invites.filter(function (e) {
              return e.inviteId !== t;
            }),
            invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
            removedInviteIds: m(e.removedInviteIds, t),
          })
        : r == null
          ? e
          : babelHelpers.extends({}, e, {
              invites: e.invites.map(function (e) {
                return e.inviteId === t
                  ? o(
                      "WAWebPendingEmailInviteListConfirmation",
                    ).preserveReminderCount(r, e)
                  : e;
              }),
              invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
            });
    }
    function d(e, t) {
      return (
        e === "failed" ||
        ((e === "reminded" || e === "send_failed") &&
          (t == null ? void 0 : t.remindersCount) == null)
      );
    }
    function m(e, t) {
      var n = new Set(e);
      return (n.add(t), n);
    }
    l.remindGroupEmailInvite = s;
  },
  98,
);
