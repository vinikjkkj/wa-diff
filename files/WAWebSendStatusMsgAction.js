__d(
  "WAWebSendStatusMsgAction",
  [
    "invariant",
    "WALogger",
    "WAWebAck",
    "WAWebAutoCrosspostAction",
    "WAWebBackendRuntime",
    "WAWebDBProcessMessage",
    "WAWebEncryptAndSendStatusMsg",
    "WAWebLidStatusMigrationUtils",
    "WAWebMessageSendPerfReporter",
    "WAWebMessageStoreService",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebOutgoingMessage",
    "WAWebPostSendStatusFailure",
    "WAWebSendMsgMetricReporter",
    "WAWebSendMsgResultAction",
    "WAWebSendMsgTypes",
    "WAWebStatusCollection",
    "WAWebStatusCustomListUtils",
    "WAWebStatusLoggingUtils",
    "WAWebStatusMsgDataUtils",
    "WAWebStatusPosterActionsLogger",
    "WAWebUserMessageSendReporterFrontendDeps",
    "WAWebUserPrefsStatus",
    "WAWebUserPrefsStatusType",
    "WAWebUserUtils",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamEnumStatusContentType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u, c, d, m, p, _, f, g, h;
    function y(e) {
      switch (e) {
        case "chat":
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.TEXT;
        case "image":
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.PHOTO;
        case "video":
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.VIDEO;
        case "gif":
        case "sticker":
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.GIF;
        case "ptt":
        case "audio":
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.VOICE;
        default:
          return o("WAWebWamEnumStatusContentType").STATUS_CONTENT_TYPE.PHOTO;
      }
    }
    async function C(t, n) {
      var r, a, i, l, c;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "sendStatusTextMsgAction: start to send text message",
          ])),
      );
      var d = await S(),
        m = await o("WAWebStatusMsgDataUtils").createTextStatusMsgData(t);
      m != null || s(0, 73062);
      var p = L(m, d),
        _ = new (o("WAWebMsgModel").Msg)(p);
      _.wamMessageSendPerfReporter = new (o(
        "WAWebMessageSendPerfReporter",
      ).MessageSendPerfReporter)({
        chatWid: _.to,
        mediaType: o("WAWebWamMsgUtils").getWamMediaType(_),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(_),
      });
      var f = o("WAWebSendMsgMetricReporter").createMsgModelMetricReporter(
        _,
        o("WAWebUserMessageSendReporterFrontendDeps")
          .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
      );
      return (
        (f.sendReporter =
          (r = f.sendReporter) != null ? r : f.createSendReporter()),
        (a = f.sendPerfReporter) == null || a.startRenderedStage(),
        o("WAWebStatusCollection").StatusCollection.handleUpdate(p, !1),
        await o("WAWebStatusCollection").StatusCollection.addStatusMessages(
          _.author,
          [_],
        ),
        (i = f.sendPerfReporter) == null || i.postRenderedStage(),
        (l = f.sendPerfReporter) == null || l.startSavedStage(),
        await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageStoreService").MessageStoreService,
              ).storeMessages
            : o("WAWebDBProcessMessage").storeMessages
        )([p], _.to),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "sendStatusTextMsgAction: store text message",
            ])),
        ),
        (c = f.sendPerfReporter) == null || c.postSavedStage(),
        v({
          audience: d,
          funnelContext: n,
          metricsReporter: f,
          msg: _,
          msgData: p,
          retryCount: 0,
        })
      );
    }
    async function b(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        _ = e.beforeSend,
        f = e.funnelContext,
        g = e.mediaMsgData;
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "sendStatusMediaMsgAction: start to send status message",
          ])),
      );
      var h = await S(),
        y = babelHelpers.extends({}, g, {
          id: new (r("WAWebMsgKey"))({
            fromMe: g.id.fromMe,
            remote: g.id.remote,
            id: g.id.id,
            participant: g.id.participant
              ? o("WAWebLidStatusMigrationUtils").matWidConvert(
                  g.id.participant,
                )
              : void 0,
          }),
          from: o("WAWebLidStatusMigrationUtils").matWidConvert(g.from),
          author: o("WAWebUserUtils").getMeLidUserOrThrow(),
          canBeReshared: !1,
        }),
        C = L(y, h),
        b = new (o("WAWebMsgModel").Msg)(C);
      b.wamMessageSendPerfReporter = new (o(
        "WAWebMessageSendPerfReporter",
      ).MessageSendPerfReporter)({
        chatWid: b.to,
        mediaType: o("WAWebWamMsgUtils").getWamMediaType(b),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(b),
      });
      var R = o("WAWebSendMsgMetricReporter").createMsgModelMetricReporter(
        b,
        o("WAWebUserMessageSendReporterFrontendDeps")
          .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
      );
      ((R.sendReporter =
        (t = R.sendReporter) != null ? t : R.createSendReporter()),
        (n = R.sendPerfReporter) == null || n.startRenderedStage(),
        o("WAWebStatusCollection").StatusCollection.handleUpdate(C, !1),
        await o("WAWebStatusCollection").StatusCollection.addStatusMessages(
          b.author,
          [b],
        ),
        (a = R.sendPerfReporter) == null || a.postRenderedStage(),
        (i = R.sendPerfReporter) == null || i.startSavedStage(),
        await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageStoreService").MessageStoreService,
              ).storeMessages
            : o("WAWebDBProcessMessage").storeMessages
        )([C], b.to),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "sendStatusMediaMsgAction: store media message",
            ])),
        ),
        (l = R.sendPerfReporter) == null || l.postSavedStage(),
        (s = R.sendPerfReporter) == null || s.startReadyToSendStage(),
        await b.waitForPrep());
      try {
        await _(b);
      } catch (e) {
        var E;
        return (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[status] failed to send status message with ",
                  "",
                ])),
              e,
            )
            .sendLogs("status-send-media-error"),
          (E = R.sendReporter) == null ||
            E.postFailure({
              result: o("WAWebWamEnumMessageSendResultType")
                .MESSAGE_SEND_RESULT_TYPE.ERROR_UPLOAD,
              isTerminal: !0,
            }),
          {
            messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
              .ERROR_UPLOAD,
          }
        );
      }
      return (
        (u = R.sendPerfReporter) == null || u.postReadyToSendStage(),
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "sendStatusMediaMsgAction: media prep done for status message",
            ])),
        ),
        v({
          audience: h,
          funnelContext: f,
          metricsReporter: R,
          msg: b,
          msgData: C,
          retryCount: 0,
        })
      );
    }
    async function v(e) {
      var t = e.audience,
        n = e.funnelContext,
        a = e.metricsReporter,
        i = e.msg,
        l = e.msgData,
        s = e.retryCount,
        u = s === void 0 ? 0 : s;
      o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "_sendStatusMessage: send status message ",
            "",
          ])),
        i.id,
      );
      var c = new (o(
          "WAWebStatusPosterActionsLogger",
        ).StatusPosterActionsLogger)(n == null ? void 0 : n.sessionId),
        d = y(i.type),
        m = await o("WAWebStatusLoggingUtils").statusIdForLoggingOrUndefined(
          i,
          "status-send-status-id-failed",
        );
      c.logPostStatusRequest({
        contentType: d,
        entryPoint: n == null ? void 0 : n.entryPoint,
        retryCount: u,
        statusId: m,
      });
      var p = {
        type: o("WAWebSendMsgTypes").SendMessageRecordType.Message,
        data: i,
      };
      try {
        var C,
          b = await R(t),
          v = o("WAWebOutgoingMessage").createOutgoingMessageProtobuf(
            o("WAWebOutgoingMessage").OutgoingMessageOriginType.Status,
            p,
          );
        return (
          o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "_sendStatusMessage: generate protobuf",
              ])),
          ),
          await o("WAWebEncryptAndSendStatusMsg").encryptAndSendStatusMsg({
            audience: b,
            metricsReporter: a,
            msgProtobuf: v,
            sendMsgRecord: p,
          }),
          (C = a.sendReporter) == null || C.postSuccess(),
          i.updateAck(o("WAWebAck").ACK.SENT),
          c.logPostStatusSuccess(d, m, n == null ? void 0 : n.entryPoint),
          b.setting !==
            o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList &&
            o("WAWebAutoCrosspostAction").triggerAutoCrosspostIfEnabled(i),
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "_sendStatusMessage: done",
              ])),
          ),
          {
            messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult.OK,
            msg: i,
          }
        );
      } catch (e) {
        i.updateAck(o("WAWebAck").ACK.FAILED);
        var S = r("getErrorSafe")(e);
        (c.logPostStatusFailure({
          contentType: d,
          entryPoint: n == null ? void 0 : n.entryPoint,
          failureReason: S == null ? void 0 : S.message,
          retryCount: u,
        }),
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "_sendStatusMessage: failed with ",
                "",
              ])),
            e,
          ));
        var L = await o("WAWebUserPrefsStatus").getStatusPrivacySetting();
        return o("WAWebPostSendStatusFailure").postStatusSendFailure(S, a, L);
      }
    }
    async function S() {
      return (await o("WAWebUserPrefsStatus").getStatusPrivacySetting()) ===
        o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList
        ? o("WAWebUserPrefsStatus").getStatusList()
        : null;
    }
    async function R(e) {
      var t = await o("WAWebUserPrefsStatus").getStatusList();
      if (e == null) return t;
      var n = new Set(t.list.map(String));
      return babelHelpers.extends({}, e, {
        list: e.list.filter(function (e) {
          return n.has(String(e));
        }),
      });
    }
    function L(e, t) {
      var n = t == null ? void 0 : t.customList,
        r =
          n != null
            ? o("WAWebStatusCustomListUtils").toStatusAudienceMetadata(n)
            : null;
      return r != null
        ? babelHelpers.extends({}, e, { statusAudienceMetadata: r })
        : e;
    }
    ((l.getContentTypeForLogging = y),
      (l.sendStatusTextMsgAction = C),
      (l.sendStatusMediaMsgAction = b));
  },
  98,
);
