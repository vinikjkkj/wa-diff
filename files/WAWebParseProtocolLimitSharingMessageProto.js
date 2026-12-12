__d(
  "WAWebParseProtocolLimitSharingMessageProto",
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
        ).getLimitSharingEnvelopeFromProtobuf(n),
        i = a == null ? void 0 : a.limitSharing;
      if (
        !(
          (a == null ? void 0 : a.type) !==
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .LIMIT_SHARING || i == null
        )
      ) {
        var l = o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled();
        if (l && s(t, r)) return c(t);
        var d = o(
          "WAWebParseLimitSharingHistorySyncProto",
        ).getLimitSharingFromEnvelope(
          i,
          o("WAWebWidFactory").createWid(t.from.toString()),
        );
        if (
          l &&
          r !== "history" &&
          !o(
            "WAWebLimitSharingGatingUtils",
          ).isValidIncomingLimitSharingTimestamp(
            d.limitSharingSettingTimestamp,
            t.t,
            r,
          )
        )
          return c(t);
        var m = u(t, d);
        return {
          msgData: babelHelpers.extends(
            {},
            t,
            {
              type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
              subtype: "limit_sharing_system_message",
              kind: "protocol",
              limitSharing: d,
            },
            m
              ? { viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN }
              : null,
          ),
          contextInfo: void 0,
        };
      }
    }
    function s(e, t) {
      return !e.id.remote.isUser() || t === "quoted" || t === "history_quoted";
    }
    function u(e, t) {
      var n = t.sharingLimited;
      return n == null || !o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
        ? !1
        : o("WAWebLimitSharingPairDedup").consumePairedRedundantAcp1(
            e.id.remote.toString(),
            {
              enabled: n,
              fromMe: e.id.fromMe,
              settingTimestamp: t.limitSharingSettingTimestamp,
            },
          );
    }
    function c(e) {
      return {
        msgData: babelHelpers.extends({}, e, {
          type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
          subtype: "limit_sharing_system_message",
          kind: "protocol",
          viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
        }),
        contextInfo: void 0,
      };
    }
    l.default = e;
  },
  98,
);
