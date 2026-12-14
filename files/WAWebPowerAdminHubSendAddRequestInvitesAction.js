__d(
  "WAWebPowerAdminHubSendAddRequestInvitesAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebChatSendGroupInviteMessage",
    "WAWebChatThumbBase64",
    "WAWebFindChatAction",
    "WAWebGroupAdminChats",
    "WAWebPowerAdminHubChannelsAndEventsEnabled",
    "WAWebSendMsgResultAction",
    "WAWebStateUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return e.flatMap(function (e) {
        var t = e.invite,
          n = e.status,
          r = e.wid;
        return n === "privacyRestricted" && t != null
          ? [{ invite: t, wid: r }]
          : [];
      });
    }
    async function c(e, t) {
      var n = o("WAWebStateUtils").unproxy(e);
      if (!d(n))
        return {
          failed: t.map(function (e) {
            var t = e.wid;
            return t;
          }),
          sent: [],
        };
      var r = await o("WAWebChatThumbBase64").getChatThumbBase64(n.id),
        a = await Promise.all(
          t.map(function (e) {
            return m(n, e, r);
          }),
        );
      return {
        failed: t
          .filter(function (e, t) {
            return !a[t];
          })
          .map(function (e) {
            var t = e.wid;
            return t;
          }),
        sent: t
          .filter(function (e, t) {
            return a[t];
          })
          .map(function (e) {
            var t = e.wid;
            return t;
          }),
      };
    }
    function d(e) {
      return (
        o(
          "WAWebPowerAdminHubChannelsAndEventsEnabled",
        ).isPowerAdminHubChannelsAndEventsEnabled() &&
        o("WAWebGroupAdminChats").isAdminGroupChat(e)
      );
    }
    async function m(t, n, a) {
      var i = n.invite,
        l = n.wid;
      if (i.expiration <= o("WATimeUtils").unixTime()) return !1;
      try {
        var u,
          c,
          d = await o("WAWebFindChatAction").findOrCreateLatestChat(
            l,
            "powerAdminHub",
          ),
          m = d.chat,
          p = await o("WAWebChatSendGroupInviteMessage").sendGroupInviteMessage(
            {
              caption: null,
              chat_: m,
              code: i.code,
              exp: String(i.expiration),
              gid: t.id.toString(),
              name: (u = t.formattedTitle) != null ? u : "",
              thumb: a,
            },
          ),
          _ = p.messageSendResult;
        return _ !== o("WAWebSendMsgResultAction").SendMsgResult.OK
          ? (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[power-admin-hub] A group invite after a privacy-restricted add was not sent: ",
                    "",
                  ])),
                o("WAWebSendMsgResultAction").SendMsgResult.getName(_),
              )
              .sendLogs("power-admin-hub-add-request-invite-not-sent"),
            !1)
          : ((c = t.groupMetadata) == null ||
              c.pendingParticipants.add({ id: l }),
            !0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Failed to send a group invite after a privacy-restricted add",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("power-admin-hub-add-request-invite-failed"),
          !1
        );
      }
    }
    ((l.getAddRequestInviteRecipients = u),
      (l.sendPowerAdminHubAddRequestInvites = c));
  },
  98,
);
