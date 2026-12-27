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
    function e(e) {
      var t = e.done,
        n = e.total,
        o = e.type,
        a = r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0);
      return o === "change"
        ? s._(/*BTDS*/ "", [
            s._plural(n, "number"),
            s._param("changed count", a),
          ])
        : o === "remove"
          ? s._(/*BTDS*/ "", [
              s._plural(n, "number"),
              s._param("removed count", a),
            ])
          : o === "take_off_list"
            ? s._(/*BTDS*/ "", [
                s._plural(n, "number"),
                s._param("removed count", a),
              ])
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    o,
                );
              })();
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c(e) {
      return o("WAWebOrgAdminPeople").keepsOrgAdminMembers(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function d(e, t, n) {
      var r = p(e);
      return e.every(function (e) {
        return (
          e.memberLID == null &&
          (!n || o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e))
        );
      })
        ? r
        : s._(/*BTDS*/ "", [
            s._param("what happens to the people", r),
            s._param("what happens to their group chats", m(e, t)),
          ]);
    }
    function m(e, t) {
      var n, r;
      if (e.length > 1) return s._(/*BTDS*/ "");
      var a =
          (n =
            t == null
              ? void 0
              : t.get(
                  (r = o("WAWebOrgAdminPeople").getRowMemberLID(e[0].row)) !=
                    null
                    ? r
                    : "",
                )) != null
            ? n
            : [],
        i = a
          .map(function (e) {
            var t = e.subject;
            return t;
          })
          .filter(Boolean),
        l = i[0],
        u = i[1];
      return l == null
        ? s._(/*BTDS*/ "")
        : u == null
          ? s._(/*BTDS*/ "", [s._param("group name", l)])
          : s._(/*BTDS*/ "", [
              s._param("group name", l),
              s._param("second group name", u),
            ]);
    }
    function p(e) {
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
        ? f(e)
        : n
          ? e.length === 1
            ? _(e[0])
            : s._(/*BTDS*/ "")
          : t
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function _(e) {
      return o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function f(e) {
      var t = e.every(function (e) {
        return (
          e.memberLID != null ||
          !o("WAWebOrgAdminPeople").isOrgAdminPersonRemovalJoined(e) ||
          o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        );
      });
      return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function g(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function h(e) {
      return e === 1 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function C(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function b(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function v(e) {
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
    function S(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function R(e, t, n) {
      return e === "skipped"
        ? null
        : (e === "removed" || e === "removed_unreconciled") && n === ""
          ? L([e], t, !t)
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
    function L(e, t, n) {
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
          ? E(r, e.length)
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
    function E(e, t) {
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
    function k(e, t, n, r) {
      var o,
        a = n - r;
      if (r === 0) return I(e, t, a);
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
      var i = I(e, t, a),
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
    function I(e, t, n) {
      var o,
        a =
          n - ((o = t == null ? void 0 : t.alreadyMemberCount) != null ? o : 0);
      return (t == null ? void 0 : t.needsGroupAdmin) === !0
        ? { message: T(e, t.addedMemberCount, a), success: !1 }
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
            : { message: D(e, t, a), success: !0 };
    }
    function T(e, t, n) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [
            s._param("number of people added", t, [0]),
            s._plural(n, "number of people the admin wanted to add"),
            s._param("group name", e),
          ]);
    }
    function D(e, t, n) {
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
    ((l.getOrgAdminSavingProgressLabel = e),
      (l.getOrgAdminTakeOffListLabel = u),
      (l.getOrgAdminRemovePeopleConfirmLabel = c),
      (l.getOrgAdminRemovePeopleDescription = d),
      (l.getOrgAdminPersonInviteSentMessage = g),
      (l.getOrgAdminInvalidInviteEmailsMessage = h),
      (l.getOrgAdminPersonInviteFailedMessage = y),
      (l.getOrgAdminPersonInvitedMeanwhileMessage = C),
      (l.getOrgAdminInvitesSentMessage = b),
      (l.getOrgAdminInvitesResentMessage = v),
      (l.getOrgAdminRemindersSentMessage = S),
      (l.getOrgAdminRemovedPersonMessage = R),
      (l.getOrgAdminRemovedPeopleMessage = L),
      (l.getOrgAdminRemovedMembersMessage = E),
      (l.getOrgAdminAddPeopleToGroupMessage = k),
      (l.getOrgAdminAddMembersToGroupMessage = I));
  },
  226,
);
