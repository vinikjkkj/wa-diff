__d(
  "WAWebParseProtocolAcp2MessageProto",
  [
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingPairDedup",
    "WAWebMsgType",
    "WAWebParseLimitSharingHistorySyncProto",
    "WAWebProtobufsE2E.pb",
    "WAWebViewMode.flow",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.baseMessage,
        n = e.messageProtobuf,
        r = e.msgContext,
        a = o(
          "WAWebParseLimitSharingHistorySyncProto",
        ).getAcp2EnvelopeFromProtobuf(n);
      if (
        !(
          (a == null ? void 0 : a.type) !==
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .ACP2_SETTING || !(a != null && a.acp2Setting)
        )
      ) {
        var i = a.acp2Setting;
        if (
          !t.id.remote.isUser() ||
          !o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
        )
          return c(t, r)
            ? {
                msgData: babelHelpers.extends({}, t, {
                  type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
                  kind: "unknown",
                  futureproofType: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
                  futureproofSubtype: "acp2_system_message",
                }),
                contextInfo: void 0,
              }
            : u(t);
        var l = o(
          "WAWebParseLimitSharingHistorySyncProto",
        ).getAcp2SettingFromEnvelope(
          i,
          o("WAWebWidFactory").createWid(t.from.toString()),
        );
        if (s(l.settingTimestamp, t, r)) return u(t);
        var d = l.enabled;
        return (
          d != null &&
            o("WAWebLimitSharingPairDedup").recordAcp2ProtocolMessage(
              t.id.remote.toString(),
              {
                enabled: d,
                fromMe: t.id.fromMe,
                settingTimestamp: l.settingTimestamp,
              },
            ),
          {
            msgData: babelHelpers.extends({}, t, {
              type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
              subtype: "acp2_system_message",
              kind: "protocol",
              acp2Setting: l,
            }),
            contextInfo: void 0,
          }
        );
      }
    }
    function s(e, t, n) {
      return o(
        "WAWebLimitSharingGatingUtils",
      ).isLimitSharingGroupProtoUpdateEnabled()
        ? n === "quoted" || n === "history_quoted"
          ? !0
          : n !== "history" &&
            !o(
              "WAWebLimitSharingGatingUtils",
            ).isValidIncomingLimitSharingTimestamp(e, t.t, n)
        : !1;
    }
    function u(e) {
      return {
        msgData: babelHelpers.extends({}, e, {
          type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
          subtype: "acp2_system_message",
          kind: "protocol",
          viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
        }),
        contextInfo: void 0,
      };
    }
    function c(e, t) {
      return (
        e.id.remote.isUser() &&
        t === "relay" &&
        o("WAWebLimitSharingGatingUtils").isAcp2FutureproofEnabled()
      );
    }
    l.default = e;
  },
  98,
);
