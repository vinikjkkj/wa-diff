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
    var e;
    async function s(e) {
      var t = await Promise.all(e.map(d));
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
    function u(e, t, n, r) {
      return e.flatMap(function (e) {
        var r = e.chat,
          a = e.expireTs,
          i = e.wid;
        if (
          o("WAWebPendingEmailInviteUtils").isEmailInviteExpired(
            { expireTs: a },
            n,
          ) ||
          !t.has(r) ||
          m(r, i)
        )
          return [];
        var l = o("WAWebPendingEmailInviteUtils").isEmailInviteExpiringSoon(
            { expireTs: a },
            n,
            o("WATimeUtils").DAY_MILLISECONDS,
          )
            ? "expiring_soon"
            : "active",
          s = o("WAWebWidToJid").widToGroupJid(r.id);
        return [
          {
            chat: r,
            expireTs: a,
            groupJid: s,
            key: c(s, i),
            kind: "whatsapp",
            status: l,
            wid: i,
          },
        ];
      });
    }
    function c(e, t) {
      return JSON.stringify(["whatsapp", e, t.toString()]);
    }
    async function d(t) {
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
    function m(e, t) {
      var n;
      return (
        ((n = e.groupMetadata) == null
          ? void 0
          : n.participants.userIsMember(t)) === !0
      );
    }
    ((l.HUB_WHATSAPP_INVITE_EXPIRING_SOON_MS =
      o("WATimeUtils").DAY_MILLISECONDS),
      (l.readHubWhatsAppInviteRecords = s),
      (l.toHubWhatsAppInvites = u),
      (l.getHubWhatsAppInviteKey = c));
  },
  98,
);
