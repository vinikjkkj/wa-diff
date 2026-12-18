__d(
  "WAWebSendUserMsgJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBizCoexUtils",
    "WAWebBotBaseGating",
    "WAWebDBDeviceListFanout",
    "WAWebDBUpdateMessageTable",
    "WAWebFetchResendMissingKeyJob",
    "WAWebLidMigrationUtils",
    "WAWebMsgFanoutTypes",
    "WAWebMsgGetters",
    "WAWebPostMdDeviceSyncAckMetric",
    "WAWebRequestMsgResend",
    "WAWebResendUserMsg",
    "WAWebSendMsgToDeviceList",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebSyncDeviceAdvDeviceListJob",
    "WAWebUserUtils",
    "WAWebWorkerSafeBackendApi",
    "cr:10198",
    "cr:627",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(t) {
      var r = t.chatId,
        a = t.metricReporter,
        i = t.msgProtobuf,
        l = t.msgRecord,
        m = t.scheduledMsgMetadata,
        f = l.data,
        g = f.botRespOrInvocationRevokeBotWid,
        h = f.id,
        y = f.invokedBotWid,
        C = f.protocolMessageKey,
        b = f.subtype,
        v = f.to;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendUserMsg: sending ",
              "",
            ])),
          h,
        )
        .tags("messaging");
      var S = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        R = { wids: [v, S] };
      v != null &&
        v.isUser() &&
        (R.chatWidSetToIncludeHostedInFanoutOneToOneChatOnly = v);
      var L = await o("WAWebDBDeviceListFanout").getFanOutList(R);
      if (o("WAWebBotBaseGating").isBotEnabled())
        if (o("WAWebMsgGetters").getIsBotFeedbackMessage(l.data) && C != null) {
          var E;
          (!v.isBot() && C.participant != null
            ? (E = C.participant)
            : l.data.bizBotType != null
              ? (E = v)
              : (E = C.remote),
            (L = [
              o(
                "WAWebSimpleSignalPNToFBIDMigration",
              ).maybeReplaceDeprecatedBotPnWithFbid(E),
            ]));
        } else if (y && y != null && y.isBot()) {
          var k = y;
          L = [].concat(L, [k]);
        } else
          g &&
            g != null &&
            g.isBot() &&
            (b === "sender_revoke" || b === "admin_revoke") &&
            (L = [].concat(L, [g]));
      var I =
          n("cr:627") != null
            ? await n("cr:627").captureAeaSendBaseline({
                recipient: v,
                fanoutDevices: L,
                message: i,
                msgRecord: l,
              })
            : null,
        T,
        D;
      try {
        (I == null ? void 0 : I.isEnforced) !== !0 &&
          o("WAWebBizCoexUtils").fanoutListContainsHostedDevice(L) &&
          o("WAWebDBUpdateMessageTable").updateMessageTable(l.data.id, {
            senderOrRecipientAccountTypeHosted: !0,
          });
        var x = await o("WAWebSendMsgToDeviceList").sendMsgToDeviceList({
          chatId: r,
          deviceWids: L,
          metricReporter: a,
          msgProtobuf: i,
          msgRecord: l,
          option: { fanoutType: o("WAWebMsgFanoutTypes").FanoutType.CHAT },
          scheduledMsgMetadata: m,
          aeaBaseline: I,
        });
        ((T = x.ack), (D = x.fanoutDevices));
      } finally {
        n("cr:627") == null || n("cr:627").releaseAeaSendDecisionTurn(I);
      }
      p(v, T);
      var $ = T,
        P = $.phash;
      if (P != null) {
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendUserMsg: phash mismatch, got server phash ",
                "",
              ])),
            P,
          )
          .tags("messaging");
        var N = o("WATimeUtils").unixTime();
        (o("WAWebPostMdDeviceSyncAckMetric").postMdDeviceSyncAckMetric({
          chatWid: v,
          msgProtobuf: i,
          msgRecord: l,
        }),
          (a.sendReporter = a.createSendReporter({
            isResend: !0,
            originalMessage: l.type === "message" ? l.data : void 0,
          })),
          Promise.resolve()
            .then(function () {
              if (!v.isLid())
                return o("WAWebFetchResendMissingKeyJob")
                  .fetchResendMissingKeys([v, S])
                  .catch(function () {
                    o("WALogger")
                      .WARN(
                        u ||
                          (u = babelHelpers.taggedTemplateLiteralLoose([
                            "fetchResendMissingKeys: failed",
                          ])),
                      )
                      .sendLogs("fetchResendMissingKeys-sync-error");
                  });
            })
            .then(function () {
              return o("WAWebSyncDeviceAdvDeviceListJob").syncDeviceListJob(
                [v, S],
                "message",
                P,
              );
            })
            .then(async function () {
              return _({
                ackTime: N,
                chatId: r,
                excludeList: D,
                metricReporter: a,
                msgProtobuf: i,
                msgRecord: l,
                scheduledMsgMetadata: m,
              });
            })
            .catch(function (e) {
              (o("WALogger")
                .WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "resendUserMsg: failed to resend message: ",
                      ", type: ",
                      "",
                    ])),
                  l.data.id.toString(),
                  l.data.type,
                )
                .tags("messaging"),
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "resendUserMsg: failed to resend message: ",
                        "",
                      ])),
                    e,
                  )
                  .tags("messaging")
                  .sendLogs("message-resend-failed", { sampling: 0.01 }));
            }));
      }
      return T;
    }
    function p(e, t) {
      var n = t.refreshLid;
      if (n) {
        var r = o("WAWebLidMigrationUtils").toPn(e);
        r &&
          o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
            "syncContactListJob",
            { contactIds: [r], shouldSyncDevice: !1, mode: "query" },
          );
      }
    }
    async function _(e) {
      var t = e.ackTime,
        n = e.chatId,
        r = e.excludeList,
        a = e.metricReporter,
        i = e.msgProtobuf,
        l = e.msgRecord,
        s = e.scheduledMsgMetadata;
      await o("WAWebRequestMsgResend").runUserMsgResendRecorded({
        ackTime: t,
        excludeList: r,
        msgRecord: l,
        resend: function () {
          return o("WAWebResendUserMsg").resendUserMsg({
            ackTime: t,
            chatId: n,
            excludeList: r,
            metricReporter: a,
            msgProtobuf: i,
            msgRecord: l,
            scheduledMsgMetadata: s,
          });
        },
      });
    }
    ((l.encryptAndSendUserMsg = m), (l.maybeRefreshLid = p));
  },
  98,
);
