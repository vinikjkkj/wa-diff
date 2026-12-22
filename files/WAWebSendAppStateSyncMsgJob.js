__d(
  "WAWebSendAppStateSyncMsgJob",
  [
    "WALogger",
    "WAWebCommsAckParser",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebE2EProtoGenerator",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGetMessageCache",
    "WAWebSendMsgCreateDeviceStanza",
    "WAWebSendMsgTypes",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      await o(
        "WAWebEventsWaitForOfflineDeliveryEnd",
      ).waitForOfflineDeliveryEnd();
      var t = await m(e);
      await d(t, e.msg, e.dispatchGuard);
    }
    async function u(e, t) {
      var n = await m(e, { skipOfflineDeliveryWait: t === !0 });
      return (await c(e.msg, t), n);
    }
    async function c(e, t) {
      var n = o("WAWebGetMessageCache").getMessageCache();
      return t !== !0
        ? n.writeSignalState(!0)
        : r("nullthrows")(
            n.waitForSessionCheckpoint == null
              ? void 0
              : n.waitForSessionCheckpoint(e.to),
          );
    }
    function d(e, t, n) {
      return o(
        "WAWebDeprecatedSendIqWorkerCompatible",
      ).deprecatedSendStanzaAndReturnAck(e, p(t), n);
    }
    function m(t, n) {
      var r = t.msg,
        a = t.privacySensitive,
        i = t.pushPriority;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendKeyMsg: sending ",
              "",
            ])),
          r.id.toString(),
        )
        .tags("messaging");
      var l = o("WAWebE2EProtoGenerator").createPeerMsgProtobuf(r);
      return o("WAWebSendMsgCreateDeviceStanza").createUserDeviceMsgStanza(
        { type: o("WAWebSendMsgTypes").SendMessageRecordType.Message, data: r },
        l,
        {
          to: r.to,
          recipient: null,
          sessionOptions: n,
          option: {
            type: o("WAWebSendMsgCreateDeviceStanza").MsgType.AppStateSync,
            pushPriority: i,
            privacySensitive: a,
          },
        },
      );
    }
    function p(e) {
      return o("WAWebCommsAckParser").toCoreAckTemplate({
        id: e.id.id,
        class: "message",
        from: e.to,
        participant: null,
      });
    }
    ((l.encryptAndSendKeyMsg = s),
      (l.encryptKeyMsgBeforeOfflineDeliveryEnd = u),
      (l.sendKeyMsgAndReturnAck = d),
      (l.getKeyMsgAck = p));
  },
  98,
);
