__d(
  "WAWebOrgAdminPeopleMessages",
  [
    "fbt",
    "WATimeUtils",
    "WAWebClock",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPeople",
    "intlNumUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u(e) {
      return o("WAWebOrgAdminPeople").keepsOrgAdminMembers(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function c(e) {
      if (
        e.every(function (e) {
          return e.rosterEntryIDs.length === 0;
        })
      )
        return s._(/*BTDS*/ "");
      var t = e.some(function (e) {
          return e.memberLID != null;
        }),
        n = e.some(function (e) {
          return (
            e.memberLID == null &&
            o("WAWebOrgAdminPeople").isOrgAdminPersonRemovalJoined(e)
          );
        });
      return n && t
        ? s._(/*BTDS*/ "")
        : n
          ? e.length === 1
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
          : t
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function d(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function m(e) {
      return e === 1 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function p(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function _(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function f(e) {
      return s._(/*BTDS*/ "", [
        s._plural(e, "number"),
        s._plural(e),
        s._param(
          "expiry date",
          o("WAWebClock").Clock.monthDayStr(
            o("WATimeUtils").futureUnixTime(
              o("WAWebOrgAdminManagedRosterUtils").INVITE_LIFETIME_SECONDS,
            ),
          ),
        ),
      ]);
    }
    function g(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function h(e, t, n) {
      return e === "skipped"
        ? null
        : (e === "removed" || e === "removed_unreconciled") && n === ""
          ? y([e], t, !t)
          : e === "removed" && t
            ? {
                message: s._(/*BTDS*/ "", [s._param("member name", n)]),
                success: !0,
              }
            : e === "removed"
              ? {
                  message: s._(/*BTDS*/ "", [s._param("person name", n)]),
                  success: !0,
                }
              : e === "removed_unreconciled"
                ? {
                    message: s._(/*BTDS*/ "", [s._param("member name", n)]),
                    staysOnPage: !0,
                    success: !1,
                  }
                : e === "row_failed"
                  ? {
                      message: s._(/*BTDS*/ "", [s._param("person name", n)]),
                      success: !1,
                    }
                  : e === "failed" && t
                    ? { message: s._(/*BTDS*/ ""), success: !1 }
                    : e === "failed"
                      ? { message: s._(/*BTDS*/ ""), success: !1 }
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function y(e, t, n) {
      if (e.includes("row_failed"))
        return { message: s._(/*BTDS*/ ""), success: !1 };
      var r = e.filter(function (e) {
        return e === "removed" || e === "removed_unreconciled";
      }).length;
      return r === e.length && e.includes("removed_unreconciled")
        ? {
            message: n
              ? s._(/*BTDS*/ "", [s._plural(r, "number of people removed")])
              : s._(/*BTDS*/ "", [s._plural(r, "number of people removed")]),
            staysOnPage: !0,
            success: !1,
          }
        : r !== e.length || !n
          ? C(r, e.length)
          : t
            ? {
                message: s._(/*BTDS*/ "", [
                  s._plural(r, "number of people removed"),
                ]),
                success: !0,
              }
            : {
                message: s._(/*BTDS*/ "", [
                  s._plural(r, "number of people removed"),
                ]),
                success: !0,
              };
    }
    function C(e, t) {
      return e === t
        ? {
            message: s._(/*BTDS*/ "", [
              s._plural(e, "number of people removed"),
            ]),
            success: !0,
          }
        : {
            message:
              e === 0
                ? s._(/*BTDS*/ "")
                : s._(/*BTDS*/ "", [
                    s._plural(t, "number of people ticked"),
                    s._param(
                      "number of people removed",
                      r("intlNumUtils").formatNumberWithThousandDelimiters(
                        e,
                        0,
                      ),
                    ),
                  ]),
            success: !1,
          };
    }
    function b(e, t, n, r) {
      var o,
        a = n - r;
      if (r === 0) return v(e, t, a);
      if (
        a === ((o = t == null ? void 0 : t.alreadyMemberCount) != null ? o : 0)
      )
        return {
          message: s._(/*BTDS*/ "", [
            s._plural(r, "number of invites sent"),
            s._param("group name", e),
          ]),
          success: !0,
        };
      if (t != null && t.failedMemberCount === 0 && t.invitedMemberCount === 0)
        return {
          message: s._(/*BTDS*/ "", [
            s._plural(t.addedMemberCount, "number of people added"),
            s._plural(r, "number of invites sent"),
            s._param("group name", e),
          ]),
          success: !0,
        };
      var i = v(e, t, a),
        l = i.message,
        u = i.success;
      return {
        message: s._(/*BTDS*/ "", [
          s._plural(r, "number of invites sent"),
          s._param("what happened to the other ticked people", l),
        ]),
        success: u,
      };
    }
    function v(e, t, n) {
      var o,
        a =
          n - ((o = t == null ? void 0 : t.alreadyMemberCount) != null ? o : 0);
      return (t == null ? void 0 : t.needsGroupAdmin) === !0
        ? { message: S(e, t.addedMemberCount, a), success: !1 }
        : t == null || (t.failedMemberCount > 0 && t.addedMemberCount === 0)
          ? {
              message: s._(/*BTDS*/ "", [s._param("group name", e)]),
              success: !1,
            }
          : t.failedMemberCount > 0
            ? {
                message: s._(/*BTDS*/ "", [
                  s._plural(a, "number of people ticked"),
                  s._param(
                    "number of people added",
                    r("intlNumUtils").formatNumberWithThousandDelimiters(
                      t.addedMemberCount,
                      0,
                    ),
                  ),
                  s._param("group name", e),
                ]),
                success: !1,
              }
            : { message: R(e, t, a), success: !0 };
    }
    function S(e, t, n) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [
            s._param("number of people added", t, [0]),
            s._plural(n, "number of people the admin wanted to add"),
            s._param("group name", e),
          ]);
    }
    function R(e, t, n) {
      return n === 0
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : t.invitedMemberCount === 0
          ? s._(/*BTDS*/ "", [
              s._plural(n, "number of people added"),
              s._param("group name", e),
            ])
          : t.addedMemberCount === 0
            ? s._(/*BTDS*/ "", [
                s._plural(
                  t.invitedMemberCount,
                  "number of people who need an add request",
                ),
                s._param("group name", e),
              ])
            : s._(/*BTDS*/ "", [
                s._plural(t.addedMemberCount, "number of people added"),
                s._plural(
                  t.invitedMemberCount,
                  "number of people who need an add request",
                ),
                s._param("group name", e),
              ]);
    }
    ((l.getOrgAdminTakeOffListLabel = e),
      (l.getOrgAdminRemovePeopleConfirmLabel = u),
      (l.getOrgAdminRemovePeopleDescription = c),
      (l.getOrgAdminPersonInviteSentMessage = d),
      (l.getOrgAdminInvalidInviteEmailsMessage = m),
      (l.getOrgAdminPersonInviteFailedMessage = p),
      (l.getOrgAdminInvitesSentMessage = _),
      (l.getOrgAdminInvitesResentMessage = f),
      (l.getOrgAdminRemindersSentMessage = g),
      (l.getOrgAdminRemovedPersonMessage = h),
      (l.getOrgAdminRemovedPeopleMessage = y),
      (l.getOrgAdminRemovedMembersMessage = C),
      (l.getOrgAdminAddPeopleToGroupMessage = b),
      (l.getOrgAdminAddMembersToGroupMessage = v));
  },
  226,
);
