__d(
  "WAWebOrgAdminAddPeopleToGroupAction",
  [
    "WAWebOrgAdminAddMembersToGroupAction",
    "WAWebOrgAdminGroupChatAction",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupMembership",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminGroupStatus",
    "WAWebOrgAdminGroupViewerAccess",
    "WAWebOrgCollection",
    "WAWebOrgFetchDirectoryAction",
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
        unconfirmedEmailCount: 0,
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
        : d(e, l, n, r);
    }
    function c(e, t) {
      return (
        o(
          "WAWebOrgAdminGroupParticipantsAction",
        ).canAddOrgAdminRosterEntryDirectly(t) && !m(e, t.memberLID)
      );
    }
    async function d(t, n, r, a) {
      var i,
        l,
        s,
        u = function (t) {
          return o("WAWebOrgAdminGroupMembership").isCandidateInOrgAdminGroup(
            n,
            t,
          );
        },
        d = function (n) {
          return u(n) || n.source === "directory" || c(t, n.rosterEntry);
        },
        m = r.filter(u).length,
        f = r.filter(d),
        g = r
          .filter(function (e) {
            return !d(e);
          })
          .flatMap(
            o("WAWebOrgManagedGroupEmailInvites").getEmailInviteRosterEntryIDs,
          ),
        h = f.length - m,
        y = g.length;
      if (p(n, h, y)) {
        var C = r.length - m;
        return {
          emailedRosterEntryIDs: [],
          result: babelHelpers.extends({}, e, {
            alreadyMemberCount: m,
            failedMemberCount: C,
            needsGroupAdmin:
              o("WAWebOrgAdminGroupStatus").hasOrgAdminGroupRoom(n) &&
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
        L = S.sentIDs,
        E = S.unconfirmedIDs,
        k = new Set(R);
      (E.forEach(function (e) {
        return k.delete(e);
      }),
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          k,
        ));
      var I = new Set(
          r
            .filter(u)
            .flatMap(
              o("WAWebOrgManagedGroupEmailInvites")
                .getEmailInviteRosterEntryIDs,
            ),
        ),
        T = E.filter(function (e) {
          return I.has(e);
        }).length,
        D =
          (i = b == null ? void 0 : b.failedMemberCount) != null
            ? i
            : f.length - m,
        x = await _(t, n.gid, { notAdded: D, notEmailed: k.size });
      x.notEmailed > 0 &&
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          new Set(),
        );
      var $ = Array.from(v).concat(L),
        P = E.length - T,
        N = r.length - f.length - $.length - T,
        M = D + N,
        w =
          M > 0 &&
          x.notAdded + x.notEmailed === M &&
          ((l = b == null ? void 0 : b.invitedMemberCount) != null ? l : 0) ===
            0;
      return {
        emailedRosterEntryIDs: $,
        result:
          b == null && !w && P === 0
            ? null
            : babelHelpers.extends({}, e, b, {
                alreadyMemberCount:
                  ((s = b == null ? void 0 : b.alreadyMemberCount) != null
                    ? s
                    : m) + T,
                failedMemberCount: M,
                needsGroupAdmin: w,
                unconfirmedEmailCount: P,
              }),
      };
    }
    function m(e, t) {
      var n;
      return (
        t != null &&
        o("WAWebOrgFetchDirectoryAction").isOrgDirectoryLoaded(e) &&
        ((n = o("WAWebOrgCollection").OrgCollection.get(e)) == null
          ? void 0
          : n.members.get(t)) == null
      );
    }
    function p(e, t, n) {
      return t + n === 0 ||
        o("WAWebOrgAdminGroupViewerAccess").canInviteToOrgAdminGroup(e, t === 0)
        ? !1
        : t === 0 ||
            o("WAWebOrgAdminGroupStatus").hasOrgAdminGroupRoom(e) ||
            o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(e);
    }
    async function _(e, t, n) {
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
    ((l.addPeopleToGroup = u), (l.isOrgAdminRosterEntryAddedDirectly = c));
  },
  98,
);
