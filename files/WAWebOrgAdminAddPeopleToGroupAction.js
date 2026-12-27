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
    async function u(e, t, n, r) {
      var a,
        i = t.gid;
      r === void 0 &&
        (r = function () {
          return !1;
        });
      var l =
        (a = o("WAWebOrgManagedGroupsRepository")
          .getOrgManagedGroupsRepositorySnapshot()
          .listStateByOrgID.get(e)) == null
          ? void 0
          : a.groups.find(function (e) {
              return e.gid === i;
            });
      return l == null
        ? { emailedRosterEntryIDs: [], result: null }
        : c(e, l, n, r);
    }
    async function c(t, n, r, a) {
      var i,
        l,
        s,
        u = new Set(
          (i = n.participants) == null
            ? void 0
            : i.map(function (e) {
                return e.lid;
              }),
        ),
        c = function (t) {
          var e = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            t,
          );
          return e != null && u.has(e);
        },
        p = function (t) {
          return (
            o(
              "WAWebOrgAdminGroupParticipantsAction",
            ).canAddOrgGroupCandidateDirectly(t) || c(t)
          );
        },
        _ = r.filter(c).length,
        f = r.filter(p),
        g = r
          .filter(function (e) {
            return !p(e);
          })
          .flatMap(
            o("WAWebOrgManagedGroupEmailInvites").getEmailInviteRosterEntryIDs,
          ),
        h = f.length - _,
        y = g.length;
      if (d(n, h, y)) {
        var C = r.length - _;
        return {
          emailedRosterEntryIDs: [],
          result: babelHelpers.extends({}, e, {
            alreadyMemberCount: _,
            failedMemberCount: C,
            needsGroupAdmin:
              !o("WAWebOrgAdminGroupStatus").isGroupAtMemberLimit(n) &&
              h + y === C,
          }),
        };
      }
      var b = await o(
          "WAWebOrgAdminAddMembersToGroupAction",
        ).addOrgAdminMembersToGroup(t, n, f),
        v = new Set(g.filter(a)),
        S = await o("WAWebOrgManagedGroupEmailInvites").sendEmailInvites(
          t,
          n.gid,
          g.filter(function (e) {
            return !v.has(e);
          }),
        ),
        R = S.notSentIDs,
        L = S.sentIDs;
      o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
        t,
        n.gid,
        r,
        new Set(R),
      );
      var E =
          (l = b == null ? void 0 : b.failedMemberCount) != null
            ? l
            : f.length - _,
        k = await m(t, n.gid, { notAdded: E, notEmailed: R.length });
      k.notEmailed > 0 &&
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          new Set(),
        );
      var I = Array.from(v).concat(L),
        T = r.length - f.length - I.length,
        D = E + T,
        x =
          D > 0 &&
          k.notAdded + k.notEmailed === D &&
          ((s = b == null ? void 0 : b.invitedMemberCount) != null ? s : 0) ===
            0;
      return {
        emailedRosterEntryIDs: I,
        result:
          b == null && !x
            ? null
            : babelHelpers.extends({}, e, { alreadyMemberCount: _ }, b, {
                failedMemberCount: D,
                needsGroupAdmin: x,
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
