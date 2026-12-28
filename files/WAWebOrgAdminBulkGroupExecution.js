__d(
  "WAWebOrgAdminBulkGroupExecution",
  ["WALogger", "WAWebBoolFunc", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return {
        addedMemberCount: 0,
        completedGroupCount: 0,
        createdGroupCount: 0,
        emailInviteSentCount: 0,
        failedGroupCount: 0,
        failedMemberCount: 0,
        groupResults: [],
        invitedMemberCount: 0,
        totalGroupCount: e,
      };
    }
    function c(e, t) {
      return babelHelpers.extends({}, e, {
        groupResults: e.groupResults.map(function (e) {
          var n,
            r = e.invitesNotSent;
          if (r == null) return e;
          var o = new Set(
            (n = t.get(r.group.gid)) == null
              ? void 0
              : n.map(function (e) {
                  var t = e.key;
                  return t;
                }),
          );
          return babelHelpers.extends({}, e, {
            emailInviteNotSentCount: r.people.filter(function (e) {
              var t = e.key;
              return o.has(t);
            }).length,
          });
        }),
      });
    }
    async function d(e, t, n, r) {
      r === void 0 && (r = o("WAWebBoolFunc").returnFalse);
      var a = [];
      return (await p(e, 0, t, a, n, r), C(a, e.length));
    }
    function m(e) {
      var t = e.groupResults.filter(function (e) {
        var t = e.status;
        return t !== "not_attempted";
      });
      return C(t, t.length);
    }
    async function p(e, t, n, r, o, a) {
      var i = e[t];
      if (i != null) {
        var l = await f(i, n);
        if ((r.push(l), l.status === "association_failed" || a())) {
          (r.push.apply(
            r,
            e.slice(t + 1).map(function (e) {
              return y(e, "not_attempted");
            }),
          ),
            _(o, C(r, e.length)));
          return;
        }
        (_(o, C(r, e.length)), await p(e, t + 1, n, r, o, a));
      }
    }
    function _(t, n) {
      try {
        t(n);
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Org admin bulk group progress callback failed unexpectedly",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("org-admin-bulk-create-progress-failed");
      }
    }
    async function f(e, t) {
      var n;
      try {
        n = await t({
          emailInvitees: e.emailInvitees,
          full: null,
          members: e.members,
          subject: e.name,
          thumb: null,
        });
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Org admin bulk group creation failed unexpectedly",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-bulk-create-group-failed"),
          y(e, "unexpected_failure")
        );
      }
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.status === "association_failed" &&
          "gid" in t
        ) {
          var r = t.gid;
          return h(e, r);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.status === "create_failed"
        )
          return y(e, "create_failed");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.status === "in_progress"
        )
          return y(e, "operation_busy");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.status === "success" &&
          "addedMemberCount" in t &&
          "emailInviteNotSentMembers" in t &&
          "emailInviteSentCount" in t &&
          "failedMemberCount" in t &&
          "group" in t &&
          "invitedMemberCount" in t &&
          "runParticipantFollowUp" in t
        ) {
          var o,
            a = t.addedMemberCount,
            i = t.emailInviteNotSentMembers,
            l = t.emailInviteSentCount,
            s = t.failedMemberCount,
            u = t.group,
            c = t.invitedMemberCount,
            d = t.runParticipantFollowUp;
          return g({
            addedMemberCount: a,
            emailInviteNotSentCount: i.length,
            emailInviteSentCount: l,
            emailInviteUnconfirmedCount:
              (o = n.emailInviteUnconfirmedCount) != null ? o : 0,
            failedMemberCount: s,
            group: e,
            invitedMemberCount: c,
            invitesNotSent: { group: u, people: i },
            privateInvites: n.privateInvites,
            runParticipantFollowUp: d,
          });
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(n);
    }
    function g(e) {
      var t = e.addedMemberCount,
        n = e.emailInviteNotSentCount,
        r = e.emailInviteSentCount,
        o = e.emailInviteUnconfirmedCount,
        a = e.failedMemberCount,
        i = e.group,
        l = e.invitedMemberCount,
        s = e.invitesNotSent,
        u = e.privateInvites,
        c = e.runParticipantFollowUp;
      return {
        addedMemberCount: t,
        emailInviteNotSentCount: n,
        emailInviteSentCount: r,
        emailInviteUnconfirmedCount: o,
        failedMemberCount: a,
        invitedMemberCount: l,
        invitesNotSent: s,
        key: i.key,
        name: i.name,
        privateInvites: u,
        runParticipantFollowUp: c,
        status: "success",
      };
    }
    function h(e, t) {
      return {
        addedMemberCount: 0,
        emailInviteNotSentCount: 0,
        emailInviteSentCount: 0,
        failedMemberCount: e.members.length,
        gid: t,
        invitedMemberCount: 0,
        key: e.key,
        name: e.name,
        runParticipantFollowUp: null,
        status: "association_failed",
      };
    }
    function y(e, t) {
      return {
        addedMemberCount: 0,
        emailInviteNotSentCount: 0,
        emailInviteSentCount: 0,
        failedMemberCount: e.members.length,
        invitedMemberCount: 0,
        key: e.key,
        name: e.name,
        runParticipantFollowUp: null,
        status: t,
      };
    }
    function C(e, t) {
      return e.reduce(function (e, n) {
        return {
          addedMemberCount: e.addedMemberCount + n.addedMemberCount,
          completedGroupCount:
            e.completedGroupCount + (n.status === "not_attempted" ? 0 : 1),
          createdGroupCount:
            e.createdGroupCount +
            (n.status === "success" || n.status === "association_failed"
              ? 1
              : 0),
          emailInviteSentCount: e.emailInviteSentCount + n.emailInviteSentCount,
          failedGroupCount:
            e.failedGroupCount + (n.status === "success" ? 0 : 1),
          failedMemberCount: e.failedMemberCount + n.failedMemberCount,
          groupResults: [].concat(e.groupResults, [n]),
          invitedMemberCount: e.invitedMemberCount + n.invitedMemberCount,
          totalGroupCount: t,
        };
      }, u(t));
    }
    ((l.buildEmptyOrgAdminBulkGroupExecutionProgress = u),
      (l.withCurrentInvitesNotSent = c),
      (l.executeOrgAdminBulkGroupPlan = d),
      (l.withoutGroupsNotAttempted = m));
  },
  98,
);
