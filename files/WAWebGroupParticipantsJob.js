__d(
  "WAWebGroupParticipantsJob",
  [
    "WAJobOrchestratorTypes",
    "WAWebGroupsParticipantsApi",
    "WAWebOrchestratorNonPersistedJob",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "updateParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").updateParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(e);
    }
    function s(e) {
      var t = e.group,
        n = e.isOffline,
        r = e.participants,
        a = e.reason,
        i = { group: t, participants: r, isOffline: n, reason: a };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "addParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").addParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(i);
    }
    function u(e, t, n, r, a, i, l) {
      var s = {
        group: e,
        participants: t,
        timestamp: n,
        author: r,
        reason: a,
        groupMetadata: i,
        isOffline: l,
      };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "removeParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").removeParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(s);
    }
    function c(e) {
      var t = e.group,
        n = e.groupMetadata,
        r = e.isOffline,
        a = e.participants,
        i = { group: t, participants: a, groupMetadata: n, isOffline: r };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "demoteParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").demoteParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(i);
    }
    function d(e, t, n, r) {
      var a = { group: e, participants: t, groupMetadata: n, isOffline: r };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "promoteParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").promoteParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(a);
    }
    function m(e, t) {
      var n = { group: e, newSuperAdmin: t };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "setGroupSuperAdmin",
          function (e) {
            return o("WAWebGroupsParticipantsApi").setGroupSuperAdmin(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(n);
    }
    function p(e, t, n) {
      var r = { group: e, participants: t, isOffline: n };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "promoteCommunityParticipants",
          function (e) {
            return o(
              "WAWebGroupsParticipantsApi",
            ).promoteCommmunityParticipants(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(r);
    }
    function _(e) {
      var t = e.group,
        n = e.isOffline,
        r = e.participants,
        a = { group: t, participants: r, isOffline: n };
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "demoteCommunityParticipants",
          function (e) {
            return o("WAWebGroupsParticipantsApi").demoteCommmunityParticipants(
              e,
            );
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted(a);
    }
    ((l.updateParticipantsJob = e),
      (l.addParticipantsJob = s),
      (l.removeParticipantsJob = u),
      (l.demoteParticipantsJob = c),
      (l.promoteParticipantsJob = d),
      (l.setGroupSuperAdminJob = m),
      (l.promoteCommunityParticipantsJob = p),
      (l.demoteCommunityParticipantsJob = _));
  },
  98,
);
