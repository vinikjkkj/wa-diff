__d(
  "WAWebOrgAdminPeopleMessages",
  [
    "fbt",
    "WATimeUtils",
    "WAWebClock",
    "WAWebOrgAdminIsolatedText",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminPersonName",
    "intlNumUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = { hiddenCount: 0, notRemovableLIDs: [] };
    function d() {
      return s._(/*BTDS*/ "");
    }
    function m(e) {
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
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      return o("WAWebOrgAdminPeople").keepsOrgAdminMembers(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function f(e, t, n, r) {
      return (
        r === void 0 && (r = c),
        g(r, o("WAWebOrgAdminPeople").keepsOrgAdminMembers(e)).reduce(
          function (e, t) {
            return e == null
              ? t
              : s._(/*BTDS*/ "", [
                  s._param("what removing them does", e),
                  s._param("who stays", t),
                ]);
          },
          v(e, t, n),
        )
      );
    }
    function g(e, t) {
      var n = e.hiddenCount,
        r = e.notRemovableLIDs,
        a = n === 0 ? [] : [b(t, n)],
        i = r.length;
      return i === 0
        ? a
        : i === 1 && o("WAWebOrgAdminPersonName").isOrgAdminViewer(r[0])
          ? [h(t)].concat(a)
          : [n === 0 ? y(t, i) : C(t, n, i)];
    }
    function h(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function y(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "number")])
        : s._(/*BTDS*/ "", [s._plural(t, "number")]);
    }
    function C(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("number of people who stay", t + n, [0]),
        s._enum(e ? "from_list" : "from_organization", {
          from_list: "taken off the list",
          from_organization: "removed",
        }),
        s._plural(t, "number of hidden people"),
        s._plural(n, "number of admins"),
      ]);
    }
    function b(e, t) {
      return e
        ? s._(/*BTDS*/ "", [s._plural(t, "number")])
        : s._(/*BTDS*/ "", [s._plural(t, "number")]);
    }
    function v(e, t, n) {
      var r = R(e);
      if (
        e.every(function (e) {
          return (
            e.memberLID == null &&
            (!n || o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e))
          );
        })
      )
        return r;
      var a = S(e, t);
      return r == null
        ? a
        : s._(/*BTDS*/ "", [
            s._param("what happens to the people", r),
            s._param("what happens to their group chats", a),
          ]);
    }
    function S(e, t) {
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
        c = i[1];
      return l == null
        ? s._(/*BTDS*/ "")
        : c == null
          ? s._(/*BTDS*/ "", [
              s._param("group name", u.jsx("bdi", { children: l })),
            ])
          : s._(/*BTDS*/ "", [
              s._param("group name", u.jsx("bdi", { children: l })),
              s._param("second group name", u.jsx("bdi", { children: c })),
            ]);
    }
    function R(e) {
      return e.some(function (e) {
        return o("WAWebOrgAdminPeople").keepsOrgAdminMembers([e]);
      })
        ? e.some(function (e) {
            return e.memberLID != null;
          })
          ? E(e)
          : e.length === 1
            ? L(e[0])
            : s._(/*BTDS*/ "")
        : null;
    }
    function L(e) {
      return o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function E(e) {
      var t = e.every(function (e) {
        return (
          e.memberLID != null ||
          !o("WAWebOrgAdminPeople").isOrgAdminPersonRemovalJoined(e) ||
          o("WAWebOrgAdminPeople").isOrgAdminViewerRemoval(e)
        );
      });
      return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function k(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("person name", e)])
        : s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function I(e, t) {
      return e === ""
        ? s._(/*BTDS*/ "")
        : t === ""
          ? s._(/*BTDS*/ "", [
              s._param(
                "member name",
                o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(e),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._param(
                "member name",
                o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(e),
              ),
              s._param(
                "organization name",
                o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(t),
              ),
            ]);
    }
    function T() {
      return s._(/*BTDS*/ "");
    }
    function D() {
      return s._(/*BTDS*/ "");
    }
    function x(e) {
      return e === 1 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function $(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function P(e) {
      return s._(/*BTDS*/ "", [s._param("person name", e)]);
    }
    function N(e, t) {
      return t
        ? e === 1
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : e === 1
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function M(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function w(e, t) {
      return (
        t === void 0 && (t = 0),
        t > 0
          ? s._(/*BTDS*/ "", [
              s._plural(e, "number of invites"),
              s._plural(t, "number of people left out"),
            ])
          : s._(/*BTDS*/ "", [
              s._plural(e, "number"),
              s._plural(e),
              s._param(
                "expiry date",
                o("WAWebClock").Clock.monthDayStr(
                  o("WATimeUtils").futureUnixTime(
                    o("WAWebOrgAdminManagedRosterUtils")
                      .INVITE_LIFETIME_SECONDS,
                  ),
                ),
              ),
            ])
      );
    }
    function A(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function F(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function O(e, t, n) {
      var r = o("WAWebOrgAdminIsolatedText").isolateOrgAdminText(n);
      return (e === "removed" ||
        e === "removed_unreconciled" ||
        e === "row_failed") &&
        n === ""
        ? B([e], !t, t)
        : e === "removed" && !t
          ? {
              message: s._(/*BTDS*/ "", [s._param("member name", r)]),
              success: !0,
            }
          : e === "removed"
            ? {
                message: s._(/*BTDS*/ "", [s._param("person name", r)]),
                success: !0,
              }
            : e === "removed_unreconciled"
              ? {
                  message: s._(/*BTDS*/ "", [s._param("member name", r)]),
                  staysOnPage: !0,
                  success: !1,
                }
              : e === "row_failed"
                ? {
                    message: s._(/*BTDS*/ "", [s._param("person name", r)]),
                    success: !1,
                  }
                : e === "joined"
                  ? { message: T(), success: !1 }
                  : (e === "failed" || e === "skipped") && !t
                    ? { message: s._(/*BTDS*/ ""), success: !1 }
                    : e === "failed" || e === "skipped"
                      ? { message: s._(/*BTDS*/ ""), success: !1 }
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e,
                          );
                        })();
    }
    function B(e, t, n) {
      if (e.includes("row_failed"))
        return { message: s._(/*BTDS*/ ""), success: !1 };
      var r = e.filter(function (e) {
        return e === "removed" || e === "removed_unreconciled";
      }).length;
      return r === 0 && e.includes("joined")
        ? { message: T(), success: !1 }
        : r === e.length && e.includes("removed_unreconciled")
          ? {
              message: n
                ? s._(/*BTDS*/ "", [s._plural(r, "number of people removed")])
                : s._(/*BTDS*/ "", [s._plural(r, "number of people removed")]),
              staysOnPage: !0,
              success: !1,
            }
          : r !== e.length || !n
            ? W(r, e.length)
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
    function W(e, t) {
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
    function q(e, t, n, r) {
      var o,
        a = n - r;
      if (r === 0) return U(e, t, a);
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
      var i = U(e, t, a),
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
    function U(e, t, n) {
      var o,
        a =
          n - ((o = t == null ? void 0 : t.alreadyMemberCount) != null ? o : 0);
      return (t == null ? void 0 : t.needsGroupAdmin) === !0
        ? { message: V(e, t.addedMemberCount, a), success: !1 }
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
            : { message: H(e, t, a), success: !0 };
    }
    function V(e, t, n) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [
            s._param("number of people added", t, [0]),
            s._plural(n, "number of people the admin wanted to add"),
            s._param("group name", e),
          ]);
    }
    function H(e, t, n) {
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
    ((l.getOrgAdminSelectEveryoneShownLabel = d),
      (l.getOrgAdminSavingProgressLabel = m),
      (l.getOrgAdminTakeOffListLabel = p),
      (l.getOrgAdminRemovePeopleConfirmLabel = _),
      (l.getOrgAdminRemovePeopleDescription = f),
      (l.getOrgAdminPersonInviteSentMessage = k),
      (l.getOrgAdminMadeAdminMessage = I),
      (l.getOrgAdminPeopleChangedMessage = T),
      (l.getOrgAdminInvitesStillSendingMessage = D),
      (l.getOrgAdminInvalidInviteEmailsMessage = x),
      (l.getOrgAdminPersonInviteFailedMessage = $),
      (l.getOrgAdminPersonInvitedMeanwhileMessage = P),
      (l.getOrgAdminInvitesUnconfirmedMessage = N),
      (l.getOrgAdminInvitesSentMessage = M),
      (l.getOrgAdminInvitesResentMessage = w),
      (l.getOrgAdminPeopleInvitedRecentlyMessage = A),
      (l.getOrgAdminRemindersSentMessage = F),
      (l.getOrgAdminRemovedPersonMessage = O),
      (l.getOrgAdminRemovedPeopleMessage = B),
      (l.getOrgAdminRemovedMembersMessage = W),
      (l.getOrgAdminAddPeopleToGroupMessage = q),
      (l.getOrgAdminAddMembersToGroupMessage = U));
  },
  226,
);
