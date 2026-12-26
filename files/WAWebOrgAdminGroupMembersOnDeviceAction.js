__d(
  "WAWebOrgAdminGroupMembersOnDeviceAction",
  [
    "WAWebDBParticipantTypes",
    "WAWebGroupsParticipantsApi",
    "WAWebLidMigrationUtils",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebSchemaChat",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      if (e.length === 0) return new Map();
      var t = e.map(function (e) {
          var t = e.gid;
          return o("WAWebWidFactory").createWid(
            o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(t),
          );
        }),
        n = await Promise.all([
          o("WAWebGroupsParticipantsApi").bulkGetParticipants(t),
          o("WAWebSchemaChat")
            .getChatTable()
            .bulkGet(
              t.map(function (e) {
                return e.toString();
              }),
              !1,
            ),
        ]),
        r = n[0],
        a = n[1],
        i = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        l = new Map();
      return new Map(
        r.flatMap(function (t, n) {
          var r = a[n];
          if (r == null || r.isLocked) return [];
          var o = s(t, l);
          return o.some(function (e) {
            var t = e.lid;
            return t === i;
          })
            ? [[e[n].gid, o]]
            : [];
        }),
      );
    }
    function s(e, t) {
      var n;
      if (
        e == null ||
        o("WAWebDBParticipantTypes").getEffectiveGroupParticipantStaleType(
          e,
        ) === o("WAWebDBParticipantTypes").STALE_TYPES.PARTICIPANT
      )
        return [];
      var r = new Set(
        []
          .concat(e.admins, (n = e.superAdmins) != null ? n : [])
          .map(function (e) {
            return u(e, t);
          }),
      );
      return e.participants.flatMap(function (e) {
        var n = u(e, t);
        return n == null
          ? []
          : [{ lid: n, role: r.has(n) ? "ADMIN" : "MEMBER" }];
      });
    }
    function u(e, t) {
      return (t.has(e) || t.set(e, c(e)), t.get(e));
    }
    function c(e) {
      try {
        var t;
        return (t = o("WAWebLidMigrationUtils").toUserLid(
          o("WAWebWidFactory").createUserWidOrThrow(e),
        )) == null
          ? void 0
          : t.user;
      } catch (e) {
        return null;
      }
    }
    l.loadOrgAdminGroupMembersOnDevice = e;
  },
  98,
);
