__d(
  "WAWebOrgAdminAddPeopleToGroupAction",
  [
    "WAWebOrgAdminAddMembersToGroupAction",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupChatAction",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminGroupViewerAccess",
    "WAWebOrgManagedGroupEmailInvites",
    "WAWebOrgManagedGroupsRepository",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        addedMemberCount: 0,
        alreadyMemberCount: 0,
        failedMemberCount: 0,
        invitedMemberCount: 0,
        runParticipantFollowUp: null,
      },
      s = { notAdded: 0, notEmailed: 0 };
    async function u(e, t, n) {
      var r,
        a = t.gid,
        i =
          (r = o("WAWebOrgManagedGroupsRepository")
            .getOrgManagedGroupsRepositorySnapshot()
            .listStateByOrgID.get(e)) == null
            ? void 0
            : r.groups.find(function (e) {
                return e.gid === a;
              });
      return i == null
        ? { emailedRosterEntryIDs: [], result: null }
        : c(e, i, n);
    }
    async function c(t, n, r) {
      var a,
        i,
        l,
        s = new Set(
          (a = n.participants) == null
            ? void 0
            : a.map(function (e) {
                return e.lid;
              }),
        ),
        u = function (t) {
          var e = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            t,
          );
          return e != null && s.has(e);
        },
        c = function (t) {
          return (
            o(
              "WAWebOrgAdminGroupParticipantsAction",
            ).canAddOrgGroupCandidateDirectly(t) || u(t)
          );
        },
        m = r.filter(u).length,
        p = r.filter(c),
        _ = r
          .filter(function (e) {
            return !c(e);
          })
          .flatMap(
            o("WAWebOrgManagedGroupEmailInvites").getEmailInviteRosterEntryIDs,
          ),
        f = await o(
          "WAWebOrgAdminAddMembersToGroupAction",
        ).addOrgAdminMembersToGroup(t, n, p),
        g = new Set(
          await o("WAWebOrgManagedGroupEmailInvites").sendEmailInvites(
            t,
            n.gid,
            _,
          ),
        );
      o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
        t,
        n.gid,
        r,
        g,
      );
      var h =
          (i = f == null ? void 0 : f.failedMemberCount) != null
            ? i
            : p.length - m,
        y = await d(t, n.gid, { notAdded: h, notEmailed: g.size });
      y.notEmailed > 0 &&
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          new Set(),
        );
      var C = _.filter(function (e) {
          return !g.has(e);
        }),
        b = r.length - p.length - C.length,
        v = h + b,
        S =
          v > 0 &&
          y.notAdded + y.notEmailed === v &&
          ((l = f == null ? void 0 : f.invitedMemberCount) != null ? l : 0) ===
            0;
      return {
        emailedRosterEntryIDs: C,
        result:
          f == null && !S
            ? null
            : babelHelpers.extends({}, e, { alreadyMemberCount: m }, f, {
                failedMemberCount: v,
                needsGroupAdmin: S,
              }),
      };
    }
    async function d(e, t, n) {
      var r, a;
      if (n.notAdded + n.notEmailed === 0) return s;
      await o("WAWebOrgManagedGroupsRepository").refreshOrgManagedGroup(e, t);
      var i =
          (r = o("WAWebOrgManagedGroupsRepository")
            .getOrgManagedGroupsRepositorySnapshot()
            .detailStateByOrgID.get(e)) == null
            ? void 0
            : r.get(t),
        l = (i == null ? void 0 : i.status) === "ready" ? i.group : null;
      if (
        l == null ||
        !o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(l)
      )
        return s;
      var u =
          (a = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : a.user,
        c = o("WAWebOrgAdminGroupChatAction").getOrgAdminGroupChat(t);
      return {
        notAdded: o(
          "WAWebOrgAdminGroupViewerAccess",
        ).canAddOrgAdminGroupMembers(l, u, c)
          ? 0
          : n.notAdded,
        notEmailed: o(
          "WAWebOrgAdminGroupViewerAccess",
        ).canManageOrgAdminGroupMembers(l, u, c)
          ? 0
          : n.notEmailed,
      };
    }
    l.addPeopleToGroup = u;
  },
  98,
);
