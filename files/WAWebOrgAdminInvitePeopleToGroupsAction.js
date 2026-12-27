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
        n = e.isSelectedOrganization,
        r = e.orgID,
        a = e.people,
        i = await o("WAConcurrentIterate").concurrentIterate(
          t.length,
          async function (e) {
            var n = t[e],
              i = await o(
                "WAWebOrgAdminAddPeopleToGroupAction",
              ).addPeopleToGroup(r, n, a),
              l = i.emailedRosterEntryIDs,
              u = i.result;
            return {
              addResult: u,
              emailedRosterEntryIDs: l,
              group: n,
              reachedPeople: s(
                a,
                new Set(u == null ? void 0 : u.addedLIDs),
                new Set(l),
              ),
            };
          },
          1,
        );
      return (
        u(
          i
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
            return n(r);
          },
        ),
        i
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
