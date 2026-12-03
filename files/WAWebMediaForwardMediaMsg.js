__d(
  "WAWebMediaForwardMediaMsg",
  [
    "WALogger",
    "WAWebBotUtils",
    "WAWebForwardDocCaptionGating",
    "WAWebForwardMediaUtils",
    "WAWebFrontendMsgGetters",
    "WAWebGetAiBotContextForForwardedMsg",
    "WAWebGetNewsletterContextForForwardedMsg",
    "WAWebInteractiveMessageType",
    "WAWebMediaFastForwardUtils",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaOpaqueData",
    "WAWebMediaPrep",
    "WAWebMediaTypes",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebSoundStickerUtils",
    "WAWebStatusGatingUtils",
    "WAWebStickerSendWamEvent",
    "WAWebWamEnumStickerSendOriginType",
    "WAWebWamEnumWebcRmrReasonCode",
    "WAWebWebpMetadata",
    "WAWebWid",
    "err",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e, t) {
      return t || o("WAWebMsgGetters").getIsNewsletterMsg(e);
    }
    async function m(t) {
      var n,
        a,
        i,
        l,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b,
        v,
        S,
        R,
        L,
        E,
        k,
        I,
        T = t.aiThreadInfo,
        D = t.appendedText,
        x = t.associationOptions,
        $ = t.chat,
        P = t.forwardReachScore,
        N = t.includeCaption,
        M = N === void 0 ? !1 : N,
        w = t.msg,
        A = t.multicast,
        F = A === void 0 ? !1 : A,
        O = t.onMsgKeyCreated,
        B = t.pairedMediaType,
        W = t.pathfinderAccountToken,
        q = t.threadId;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose(["Prepping media msg"])),
      );
      var U = w.mediaObject;
      if (!U)
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "id: ",
                  " type: ",
                  "",
                ])),
              w.id.toString(),
              w.type,
            )
            .sendLogs("media-fault: forwardMediaMsg msg without mediaObject"),
          Promise.reject(r("err")("non initialized media"))
        );
      var V = w.mediaData.toJSON(),
        H = o("WAWebFrontendMsgGetters").getMaybeChat(w),
        G =
          (H == null || (n = H.contact) == null || (n = n.id) == null
            ? void 0
            : n.isBot()) === !0,
        z =
          (a = H == null || (i = H.id) == null ? void 0 : i.toLogString()) !=
          null
            ? a
            : "unknown",
        j = V.mediaBlob instanceof r("WAWebMediaOpaqueData"),
        K = (l = V.filehash) != null ? l : "none";
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[media-fwd] src=",
            " bot=",
            " type=",
            " blob=",
            " hash=",
            " dl=",
            "",
          ])),
        z,
        G,
        V.type,
        j,
        K,
        U.downloadStage,
      ),
        d(w, G) &&
          !o("WAWebMediaMmsV4Upload").getBlobFromMediaObject(U) &&
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[media-fwd] source blob missing, downloading",
              ])),
          ),
          await w.downloadMedia({
            downloadEvenIfExpensive: !0,
            rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
              .SEND_TO_CHAT,
            isUserInitiated: !0,
          })),
        V.preview != null && (V.preview = U.contentInfo._preview),
        V.mediaBlob instanceof r("WAWebMediaOpaqueData") &&
          V.mediaBlob.retain());
      var Q = { mimetype: V.mimetype },
        X = V.isGif ? babelHelpers.extends({}, Q, { isGif: !0 }) : Q;
      V.type === o("WAWebMediaTypes").OUTWARD_TYPES.PTT &&
        !o("WAWebMsgGetters").getHasOriginatedFromNewsletter(w) &&
        (V.type = o("WAWebMediaTypes").OUTWARD_TYPES.AUDIO);
      var Y = {
          businessOwnerJid: w.businessOwnerJid,
          productId: w.productId,
          currencyCode: w.currencyCode,
          priceAmount1000: w.priceAmount1000,
          salePriceAmount1000: w.salePriceAmount1000,
          retailerId: w.retailerId,
          url: w.url,
          productImageCount: w.productImageCount,
          title: w.title,
          description: w.description,
        },
        J =
          V.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT &&
          (w.isFromTemplate || w.isDynamicReplyButtonsMsg),
        Z =
          J || V.type === o("WAWebMediaTypes").OUTWARD_TYPES.PRODUCT
            ? w.caption
            : void 0;
      (M &&
        (V.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE ||
          V.type === o("WAWebMediaTypes").OUTWARD_TYPES.VIDEO ||
          V.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT ||
          V.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER_PACK) &&
        (Z = w.caption),
        V.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT &&
          Z != null &&
          Z === w.filename &&
          o("WAWebForwardDocCaptionGating").isForwardDocCaptionEnabled() &&
          (Z = void 0),
        o("WAWebBotUtils").isMetaAiBot($.id) &&
          !r("isStringNullOrEmpty")(D) &&
          r("isStringNullOrEmpty")(Z) &&
          (Z = D));
      var ee = o("WAWebMediaFastForwardUtils").canEnableFastForward($.contact),
        te =
          w.id.remote.isStatus() &&
          o("WAWebStatusGatingUtils").isStatusReshareViewerFlowEnabled(),
        ne =
          !te &&
          o("WAWebMediaFastForwardUtils").canEnableFastForward(
            o("WAWebFrontendMsgGetters").getChat(w).contact,
          ),
        re = {
          parentMsgKey: x == null ? void 0 : x.parentMsgKey,
          associationType: x == null ? void 0 : x.associationType,
          viewMode: x == null ? void 0 : x.viewMode,
          pairedMediaType: B,
          pathfinderAccountToken: W,
          aiThreadInfo: T,
          threadId: q,
          onMsgKeyCreated: O != null ? O : void 0,
          forwardedFromWeb: !0,
          canEnableFastForward: ee && ne,
          caption: Z,
          type: w.type,
          mentionedJidList: w.mentionedJidList,
          groupMentions: w.groupMentions,
          footer:
            V.type === o("WAWebMediaTypes").OUTWARD_TYPES.PRODUCT
              ? w.footer
              : void 0,
          addEvenWhilePreparing:
            w.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE,
          useBasePropsType: w.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE,
          placeholderProps: X,
          isForwarded: o("WAWebMsgGetters").getShouldDisplayAsForwarded(w),
          forwardingScore: o(
            "WAWebForwardMediaUtils",
          ).getMsgForwardingScoreWhenForwarded(w),
          forwardReachScore: P,
          multicast: F,
          productMsgOptions: Y,
          isAvatar: (m = w.isAvatar) != null ? m : !1,
          isAiSticker: w.isAiSticker === !0 ? !0 : void 0,
          stickerAudio: o("WAWebSoundStickerUtils").getSendableStickerAudio(
            w.stickerAudio,
            $.id,
          ),
          forwardedNewsletterMessageInfo: o(
            "WAWebGetNewsletterContextForForwardedMsg",
          ).getNewsletterContextForForwardedMsg(w),
          forwardedAiBotMessageInfo: o(
            "WAWebGetAiBotContextForForwardedMsg",
          ).getAiBotContextForForwardedMsg(w),
          aiProvenance:
            o("WAWebMsgGetters").getIsNewsletterMsg(w) &&
            r("WAWebWid").isNewsletter($.id)
              ? w.aiProvenance
              : void 0,
          stickers: (p = w.stickers) != null ? p : void 0,
          publisher: (_ = w.stickerPackPublisher) != null ? _ : void 0,
          fileLength: (f = w.size) != null ? f : void 0,
          description:
            V.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER_PACK &&
            w.description != null
              ? w.description
              : "",
          stickerPackId: (g = w.stickerPackId) != null ? g : void 0,
          thumbnailDirectPath: (h = w.thumbnailDirectPath) != null ? h : void 0,
          thumbnailSha256: (y = w.thumbnailSha256) != null ? y : void 0,
          thumbnailEncSha256: (C = w.thumbnailEncSha256) != null ? C : void 0,
          trayIconFileName: (b = w.trayIconFileName) != null ? b : void 0,
          stickerPackSize: (v = w.stickerPackSize) != null ? v : void 0,
          stickerPackChannelOrigin:
            (S = w.stickerPackChannelOrigin) != null ? S : void 0,
          interactiveAnnotations:
            (R = w.interactiveAnnotations) != null ? R : void 0,
          interactiveHeader: (L = w.interactiveHeader) != null ? L : void 0,
          interactiveType: (E = w.interactiveType) != null ? E : void 0,
          interactivePayload: (k = w.interactivePayload) != null ? k : void 0,
          nativeFlowInteractiveMsg:
            w.interactiveType === r("WAWebInteractiveMessageType").NATIVE_FLOW
              ? !0
              : void 0,
          nativeFlowName: (I = w.nativeFlowName) != null ? I : void 0,
        },
        oe = await new (r("WAWebMediaPrep"))(
          r("nullthrows")(V.type),
          Promise.resolve(V),
        ).sendToChat({
          chat: $,
          options: o(
            "WAWebGetNewsletterContextForForwardedMsg",
          ).maybeStripNewsletterForwardMetadata({
            forwardable: re,
            destination: $.id,
            source: w.id.remote,
            isOriginalMsgForwarded: w.isForwarded,
            isQuestionOrQuestionReply:
              w.isQuestion || w.questionReplyQuotedMessage != null,
          }),
        });
      if (V.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER) {
        var ae,
          ie,
          le,
          se,
          ue,
          ce,
          de = {
            stickerSendOrigin: o("WAWebWamEnumStickerSendOriginType")
              .STICKER_SEND_ORIGIN_TYPE.FORWARD,
            stickerIsAi:
              w.isAiSticker === !0 ||
              ((ae = w.mediaData) == null ? void 0 : ae.isAiSticker) === !0,
            stickerIsAnimated: !!((ie = w.mediaData) != null && ie.isAnimated),
            stickerIsFirstParty: !!(
              (le = w.mediaData) != null && le.isFirstParty
            ),
            stickerIsFromStickerMaker: !!(
              (se = w.mediaData) != null && se.isFromStickerMaker
            ),
            stickerIsLottie: !!((ue = w.mediaData) != null && ue.isLottie),
          },
          me = new (o("WAWebStickerSendWamEvent").StickerSendWamEvent)(de),
          pe = o("WAWebWebpMetadata").getStickerMakerSourceType(
            (ce = w.mediaData) == null ? void 0 : ce.stickerMakerSourceType,
          );
        (pe != null && (me.stickerMakerSourceType = pe), me.commit());
      }
      return oe;
    }
    l.forwardMediaMsg = m;
  },
  98,
);
