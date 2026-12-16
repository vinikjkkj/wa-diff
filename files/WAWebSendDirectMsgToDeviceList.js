__d(
  "WAWebSendDirectMsgToDeviceList",
  [
    "WALogger",
    "WAWebCommsAckParser",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgCreateFanoutStanza",
    "WAWebSignalProtocolStore",
    "WAWebWamEnumMessageDistributionEnumType",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 500;
    async function c(e) {
      var t,
        n,
        a,
        i,
        l,
        s = e.ackParticipant,
        u = e.additionalBotBody,
        c = e.additionalBotShouldHaveIdentity,
        m = e.canResendToAgent,
        p = e.deviceList,
        _ = e.groupData,
        f = e.metricReporter,
        g = e.msgProtobuf,
        h = e.msgRecord,
        y = e.option,
        C = e.scheduledMsgMetadata,
        b = h.data,
        v = b.id,
        S = b.to,
        R = h.data.to,
        L = await o("WAWebSendMsgCreateFanoutStanza").createFanoutMsgStanza({
          additionalBotBody: u,
          additionalBotShouldHaveIdentity: c,
          chatId: R,
          deviceList: p,
          groupData: _,
          metricReporter: f,
          msgProtobuf: g,
          msgRecord: h,
          option: y,
          scheduledMsgMetadata: C,
        }),
        E = L.stanza;
      (await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode(),
        (t = f.sendPerfReporter) == null || t.postReadyToSendStage(),
        (n = f.sendPerfReporter) == null || n.startWrittenWireStage());
      var k = await d(
          E,
          o("WAWebCommsAckParser").toCoreAckTemplate({
            id: v.id,
            class: "message",
            from: S,
            participant: s,
          }),
          s,
          m,
        ),
        I = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(k);
      return I.error
        ? Promise.reject(
            r("err")(
              "[messaging] encryptAndSendGroupDirectMsg: Invalid ack from server",
            ),
          )
        : ((a = f.sendReporter) == null ||
            a.setMessageDistributionType(
              o("WAWebWamEnumMessageDistributionEnumType")
                .MESSAGE_DISTRIBUTION_ENUM_TYPE.DIRECT_MESSAGE,
            ),
          (i = f.sendPerfReporter) == null || i.postWrittenWireStage(),
          (f.sendPerfReporter = null),
          (l = f.sendReporter) == null || l.postSuccess(),
          (f.sendReporter = null),
          I.success);
    }
    async function d(t, n, r, a) {
      var i = await m(t, n);
      return r == null || p(i) !== u
        ? i
        : (a == null ? void 0 : a()) !== !0
          ? (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[messaging] sendDirectMsgToDeviceList: no resend of ",
                  " after a 500 nack",
                ])),
              n.id,
            ),
            i)
          : (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[messaging] sendDirectMsgToDeviceList: resending ",
                  " after a 500 nack",
                ])),
              n.id,
            ),
            m(t, n));
    }
    function m(e, t) {
      return o(
        "WAWebDeprecatedSendIqWorkerCompatible",
      ).deprecatedSendStanzaAndReturnAck(e, t);
    }
    function p(e) {
      var t = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(e);
      return t.error ? null : t.success.error;
    }
    l.sendDirectMsgToDeviceList = c;
  },
  98,
);
