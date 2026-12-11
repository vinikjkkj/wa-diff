__d(
  "WAWebHandleMessageTcToken",
  [
    "WAByteArray",
    "WALogger",
    "WAWebABProps",
    "WAWebEnvironment",
    "WAWebHandleMessageTypes",
    "WAWebHandleMsgTypes",
    "WAWebStoreTcToken",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      var r = t == null ? void 0 : t.senderTcToken;
      if (
        !(
          r == null ||
          !d(e, t) ||
          !o("WAWebABProps").getABPropConfigValue(
            "wa_msg_tctoken_receive_enabled",
          )
        )
      ) {
        var a = r.timestamp,
          i = r.token;
        n.addAdditionalInfo(
          {
            type: o("WAWebHandleMessageTypes").MsgAdditionalInfoType
              .SenderTcToken,
            senderTcToken: {
              author: e.author,
              senderLid: e.senderLid,
              timestamp: a,
              token: o("WAByteArray").uint8ArrayToBuffer(i),
            },
          },
          !1,
        );
      }
    }
    async function u(e) {
      await Promise.all(e.map(c));
    }
    async function c(t) {
      var n = t.author,
        a = t.senderLid,
        i = t.timestamp,
        l = t.token;
      try {
        await o("WAWebStoreTcToken").storeTcToken(
          o("WAWebWidFactory").asUserWidOrThrow(n),
          a == null ? null : o("WAWebWidFactory").asUserLidOrThrow(a),
          i,
          l,
        );
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "tctoken store failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("message-tc-token-store-failed", { sampling: 0.01 });
      }
    }
    function d(e, t) {
      return (
        !r("WAWebEnvironment").isGuest &&
        e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT &&
        !o("WAWebUserUtils").isMeAccount(e.author) &&
        (t == null ? void 0 : t.isStatusStanza) !== !0 &&
        (t == null ? void 0 : t.isGroupStatus) !== !0
      );
    }
    ((l.queueSenderTcToken = s), (l.storeSenderTcTokens = u));
  },
  98,
);
