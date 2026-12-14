__d(
  "WAWebSendScheduledMsgAction",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAPromiseReduce",
    "WAWebAttachMediaConstants",
    "WAWebAttachMediaGetters",
    "WAWebBackendRuntime",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebDBProcessMessage",
    "WAWebE2EProtoGenerator",
    "WAWebIsScheduledMessagesAvailableForChat",
    "WAWebLidMigrationFrontendUtils",
    "WAWebMessageSendPerfReporter",
    "WAWebMessageSendReporter",
    "WAWebMessageSendService",
    "WAWebMessageStoreService",
    "WAWebMsgCollection",
    "WAWebMsgInfoUtils",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebScheduledMsgConstants",
    "WAWebScheduledMsgLimitDialog.react",
    "WAWebScheduledMsgPreflight",
    "WAWebScheduledMsgRetryPicker",
    "WAWebScheduledMsgRevealKeyStore",
    "WAWebScheduledMsgSenderJob",
    "WAWebScheduledTextGroupPermissions",
    "WAWebSchemaMessage",
    "WAWebSendHdImagePair",
    "WAWebSendMsgRecordAction",
    "WAWebSendMsgResultAction",
    "WAWebSendTextMsgChatAction",
    "WAWebStateUtils",
    "WAWebUserMessageSendReporterFrontendDeps",
    "WAWebViewMode.flow",
    "WAWebWamMsgUtils",
    "WAWebWidToJid",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _;
    async function f(t) {
      var n = t.addSystemBubble,
        a = n === void 0 ? !0 : n,
        i = t.allowPreflightRetry,
        l = i === void 0 ? !1 : i,
        c = t.chat,
        d = t.onScheduled,
        m = t.options,
        p = m === void 0 ? {} : m,
        _ = t.retrying,
        h = _ === void 0 ? !1 : _,
        y = t.scheduledTimestampS,
        b = t.text;
      if (
        !o(
          "WAWebIsScheduledMessagesAvailableForChat",
        ).isScheduledMessagesAvailableForChat(c)
      )
        throw r("err")(
          "[scheduled_msg] Scheduled messages not available for this chat",
        );
      var v = o("WAWebStateUtils").unproxy(c);
      if (
        b == null ||
        b.trim() === "" ||
        !(await o("WAWebScheduledMsgPreflight").canScheduleMessage(
          o("WAWebWidToJid").widToChatJid(v.id),
          function () {
            return o(
              "WAWebScheduledMsgRetryPicker",
            ).openScheduledMsgRetryPicker({
              isGroup: c.id.isGroup(),
              scheduledTimestampS: y,
              onSchedule: function (t) {
                return f({
                  addSystemBubble: a,
                  allowPreflightRetry: l,
                  chat: c,
                  onScheduled: d,
                  options: p,
                  scheduledTimestampS: t,
                  text: b,
                });
              },
            });
          },
          l && a,
        ))
      )
        return !1;
      var S = await o("WAWebSendTextMsgChatAction").createTextMsgData(v, b, p);
      if (S == null) return !1;
      var R = babelHelpers.extends({}, S, {
        isScheduledMsg: !0,
        scheduledTimestampS: y,
        viewMode: o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE,
      });
      if (
        await o(
          "WAWebScheduledTextGroupPermissions",
        ).isScheduledTextGroupSendRestricted(v.id)
      )
        return (
          h ||
            (await o("WAWebScheduledMsgSenderJob").prepareScheduledMessage({
              chatId: o("WAWebWidToJid").widToChatJid(v.id),
              isLocalOnly: !0,
              msgId: R.id.toString(),
              msgProtobuf: o("WAWebE2EProtoGenerator").createMsgProtobuf(
                new (o("WAWebMsgModel").Msg)(R),
              ),
              scheduledTimestampS: y,
            })),
          !1
        );
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[scheduled_msg] Scheduling message for chat ",
            " at ",
            "",
          ])),
        v.id.toLogString(),
        String(y),
      );
      var L = o(
          "WAWebSendTextMsgChatAction",
        ).maybeCreateTextMsgRichTextFormatSendCommit(R, v.id),
        E = o("WAWebSendMsgResultAction").SendMsgResult.ERROR_UNKNOWN,
        k = null;
      try {
        var I;
        await o("WAWebLidMigrationFrontendUtils").validateMissingAccountLid(
          v,
          R,
          "addAndSendTextMsg",
        );
        var T = new (o("WAWebMsgModel").Msg)(R),
          D = !!((I = v.groupMetadata) != null && I.isLidAddressingMode),
          x = o("WAWebMsgInfoUtils").getGroupMessageSendReporterOptions(
            v.id,
            o("WAWebWamMsgUtils").msgIsLid(R, v.id, D),
          );
        ((T.wamMessageSendReporter = new (o(
          "WAWebMessageSendReporter",
        ).MessageSendReporter)(
          T,
          babelHelpers.extends({}, x, {
            frontendDeps: o("WAWebUserMessageSendReporterFrontendDeps")
              .USER_MESSAGE_SEND_REPORTER_FRONTEND_DEPS,
          }),
        )),
          (T.wamMessageSendPerfReporter = new (o(
            "WAWebMessageSendPerfReporter",
          ).MessageSendPerfReporter)({
            chatWid: T.to,
            mediaType: o("WAWebWamMsgUtils").getWamMediaType(T),
            messageType: o("WAWebWamMsgUtils").getWamMessageType(T),
          })),
          await o("WAWebOrchestratorNonPersistedJob")
            .createNonPersistedJob(
              "sendMessage",
              async function () {
                var e, t;
                ((e = T.wamMessageSendPerfReporter) == null ||
                  e.startSavedStage(),
                  await (
                    o("WAWebBackendRuntime").isWebDiBackendEnabled()
                      ? o("WAWebBackendRuntime").runtime(
                          o("WAWebMessageStoreService").MessageStoreService,
                        ).storeMessages
                      : o("WAWebDBProcessMessage").storeMessages
                  )([R], v.id),
                  (t = T.wamMessageSendPerfReporter) == null ||
                    t.postSavedStage());
                var n = await (
                  o("WAWebBackendRuntime").isWebDiBackendEnabled()
                    ? o("WAWebBackendRuntime").runtime(
                        o("WAWebMessageSendService").MessageSendService,
                      ).sendMsgRecord
                    : o("WAWebSendMsgRecordAction").sendMsgRecord
                )(T);
                return ((E = n.messageSendResult), (k = n.ackErrorCode), n);
              },
              { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
            )
            .waitUntilCompleted());
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to send scheduled message",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("scheduled-msg-send-error"),
          h && (await g(R.id)),
          e
        );
      }
      if (
        (k ===
          o("WAWebScheduledMsgConstants")
            .SCHEDULED_MSG_RESOURCE_LIMIT_NACK_CODE &&
          (h ||
            (await o("WAWebScheduledMsgRevealKeyStore").updateRevealKeyStatus(
              R.id.toString(),
              "FAILED",
              { needsSuccessNotice: a },
            )),
          o(
            "WAWebScheduledMsgLimitDialog.react",
          ).showScheduledMsgLimitReachedDialog()),
        h &&
          (k ===
            o("WAWebScheduledMsgConstants")
              .SCHEDULED_MSG_RESOURCE_LIMIT_NACK_CODE ||
            E !== o("WAWebSendMsgResultAction").SendMsgResult.OK))
      )
        return (await g(R.id), !1);
      if (E !== o("WAWebSendMsgResultAction").SendMsgResult.OK) return !1;
      if ((L == null || L(), d == null || d(R.id), a))
        try {
          await C(v);
        } catch (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Failed to add scheduled system message",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("scheduled-msg-sys-error");
        }
      return !0;
    }
    async function g(e) {
      var t,
        n = e.toString();
      (await o("WAWebSchemaMessage").getMessageTable().remove(n),
        (t = o("WAWebMsgCollection").MsgCollection.get(e)) == null ||
          t.delete(),
        await o("WAWebScheduledMsgRevealKeyStore").deleteRevealKey(n));
    }
    async function h(e, t, n) {
      var r = t.originalAttachment;
      return r != null &&
        t.mediaPrep != null &&
        t.state !== o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR &&
        (t.state !==
          o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.PROCESSING ||
          n.addEvenWhilePreparing === !0) &&
        o("WAWebSendHdImagePair").shouldSendAsHdImagePair(e, t, n)
        ? (t.startProvenanceDetection(e, n),
          o("WAWebSendHdImagePair").sendHdImagePair({
            chat: e,
            childPrep: t.mediaPrep,
            fileOrigin: t.fileOrigin,
            options: n,
            parentPlaceholderProps: o("WAWebAttachMediaGetters").getPreviewable(
              t,
            )
              ? o("WAWebSendHdImagePair").getParentPlaceholderProps(t)
              : void 0,
            source: r,
          }))
        : t.sendToChat({ chat: e, options: n });
    }
    async function y(e) {
      var t = e.addSystemBubble,
        n = t === void 0 ? !0 : t,
        a = e.chat,
        i = e.medias,
        l = e.opts,
        s = l === void 0 ? {} : l,
        u = e.scheduledTimestampS;
      if (
        !o(
          "WAWebIsScheduledMessagesAvailableForChat",
        ).isScheduledMediaAvailableForChat(a)
      )
        throw r("err")(
          "[scheduled_msg] Scheduled media not available for this chat",
        );
      if (i.length !== 0) {
        var _ = i.find(function (e) {
          var t = e.media;
          return !o("WAWebScheduledMsgConstants").SCHEDULABLE_MEDIA_TYPES.has(
            t.type,
          );
        });
        if (_ != null)
          throw r("err")(
            "[scheduled_msg] Cannot schedule media of type " + _.media.type,
          );
        if (s.isViewOnce === !0)
          throw r("err")("[scheduled_msg] Cannot schedule view-once media");
        var f =
          i.length > o("WAWebScheduledMsgConstants").MAX_MEDIA_MSGS_TO_SCHEDULE
            ? i.slice(
                0,
                o("WAWebScheduledMsgConstants").MAX_MEDIA_MSGS_TO_SCHEDULE,
              )
            : i;
        f.length < i.length &&
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg] Capping scheduled media from ",
                  " to ",
                  "",
                ])),
              String(i.length),
              String(
                o("WAWebScheduledMsgConstants").MAX_MEDIA_MSGS_TO_SCHEDULE,
              ),
            )
            .sendLogs("scheduled-media-capped");
        var g = o("WAWebStateUtils").unproxy(a);
        if (
          await o("WAWebScheduledMsgPreflight").canScheduleMessage(
            o("WAWebWidToJid").widToChatJid(g.id),
          )
        ) {
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] Scheduling ",
                " media message(s) for chat ",
                " at ",
                "",
              ])),
            String(f.length),
            g.id.toLogString(),
            String(u),
          );
          var y = g.composeQuotedMsg;
          g.composeQuotedMsg = null;
          var b = !1,
            v = !1,
            S = [];
          if (
            (await o("WAPromiseReduce").promiseReduce(
              f.map(function (e, t) {
                return { mediaItem: e, idx: t };
              }),
              async function (e, t) {
                var n = t.idx,
                  a = t.mediaItem;
                if (!v) {
                  var i = a.media,
                    l = {
                      type: i.type,
                      caption: i.caption,
                      mentionedJidList: a.mentionedJidList,
                      groupMentions: a.groupMentions,
                      addEvenWhilePreparing:
                        o("WAWebAttachMediaGetters").getPreviewable(i) &&
                        i.state ===
                          o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                            .PROCESSING,
                      quotedMsg: n === 0 ? y : void 0,
                      threadId: s.threadId,
                      isScheduledMsg: !0,
                      scheduledTimestampS: u,
                      viewMode:
                        o("WAWebViewMode.flow").ViewModeType.SCHEDULED_MESSAGE,
                    };
                  try {
                    var c = await h(g, i, l);
                    if (
                      c.ackErrorCode ===
                      o("WAWebScheduledMsgConstants")
                        .SCHEDULED_MSG_RESOURCE_LIMIT_NACK_CODE
                    ) {
                      ((v = !0), c.msg != null && S.push(c.msg.id.toString()));
                      return;
                    }
                    b =
                      b ||
                      c.messageSendResult ===
                        o("WAWebSendMsgResultAction").SendMsgResult.OK;
                  } catch (e) {
                    throw (
                      o("WALogger")
                        .ERROR(
                          m ||
                            (m = babelHelpers.taggedTemplateLiteralLoose([
                              "[scheduled_msg] Failed to send scheduled media message",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e))
                        .sendLogs("scheduled-media-send-error"),
                      e
                    );
                  }
                }
              },
              void 0,
            ),
            v &&
              (await Promise.all(
                S.map(function (e) {
                  return o(
                    "WAWebScheduledMsgRevealKeyStore",
                  ).updateRevealKeyStatus(e, "FAILED");
                }),
              ),
              o(
                "WAWebScheduledMsgLimitDialog.react",
              ).showScheduledMsgLimitReachedDialog()),
            n && b)
          )
            try {
              await C(g);
            } catch (e) {
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[scheduled_msg] Failed to add scheduled system message",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("scheduled-media-sys-error");
            }
        }
      }
    }
    async function C(e) {
      var t = o("WAWebContactSystemMsg").genNotificationMsg(e.id, {
        type: o("WAWebMsgType").MSG_TYPE.NOTIFICATION,
        kind: o("WAWebMsgType").MsgKind.Notification,
        subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
          .ScheduledMessageCreated,
        viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
        isNewMsg: !0,
      });
      try {
        await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageStoreService").MessageStoreService,
              ).storeMessages
            : o("WAWebDBProcessMessage").storeMessages
        )([t], e.id);
      } catch (e) {
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[scheduled_msg] persist ScheduledMessageCreated bubble -",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("scheduled-msg-sys-persist-error");
      }
      var n = new (o("WAWebMsgModel").Msg)(t);
      e.msgs.add(n);
    }
    ((l.sendScheduledTextMsgToChat = f), (l.sendScheduledMediaMsgToChat = y));
  },
  98,
);
