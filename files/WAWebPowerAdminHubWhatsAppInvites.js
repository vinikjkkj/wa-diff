__d(
  "WAWebPowerAdminHubWhatsAppInvites",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebApiGroupInviteV4Store",
    "WAWebPendingEmailInviteUtils",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { revoked: new Map(), revoking: new Set() },
      u = new Set();
    function c() {
      return s;
    }
    function d(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function m(e, t) {
      var n = new Set(s.revoking);
      (t ? n.add(e) : n.delete(e),
        y(babelHelpers.extends({}, s, { revoking: n })));
    }
    function p(e, t) {
      y(babelHelpers.extends({}, s, { revoked: new Map(s.revoked).set(e, t) }));
    }
    async function _(e) {
      var t = await Promise.all(e.map(h));
      return {
        complete: t.every(function (e) {
          return e != null;
        }),
        records: t.flatMap(function (e) {
          return e != null ? e : [];
        }),
        updatedAtMs: o("WATimeUtils").unixTimeMs(),
      };
    }
    function f(e, t, n, r, a) {
      return e.flatMap(function (e) {
        var a,
          i = e.chat,
          l = e.expireTs,
          s = e.wid,
          u = o("WAWebWidToJid").widToGroupJid(i.id),
          c = g(u, s);
        if (
          o("WAWebPendingEmailInviteUtils").isEmailInviteExpired(
            { expireTs: l },
            r,
          ) ||
          !t.has(i) ||
          l <= ((a = n.revoked.get(c)) != null ? a : 0) ||
          C(i, s)
        )
          return [];
        var d = o("WAWebPendingEmailInviteUtils").isEmailInviteExpiringSoon(
          { expireTs: l },
          r,
          o("WATimeUtils").DAY_MILLISECONDS,
        )
          ? "expiring_soon"
          : "active";
        return [
          {
            chat: i,
            expireTs: l,
            groupJid: u,
            key: c,
            kind: "whatsapp",
            revoking: n.revoking.has(c),
            status: d,
            wid: s,
          },
        ];
      });
    }
    function g(e, t) {
      return JSON.stringify(["whatsapp", e, t.toString()]);
    }
    async function h(t) {
      try {
        var n = await o(
            "WAWebApiGroupInviteV4Store",
          ).getPendingGroupInvitesV4DB(t.id),
          a = new Map();
        return (
          n.forEach(function (e) {
            var n,
              r,
              o = e.expiration,
              i = e.to,
              l = Math.max(
                o,
                (n = (r = a.get(i)) == null ? void 0 : r.expireTs) != null
                  ? n
                  : 0,
              );
            a.set(i, { chat: t, expireTs: l, wid: i });
          }),
          Array.from(a.values())
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Failed to read the WhatsApp invites of a group",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("power-admin-hub-whatsapp-invites-read-failed"),
          null
        );
      }
    }
    function y(e) {
      ((s = e),
        u.forEach(function (e) {
          return e();
        }));
    }
    function C(e, t) {
      var n;
      return (
        ((n = e.groupMetadata) == null
          ? void 0
          : n.participants.userIsMember(t)) === !0
      );
    }
    ((l.HUB_WHATSAPP_INVITE_EXPIRING_SOON_MS =
      o("WATimeUtils").DAY_MILLISECONDS),
      (l.getHubWhatsAppInviteRevokes = c),
      (l.subscribeHubWhatsAppInviteRevokes = d),
      (l.markHubWhatsAppInviteRevoking = m),
      (l.markHubWhatsAppInviteRevoked = p),
      (l.readHubWhatsAppInviteRecords = _),
      (l.toHubWhatsAppInvites = f),
      (l.getHubWhatsAppInviteKey = g));
  },
  98,
);
