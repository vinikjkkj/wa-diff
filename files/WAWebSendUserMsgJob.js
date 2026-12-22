__d(
  "WAWebSendUserMsgJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAeaModuleLoadObserver",
    "WAWebBizCoexUtils",
    "WAWebBotBaseGating",
    "WAWebDBDeviceListFanout",
    "WAWebDBUpdateMessageTable",
    "WAWebFetchResendMissingKeyJob",
    "WAWebLidMigrationUtils",
    "WAWebMsgFanoutTypes",
    "WAWebMsgGetters",
    "WAWebOfflineResumeSendBarrier",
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
    var e,
      s,
      u,
      c,
      d,
      m = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "SendReconciler",
        function () {
          return n("cr:627");
        },
      );
    async function p(t) {
      var n = t.chatId,
        r = t.metricReporter,
        a = t.msgProtobuf,
        i = t.msgRecord,
        l = t.scheduledMsgMetadata,
        p = o("WAWebOfflineResumeSendBarrier").getOfflineResumeSendBarrier();
      p != null && (await p);
      var g = i.data,
        h = g.botRespOrInvocationRevokeBotWid,
        y = g.id,
        C = g.invokedBotWid,
        b = g.protocolMessageKey,
        v = g.subtype,
        S = g.to;
      o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendUserMsg: sending ",
              "",
            ])),
          y,
        )
        .tags("messaging");
      var R = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        L = { wids: [S, R] };
      S != null &&
        S.isUser() &&
        (L.chatWidSetToIncludeHostedInFanoutOneToOneChatOnly = S);
      var E = await o("WAWebDBDeviceListFanout").getFanOutList(L);
      if (o("WAWebBotBaseGating").isBotEnabled())
        if (o("WAWebMsgGetters").getIsBotFeedbackMessage(i.data) && b != null) {
          var k;
          (!S.isBot() && b.participant != null
            ? (k = b.participant)
            : i.data.bizBotType != null
              ? (k = S)
              : (k = b.remote),
            (E = [
              o(
                "WAWebSimpleSignalPNToFBIDMigration",
              ).maybeReplaceDeprecatedBotPnWithFbid(k),
            ]));
        } else if (C && C != null && C.isBot()) {
          var I = C;
          E = [].concat(E, [I]);
        } else
          h &&
            h != null &&
            h.isBot() &&
            (v === "sender_revoke" || v === "admin_revoke") &&
            (E = [].concat(E, [h]));
      var T = m(),
        D =
          T != null
            ? await T.captureAeaSendBaseline({
                recipient: S,
                fanoutDevices: E,
                message: a,
                msgRecord: i,
              })
            : null,
        x,
        $;
      try {
        (D == null ? void 0 : D.isEnforced) !== !0 &&
          o("WAWebBizCoexUtils").fanoutListContainsHostedDevice(E) &&
          o("WAWebDBUpdateMessageTable").updateMessageTable(i.data.id, {
            senderOrRecipientAccountTypeHosted: !0,
          });
        var P = await o("WAWebSendMsgToDeviceList").sendMsgToDeviceList({
          chatId: n,
          deviceWids: E,
          metricReporter: r,
          msgProtobuf: a,
          msgRecord: i,
          option: { fanoutType: o("WAWebMsgFanoutTypes").FanoutType.CHAT },
          scheduledMsgMetadata: l,
          aeaBaseline: D,
        });
        ((x = P.ack), ($ = P.fanoutDevices));
      } finally {
        T == null || T.releaseAeaSendDecisionTurn(D);
      }
      _(S, x);
      var N = x,
        M = N.phash;
      if (M != null) {
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendUserMsg: phash mismatch, got server phash ",
                "",
              ])),
            M,
          )
          .tags("messaging");
        var w = o("WATimeUtils").unixTime();
        (o("WAWebPostMdDeviceSyncAckMetric").postMdDeviceSyncAckMetric({
          chatWid: S,
          msgProtobuf: a,
          msgRecord: i,
        }),
          (r.sendReporter = r.createSendReporter({
            isResend: !0,
            originalMessage: i.type === "message" ? i.data : void 0,
          })),
          Promise.resolve()
            .then(function () {
              if (!S.isLid())
                return o("WAWebFetchResendMissingKeyJob")
                  .fetchResendMissingKeys([S, R])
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
                [S, R],
                "message",
                M,
              );
            })
            .then(async function () {
              return f({
                ackTime: w,
                chatId: n,
                excludeList: $,
                metricReporter: r,
                msgProtobuf: a,
                msgRecord: i,
                scheduledMsgMetadata: l,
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
                  i.data.id.toString(),
                  i.data.type,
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
      return x;
    }
    function _(e, t) {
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
    async function f(e) {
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
    ((l.encryptAndSendUserMsg = p), (l.maybeRefreshLid = _));
  },
  98,
);
