__d(
  "WAWebMembershipFormSecurityCheckNotice",
  [
    "WACryptoSha256",
    "WALogger",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "GMFSC",
      u = 12;
    async function c(t, n, a) {
      var i = new Uint8Array(
          await o("WACryptoSha256").sha256(
            new TextEncoder().encode(
              t.toString() + "|" + n.toString() + "|" + a,
            ),
          ),
        ),
        l = new (r("WAWebMsgKey"))({
          fromMe: !1,
          remote: t,
          id: "" + s + d(i.slice(0, u)),
        });
      if (
        (await o("WAWebSchemaMessage").getMessageTable().get(l.toString())) ==
        null
      ) {
        try {
          await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
            chatId: t,
            newMsg: o("WAWebContactSystemMsg").genNotificationMsg(t, {
              id: l,
              type: o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION,
              kind: o("WAWebMsgType").MsgKind.E2eNotification,
              subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                .MembershipFormSecurityCheckFailed,
              body: n.toString(),
            }),
            handleSingleMsgOrigin: "membershipFormSecurityCheckFailed",
          });
        } catch (t) {
          throw (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] failed to add the security check notice",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("gmf-security-check-notice-failed", { sampling: 0.01 }),
            t
          );
        }
        if (
          (await o("WAWebSchemaMessage").getMessageTable().get(l.toString())) ==
          null
        )
          throw r("err")("the security check notice was not stored");
      }
    }
    function d(e) {
      return Array.from(e, function (e) {
        return e.toString(16).padStart(2, "0");
      })
        .join("")
        .toUpperCase();
    }
    l.addMembershipFormSecurityCheckNotice = c;
  },
  98,
);
