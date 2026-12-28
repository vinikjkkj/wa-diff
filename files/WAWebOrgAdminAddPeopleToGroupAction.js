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
        : c(e, l, n, r);
    }
    async function c(t, n, r, a) {
      var i,
        l,
        s,
        u = function (t) {
          return o("WAWebOrgAdminGroupMembership").isCandidateInOrgAdminGroup(
            n,
            t,
          );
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
              o("WAWebOrgAdminGroupStatus").hasOrgAdminGroupRoom(n) &&
              g + h === y,
          }),
        };
      }
      var C = await o(
          "WAWebOrgAdminAddMembersToGroupAction",
        ).addOrgAdminMembersToGroup(t, n, _),
        b = new Set(f.filter(a)),
        v = await o("WAWebOrgManagedGroupEmailInvites").sendEmailInvites(
          t,
          n.gid,
          f.filter(function (e) {
            return !b.has(e);
          }),
        ),
        S = v.notSentIDs,
        R = v.sentIDs,
        L = v.unconfirmedIDs,
        E = new Set(S);
      (L.forEach(function (e) {
        return E.delete(e);
      }),
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          E,
        ));
      var k = new Set(
          r
            .filter(u)
            .flatMap(
              o("WAWebOrgManagedGroupEmailInvites")
                .getEmailInviteRosterEntryIDs,
            ),
        ),
        I = L.filter(function (e) {
          return k.has(e);
        }).length,
        T =
          (i = C == null ? void 0 : C.failedMemberCount) != null
            ? i
            : _.length - p,
        D = await m(t, n.gid, { notAdded: T, notEmailed: E.size });
      D.notEmailed > 0 &&
        o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
          t,
          n.gid,
          r,
          new Set(),
        );
      var x = Array.from(b).concat(R),
        $ = L.length - I,
        P = r.length - _.length - x.length - I,
        N = T + P,
        M =
          N > 0 &&
          D.notAdded + D.notEmailed === N &&
          ((l = C == null ? void 0 : C.invitedMemberCount) != null ? l : 0) ===
            0;
      return {
        emailedRosterEntryIDs: x,
        result:
          C == null && !M && $ === 0
            ? null
            : babelHelpers.extends({}, e, C, {
                alreadyMemberCount:
                  ((s = C == null ? void 0 : C.alreadyMemberCount) != null
                    ? s
                    : p) + I,
                failedMemberCount: N,
                needsGroupAdmin: M,
                unconfirmedEmailCount: $,
              }),
      };
    }
    function d(e, t, n) {
      return t + n === 0 ||
        o("WAWebOrgAdminGroupViewerAccess").canInviteToOrgAdminGroup(e, t === 0)
        ? !1
        : t === 0 ||
            o("WAWebOrgAdminGroupStatus").hasOrgAdminGroupRoom(e) ||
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
