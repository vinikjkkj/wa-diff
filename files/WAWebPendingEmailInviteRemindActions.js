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
    async function s(t, n, r, a) {
      a === void 0 && (a = !0);
      var i = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t);
      if (
        i.listState === "forbidden" ||
        i.remindingInviteIds.has(n) ||
        i.remindUnavailableInviteIds.has(n) ||
        i.removedInviteIds.has(n) ||
        i.unconfirmedRemindInviteIds.has(n)
      )
        return null;
      var l = i.accessGeneration,
        s = function () {
          return (
            o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
              .accessGeneration === l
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
      var c, d;
      try {
        var p = await o(
          "WAWebMexGroupEmailInvitesJob",
        ).mexRemindGroupEmailInvite(t, n);
        if (!s()) return null;
        ((d = p.invite),
          (c =
            p.code === "OK"
              ? "reminded"
              : p.code === "NOT_ALLOWED"
                ? "not_allowed"
                : p.code === "NOT_FOUND"
                  ? "not_found"
                  : p.code === "REMIND_LIMIT_REACHED"
                    ? "limit_reached"
                    : p.code === "SEND_FAILED"
                      ? "send_failed"
                      : p.code === "UNKNOWN"
                        ? "failed"
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                p.code,
                            );
                          })()));
      } catch (n) {
        if (!s()) return null;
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
          (c = o("WAWebEmailInviteRequestErrors").getEmailInviteRequestFailure(
            n,
          )),
          o("WAWebEmailInviteRequestErrors").isEmailInviteAccessDenied(n))
        )
          return (
            o("WAWebPendingEmailInvitesActions").revokePendingEmailInviteAccess(
              t,
              c === "not_admin" ? "not_admin" : "unavailable",
            ),
            c
          );
      }
      var _ = c === "reminded" || c === "send_failed" ? d : null;
      return (
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          t,
          function (e) {
            return u(e, n, c, _);
          },
        ),
        a
          ? o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
              .listState !== "forbidden" &&
            o("WAWebPendingEmailInvitesActions").loadPendingEmailInvites(t, r)
          : o(
              "WAWebPendingEmailInvitesActions",
            ).supersedePendingEmailInviteLoads(t),
        c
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
