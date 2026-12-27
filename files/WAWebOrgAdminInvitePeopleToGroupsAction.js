__d(
  "WAWebOrgAdminInvitePeopleToGroupsAction",
  [
    "WAConcurrentIterate",
    "WAWebOrgAdminAddPeopleToGroupAction",
    "WAWebOrgAdminGroupCandidate",
    "WAWebPowerAdminHubSendNeededGroupInvitesAction",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.groups,
        n = e.isAlreadyEmailed,
        r = e.isSelectedOrganization,
        a = e.orgID,
        i = e.people,
        l = await o("WAConcurrentIterate").concurrentIterate(
          t.length,
          async function (e) {
            var r = t[e],
              l = await o(
                "WAWebOrgAdminAddPeopleToGroupAction",
              ).addPeopleToGroup(a, r, i, function (e) {
                return n(r.gid, e);
              }),
              u = l.emailedRosterEntryIDs,
              c = l.result;
            return {
              addResult: c,
              emailedRosterEntryIDs: u,
              group: r,
              reachedPeople: s(
                i,
                new Set(c == null ? void 0 : c.addedLIDs),
                new Set(u),
              ),
            };
          },
          1,
        );
      return (
        u(
          l
            .flatMap(function (e) {
              var t,
                n = e.addResult;
              return (t = n == null ? void 0 : n.runParticipantFollowUp) != null
                ? t
                : [];
            })
            .map(function (e) {
              return {
                ask: e,
                canAsk: function () {
                  return !0;
                },
              };
            }),
          function () {
            return r(a);
          },
        ),
        l
      );
    }
    function s(e, t, n) {
      return e.filter(function (e) {
        var r = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            e,
          ),
          a = o(
            "WAWebOrgAdminGroupCandidate",
          ).getOrgAdminGroupCandidateEmailInviteID(e);
        return (r != null && t.has(r)) || (a != null && n.has(a));
      });
    }
    function u(e, t) {
      var n = e.findIndex(function (e) {
        var t = e.canAsk;
        return t();
      });
      if (!(n < 0 || !t())) {
        e[n].ask();
        var r = o(
          "WAWebPowerAdminHubSendNeededGroupInvitesAction",
        ).attachModalCloseAdvance(
          function () {
            (r(), u(e.slice(n + 1), t));
          },
          function () {
            return r();
          },
        );
      }
    }
    ((l.invitePeopleToOrgAdminGroups = e), (l.askToInvitePrivately = u));
  },
  98,
);
