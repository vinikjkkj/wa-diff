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
      s = 500;
    async function u(e) {
      var t,
        n,
        a,
        i,
        l,
        s = e.ackParticipant,
        u = e.additionalBotBody,
        d = e.additionalBotShouldHaveIdentity,
        m = e.deviceList,
        p = e.groupData,
        _ = e.metricReporter,
        f = e.msgProtobuf,
        g = e.msgRecord,
        h = e.option,
        y = e.scheduledMsgMetadata,
        C = g.data,
        b = C.id,
        v = C.to,
        S = g.data.to,
        R = await o("WAWebSendMsgCreateFanoutStanza").createFanoutMsgStanza({
          additionalBotBody: u,
          additionalBotShouldHaveIdentity: d,
          chatId: S,
          deviceList: m,
          groupData: p,
          metricReporter: _,
          msgProtobuf: f,
          msgRecord: g,
          option: h,
          scheduledMsgMetadata: y,
        }),
        L = R.stanza;
      (await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode(),
        (t = _.sendPerfReporter) == null || t.postReadyToSendStage(),
        (n = _.sendPerfReporter) == null || n.startWrittenWireStage());
      var E = await c(
          L,
          o("WAWebCommsAckParser").toCoreAckTemplate({
            id: b.id,
            class: "message",
            from: v,
            participant: s,
          }),
          s,
        ),
        k = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(E);
      return k.error
        ? Promise.reject(
            r("err")(
              "[messaging] encryptAndSendGroupDirectMsg: Invalid ack from server",
            ),
          )
        : ((a = _.sendReporter) == null ||
            a.setMessageDistributionType(
              o("WAWebWamEnumMessageDistributionEnumType")
                .MESSAGE_DISTRIBUTION_ENUM_TYPE.DIRECT_MESSAGE,
            ),
          (i = _.sendPerfReporter) == null || i.postWrittenWireStage(),
          (_.sendPerfReporter = null),
          (l = _.sendReporter) == null || l.postSuccess(),
          (_.sendReporter = null),
          k.success);
    }
    async function c(t, n, r) {
      var a = await d(t, n);
      return r == null || m(a) !== s
        ? a
        : (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[messaging] sendDirectMsgToDeviceList: resending ",
                " after a 500 nack",
              ])),
            n.id,
          ),
          d(t, n));
    }
    function d(e, t) {
      return o(
        "WAWebDeprecatedSendIqWorkerCompatible",
      ).deprecatedSendStanzaAndReturnAck(e, t);
    }
    function m(e) {
      var t = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(e);
      return t.error ? null : t.success.error;
    }
    l.sendDirectMsgToDeviceList = u;
  },
  98,
);
