__d(
  "WAWebFutureproofProtoUtils",
  [
    "WAWebBotBaseGating",
    "WAWebBotGroupGatingUtils",
    "WAWebMessageAssociationGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebSoundStickerGating",
    "WAWebSpoilerGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r = t === void 0 ? {} : t,
        a = r.isNewsletter,
        i = a === void 0 ? !1 : a,
        l = e.associatedChildMessage,
        s = e.audioStickerMessage,
        c = e.audioStickerPackMessage,
        d = e.botForwardedMessage,
        m = e.botGroupParticipantMessage,
        p = e.botInvokeMessage,
        _ = e.documentWithCaptionMessage,
        f = e.editedMessage,
        g = e.ephemeralMessage,
        h = e.groupMentionedMessage,
        y = e.newsletterAdminProfileMessage,
        C = e.newsletterAdminProfileStatusMessage,
        b = e.newsletterScheduledMessage,
        v = e.pollCreationMessageV4,
        S = e.pollCreationOptionImageMessage,
        R = e.questionMessage,
        L = e.questionReplyMessage,
        E = e.spoilerMessage,
        k = e.viewOnceMessage,
        I = e.viewOnceMessageV2,
        T = e.viewOnceMessageV2Extension;
      return m &&
        o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        ? m
        : h ||
            _ ||
            k ||
            I ||
            T ||
            g ||
            f ||
            p ||
            v ||
            S ||
            (l &&
            o(
              "WAWebMessageAssociationGatingUtils",
            ).isFutureproofAssociatedChildEnabled()
              ? l
              : R ||
                L ||
                (E != null &&
                ((n = E.message) == null ? void 0 : n.spoilerMessage) == null &&
                o("WAWebSpoilerGating").isSpoilerReceiverEnabled()
                  ? E
                  : d &&
                      o(
                        "WAWebBotBaseGating",
                      ).isRichResponseForwardReceivingEnabled()
                    ? d
                    : y ||
                      (C &&
                      o(
                        "WAWebNewsletterGatingUtils",
                      ).isNewsletterStatusAdminProfileReceiverEnabled()
                        ? C
                        : b &&
                            o(
                              "WAWebNewsletterGatingUtils",
                            ).isSchedulingUpdatesReceiverEnabled()
                          ? b
                          : s &&
                              o(
                                "WAWebSoundStickerGating",
                              ).isSoundStickerConsumptionEnabled()
                            ? s
                            : c != null && u(c, i)
                              ? c
                              : null)));
    }
    function s(e, t) {
      var n,
        r = t === void 0 ? {} : t,
        a = r.isNewsletter,
        i = a === void 0 ? !1 : a,
        l = e.associatedChildMessage,
        s = e.audioStickerMessage,
        c = e.audioStickerPackMessage,
        d = e.botForwardedMessage,
        m = e.botGroupParticipantMessage,
        p = e.newsletterAdminProfileStatusMessage,
        _ = e.spoilerMessage;
      return (
        (m != null &&
          !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()) ||
        (l != null &&
          !o(
            "WAWebMessageAssociationGatingUtils",
          ).isFutureproofAssociatedChildEnabled()) ||
        (_ != null &&
          (!o("WAWebSpoilerGating").isSpoilerReceiverEnabled() ||
            ((n = _.message) == null ? void 0 : n.spoilerMessage) != null)) ||
        (s != null &&
          !o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled()) ||
        (c != null && !u(c, i)) ||
        (d != null &&
          !o("WAWebBotBaseGating").isRichResponseForwardReceivingEnabled()) ||
        (p != null &&
          !o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterStatusAdminProfileReceiverEnabled())
      );
    }
    function u(e, t) {
      var n,
        r =
          t ||
          ((n = e.message) == null ||
          (n = n.stickerPackMessage) == null ||
          (n = n.contextInfo) == null
            ? void 0
            : n.forwardedNewsletterMessageInfo) != null;
      return r
        ? o("WAWebSoundStickerGating").isChannelStickerPackSoundEnabled()
        : o("WAWebSoundStickerGating").isStickerPackSoundEnabled();
    }
    ((l.maybeGetFutureproofMessage = e), (l.hasGatedOffFutureproofWrapper = s));
  },
  98,
);
