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
    "WAWebStickerSoundLink",
    "WAWebWamEnumStickerSendOriginType",
    "WAWebWamEnumWebcRmrReasonCode",
    "WAWebWebpMetadata",
    "WAWebWid",
    "err",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    function m(e, t) {
      return t || o("WAWebMsgGetters").getIsNewsletterMsg(e);
    }
    async function p(t) {
      var n,
        a,
        i,
        l,
        d,
        p,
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
        T,
        D = t.aiThreadInfo,
        x = t.appendedText,
        $ = t.associationOptions,
        P = t.chat,
        N = t.forwardReachScore,
        M = t.includeCaption,
        w = M === void 0 ? !1 : M,
        A = t.msg,
        F = t.multicast,
        O = F === void 0 ? !1 : F,
        B = t.onMsgKeyCreated,
        W = t.pairedMediaType,
        q = t.pathfinderAccountToken,
        U = t.threadId;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose(["Prepping media msg"])),
      );
      var V = A.mediaObject;
      if (!V)
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "id: ",
                  " type: ",
                  "",
                ])),
              A.id.toString(),
              A.type,
            )
            .sendLogs("media-fault: forwardMediaMsg msg without mediaObject"),
          Promise.reject(r("err")("non initialized media"))
        );
      var H = A.mediaData.toJSON(),
        G = o("WAWebFrontendMsgGetters").getMaybeChat(A),
        z =
          (G == null || (n = G.contact) == null || (n = n.id) == null
            ? void 0
            : n.isBot()) === !0,
        j =
          (a = G == null || (i = G.id) == null ? void 0 : i.toLogString()) !=
          null
            ? a
            : "unknown",
        K = H.mediaBlob instanceof r("WAWebMediaOpaqueData"),
        Q = (l = H.filehash) != null ? l : "none";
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
        j,
        z,
        H.type,
        K,
        Q,
        V.downloadStage,
      ),
        m(A, z) &&
          !o("WAWebMediaMmsV4Upload").getBlobFromMediaObject(V) &&
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[media-fwd] source blob missing, downloading",
              ])),
          ),
          await A.downloadMedia({
            downloadEvenIfExpensive: !0,
            rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
              .SEND_TO_CHAT,
            isUserInitiated: !0,
          })),
        await _(A, V),
        H.preview != null && (H.preview = V.contentInfo._preview),
        H.mediaBlob instanceof r("WAWebMediaOpaqueData") &&
          H.mediaBlob.retain());
      var X = { mimetype: H.mimetype },
        Y = H.isGif ? babelHelpers.extends({}, X, { isGif: !0 }) : X;
      H.type === o("WAWebMediaTypes").OUTWARD_TYPES.PTT &&
        !o("WAWebMsgGetters").getHasOriginatedFromNewsletter(A) &&
        (H.type = o("WAWebMediaTypes").OUTWARD_TYPES.AUDIO);
      var J = {
          businessOwnerJid: A.businessOwnerJid,
          productId: A.productId,
          currencyCode: A.currencyCode,
          priceAmount1000: A.priceAmount1000,
          salePriceAmount1000: A.salePriceAmount1000,
          retailerId: A.retailerId,
          url: A.url,
          productImageCount: A.productImageCount,
          title: A.title,
          description: A.description,
        },
        Z =
          H.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT &&
          (A.isFromTemplate || A.isDynamicReplyButtonsMsg),
        ee =
          Z || H.type === o("WAWebMediaTypes").OUTWARD_TYPES.PRODUCT
            ? A.caption
            : void 0;
      (w &&
        (H.type === o("WAWebMediaTypes").OUTWARD_TYPES.IMAGE ||
          H.type === o("WAWebMediaTypes").OUTWARD_TYPES.VIDEO ||
          H.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT ||
          H.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER_PACK) &&
        (ee = A.caption),
        H.type === o("WAWebMediaTypes").OUTWARD_TYPES.DOCUMENT &&
          ee != null &&
          ee === A.filename &&
          o("WAWebForwardDocCaptionGating").isForwardDocCaptionEnabled() &&
          (ee = void 0),
        o("WAWebBotUtils").isMetaAiBot(P.id) &&
          !r("isStringNullOrEmpty")(x) &&
          r("isStringNullOrEmpty")(ee) &&
          (ee = x));
      var te = o("WAWebMediaFastForwardUtils").canEnableFastForward(P.contact),
        ne =
          A.id.remote.isStatus() &&
          o("WAWebStatusGatingUtils").isStatusReshareViewerFlowEnabled(),
        re =
          !ne &&
          o("WAWebMediaFastForwardUtils").canEnableFastForward(
            o("WAWebFrontendMsgGetters").getChat(A).contact,
          ),
        oe = o("WAWebSoundStickerUtils").getSendableStickerAudio(
          o("WAWebStickerSoundLink").getLinkedStickerAudio(A),
          P.id,
        ),
        ae = {
          parentMsgKey: $ == null ? void 0 : $.parentMsgKey,
          associationType: $ == null ? void 0 : $.associationType,
          viewMode: $ == null ? void 0 : $.viewMode,
          pairedMediaType: W,
          pathfinderAccountToken: q,
          aiThreadInfo: D,
          threadId: U,
          onMsgKeyCreated: B != null ? B : void 0,
          forwardedFromWeb: !0,
          canEnableFastForward: te && re,
          caption: ee,
          type: A.type,
          mentionedJidList: A.mentionedJidList,
          groupMentions: A.groupMentions,
          footer:
            H.type === o("WAWebMediaTypes").OUTWARD_TYPES.PRODUCT
              ? A.footer
              : void 0,
          addEvenWhilePreparing:
            A.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE,
          useBasePropsType: A.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE,
          placeholderProps: Y,
          isForwarded: o("WAWebMsgGetters").getShouldDisplayAsForwarded(A),
          forwardingScore: o(
            "WAWebForwardMediaUtils",
          ).getMsgForwardingScoreWhenForwarded(A),
          forwardReachScore: N,
          multicast: O,
          productMsgOptions: J,
          isAvatar: (d = A.isAvatar) != null ? d : !1,
          isAiSticker: A.isAiSticker === !0 ? !0 : void 0,
          stickerAudio: oe,
          forwardedNewsletterMessageInfo: o(
            "WAWebGetNewsletterContextForForwardedMsg",
          ).getNewsletterContextForForwardedMsg(A),
          forwardedAiBotMessageInfo: o(
            "WAWebGetAiBotContextForForwardedMsg",
          ).getAiBotContextForForwardedMsg(A),
          aiProvenance:
            o("WAWebMsgGetters").getIsNewsletterMsg(A) &&
            r("WAWebWid").isNewsletter(P.id)
              ? A.aiProvenance
              : void 0,
          stickers: (p = A.stickers) != null ? p : void 0,
          publisher: (f = A.stickerPackPublisher) != null ? f : void 0,
          fileLength: (g = A.size) != null ? g : void 0,
          description:
            H.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER_PACK &&
            A.description != null
              ? A.description
              : "",
          stickerPackId: (h = A.stickerPackId) != null ? h : void 0,
          thumbnailDirectPath: (y = A.thumbnailDirectPath) != null ? y : void 0,
          thumbnailSha256: (C = A.thumbnailSha256) != null ? C : void 0,
          thumbnailEncSha256: (b = A.thumbnailEncSha256) != null ? b : void 0,
          trayIconFileName: (v = A.trayIconFileName) != null ? v : void 0,
          stickerPackSize: (S = A.stickerPackSize) != null ? S : void 0,
          stickerPackChannelOrigin:
            (R = A.stickerPackChannelOrigin) != null ? R : void 0,
          interactiveAnnotations:
            (L = A.interactiveAnnotations) != null ? L : void 0,
          interactiveHeader: (E = A.interactiveHeader) != null ? E : void 0,
          interactiveType: (k = A.interactiveType) != null ? k : void 0,
          interactivePayload: (I = A.interactivePayload) != null ? I : void 0,
          nativeFlowInteractiveMsg:
            A.interactiveType === r("WAWebInteractiveMessageType").NATIVE_FLOW
              ? !0
              : void 0,
          nativeFlowName: (T = A.nativeFlowName) != null ? T : void 0,
        },
        ie = await new (r("WAWebMediaPrep"))(
          r("nullthrows")(H.type),
          Promise.resolve(H),
        ).sendToChat({
          chat: P,
          options: o(
            "WAWebGetNewsletterContextForForwardedMsg",
          ).maybeStripNewsletterForwardMetadata({
            forwardable: ae,
            destination: P.id,
            source: A.id.remote,
            isOriginalMsgForwarded: A.isForwarded,
            isQuestionOrQuestionReply:
              A.isQuestion || A.questionReplyQuotedMessage != null,
          }),
        });
      if (H.type === o("WAWebMediaTypes").OUTWARD_TYPES.STICKER) {
        var le,
          se,
          ue,
          ce,
          de,
          me,
          pe = {
            stickerSendOrigin: o("WAWebWamEnumStickerSendOriginType")
              .STICKER_SEND_ORIGIN_TYPE.FORWARD,
            stickerIsAi:
              A.isAiSticker === !0 ||
              ((le = A.mediaData) == null ? void 0 : le.isAiSticker) === !0,
            stickerIsAnimated: !!((se = A.mediaData) != null && se.isAnimated),
            stickerIsFirstParty: !!(
              (ue = A.mediaData) != null && ue.isFirstParty
            ),
            stickerIsFromStickerMaker: !!(
              (ce = A.mediaData) != null && ce.isFromStickerMaker
            ),
            stickerIsLottie: !!((de = A.mediaData) != null && de.isLottie),
            stickerHasSound: oe != null,
          },
          _e = new (o("WAWebStickerSendWamEvent").StickerSendWamEvent)(pe),
          fe = o("WAWebWebpMetadata").getStickerMakerSourceType(
            (me = A.mediaData) == null ? void 0 : me.stickerMakerSourceType,
          );
        (fe != null && (_e.stickerMakerSourceType = fe), _e.commit());
      }
      return ie;
    }
    async function _(e, t) {
      if (
        e.stickerAudio != null &&
        (e.mediaData.stickerSoundSha256 === void 0 &&
          (await e.downloadMedia({
            downloadEvenIfExpensive: !0,
            rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
              .SEND_TO_CHAT,
            isUserInitiated: !0,
          })),
        await t.resolveWhenConsolidated(),
        !o("WAWebStickerSoundLink").isStickerSoundLinked(e))
      )
        throw (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[media-fwd] sticker does not name its sound, not forwarding",
              ])),
          ),
          r("err")("sticker sound not linked")
        );
    }
    l.forwardMediaMsg = p;
  },
  98,
);
