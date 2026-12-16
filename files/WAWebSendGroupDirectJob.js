__d(
  "WAWebSendGroupDirectJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBotUtils",
    "WAWebMsgFanoutTypes",
    "WAWebResendGroupMsg",
    "WAWebSendDirectMsgToDeviceList",
    "cr:10198",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(t) {
      var n = t.ackParticipant,
        r = t.additionalBotBody,
        a = t.additionalBotShouldHaveIdentity,
        i = t.canResendToAgent,
        l = t.deviceList,
        d = t.groupData,
        m = t.metricReporter,
        p = t.msgProtobuf,
        _ = t.msgRecord,
        f = t.scheduledMsgMetadata,
        g = t.sessionScope,
        h = _.data.to;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendGroupDirectMsg: sending ",
              " with group ",
              "",
            ])),
          _.data.id,
          h.toLogString(),
        )
        .tags("messaging");
      var y = l.filter(function (e) {
          return !o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e);
        }),
        C = await o("WAWebSendDirectMsgToDeviceList").sendDirectMsgToDeviceList(
          {
            ackParticipant: n,
            additionalBotBody: r,
            additionalBotShouldHaveIdentity: a,
            canResendToAgent: i,
            deviceList: y,
            groupData: d,
            metricReporter: m,
            msgProtobuf: p,
            msgRecord: _,
            option: {
              fanoutType: o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
              sessionScope: g,
            },
            scheduledMsgMetadata: f,
          },
        ),
        b = C.addressingMode,
        v = C.phash;
      return (
        v != null &&
          v !== "" &&
          (o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[encryptAndSendGroupDirectMsg] phash mismatch, server: ",
                  "",
                ])),
              v,
            )
            .tags("messaging"),
          o("WAWebResendGroupMsg")
            .resendPersistedGroupMsgWrapper({
              isDirect: !0,
              msgRecord: _,
              msgProtobuf: p,
              oldList: y,
              ackTime: o("WATimeUtils").unixTime(),
              groupData: d,
              phash: v,
              metricReporter: m,
              serverAddressingMode: b,
            })
            .catch(function (e) {
              (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "resendGroupDirectMsg: failed to resend group msg: ",
                      ", type: ",
                      "",
                    ])),
                  _.data.id.toString(),
                  _.data.type,
                )
                .tags("messaging"),
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "resendGroupDirectMsg: failed to resend group msg: ",
                        "",
                      ])),
                    e,
                  )
                  .tags("messaging")
                  .sendLogs("message-resend-failed", { sampling: 0.01 }));
            })),
        C
      );
    }
    l.encryptAndSendGroupDirectMsg = d;
  },
  98,
);
