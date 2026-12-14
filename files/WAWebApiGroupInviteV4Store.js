__d(
  "WAWebApiGroupInviteV4Store",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebLidMigrationUtils",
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
        i = h(),
        l = i.some(function (e) {
          return e.toString() === n;
        })
          ? _(a)
          : null,
        s = l == null ? [[n], [a]] : [C(i), C(y(l))],
        u = s[0],
        c = s[1],
        d = await Promise.all(
          u.flatMap(function (e) {
            return c.map(function (t) {
              return o("WAWebSchemaGroupInviteV4")
                .getGroupInviteV4Table()
                .equals(["from", "to", "groupId"], [e, t, r]);
            });
          }),
        ),
        m = b(d.flat()).filter(function (e) {
          return !e.expired && e.expiration <= t;
        });
      return (
        await o("WAWebSchemaGroupInviteV4")
          .getGroupInviteV4Table()
          .bulkCreateOrReplace(
            m.map(function (e) {
              return babelHelpers.extends({}, e, { expired: !0 });
            }),
          ),
        m
      );
    }
    async function d(e) {
      var t = o("WATimeUtils").unixTime(),
        n = await f(e);
      return g(
        n.filter(function (e) {
          return !e.expired && t <= e.expiration;
        }),
      );
    }
    async function m(e, t) {
      var n = await f(e);
      return g(
        n.filter(function (e) {
          return !e.expired && e.expiration > t;
        }),
      );
    }
    function p(e) {
      return d(e).then(function (e) {
        return e.map(function (e) {
          var t = e.to;
          return t.toString();
        });
      });
    }
    function _(t) {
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
    async function f(e) {
      var t = await Promise.all(
        h().map(function (t) {
          return o("WAWebSchemaGroupInviteV4")
            .getGroupInviteV4Table()
            .equals(["from", "groupId"], [t.toString(), e.toString()]);
        }),
      );
      return b(t.flat());
    }
    function g(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r,
            a,
            i = e.expiration,
            l = e.to,
            s = _(l);
          if (s != null) {
            var u =
              (n = o("WAWebLidMigrationUtils").toUserLid(s)) != null ? n : s;
            i >
              ((r = (a = t.get(u)) == null ? void 0 : a.expiration) != null
                ? r
                : -1 / 0) && t.set(u, { expiration: i, to: s });
          }
        }),
        Array.from(t.values())
      );
    }
    function h() {
      var e = o("WAWebUserUtils").getMaybeMePnUser(),
        t = o("WAWebUserUtils").getMeLidUserOrThrow();
      return e == null ? [t] : [t, e];
    }
    function y(e) {
      var t = e.isLid()
        ? o("WAWebLidMigrationUtils").toPn(e)
        : o("WAWebLidMigrationUtils").toLid(e);
      return t == null ? [e] : [e, t];
    }
    function C(e) {
      return e.map(function (e) {
        return e.toString();
      });
    }
    function b(e) {
      return Array.from(
        new Map(
          e.map(function (e) {
            return [e.id, e];
          }),
        ).values(),
      );
    }
    ((l.persistGroupInviteV4Msg = s),
      (l.persistGroupInviteV4Msgs = u),
      (l.revokeGroupInvites = c),
      (l.getPendingGroupInvitesV4DB = d),
      (l.getRecentGroupInvitesV4DB = m),
      (l.getPendingParticipantsDB = p));
  },
  98,
);
