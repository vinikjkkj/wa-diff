__d(
  "WAWebMediaPrepSendToChat",
  [
    "JSResourceForInteraction",
    "WAAbortError",
    "WABackoffDelay",
    "WALogger",
    "WAPromiseBackoffs",
    "WATimeUtils",
    "WAWebAck",
    "WAWebBotBaseGating",
    "WAWebChannelVideoServerTranscodeGating",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebCoreActionsODS",
    "WAWebMediaCancelUploadMsg",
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
      ),
      C = r("err")("upload failed: retryable, auto-retrying");
    async function b(e) {
      var t,
        n = e.isNewsletterMsg === !0 || e.isNewsletterStatus === !0;
      if (e.provenanceDetectionPromise == null || !n) return e.aiProvenance;
      var r = await e.provenanceDetectionPromise.catch(
        o("WAWebNullFunc").returnNull,
      );
      return (t = r == null ? void 0 : r.provenance) != null ? t : null;
    }
    function v(e) {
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
    async function S(t) {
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
      var S = o(
        "WAWebPathfinderAccountToken",
      ).resolvePathfinderCaptureAccountToken(f.pathfinderAccountToken);
      try {
        if (!i.id.isStatus()) {
          var T = await o("WAWebSchemaChat")
            .getChatTable()
            .get(i.id.toString());
          if (T == null) {
            var D;
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "sendMediaMsgToChat: chat ",
                    " not in DB. lid: ",
                    "",
                  ])),
                i.id.toLogString(),
                (D = i.accountLid) == null ? void 0 : D.toLogString(),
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
              T.accountLid != null,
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
      var x = f.caption,
        $ = f.footer,
        P = f.quotedMsg ? f.quotedMsg.msgContextInfo(i.id) : {},
        N = (n = f.productMsgOptions) != null ? n : {},
        M = o("WAWebChatEphemerality").getAfterReadEnvelopeForChat(i),
        w = M.afterReadDuration,
        A = M.ephemeralDuration,
        F = o("WAWebChatEphemerality").isEphemeralSettingOn(i) ? A : void 0,
        O = o("WAWebChatEphemerality").getEphemeralSettingTimestamp(i),
        B = o("WAWebChatEphemerality").getDisappearingModeInitiator(i),
        W =
          o("WAWebSpoilerFormatRegex").hasSpoilerMarkup(x != null ? x : null) &&
          o("WAWebSpoilerGating").isSpoilerSenderEnabledForDestination(
            i.id.isStatus(),
            f.isNewsletterStatus === !0,
          ),
        q,
        U = !1;
      i.isCAGAdmin() && (U = !0);
      var V = (a = f.type) != null ? a : g.baseType;
      o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
        o(
          "WAWebMessagePluginGenerateReportingTokenContent",
        ).isMsgTypeReportingTokenCompatible(V) &&
        (U = !0);
      var H =
        i.id.isBot() &&
        (o("WAWebBotBaseGating").isBotEnabled() || i.id.isSupportAgentBot());
      (H && (U = !0),
        U && (q = self.crypto.getRandomValues(new Uint8Array(32))));
      var G = babelHelpers.extends(
        {},
        await o("WAWebMsgDataUtils").genOutgoingMsgData(i, V),
        {
          type: V,
          caption: x,
          footer: $,
          quotedMsg: P.quotedMsg,
          quotedParticipant: P.quotedParticipant,
          quotedStanzaID: P.quotedStanzaID,
          quotedRemoteJid: P.quotedRemoteJid,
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
          ephemeralDuration: F,
          ephemeralSettingTimestamp: O,
          disappearingModeInitiator: B,
          afterReadDuration: w,
          isSpoiler: W,
          messageSecret: q,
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
        N,
      );
      if (f.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK) {
        var z;
        ((G.description = f.description),
          (G.isCaptionByUser = !!f.caption),
          (G.thumbnailSha256 = f.thumbnailSha256),
          (G.stickers = f.stickers),
          (G.stickerPackPublisher = f.publisher),
          (G.size = (z = f.fileLength) != null ? z : 0),
          (G.stickerPackId = f.stickerPackId),
          (G.thumbnailDirectPath = f.thumbnailDirectPath),
          (G.thumbnailEncSha256 = f.thumbnailEncSha256),
          (G.trayIconFileName = f.trayIconFileName),
          (G.stickerPackSize = f.stickerPackSize),
          (G.stickerPackChannelOrigin = f.stickerPackChannelOrigin));
      }
      (f.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
        f.caption &&
        (G.isCaptionByUser = !0),
        f.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
          ((G.nativeFlowInteractiveMsg = f.nativeFlowInteractiveMsg),
          (G.nativeFlowName = f.nativeFlowName),
          (G.interactiveHeader = f.interactiveHeader),
          (G.interactiveType = f.interactiveType),
          (G.interactivePayload = f.interactivePayload)),
        f.isWamoSub === !0 && (G.isWamoSub = !0),
        f.isViewOnce === !0 && (G.isViewOnce = !0),
        I(f.onMsgKeyCreated, G.id));
      var j,
        K,
        Q = o(
          "WAWebPhotoSendPrepDiagnostics",
        ).createPhotoSendPrepDiagnosticScope(),
        X = "idle";
      async function Y(e) {
        ((j = e), (X = "preparing"));
        var t = await b(f);
        ((X = "uploading"),
          L(function () {
            return o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
              "upload_start",
              e.unsafe(),
            );
          }));
        var n = e.mediaObject;
        ((f.earlyUpload = l),
          (f.isMediaCryptoExpectedForChat = o(
            "WAWebMediaCryptoEligibilityUtils",
          ).isMediaCryptoExpectedForChat(i)),
          (f.uploadOriginForChat = r("WAWebMediaGetUploadOriginForChat")(i)));
        var a = function () {
            return o("WAWebMediaUploadMediaWithPrep").uploadMediaWithPrep(
              e,
              f,
              Q,
            );
          },
          s = o("WAPromiseBackoffs").createTimer({
            algo: { type: "exponential", first: 1e3, base: 2 },
            max: 3e3,
            jitter: 0.5,
          });
        s();
        var u = new AbortController(),
          c = u.signal,
          d = o("WAWebMediaCancelUploadMsg").registerUploadRetry({
            controller: u,
            mediaObject: n,
            pairedMediaType: e.pairedMediaType,
          }),
          m = null,
          p = await o("WABackoffDelay")
            .backoff(
              {
                delay: function () {
                  return ((d.backoffPhase = "retry_backoff"), s());
                },
                signal: c,
                retries: o("WAWebMediaPrepHelpers").MEDIA_UPLOAD_MAX_RETRIES,
              },
              async function (e, t) {
                var r, i;
                if (c.aborted) throw new (o("WAAbortError").AbortError)();
                d.backoffPhase = null;
                var l = (r = n == null ? void 0 : n.loadedSize) != null ? r : 0,
                  s = await a(),
                  u = (i = n == null ? void 0 : n.loadedSize) != null ? i : 0,
                  p = u > l;
                return !s.mediaResult.mediaEntry &&
                  s.mediaResult.kind ===
                    o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
                  (n == null ? void 0 : n.uploadStage) ===
                    o("WAWebMediaTypes").UploadStage.NEED_UPLOAD &&
                  p
                  ? (t < o("WAWebMediaPrepHelpers").MEDIA_UPLOAD_MAX_RETRIES &&
                      (n == null ||
                        n.consolidate({
                          uploadStage:
                            o("WAWebMediaTypes").UploadStage.UPLOADING,
                        })),
                    (m = s.mediaResult.error),
                    e(C))
                  : s;
              },
            )
            .catch(function (t) {
              return E({
                error: t,
                lastUploadError: m,
                mediaObject: n,
                msg: e,
                signal: c,
              });
            })
            .finally(function () {
              return o("WAWebMediaCancelUploadMsg").unregisterUploadRetry(n, u);
            }),
          _ = p.body,
          g = p.mediaResult,
          h = p.mmsThumbnailData,
          y = g.kind,
          v = g.mediaEntry;
        if (
          ((K = y),
          g.kind === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
            o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
              error: g.error,
              msg: e,
            }),
          !v)
        )
          throw r("err")("upload failed: media entry was not created");
        return (
          (X = "uploaded"),
          L(function () {
            return o("WAWebMediaUploadEvents").MediaUploadEvents.trigger(
              "upload_end",
              j.unsafe(),
            );
          }),
          await r("WAWebMediaUpdateMsg")(
            j,
            babelHelpers.extends(
              {
                aiProvenance: t,
                deprecatedMms3Url: v.deprecatedMms3Url,
                directPath: v.directPath,
                mediaKey: v.getMediaKey(),
                mediaKeyTimestamp: v.getMediaKeyTimestamp(),
                filehash: r("nullthrows")(n).filehash,
                encFilehash: v.getEncfilehash(),
                size: r("nullthrows")(n).size,
                streamingSidecar: v.sidecar,
                firstFrameSidecar: v.firstFrameSidecar,
                body: _,
                stickerSentTs: o("WATimeUtils").unixTimeMs(),
                mediaHandle: o("WAWebMediaHandleUtils").combineMediaHandles(
                  v instanceof o("WAWebMediaEntry").UnencryptedMediaEntry
                    ? v.handle
                    : null,
                  f.stickerAudioMediaHandle,
                ),
                metadataUrl:
                  v instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
                  v.metadataUrl != null &&
                  o(
                    "WAWebChannelVideoServerTranscodeGating",
                  ).isChannelVideoServerTranscodeUploadEnabled()
                    ? v.metadataUrl
                    : null,
                dashManifestUrl:
                  v instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
                  v.dashManifestUrl != null &&
                  o(
                    "WAWebChannelVideoServerTranscodeGating",
                  ).isChannelVideoServerTranscodeUploadEnabled()
                    ? v.dashManifestUrl
                    : void 0,
              },
              h,
            ),
          ),
          j
        );
      }
      var J;
      if (f.addEvenWhilePreparing === !0) {
        var Z = f.placeholderProps || {},
          ee = babelHelpers.extends({}, Z, G),
          te = function (t) {
            return (
              (j = t),
              (X = "preparing"),
              v({ baseProps: G, chat: i, options: f, prep: g })
                .then(function (e) {
                  return r("WAWebMediaUpdateMsg")(
                    j,
                    f.useBasePropsType === !0
                      ? babelHelpers.extends({}, e, { type: G.type })
                      : e,
                  );
                })
                .then(function () {
                  return Y(j);
                })
            );
          };
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebChatGetters").getIsNewsletter(i)
          ? f.isNewsletterStatus === !0
            ? (J = r("JSResourceForInteraction")(
                "WAWebNewsletterSendStatusAction",
              )
                .__setRef("WAWebMediaPrepSendToChat")
                .load()
                .then(function (e) {
                  return e.sendNewsletterStatusMediaMsgAction(
                    ee,
                    te,
                    f.statusPostFunnelContext,
                  );
                }))
            : (J = h.load().then(function (e) {
                return e.sendNewsletterMediaMsg(i, ee, te);
              }))
          : i.id.isStatus()
            ? (J = y.load().then(function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: te,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: ee,
                });
              }))
            : (J = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, ee, te, {
                pathfinderAccountToken: S,
              })[1]);
      } else {
        var ne = v({ baseProps: G, chat: i, options: f, prep: g }).then(
          function (e) {
            var t = f.useBasePropsType === !0 ? G.type : e.type;
            return babelHelpers.extends({}, G, e, { type: t });
          },
        );
        if (
          (ne.catch(function () {
            X = "preparing";
          }),
          o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
            o("WAWebChatGetters").getIsNewsletter(i))
        )
          if (f.isNewsletterStatus === !0) {
            var re = await ne;
            J = r("JSResourceForInteraction")("WAWebNewsletterSendStatusAction")
              .__setRef("WAWebMediaPrepSendToChat")
              .load()
              .then(function (e) {
                return e.sendNewsletterStatusMediaMsgAction(
                  re,
                  Y,
                  f.statusPostFunnelContext,
                );
              });
          } else
            J = h.load().then(async function (e) {
              return e.sendNewsletterMediaMsg(i, await ne, Y);
            });
        else
          i.id.isStatus()
            ? (J = y.load().then(async function (e) {
                return e.sendStatusMediaMsgAction({
                  beforeSend: Y,
                  funnelContext: f.statusPostFunnelContext,
                  mediaMsgData: await ne,
                });
              }))
            : G.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
              ? (J = o("WAWebSendMsgChatAction").addAndSendMsgToChat(
                  i,
                  await ne,
                  Y,
                  { pathfinderAccountToken: S },
                )[1])
              : (J = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, ne, Y, {
                  pathfinderAccountToken: S,
                })[1]);
      }
      return J.then(function (e) {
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
              j.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER &&
                j.isAvatar !== !0 &&
                o(
                  "WAWebRecentStickerCollectionMd",
                ).RecentStickerCollectionMd.addStickerWithMediaData(j),
              {
                messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                  .OK,
                msg: j,
              }
            );
          j && (j.ack = o("WAWebAck").ACK.FAILED);
          var a =
            (t = j) == null || (t = t.mediaObject) == null
              ? void 0
              : t.uploadStage;
          if (
            (L(function () {
              var e, t;
              return R({
                error: n,
                phase: X,
                request:
                  (e = (t = j) == null ? void 0 : t.unsafe()) != null ? e : G,
                uploadResultKind: K,
              });
            }),
            j &&
              o("WAWebMmsMsgMediaType").getMsgMediaType(j) ===
                o("WAWebMediaTypes").OUTWARD_TYPES.STICKER)
          ) {
            var i = a || "undefined";
            K === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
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
            K === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION
          ) {
            var l;
            return (
              o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "Media:sendToChat canceled",
                  ])),
              ),
              (l = j.wamMessageSendReporter) == null ||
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
              K,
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
                  messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(j),
                  msg: j,
                };
              case o("WAWebMediaTypes").UploadStage.ERROR_MISSING:
                return (
                  o("WAWebCoreActionsODS").logMsgSendError(),
                  o("WAWebCoreActionsODS").logMsgSendErrorUpload(),
                  k(
                    j,
                    o("WAWebWamEnumMessageSendResultType")
                      .MESSAGE_SEND_RESULT_TYPE.ERROR_EXPIRED,
                  ),
                  {
                    messageSendResult: o("WAWebSendMsgResultAction")
                      .SendMsgResult.ERROR_EXPIRED,
                    msg: j,
                  }
                );
              default:
            }
          return K === o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR
            ? {
                messageSendResult: o("WAWebMediaPrepHelpers").errorUpload(j),
                msg: j,
              }
            : r != null
              ? j != null
                ? babelHelpers.extends({}, r, { msg: j })
                : r
              : (j &&
                  o("WAWebMmsMsgMediaType").getMsgMediaType(j) ===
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
                  originalMsgType: V,
                  forwardedFromWeb: f.forwardedFromWeb === !0,
                  pairedMediaType: f.pairedMediaType,
                  phase: "unexpected_pipeline",
                  scope: Q,
                  error: n,
                }),
                o("WAWebCoreActionsODS").logMsgSendError(),
                k(
                  j,
                  o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
                ),
                {
                  messageSendResult: o("WAWebSendMsgResultAction").SendMsgResult
                    .ERROR_UNKNOWN,
                });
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
    function E(e) {
      var t = e.error,
        n = e.lastUploadError,
        a = e.mediaObject,
        i = e.msg,
        l = e.signal;
      if (!l.aborted || !(t instanceof o("WAAbortError").AbortError))
        throw (
          o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
            error: t === C ? n : r("getErrorSafe")(t),
            msg: i,
          }),
          t
        );
      return (
        a == null ||
          a.consolidate({
            uploadStage: o("WAWebMediaTypes").UploadStage.NEED_UPLOAD,
          }),
        {
          body: i.body,
          mediaResult: {
            kind: o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION,
          },
          mmsThumbnailData: null,
          fbid: null,
        }
      );
    }
    function k(e, t) {
      var n = e == null ? void 0 : e.wamMessageSendReporter;
      n == null || n.isPosted() || n.postFailure({ result: t, isTerminal: !0 });
    }
    function I(e, t) {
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
    l.default = S;
  },
  98,
);
