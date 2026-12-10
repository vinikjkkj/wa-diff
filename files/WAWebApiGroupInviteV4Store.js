__d(
  "WAWebApiGroupInviteV4Store",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebSchemaGroupInviteV4",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return o("WAWebSchemaGroupInviteV4")
        .getGroupInviteV4Table()
        .createOrMerge(e, t);
    }
    function u(e) {
      return o("WAWebSchemaGroupInviteV4")
        .getGroupInviteV4Table()
        .bulkCreateOrMerge(e);
    }
    async function c(e) {
      var t = e.expiration,
        n = e.from,
        r = e.groupId,
        a = e.to,
        i = await o("WAWebSchemaGroupInviteV4")
          .getGroupInviteV4Table()
          .equals(["from", "to", "groupId"], [n, a, r])
          .then(function (e) {
            return e.filter(function (e) {
              return !e.expired && e.expiration <= t;
            });
          });
      return (
        await o("WAWebSchemaGroupInviteV4")
          .getGroupInviteV4Table()
          .bulkCreateOrReplace(
            i.map(function (e) {
              return babelHelpers.extends({}, e, { expired: !0 });
            }),
          ),
        i
      );
    }
    function d(e) {
      return _(e).then(function (e) {
        return e.flatMap(function (e) {
          var t = e.expiration,
            n = e.to,
            r = p(n);
          return r == null ? [] : [{ expiration: t, to: r }];
        });
      });
    }
    function m(e) {
      return _(e).then(function (e) {
        return e.map(function (e) {
          var t = e.to;
          return t;
        });
      });
    }
    function p(t) {
      try {
        var n = o("WAWebWidFactory").createWid(t);
        return n.isUser() ? o("WAWebWidFactory").asUserWidOrThrow(n) : null;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-invites] Skipped a stored invite with an invalid invitee",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-invite-v4-invalid-invitee"),
          null
        );
      }
    }
    function _(e) {
      var t = o("WAWebUserUtils").getMeLidUserOrThrow().toString();
      return o("WAWebSchemaGroupInviteV4")
        .getGroupInviteV4Table()
        .equals(["from", "groupId"], [t, e.toString()])
        .then(function (e) {
          return e.filter(function (e) {
            return !e.expired && o("WATimeUtils").unixTime() <= e.expiration;
          });
        });
    }
    ((l.persistGroupInviteV4Msg = s),
      (l.persistGroupInviteV4Msgs = u),
      (l.revokeGroupInvites = c),
      (l.getPendingGroupInvitesV4DB = d),
      (l.getPendingParticipantsDB = m));
  },
  98,
);
