__d(
  "WAWebOrgAdminAddPeopleToGroupAction",
  [
    "WAWebOrgAdminAddMembersToGroupAction",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupChatAction",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminGroupStatus",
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
        p = r.filter(u).length,
        _ = r.filter(c),
        f = r
          .filter(function (e) {
            return !c(e);
          })
          .flatMap(
            o("WAWebOrgManagedGroupEmailInvites").getEmailInviteRosterEntryIDs,
          ),
        g = _.length - p,
        h = f.length;
      if (d(n, g, h)) {
        var y = r.length - p;
        return {
          emailedRosterEntryIDs: [],
          result: babelHelpers.extends({}, e, {
            alreadyMemberCount: p,
            failedMemberCount: y,
            needsGroupAdmin:
              !o("WAWebOrgAdminGroupStatus").isGroupAtMemberLimit(n) &&
              g + h === y,
          }),
        };
      }
      var C = await o(
          "WAWebOrgAdminAddMembersToGroupAction",
        ).addOrgAdminMembersToGroup(t, n, _),
        b = new Set(
          await o("WAWebOrgManagedGroupEmailInvites").sendEmailInvites(
            t,
            n.gid,
            f,
          ),
        );
      o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
        t,
        n.gid,
        r,
        b,
      );
      var v =
          (i = C == null ? void 0 : C.failedMemberCount) != null
            ? i
            : _.length - p,
        S = await m(t, n.gid, { notAdded: v, notEmailed: b.size });
      S.notEmailed > 0 &&
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          new Set(),
        );
      var R = f.filter(function (e) {
          return !b.has(e);
        }),
        L = r.length - _.length - R.length,
        E = v + L,
        k =
          E > 0 &&
          S.notAdded + S.notEmailed === E &&
          ((l = C == null ? void 0 : C.invitedMemberCount) != null ? l : 0) ===
            0;
      return {
        emailedRosterEntryIDs: R,
        result:
          C == null && !k
            ? null
            : babelHelpers.extends({}, e, { alreadyMemberCount: p }, C, {
                failedMemberCount: E,
                needsGroupAdmin: k,
              }),
      };
    }
    function d(e, t, n) {
      return t + n === 0 ||
        o("WAWebOrgAdminGroupViewerAccess").canInviteToOrgAdminGroup(e, t === 0)
        ? !1
        : t === 0 ||
            !o("WAWebOrgAdminGroupStatus").isGroupAtMemberLimit(e) ||
            o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(e);
    }
    async function m(e, t, n) {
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
