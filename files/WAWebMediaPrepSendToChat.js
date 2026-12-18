__d(
  "WAWebMediaPrepSendToChat",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebBotBaseGating",
    "WAWebChannelVideoServerTranscodeGating",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebCoreActionsODS",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaEntry",
    "WAWebMediaGetUploadOriginForChat",
    "WAWebMediaHandleUtils",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaPrepHelpers",
    "WAWebMediaPrepMediaProps",
    "WAWebMediaTypes",
    "WAWebMediaUpdateMsg",
    "WAWebMediaUploadEvents",
    "WAWebMediaUploadMediaWithPrep",
    "WAWebMediaUploadWithBackoff",
    "WAWebMessagePluginGenerateReportingTokenContent",
    "WAWebMessagingGatingUtils",
    "WAWebMmsMsgMediaType",
    "WAWebMsgDataUtils",
    "WAWebMsgType",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNullFunc",
    "WAWebPathfinderAccountToken",
    "WAWebPhotoSendPrepDiagnostics",
    "WAWebRecentStickerCollectionMd",
    "WAWebSchemaChat",
    "WAWebSendMsgChatAction",
    "WAWebSendMsgResultAction",
    "WAWebSpoilerFormatRegex",
    "WAWebSpoilerGating",
    "WAWebWamEnumMessageSendResultType",
    "err",
    "getErrorSafe",
    "nullthrows",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = r("requireDeferred")("WAWebNewsletterSendMsgAction").__setRef(
        "WAWebMediaPrepSendToChat",
      ),
      y = r("requireDeferred")("WAWebSendStatusMsgAction").__setRef(
        "WAWebMediaPrepSendToChat",
      );
    async function C(e) {
      var t,
        n = e.isNewsletterMsg === !0 || e.isNewsletterStatus === !0;
      if (e.provenanceDetectionPromise == null || !n) return e.aiProvenance;
      var r = await e.provenanceDetectionPromise.catch(
        o("WAWebNullFunc").returnNull,
      );
      return (t = r == null ? void 0 : r.provenance) != null ? t : null;
    }
    function b(e) {
      var t = e.baseProps,
        n = e.chat,
        a = e.options,
        i = e.prep;
      return (
        (a.chatWid = n.id),
        (a.downloadOrigin = o("WAWebMediaPrepHelpers").getDownloadOriginForChat(
          n,
          t,
        )),
        (a.isNewsletterMsg = o("WAWebChatGetters").getIsNewsletter(n)),
        r("WAWebMediaPrepMediaProps")(i, a)
      );
    }
    async function v(t) {
      var n,
        a,
        i = t.chat,
        l = t.earlyUpload,
        f = t.options,
        g = t.prep;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "Media:sendToChat chat ",
            "",
          ])),
        i.id.toLogString(),
      );
      var v = o(
        "WAWebPathfinderAccountToken",
      ).resolvePathfinderCaptureAccountToken(f.pathfinderAccountToken);
      try {
        if (!i.id.isStatus()) {
          var I = await o("WAWebSchemaChat")
            .getChatTable()
            .get(i.id.toString());
          if (I == null) {
            var T;
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "sendMediaMsgToChat: chat ",
                    " not in DB. lid: ",
                    "",
                  ])),
                i.id.toLogString(),
                (T = i.accountLid) == null ? void 0 : T.toLogString(),
              )
              .sendLogs("send-media-chat-not-found")
              .tags("missing-lid");
          } else
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "sendMediaMsgToChat: chat ",
                  " found in DB. has account lid: ",
                  "",
                ])),
              i.id.toLogString(),
              I.accountLid != null,
            );
        }
      } catch (e) {
        o("WALogger").ERROR(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "sendMediaMsgToChat: failed to check if chat exists",
            ])),
        );
      }
      var D = f.caption,
        x = f.footer,
        $ = f.quotedMsg ? f.quotedMsg.msgContextInfo(i.id) : {},
        P = (n = f.productMsgOptions) != null ? n : {},
        N = o("WAWebChatEphemerality").getAfterReadEnvelopeForChat(i),
        M = N.afterReadDuration,
        w = N.ephemeralDuration,
        A = o("WAWebChatEphemerality").isEphemeralSettingOn(i) ? w : void 0,
        F = o("WAWebChatEphemerality").getEphemeralSettingTimestamp(i),
        O = o("WAWebChatEphemerality").getDisappearingModeInitiator(i),
        B =
          o("WAWebSpoilerFormatRegex").hasSpoilerMarkup(D != null ? D : null) &&
          o("WAWebSpoilerGating").isSpoilerSenderEnabledForDestination(
            i.id.isStatus(),
            f.isNewsletterStatus === !0,
          ),
        W,
        q = !1;
      i.isCAGAdmin() && (q = !0);
      var U = (a = f.type) != null ? a : g.baseType;
      o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
        o(
          "WAWebMessagePluginGenerateReportingTokenContent",
        ).isMsgTypeReportingTokenCompatible(U) &&
        (q = !0);
      var V =
        i.id.isBot() &&
        (o("WAWebBotBaseGating").isBotEnabled() || i.id.isSupportAgentBot());
      (V && (q = !0),
        q && (W = self.crypto.getRandomValues(new Uint8Array(32))));
      var H = babelHelpers.extends(
        {},
        await o("WAWebMsgDataUtils").genOutgoingMsgData(i, U),
        {
          type: U,
          caption: D,
          footer: x,
          quotedMsg: $.quotedMsg,
          quotedParticipant: $.quotedParticipant,
          quotedStanzaID: $.quotedStanzaID,
          quotedRemoteJid: $.quotedRemoteJid,
          mentionedJidList: f.mentionedJidList,
          groupMentions: f.groupMentions,
          isForwarded: f.isForwarded,
          forwardingScore: f.forwardingScore,
          forwardReachScore: f.forwardReachScore,
          forwardedNewsletterMessageInfo: f.forwardedNewsletterMessageInfo,
          forwardedAiBotMessageInfo: f.forwardedAiBotMessageInfo,
          aiProvenance: f.aiProvenance,
          multicast: f.multicast,
          forwardedFromWeb: f.forwardedFromWeb,
          ctwaContext: f.ctwaContext,
          ephemeralDuration: A,
          ephemeralSettingTimestamp: F,
          disappearingModeInitiator: O,
          afterReadDuration: M,
          isSpoiler: B,
          messageSecret: W,
          botPersonaId: f.botPersonaId,
          aiMediaCollectionInfo: f.aiMediaCollectionInfo,
          botMetricsMetadata: f.botMetricsMetadata,
          aiThreadInfo: f.aiThreadInfo,
          isAvatar: f.isAvatar,
          isAiSticker: f.isAiSticker,
          stickerAudio: f.stickerAudio,
          mediaHandle: o("WAWebMediaHandleUtils").combineMediaHandles(
            null,
            f.stickerAudioMediaHandle,
          ),
          viewMode: f.viewMode,
          parentMsgKey: f.parentMsgKey,
          associationType: f.associationType,
          pairedMediaType: f.pairedMediaType,
          isQuestion: f.isQuestion,
          questionReplyQuotedMessage: f.questionReplyQuotedMessage,
          interactiveAnnotations: f.interactiveAnnotations,
          qrUrl: f.qrUrl,
          threadIds: f.threadId != null ? [f.threadId] : void 0,
          statusAttributions: f.statusAttributions,
          isScheduledMsg: f.isScheduledMsg,
          scheduledTimestampS: f.scheduledTimestampS,
        },
        P,
      );
      if (f.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK) {
        var G;
        ((H.description = f.description),
          (H.isCaptionByUser = !!f.caption),
          (H.thumbnailSha256 = f.thumbnailSha256),
          (H.stickers = f.stickers),
          (H.stickerPackPublisher = f.publisher),
          (H.size = (G = f.fileLength) != null ? G : 0),
          (H.stickerPackId = f.stickerPackId),
          (H.thumbnailDirectPath = f.thumbnailDirectPath),
          (H.thumbnailEncSha256 = f.thumbnailEncSha256),
          (H.trayIconFileName = f.trayIconFileName),
          (H.stickerPackSize = f.stickerPackSize),
          (H.stickerPackChannelOrigin = f.stickerPackChannelOrigin));
      }
      (f.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
        f.caption &&
        (H.isCaptionByUser = !0),
        f.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
          ((H.nativeFlowInteractiveMsg = f.nativeFlowInteractiveMsg),
          (H.nativeFlowName = f.nativeFlowName),
          (H.interactiveHeader = f.interactiveHeader),
          (H.interactiveType = f.interactiveType),
          (H.interactivePayload = f.interactivePayload)),
        f.isWamoSub === !0 && (H.isWamoSub = !0),
        f.isViewOnce === !0 && (H.isViewOnce = !0),
        k(f.onMsgKeyCreated, H.id));
      var z,
        j,
        K = o(
          "WAWebPhotoSendPrepDiagnostics",
        ).createPhotoSendPrepDiagnosticScope(),
        Q = "idle";
      async function X(e) {
        ((z = e), (Q = "preparing"));
        var t = await C(f);
        ((Q = "uploading"),
          L(function () {
            return o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
              "upload_start",
              e.unsafe(),
            );
          }),
          (f.earlyUpload = l),
          (f.isMediaCryptoExpectedForChat = o(
            "WAWebMediaCryptoEligibilityUtils",
          ).isMediaCryptoExpectedForChat(i)),
          (f.uploadOriginForChat = r("WAWebMediaGetUploadOriginForChat")(i)));
        var n = e.mediaObject,
          a = function () {
            return o("WAWebMediaUploadMediaWithPrep").uploadMediaWithPrep(
              e,
              f,
              K,
            );
          },
          s = await o("WAWebMediaUploadWithBackoff").uploadMediaWithBackoff(
            e,
            a,
          ),
          u = s.body,
          c = s.mediaResult,
          d = s.mmsThumbnailData,
          m = c.kind,
          p = c.mediaEntry;
        if (
          ((j = m),
          c.kind === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
            o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
              error: c.error,
              msg: e,
            }),
          !p)
        )
          throw r("err")("upload failed: media entry was not created");
        return (
          (Q = "uploaded"),
          L(function () {
            return o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
              "upload_end",
              z.unsafe(),
            );
          }),
          await r("WAWebMediaUpdateMsg")(
            z,
            babelHelpers.extends(
              {
                aiProvenance: t,
                deprecatedMms3Url: p.deprecatedMms3Url,
                directPath: p.directPath,
                mediaKey: p.getMediaKey(),
                mediaKeyTimestamp: p.getMediaKeyTimestamp(),
                filehash: r("nullthrows")(n).filehash,
                encFilehash: p.getEncfilehash(),
                size: r("nullthrows")(n).size,
                streamingSidecar: p.sidecar,
                firstFrameSidecar: p.firstFrameSidecar,
                body: u,
                stickerSentTs: o("WATimeUtils").unixTimeMs(),
                mediaHandle: o("WAWebMediaHandleUtils").combineMediaHandles(
                  p instanceof o("WAWebMediaEntry").UnencryptedMediaEntry
                    ? p.handle
                    : null,
                  f.stickerAudioMediaHandle,
                ),
                metadataUrl:
                  p instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
                  p.metadataUrl != null &&
                  o(
                    "WAWebChannelVideoServerTranscodeGating",
                  ).isChannelVideoServerTranscodeUploadEnabled()
                    ? p.metadataUrl
                    : null,
                dashManifestUrl:
                  p instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
                  p.dashManifestUrl != null &&
                  o(
                    "WAWebChannelVideoServerTranscodeGating",
                  ).isChannelVideoServerTranscodeUploadEnabled()
                    ? p.dashManifestUrl
                    : void 0,
              },
              d,
            ),
          ),
          z
        );
      }
      var Y;
      if (f.addEvenWhilePreparing === !0) {
        var J = f.placeholderProps || {},
          Z = babelHelpers.extends({}, J, H),
          ee = function (t) {
            return (
              (z = t),
              (Q = "preparing"),
              b({ baseProps: H, chat: i, options: f, prep: g })
                .then(function (e) {
                  return r("WAWebMediaUpdateMsg")(
                    z,
                    f.useBasePropsType === !0
                      ? babelHelpers.extends({}, e, { type: H.type })
                      : e,
                  );
                })
                .then(function () {
                  return X(z);
                })
            );
          };
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebChatGetters").getIsNewsletter(i)
          ? f.isNewsletterStatus === !0
            ? (Y = r("JSResourceForInteraction")(
                "WAWebNewsletterSendStatusAction",
              )
                .__setRef("WAWebMediaPrepSendToChat")
                .load()
                .then(function (e) {
                  return e.sendNewsletterStatusMediaMsgAction(
                    Z,
                    ee,
                    f.statusPostFunnelContext,
                  );
                }))
            : (Y = h.load().then(function (e) {
                return e.sendNewsletterMediaMsg(i, Z, ee);
              }))
          : i.id.isStatus()
            ? (Y = y.load().then(function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: ee,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: Z,
                });
              }))
            : (Y = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, Z, ee, {
                pathfinderAccountToken: v,
              })[1]);
      } else {
        var te = b({ baseProps: H, chat: i, options: f, prep: g }).then(
          function (e) {
            var t = f.useBasePropsType === !0 ? H.type : e.type;
            return babelHelpers.extends({}, H, e, { type: t });
          },
        );
        if (
          (te.catch(function () {
            Q = "preparing";
          }),
          o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
            o("WAWebChatGetters").getIsNewsletter(i))
        )
          if (f.isNewsletterStatus === !0) {
            var ne = await te;
            Y = r("JSResourceForInteraction")("WAWebNewsletterSendStatusAction")
              .__setRef("WAWebMediaPrepSendToChat")
              .load()
              .then(function (e) {
                return e.sendNewsletterStatusMediaMsgAction(
                  ne,
                  X,
                  f.statusPostFunnelContext,
                );
              });
          } else
            Y = h.load().then(async function (e) {
              return e.sendNewsletterMediaMsg(i, await te, X);
            });
        else
          i.id.isStatus()
            ? (Y = y.load().then(async function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: X,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: await te,
                });
              }))
            : H.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
              ? (Y = o("WAWebSendMsgChatAction").addAndSendMsgToChat(
                  i,
                  await te,
                  X,
                  { pathfinderAccountToken: v },
                )[1])
              : (Y = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, te, X, {
                  pathfinderAccountToken: v,
                })[1]);
      }
      return Y.then(function (e) {
        return { result: e, error: null };
      })
        .catch(function (e) {
          return { result: null, error: e };
        })
        .then(function (e) {
          var t,
            n = e.error,
            r = e.result;
          if (
            (r == null ? void 0 : r.messageSendResult) ===
            o("WAWebSendMsgResultAction").SendMsgResult.OK
          )
            return (
              z.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER &&
                z.isAvatar !== !0 &&
                o(
                  "WAWebRecentStickerCollectionMd",
                ).RecentStickerCollectionMd.addStickerWithMediaData(z),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .OK,
                msg: z,
              }
            );
          z && (z.ack = o("WAWebAck").ACK.FAILED);
          var a =
            (t = z) == null || (t = t.mediaObject) == null
              ? void 0
              : t.uploadStage;
          if (
            (L(function () {
              var e, t;
              return R({
                error: n,
                phase: Q,
                request:
                  (e = (t = z) == null ? void 0 : t.unsafe()) != null ? e : H,
                uploadResultKind: j,
              });
            }),
            z &&
              o("WAWebMmsMsgMediaType").getMsgMediaType(z) ===
                o("WAWebMediaTypes").OUTWARD_TYPES.STICKER)
          ) {
            var i = a || "undefined";
            j === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "Sticker:sendToChat failed with expressions panel enabled",
                    ])),
                )
                .tags("non-sad")
                .sendLogs(
                  "sticker-send-fail-with-expressions-panel-enabled-uploadStage-" +
                    i,
                  { sampling: 0.01 },
                );
          }
          if (
            j === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION
          ) {
            var l;
            return (
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "Media:sendToChat canceled",
                  ])),
              ),
              (l = z.wamMessageSendReporter) == null ||
                l.postFailure({
                  result: o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_CANCELLED,
                  isTerminal: !0,
                }),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .ERROR_CANCELLED,
              }
            );
          }
          if (
            (o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "Media:sendToChat err res=",
                  " stage=",
                  " kind=",
                  " err=",
                  "",
                ])),
              r,
              a,
              j,
              String(n),
            ),
            a != null)
          )
            switch (a) {
              case o("WAWebMediaTypes").UploadStage.NEED_UPLOAD:
              case o("WAWebMediaTypes").UploadStage.ERROR_TOO_LARGE:
              case o("WAWebMediaTypes").UploadStage.ERROR_FORBIDDEN:
              case o("WAWebMediaTypes").UploadStage.ERROR_THROTTLED:
                return (
                  S({ error: n, msgType: U, options: f, scope: K }),
                  {
                    messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(
                      z,
                    ),
                    msg: z,
                  }
                );
              case o("WAWebMediaTypes").UploadStage.ERROR_MISSING:
                return (
                  o("WAWebCoreActionsODS").logMsgSendError(),
                  o("WAWebCoreActionsODS").logMsgSendErrorUpload(),
                  E(
                    z,
                    o("WAWebWamEnumMessageSendResultType")
                      .MESSAGE_SEND_RESULT_TYPE.ERROR_EXPIRED,
                  ),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_EXPIRED,
                    msg: z,
                  }
                );
              default:
            }
          return j === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR
            ? {
                messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(z),
                msg: z,
              }
            : r != null
              ? z != null
                ? babelHelpers.extends({}, r, { msg: z })
                : r
              : (z &&
                  o("WAWebMmsMsgMediaType").getMsgMediaType(z) ===
                    o("WAWebMediaTypes").OUTWARD_TYPES.STICKER &&
                  o("WALogger")
                    .ERROR(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "Sticker:sendToChat failed with unknown error",
                        ])),
                    )
                    .sendLogs("sticker-send-fail-unknown-expression-panels"),
                o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                  originalMsgType: U,
                  forwardedFromWeb: f.forwardedFromWeb === !0,
                  pairedMediaType: f.pairedMediaType,
                  phase: "unexpected_pipeline",
                  scope: K,
                  error: n,
                }),
                o("WAWebCoreActionsODS").logMsgSendError(),
                E(
                  z,
                  o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
                ),
                {
                  messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                    .ERROR_UNKNOWN,
                });
        });
    }
    function S(e) {
      var t = e.error,
        n = e.msgType,
        r = e.options,
        a = e.scope;
      t != null &&
        o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
          originalMsgType: n,
          forwardedFromWeb: r.forwardedFromWeb === !0,
          pairedMediaType: r.pairedMediaType,
          phase: "stale_upload_failure",
          scope: a,
          error: t,
        });
    }
    function R(e) {
      var t = e.error,
        n = e.phase,
        r = e.request,
        a = e.uploadResultKind;
      if (n !== "idle") {
        if (n === "uploaded") {
          o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
            "post_upload_failed",
            r,
          );
          return;
        }
        if (
          a === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION
        ) {
          o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
            "upload_cancelled",
            r,
          );
          return;
        }
        (a === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR ||
          t != null) &&
          o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
            "upload_failed",
            r,
            n === "uploading" ? "upload" : "prep",
          );
      }
    }
    function L(e) {
      try {
        e();
      } catch (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "Media:sendToChat upload listener failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("media-send-upload-listener-failed");
      }
    }
    function E(e, t) {
      var n = e == null ? void 0 : e.wamMessageSendReporter;
      n == null || n.isPosted() || n.postFailure({ result: t, isTerminal: !0 });
    }
    function k(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "Media:sendToChat onMsgKeyCreated failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("media-send-on-msg-key-created-failed");
      }
    }
    l.default = v;
  },
  98,
);
