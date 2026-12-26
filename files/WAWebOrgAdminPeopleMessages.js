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
    function c(e, t) {
      var n = m(e);
      return e.every(function (e) {
        var t = e.memberLID;
        return t == null;
      })
        ? n
        : s._(/*BTDS*/ "", [
            s._param("what happens to the people", n),
            s._param("what happens to their group chats", d(e, t)),
          ]);
    }
    function d(e, t) {
      var n, r;
      if (e.length > 1) return s._(/*BTDS*/ "");
      var o =
          (n =
            t == null
              ? void 0
              : t.get((r = e[0].memberLID) != null ? r : "")) != null
            ? n
            : [],
        a = o
          .map(function (e) {
            var t = e.subject;
            return t;
          })
          .filter(Boolean),
        i = a[0],
        l = a[1];
      return i == null
        ? s._(/*BTDS*/ "")
        : l == null
          ? s._(/*BTDS*/ "", [s._param("group name", i)])
          : s._(/*BTDS*/ "", [
              s._param("group name", i),
              s._param("second group name", l),
            ]);
    }
    function m(e) {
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
        ? _(e)
        : n
          ? e.length === 1
            ? p(e[0])
            : s._(/*BTDS*/ "")
          : t
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function p(e) {
      return o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function _(e) {
      var t = e.every(function (e) {
        return (
          e.memberLID != null ||
          !o("WAWebOrgAdminPeople").isOrgAdminPersonRemovalJoined(e) ||
          o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        );
      });
      return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function f(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function g(e) {
      return e === 1 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function C(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function b(e) {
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
    function v(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function S(e, t, n) {
      return e === "skipped"
        ? null
        : (e === "removed" || e === "removed_unreconciled") && n === ""
          ? R([e], t, !t)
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
    function R(e, t, n) {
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
          ? L(r, e.length)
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
    function L(e, t) {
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
    function E(e, t, n, r) {
      var o,
        a = n - r;
      if (r === 0) return k(e, t, a);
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
      var i = k(e, t, a),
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
    function k(e, t, n) {
      var o,
        a =
          n - ((o = t == null ? void 0 : t.alreadyMemberCount) != null ? o : 0);
      return (t == null ? void 0 : t.needsGroupAdmin) === !0
        ? { message: I(e, t.addedMemberCount, a), success: !1 }
        : t == null || (t.failedMemberCount > 0 && t.addedMemberCount === 0)
          ? {
              message: s._(/*BTDS*/ "", [
                s._plural(a),
                s._param("group name", e),
              ]),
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
            : { message: T(e, t, a), success: !0 };
    }
    function I(e, t, n) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [
            s._param("number of people added", t, [0]),
            s._plural(n, "number of people the admin wanted to add"),
            s._param("group name", e),
          ]);
    }
    function T(e, t, n) {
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
                  "number of people who need a private invite",
                ),
                s._param("group name", e),
              ])
            : s._(/*BTDS*/ "", [
                s._plural(t.addedMemberCount, "number of people added"),
                s._plural(
                  t.invitedMemberCount,
                  "number of people who need a private invite",
                ),
                s._param("group name", e),
              ]);
    }
    ((l.getOrgAdminTakeOffListLabel = e),
      (l.getOrgAdminRemovePeopleConfirmLabel = u),
      (l.getOrgAdminRemovePeopleDescription = c),
      (l.getOrgAdminPersonInviteSentMessage = f),
      (l.getOrgAdminInvalidInviteEmailsMessage = g),
      (l.getOrgAdminPersonInviteFailedMessage = h),
      (l.getOrgAdminPersonInvitedMeanwhileMessage = y),
      (l.getOrgAdminInvitesSentMessage = C),
      (l.getOrgAdminInvitesResentMessage = b),
      (l.getOrgAdminRemindersSentMessage = v),
      (l.getOrgAdminRemovedPersonMessage = S),
      (l.getOrgAdminRemovedPeopleMessage = R),
      (l.getOrgAdminRemovedMembersMessage = L),
      (l.getOrgAdminAddPeopleToGroupMessage = E),
      (l.getOrgAdminAddMembersToGroupMessage = k));
  },
  226,
);
