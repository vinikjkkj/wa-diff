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
        m = e.beforeSend,
        p = e.canResendToAgent,
        _ = e.deviceList,
        f = e.groupData,
        g = e.metricReporter,
        h = e.msgProtobuf,
        y = e.msgRecord,
        C = e.option,
        b = e.scheduledMsgMetadata,
        v = y.data,
        S = v.id,
        R = v.to,
        L = y.data.to,
        E = new Map(),
        k = await o("WAWebSendMsgCreateFanoutStanza").createFanoutMsgStanza(
          babelHelpers.extends(
            {
              additionalBotBody: u,
              additionalBotShouldHaveIdentity: c,
              chatId: L,
              deviceList: _,
              groupData: f,
              metricReporter: g,
              msgProtobuf: h,
              msgRecord: y,
              option: C,
              scheduledMsgMetadata: b,
            },
            m == null
              ? {}
              : {
                  collectDeviceEncs: !0,
                  onRecipientEncrypted: function (t, n) {
                    E.set(t, n);
                  },
                },
          ),
        ),
        I = k.deviceEncs,
        T = k.stanza;
      if (
        (await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode(),
        m != null)
      ) {
        var D = new Map(
          I.flatMap(function (e) {
            var t = e.participant,
              n = E.get(t);
            return n != null ? [[t, n]] : [];
          }),
        );
        await m(D);
      }
      ((t = g.sendPerfReporter) == null || t.postReadyToSendStage(),
        (n = g.sendPerfReporter) == null || n.startWrittenWireStage());
      var x = await d(
          T,
          o("WAWebCommsAckParser").toCoreAckTemplate({
            id: S.id,
            class: "message",
            from: R,
            participant: s,
          }),
          s,
          p,
        ),
        $ = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(x);
      return $.error
        ? Promise.reject(
            r("err")(
              "[messaging] encryptAndSendGroupDirectMsg: Invalid ack from server",
            ),
          )
        : ((a = g.sendReporter) == null ||
            a.setMessageDistributionType(
              o("WAWebWamEnumMessageDistributionEnumType")
                .MESSAGE_DISTRIBUTION_ENUM_TYPE.DIRECT_MESSAGE,
            ),
          (i = g.sendPerfReporter) == null || i.postWrittenWireStage(),
          (g.sendPerfReporter = null),
          (l = g.sendReporter) == null || l.postSuccess(),
          (g.sendReporter = null),
          $.success);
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
    function m(e, t, n) {
      var r = n == null ? [e, t] : [e, t, void 0, n];
      return o(
        "WAWebDeprecatedSendIqWorkerCompatible",
      ).deprecatedSendStanzaAndReturnAck.apply(void 0, r);
    }
    function p(e) {
      var t = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(e);
      return t.error ? null : t.success.error;
    }
    function _(e) {
      var t = e.groupId,
        n = e.id,
        r = e.participant,
        a = e.socketDeadlineMs,
        i = e.stanza;
      return m(
        i,
        o("WAWebCommsAckParser").toCoreAckTemplate({
          id: n,
          class: "message",
          from: t,
          participant: r,
        }),
        a,
      );
    }
    ((l.sendDirectMsgToDeviceList = c), (l.sendGroupDirectStanza = _));
  },
  98,
);
