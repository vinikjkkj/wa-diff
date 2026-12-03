__d(
  "MAWAcceptGroupInvite",
  [
    "MAWJids",
    "MAWRemoveGroupInvitesApi",
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAJids",
    "WALogger",
    "WAWaitForComms",
    "WAWap",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new (r("WADeprecatedWapParser"))(
        "getAcceptGroupInviteResponse",
        function (e) {
          (e.assertTag("iq"), e.assertAttr("type", "result"));
        },
      );
    async function c(t) {
      var n = t.chatJid,
        a = t.inviteCode,
        i = t.invitedParticipantUserId,
        l = t.inviteExpirationTs,
        c = t.inviterUserId;
      (await o("WAWaitForComms").waitForComms(),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "acceptGroupInvite called",
            ])),
        ));
      var d = o("MAWJids").toUserJid(c),
        m = o("MAWJids").toUserJid(i),
        p = o("WAJids").interpretAsGroupJid(n);
      if (p == null)
        return (
          o("WALogger").DEV(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "acceptGroupInvite failed to get group jid for ",
                "",
              ])),
            n,
          ),
          !1
        );
      var _ = o("WAWap").wap(
          "iq",
          {
            id: o("WAWap").generateId(),
            to: o("WAWap").GROUP_JID(p),
            type: "set",
            xmlns: "w:g2",
          },
          o("WAWap").wap("accept", {
            admin: o("WAWap").USER_JID(d),
            code: o("WAWap").CUSTOM_STRING(a),
            expiration: o("WAWap").LONG_INT(l),
          }),
        ),
        f = await o("WADeprecatedSendIq").deprecatedSendIq(_, u);
      if (!f.success) {
        if (f.errorCode.toString().startsWith("5"))
          throw r("err")(
            "acceptGroupInvite failed with server error %s",
            f.errorCode,
          );
        return !1;
      }
      return (await o("MAWRemoveGroupInvitesApi").removeGroupInvites(n, m), !0);
    }
    l.acceptGroupInviteImpl = c;
  },
  98,
);
