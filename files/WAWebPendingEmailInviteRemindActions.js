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
      var i = o(
        "WAWebPendingEmailInvitesStore",
      ).capturePendingEmailInvitesAccess(t);
      if (
        i == null ||
        !u(
          t,
          o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t),
          n,
        )
      )
        return null;
      var l = function () {
        return o(
          "WAWebPendingEmailInvitesStore",
        ).isPendingEmailInvitesAccessCurrent(t, i);
      };
      o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
        t,
        function (e) {
          return babelHelpers.extends({}, e, {
            remindingInviteIds: p(e.remindingInviteIds, n),
          });
        },
      );
      var s, d;
      try {
        var m = await o(
          "WAWebMexGroupEmailInvitesJob",
        ).mexRemindGroupEmailInvite(t, n);
        if (!l()) return null;
        ((d = m.invite),
          (s =
            m.code === "OK"
              ? "reminded"
              : m.code === "NOT_ALLOWED"
                ? "not_allowed"
                : m.code === "NOT_FOUND"
                  ? "not_found"
                  : m.code === "REMIND_LIMIT_REACHED"
                    ? "limit_reached"
                    : m.code === "SEND_FAILED"
                      ? "send_failed"
                      : m.code === "UNKNOWN"
                        ? "failed"
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                m.code,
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
      var _ = s === "reminded" || s === "send_failed" ? d : null;
      return (
        o("WAWebPendingEmailInvitesStore").updatePendingEmailInvitesState(
          t,
          function (e) {
            return c(e, n, s, _);
          },
        ),
        a
          ? o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(t)
              .listState !== "forbidden" &&
            o("WAWebPendingEmailInvitesActions").loadPendingEmailInvites(t, r)
          : o(
              "WAWebPendingEmailInvitesActions",
            ).supersedePendingEmailInviteLoads(t),
        s
      );
    }
    function u(e, t, n) {
      return (
        !o("WAWebPendingEmailInvitesStore").isPendingEmailInvitesReauthRequired(
          e,
        ) &&
        t.listState !== "forbidden" &&
        !t.remindingInviteIds.has(n) &&
        !t.remindUnavailableInviteIds.has(n) &&
        !t.removedInviteIds.has(n) &&
        !t.unconfirmedRemindInviteIds.has(n)
      );
    }
    function c(e, t, n, r) {
      var o = new Set(e.remindingInviteIds);
      return (
        o.delete(t),
        e.listState === "forbidden"
          ? babelHelpers.extends({}, e, { remindingInviteIds: o })
          : babelHelpers.extends({}, d(e, t, n, r), {
              remindingInviteIds: o,
              remindUnavailableInviteIds:
                n === "limit_reached"
                  ? p(e.remindUnavailableInviteIds, t)
                  : e.remindUnavailableInviteIds,
              unconfirmedRemindInviteIds: m(n, r)
                ? p(e.unconfirmedRemindInviteIds, t)
                : e.unconfirmedRemindInviteIds,
            })
      );
    }
    function d(e, t, n, r) {
      return n === "not_found"
        ? babelHelpers.extends({}, e, {
            invites: e.invites.filter(function (e) {
              return e.inviteId !== t;
            }),
            invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
            removedInviteIds: p(e.removedInviteIds, t),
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
    function m(e, t) {
      return (
        e === "failed" ||
        ((e === "reminded" || e === "send_failed") &&
          (t == null ? void 0 : t.remindersCount) == null)
      );
    }
    function p(e, t) {
      var n = new Set(e);
      return (n.add(t), n);
    }
    l.remindGroupEmailInvite = s;
  },
  98,
);
