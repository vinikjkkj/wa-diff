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
          var k = await o("WAWebSchemaChat")
            .getChatTable()
            .get(i.id.toString());
          if (k == null) {
            var I;
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "sendMediaMsgToChat: chat ",
                    " not in DB. lid: ",
                    "",
                  ])),
                i.id.toLogString(),
                (I = i.accountLid) == null ? void 0 : I.toLogString(),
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
              k.accountLid != null,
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
      var T = f.caption,
        D = f.footer,
        x = f.quotedMsg ? f.quotedMsg.msgContextInfo(i.id) : {},
        $ = (n = f.productMsgOptions) != null ? n : {},
        P = o("WAWebChatEphemerality").getAfterReadEnvelopeForChat(i),
        N = P.afterReadDuration,
        M = P.ephemeralDuration,
        w = o("WAWebChatEphemerality").isEphemeralSettingOn(i) ? M : void 0,
        A = o("WAWebChatEphemerality").getEphemeralSettingTimestamp(i),
        F = o("WAWebChatEphemerality").getDisappearingModeInitiator(i),
        O =
          o("WAWebSpoilerFormatRegex").hasSpoilerMarkup(T != null ? T : null) &&
          o("WAWebSpoilerGating").isSpoilerSenderEnabledForDestination(
            i.id.isStatus(),
            f.isNewsletterStatus === !0,
          ),
        B,
        W = !1;
      i.isCAGAdmin() && (W = !0);
      var q = (a = f.type) != null ? a : g.baseType;
      o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
        o(
          "WAWebMessagePluginGenerateReportingTokenContent",
        ).isMsgTypeReportingTokenCompatible(q) &&
        (W = !0);
      var U =
        i.id.isBot() &&
        (o("WAWebBotBaseGating").isBotEnabled() || i.id.isSupportAgentBot());
      (U && (W = !0),
        W && (B = self.crypto.getRandomValues(new Uint8Array(32))));
      var V = babelHelpers.extends(
        {},
        await o("WAWebMsgDataUtils").genOutgoingMsgData(i, q),
        {
          type: q,
          caption: T,
          footer: D,
          quotedMsg: x.quotedMsg,
          quotedParticipant: x.quotedParticipant,
          quotedStanzaID: x.quotedStanzaID,
          quotedRemoteJid: x.quotedRemoteJid,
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
          ephemeralDuration: w,
          ephemeralSettingTimestamp: A,
          disappearingModeInitiator: F,
          afterReadDuration: N,
          isSpoiler: O,
          messageSecret: B,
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
        $,
      );
      if (f.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK) {
        var H;
        ((V.description = f.description),
          (V.isCaptionByUser = !!f.caption),
          (V.thumbnailSha256 = f.thumbnailSha256),
          (V.stickers = f.stickers),
          (V.stickerPackPublisher = f.publisher),
          (V.size = (H = f.fileLength) != null ? H : 0),
          (V.stickerPackId = f.stickerPackId),
          (V.thumbnailDirectPath = f.thumbnailDirectPath),
          (V.thumbnailEncSha256 = f.thumbnailEncSha256),
          (V.trayIconFileName = f.trayIconFileName),
          (V.stickerPackSize = f.stickerPackSize),
          (V.stickerPackChannelOrigin = f.stickerPackChannelOrigin));
      }
      (f.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
        f.caption &&
        (V.isCaptionByUser = !0),
        f.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
          ((V.nativeFlowInteractiveMsg = f.nativeFlowInteractiveMsg),
          (V.nativeFlowName = f.nativeFlowName),
          (V.interactiveHeader = f.interactiveHeader),
          (V.interactiveType = f.interactiveType),
          (V.interactivePayload = f.interactivePayload)),
        f.isWamoSub === !0 && (V.isWamoSub = !0),
        f.isViewOnce === !0 && (V.isViewOnce = !0),
        E(f.onMsgKeyCreated, V.id));
      var G,
        z,
        j = o(
          "WAWebPhotoSendPrepDiagnostics",
        ).createPhotoSendPrepDiagnosticScope(),
        K = "idle";
      async function Q(e) {
        ((G = e), (K = "preparing"));
        var t = await C(f);
        ((K = "uploading"),
          R(function () {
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
              j,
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
          ((z = m),
          c.kind === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
            o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
              error: c.error,
              msg: e,
            }),
          !p)
        )
          throw r("err")("upload failed: media entry was not created");
        return (
          (K = "uploaded"),
          R(function () {
            return o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
              "upload_end",
              G.unsafe(),
            );
          }),
          await r("WAWebMediaUpdateMsg")(
            G,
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
          G
        );
      }
      var X;
      if (f.addEvenWhilePreparing === !0) {
        var Y = f.placeholderProps || {},
          J = babelHelpers.extends({}, Y, V),
          Z = function (t) {
            return (
              (G = t),
              (K = "preparing"),
              b({ baseProps: V, chat: i, options: f, prep: g })
                .then(function (e) {
                  return r("WAWebMediaUpdateMsg")(
                    G,
                    f.useBasePropsType === !0
                      ? babelHelpers.extends({}, e, { type: V.type })
                      : e,
                  );
                })
                .then(function () {
                  return Q(G);
                })
            );
          };
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebChatGetters").getIsNewsletter(i)
          ? f.isNewsletterStatus === !0
            ? (X = r("JSResourceForInteraction")(
                "WAWebNewsletterSendStatusAction",
              )
                .__setRef("WAWebMediaPrepSendToChat")
                .load()
                .then(function (e) {
                  return e.sendNewsletterStatusMediaMsgAction(
                    J,
                    Z,
                    f.statusPostFunnelContext,
                  );
                }))
            : (X = h.load().then(function (e) {
                return e.sendNewsletterMediaMsg(i, J, Z);
              }))
          : i.id.isStatus()
            ? (X = y.load().then(function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: Z,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: J,
                });
              }))
            : (X = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, J, Z, {
                pathfinderAccountToken: v,
              })[1]);
      } else {
        var ee = b({ baseProps: V, chat: i, options: f, prep: g }).then(
          function (e) {
            var t = f.useBasePropsType === !0 ? V.type : e.type;
            return babelHelpers.extends({}, V, e, { type: t });
          },
        );
        if (
          (ee.catch(function () {
            K = "preparing";
          }),
          o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
            o("WAWebChatGetters").getIsNewsletter(i))
        )
          if (f.isNewsletterStatus === !0) {
            var te = await ee;
            X = r("JSResourceForInteraction")("WAWebNewsletterSendStatusAction")
              .__setRef("WAWebMediaPrepSendToChat")
              .load()
              .then(function (e) {
                return e.sendNewsletterStatusMediaMsgAction(
                  te,
                  Q,
                  f.statusPostFunnelContext,
                );
              });
          } else
            X = h.load().then(async function (e) {
              return e.sendNewsletterMediaMsg(i, await ee, Q);
            });
        else
          i.id.isStatus()
            ? (X = y.load().then(async function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: Q,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: await ee,
                });
              }))
            : V.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
              ? (X = o("WAWebSendMsgChatAction").addAndSendMsgToChat(
                  i,
                  await ee,
                  Q,
                  { pathfinderAccountToken: v },
                )[1])
              : (X = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, ee, Q, {
                  pathfinderAccountToken: v,
                })[1]);
      }
      return X.then(function (e) {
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
              G.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER &&
                G.isAvatar !== !0 &&
                o(
                  "WAWebRecentStickerCollectionMd",
                ).RecentStickerCollectionMd.addStickerWithMediaData(G),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .OK,
                msg: G,
              }
            );
          G && (G.ack = o("WAWebAck").ACK.FAILED);
          var a =
            (t = G) == null || (t = t.mediaObject) == null
              ? void 0
              : t.uploadStage;
          if (
            (R(function () {
              var e, t;
              return S({
                error: n,
                phase: K,
                request:
                  (e = (t = G) == null ? void 0 : t.unsafe()) != null ? e : V,
                uploadResultKind: z,
              });
            }),
            G &&
              o("WAWebMmsMsgMediaType").getMsgMediaType(G) ===
                o("WAWebMediaTypes").OUTWARD_TYPES.STICKER)
          ) {
            var i = a || "undefined";
            z === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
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
            z === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION
          ) {
            var l;
            return (
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "Media:sendToChat canceled",
                  ])),
              ),
              (l = G.wamMessageSendReporter) == null ||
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
              z,
              String(n),
            ),
            a != null)
          )
            switch (a) {
              case o("WAWebMediaTypes").UploadStage.NEED_UPLOAD:
              case o("WAWebMediaTypes").UploadStage.ERROR_TOO_LARGE:
              case o("WAWebMediaTypes").UploadStage.ERROR_FORBIDDEN:
              case o("WAWebMediaTypes").UploadStage.ERROR_THROTTLED:
                return {
                  messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(G),
                  msg: G,
                };
              case o("WAWebMediaTypes").UploadStage.ERROR_MISSING:
                return (
                  o("WAWebCoreActionsODS").logMsgSendError(),
                  o("WAWebCoreActionsODS").logMsgSendErrorUpload(),
                  L(
                    G,
                    o("WAWebWamEnumMessageSendResultType")
                      .MESSAGE_SEND_RESULT_TYPE.ERROR_EXPIRED,
                  ),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_EXPIRED,
                    msg: G,
                  }
                );
              default:
            }
          return z === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR
            ? {
                messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(G),
                msg: G,
              }
            : r != null
              ? G != null
                ? babelHelpers.extends({}, r, { msg: G })
                : r
              : (G &&
                  o("WAWebMmsMsgMediaType").getMsgMediaType(G) ===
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
                  originalMsgType: q,
                  forwardedFromWeb: f.forwardedFromWeb === !0,
                  pairedMediaType: f.pairedMediaType,
                  phase: "unexpected_pipeline",
                  scope: j,
                  error: n,
                }),
                o("WAWebCoreActionsODS").logMsgSendError(),
                L(
                  G,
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
    function R(e) {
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
    function L(e, t) {
      var n = e == null ? void 0 : e.wamMessageSendReporter;
      n == null || n.isPosted() || n.postFailure({ result: t, isTerminal: !0 });
    }
    function E(e, t) {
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
