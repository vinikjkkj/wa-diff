__d(
  "WAWebGroupRootKeyParticipants",
  [
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageRangeIndex",
    "WAWebLidMigrationUtils",
    "WAWebMsgKey",
    "WAWebSchemaMessage",
    "WAWebSchemaParticipant",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t;
      return ((t = await c(e)) == null ? void 0 : t.isMeParticipant) === !0;
    }
    async function s(e) {
      var t = await c(e);
      return t != null && !t.isMeParticipant;
    }
    async function u(e) {
      var t;
      return ((t = await c(e)) == null ? void 0 : t.isMeParticipant) === !0;
    }
    async function c(e, t) {
      var n =
        t != null
          ? t
          : await o("WAWebSchemaParticipant")
              .getParticipantTable()
              .get(e.toString());
      return n == null || !h(n) ? null : p(n);
    }
    async function d(e, t) {
      var n = await o("WAWebSchemaParticipant")
        .getParticipantTable()
        .get(e.toString());
      return n == null || !h(n) ? null : { members: p(n), roles: _(n, t) };
    }
    async function m(e) {
      var t = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(
            ["messageRangeIndex"],
            o("WAWebDBMessageRangeBounds").beginningOfMessageRange(
              e,
              o("WAWebDBMessageRangeIndex").MessagePropertyType
                .IncomingChatMessage,
            ),
            o("WAWebDBMessageRangeBounds").endOfMessageRange(
              e,
              o("WAWebDBMessageRangeIndex").MessagePropertyType
                .IncomingChatMessage,
            ),
            { lowerInclusive: !0, reverse: !0, limit: 1, shouldDecrypt: !1 },
          ),
        n = t[0];
      return n != null ? r("WAWebMsgKey").from(n.id).participant : null;
    }
    function p(e) {
      var t = e.admins
        .filter(function (e) {
          return !o("WAWebUserUtils").isSerializedWidMe(e);
        })
        .map(function (e) {
          return o("WAWebWidFactory").createWid(e);
        });
      return {
        others: e.participants
          .filter(function (e) {
            return !o("WAWebUserUtils").isSerializedWidMe(e);
          })
          .map(function (e) {
            return o("WAWebWidFactory").createWid(e);
          }),
        otherAdmins: t,
        isMeParticipant: e.participants.some(
          o("WAWebUserUtils").isSerializedWidMe,
        ),
        isMeAdmin: e.admins.some(o("WAWebUserUtils").isSerializedWidMe),
      };
    }
    function _(e, t) {
      var n,
        r = f([].concat(e.admins, (n = e.superAdmins) != null ? n : [])),
        o = f(e.participants);
      return t.map(function (e) {
        var t = g(e);
        return r.has(t) ? "admin" : o.has(t) ? "member" : "unknown";
      });
    }
    function f(e) {
      return new Set(
        e.map(function (e) {
          return g(o("WAWebWidFactory").createWid(e));
        }),
      );
    }
    function g(e) {
      var t,
        n = e.isUser() ? o("WAWebWidFactory").asUserWidOrThrow(e) : e;
      return (
        (t = o("WAWebLidMigrationUtils").toUserLid(n)) != null ? t : n
      ).toString();
    }
    function h(e) {
      return e.staleType !== "participant" && e.participants.length > 0;
    }
    ((l.isCurrentUserGroupParticipant = e),
      (l.isCurrentUserConfirmedRemoved = s),
      (l.isMeStoredParticipant = u),
      (l.getGroupMembers = c),
      (l.getGroupMembersAndRoles = d),
      (l.getLatestMessageSender = m));
  },
  98,
);
