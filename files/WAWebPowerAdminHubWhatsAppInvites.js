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
      s = 30,
      u = s * o("WATimeUtils").DAY_SECONDS,
      c = { revoked: new Map(), revoking: new Set() },
      d = new Set();
    function m() {
      return c;
    }
    function p(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function _(e, t) {
      var n = new Set(c.revoking);
      (t ? n.add(e) : n.delete(e),
        v(babelHelpers.extends({}, c, { revoking: n })));
    }
    function f(e, t) {
      v(babelHelpers.extends({}, c, { revoked: new Map(c.revoked).set(e, t) }));
    }
    async function g(e, t) {
      var n = await Promise.all(
        e.map(function (e) {
          return b(e, t);
        }),
      );
      return {
        complete: n.every(function (e) {
          return e != null;
        }),
        records: n.flatMap(function (e) {
          return e != null ? e : [];
        }),
        updatedAtMs: o("WATimeUtils").unixTimeMs(),
      };
    }
    function h(e, t, n, r, a, i) {
      return e.flatMap(function (e) {
        var a,
          l = e.chat,
          s = e.expireTs,
          u = e.wid,
          c = o("WAWebWidToJid").widToGroupJid(l.id),
          d = y(c, u),
          m = C(s, r, i);
        return m == null ||
          !t.has(l) ||
          s <= ((a = n.revoked.get(d)) != null ? a : 0) ||
          S(l, u)
          ? []
          : [
              {
                chat: l,
                expireTs: s,
                groupJid: c,
                key: d,
                kind: "whatsapp",
                revoking: n.revoking.has(d),
                status: m,
                wid: u,
              },
            ];
      });
    }
    function y(e, t) {
      return JSON.stringify(["whatsapp", e, t.toString()]);
    }
    function C(e, t, n) {
      return o("WAWebPendingEmailInviteUtils").isEmailInviteExpired(
        { expireTs: e },
        t,
      )
        ? n && e > o("WATimeUtils").castMilliSecondsToUnixTime(t) - u
          ? "expired"
          : null
        : o("WAWebPendingEmailInviteUtils").isEmailInviteExpiringSoon(
              { expireTs: e },
              t,
              o("WATimeUtils").DAY_MILLISECONDS,
            )
          ? "expiring_soon"
          : "active";
    }
    async function b(t, n) {
      try {
        var a = await (n
            ? o("WAWebApiGroupInviteV4Store").getRecentGroupInvitesV4DB(
                t.id,
                o("WATimeUtils").pastUnixTime(u),
              )
            : o("WAWebApiGroupInviteV4Store").getPendingGroupInvitesV4DB(t.id)),
          i = new Map();
        return (
          a.forEach(function (e) {
            var n,
              r,
              o = e.expiration,
              a = e.to,
              l = Math.max(
                o,
                (n = (r = i.get(a)) == null ? void 0 : r.expireTs) != null
                  ? n
                  : 0,
              );
            i.set(a, { chat: t, expireTs: l, wid: a });
          }),
          Array.from(i.values())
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
    function v(e) {
      ((c = e),
        d.forEach(function (e) {
          return e();
        }));
    }
    function S(e, t) {
      var n;
      return (
        ((n = e.groupMetadata) == null
          ? void 0
          : n.participants.userIsMember(t)) === !0
      );
    }
    ((l.HUB_WHATSAPP_INVITE_EXPIRING_SOON_MS =
      o("WATimeUtils").DAY_MILLISECONDS),
      (l.getHubWhatsAppInviteRevokes = m),
      (l.subscribeHubWhatsAppInviteRevokes = p),
      (l.markHubWhatsAppInviteRevoking = _),
      (l.markHubWhatsAppInviteRevoked = f),
      (l.readHubWhatsAppInviteRecords = g),
      (l.toHubWhatsAppInvites = h),
      (l.getHubWhatsAppInviteKey = y));
  },
  98,
);
