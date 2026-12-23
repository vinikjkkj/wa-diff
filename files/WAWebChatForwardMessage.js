__d(
  "WAWebChatForwardMessage",
  [
    "WALogger",
    "WAWebBotFrontendUtils",
    "WAWebBotGating",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebChatEphemerality",
    "WAWebContactBlockedErrorAction",
    "WAWebContactGetters",
    "WAWebCryptoRandomMediaKey",
    "WAWebForwardAssociatedChildren",
    "WAWebForwardMediaUtils",
    "WAWebForwardMessagePluginForwardMedia",
    "WAWebForwardMuseGroupGeneratedMediaAction",
    "WAWebForwardRichResponseHandler",
    "WAWebFrontendMsgGetters",
    "WAWebGeneratePollVotesSnapshotFromPoll",
    "WAWebGetAiBotContextForForwardedMsg",
    "WAWebGetNewsletterContextForForwardedMsg",
    "WAWebGetPlainTextFromBotMsg",
    "WAWebHatchJarvisForwardSend",
    "WAWebHatchJarvisPayload",
    "WAWebIncrementNewsletterForwardCounterAction",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebIsAccountBoundAiRichResponse",
    "WAWebMediaConstants",
    "WAWebMediaForwardMediaMsg",
    "WAWebMediaGetUploadOriginForChat",
    "WAWebMediaOpaqueData",
    "WAWebMediaUploadMmsThumbnail",
    "WAWebMessageAssociationConfig",
    "WAWebMessagingGatingUtils",
    "WAWebMetaAiForwardedText",
    "WAWebMmsMediaTypes",
    "WAWebMsgActionCapability",
    "WAWebMsgDataUtils",
    "WAWebMsgGetters",
    "WAWebMsgModelFromData",
    "WAWebMsgType",
    "WAWebMuseGroupRichResponseForward",
    "WAWebMuseResponseCopyText",
    "WAWebNewsletterSendMsgAction",
    "WAWebPaymentRequestForwardFields",
    "WAWebPaymentRequestForwardPolicy",
    "WAWebRichResponseForwardMediaFields",
    "WAWebRichResponseForwardText",
    "WAWebSendMsgChatAction",
    "WAWebSendTextMsgChatAction",
    "WAWebWid",
    "err",
    "filterObject",
    "getErrorSafe",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["type"],
      s,
      u,
      c,
      d,
      m;
    function p(e) {
      return !!(o("WAWebFrontendMsgGetters").getAsMms(e) && !e.ctwaContext);
    }
    async function _(t) {
      var n = t.appendedText,
        a = t.associationOptions,
        i = t.chat,
        l = t.forwardReachScore,
        u = t.hatchJarvisSession,
        c = t.includeCaption,
        d = c === void 0 ? !1 : c,
        m = t.msg,
        p = t.multicast,
        _ = p === void 0 ? !1 : p,
        h = t.pairedMediaType,
        b = t.richResponseMediaCache;
      if (
        (o("WAWebPaymentRequestForwardPolicy").assertCanForwardPaymentRequest(
          m,
          i,
        ),
        o("WAWebIsAccountBoundAiRichResponse").isAccountBoundAiRichResponse(m))
      )
        throw r("err")("An account-bound AI card is never forwarded");
      var v = f({
        appendedText: n,
        chat: i,
        forwardReachScore: l,
        includeCaption: d,
        msg: m,
        multicast: _,
        pairedMediaType: h,
        associationOptions: a,
      });
      if (v != null) return v;
      var S = await y({
        appendedText: n,
        chat: i,
        forwardReachScore: l,
        msg: m,
        multicast: _,
      });
      if (S != null) return S;
      var R = await g({
          chat: i,
          hatchJarvisSession: u,
          msg: m,
          multicast: _,
          richResponseMediaCache: b,
        }),
        L = R.fields,
        k = R.jarvisSendRecord;
      if (k != null) return k;
      if (I(m, L)) {
        if (E(m))
          throw r("err")(
            "Muse group media forward failed with no text fallback",
          );
        return (
          o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat forward message] skipping plain-text rich response forward with empty body",
                ])),
            )
            .sendLogs("forward-plain-text-rich-response-empty-body"),
          null
        );
      }
      if (
        o("WAWebBotUtils").isMetaAiBot(i.id) &&
        (n != null &&
          n !== "" &&
          (L.body = o("WAWebMetaAiForwardedText").composeMetaAiForwardedText(
            L.body,
            n,
          )),
        o("WAWebBotGating").isAiChatThreadsEnabled())
      ) {
        var T;
        return o("WAWebBotFrontendUtils").runMetaAiThreadsFlow(i, {
          type: "MetaAiForward",
          query: (T = L.body) != null ? T : "",
        });
      }
      var D = await o("WAWebMsgDataUtils").genOutgoingMsgData(i, m.type),
        x = D.type,
        $ = babelHelpers.objectWithoutPropertiesLoose(D, e),
        P = babelHelpers.extends(
          {},
          L,
          $,
          {
            id: o(
              "WAWebPaymentRequestForwardFields",
            ).getPaymentRequestForwardKey(m, i.id, $.id),
            participant: void 0,
            star: !1,
            isForwarded: o("WAWebMsgGetters").getShouldDisplayAsForwarded(m),
            forwardedFromWeb: !0,
            forwardingScore: o(
              "WAWebForwardMediaUtils",
            ).getMsgForwardingScoreWhenForwarded(m),
            forwardReachScore: l,
          },
          o(
            "WAWebPaymentRequestForwardFields",
          ).getPaymentRequestForwardingOverrides(m),
          {
            multicast: _,
            messageSecret:
              o("WAWebMessagingGatingUtils").isReportingTokenSendingEnabled() &&
              self.crypto.getRandomValues(new Uint8Array(32)),
          },
        );
      if (r("WAWebWid").isNewsletter(i.id))
        return o("WAWebNewsletterSendMsgAction").forwardNewsletterMessage(
          i,
          o(
            "WAWebGetNewsletterContextForForwardedMsg",
          ).maybeStripNewsletterForwardMetadata({
            isQuestionOrQuestionReply:
              m.isQuestion || m.questionReplyQuotedMessage != null,
            forwardable: P,
            destination: i.id,
            source: m.id.remote,
            isOriginalMsgForwarded: m.isForwarded,
          }),
        );
      var N = await C(P);
      o("WAWebPaymentRequestForwardPolicy").assertCanForwardPaymentRequest(
        m,
        i,
      );
      var M = o("WAWebSendMsgChatAction").addAndSendMsgToChat(i, N),
        w = M[0],
        A = M[1],
        F = await Promise.all([w, A]),
        O = F[0],
        B = F[1];
      return babelHelpers.extends({}, B, { msg: O });
    }
    function f(e) {
      var t = o(
        "WAWebForwardMessagePluginForwardMedia",
      ).maybeForwardMediaMessageFromPlugin(e);
      return t != null
        ? t
        : o("WAWebMsgActionCapability").isForwardedAsMedia(e.msg)
          ? o("WAWebMediaForwardMediaMsg").forwardMediaMsg(e)
          : null;
    }
    async function g(e) {
      var t = e.chat,
        n = e.hatchJarvisSession,
        r = e.msg,
        a = e.multicast,
        i = e.richResponseMediaCache,
        l = o(
          "WAWebPaymentRequestForwardFields",
        ).getPaymentRequestForwardFields(r);
      if (l != null)
        return {
          fields: babelHelpers.extends({}, l, x(t)),
          jarvisSendRecord: null,
        };
      var s = D(r, t);
      await o(
        "WAWebRichResponseForwardMediaFields",
      ).maybeApplyRichResponseForwardMedia({
        chat: t,
        fields: s,
        msg: r,
        cache: i,
      });
      var u = o("WAWebHatchJarvisPayload").hasHatchJarvisPayload(
        r.unifiedResponse,
      )
        ? await o("WAWebHatchJarvisForwardSend").applyHatchJarvisForwardFields(
            r,
            t,
            s,
            n != null
              ? n
              : o(
                  "WAWebHatchJarvisForwardSend",
                ).createHatchJarvisForwardSendSession(),
            a,
          )
        : null;
      return (u == null && (await h(r, s)), { fields: s, jarvisSendRecord: u });
    }
    async function h(e, t) {
      if (o("WAWebMuseResponseCopyText").isMuseResponse(e.unifiedResponse))
        try {
          var n = await o("WAWebMuseResponseCopyText").genMuseResponseCopyText(
              e,
            ),
            a = n === "" && t.type !== o("WAWebMsgType").MSG_TYPE.CHAT;
          n != null && !a && (t.body = n);
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat forward message] Muse reply text unavailable, forwarding its existing text",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("forward-muse-plain-text-unavailable");
        }
    }
    async function y(e) {
      var t = e.appendedText,
        n = e.chat,
        a = e.forwardReachScore,
        i = e.msg,
        l = e.multicast;
      if (
        !o("WAWebMuseGroupRichResponseForward").isMuseGroupAgentRichResponse(i)
      )
        return null;
      var s = o("WAWebMuseGroupRichResponseForward").getMuseGroupForwardMedia(
        i,
      );
      if (s == null) return null;
      var u = await o(
        "WAWebForwardMuseGroupGeneratedMediaAction",
      ).forwardMuseGroupGeneratedMedia({
        chat: n,
        forwardReachScore: a,
        media: s,
        msg: i,
        multicast: l,
      });
      if (
        u != null &&
        o("WAWebBotUtils").isMetaAiBot(n.id) &&
        !r("isStringNullOrEmpty")(t)
      )
        try {
          await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(n, t);
        } catch (e) {
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat forward message] appended text after a Muse group media forward failed",
                ])),
            )
            .sendLogs("forward-muse-media-appended-text-failed");
        }
      return u;
    }
    async function C(e) {
      var t = o("WAWebFrontendMsgGetters").getAsUrl(
        o("WAWebMsgModelFromData").msgModelFromMsgData(e),
      );
      if (t == null) return e;
      var n = t.mediaKeyTimestamp,
        a = t.thumbnailHQ;
      if (a == null || n != null) return e;
      try {
        var i,
          l = await r("WAWebMediaUploadMmsThumbnail")({
            thumbnail: await r("WAWebMediaOpaqueData").createFromBase64Jpeg(a),
            mediaType: o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_LINK,
            mediaKeyInfo: r("WAWebCryptoRandomMediaKey")(),
            uploadOrigin: r("WAWebMediaGetUploadOriginForChat")(
              o("WAWebFrontendMsgGetters").getChat(t.unsafe()),
            ),
            fileOrigin: null,
            forwardedFromWeb: !0,
            timeout: o("WAWebMediaConstants").MMS_THUMBNAIL_UPLOAD_TIMEOUT,
            isViewOnce: !1,
          }),
          s = l.filehash,
          u = l.mediaEntry;
        return (u == null ? void 0 : u.getMediaKey()) == null
          ? b(e)
          : babelHelpers.extends({}, e, {
              thumbnailDirectPath: u == null ? void 0 : u.directPath,
              thumbnailSha256: s,
              thumbnailEncSha256:
                (i = u == null ? void 0 : u.getEncfilehash()) != null
                  ? i
                  : void 0,
              mediaKey: u == null ? void 0 : u.getMediaKey(),
              mediaKeyTimestamp: u == null ? void 0 : u.getMediaKeyTimestamp(),
            });
      } catch (t) {
        return b(e);
      }
    }
    function b(e) {
      return babelHelpers.extends({}, e, {
        thumbnailHQ: void 0,
        thumbnailDirectPath: void 0,
        thumbnailSha256: void 0,
        thumbnailEncSha256: void 0,
        mediaKey: void 0,
        mediaKeyTimestamp: void 0,
        thumbnailHeight: void 0,
        thumbnailWidth: void 0,
      });
    }
    async function v(e) {
      var t = e.appendedText,
        n = e.chat,
        a = e.forwardReachScores,
        i = e.hatchJarvisSession,
        l = e.includeCaption,
        s = l === void 0 ? !1 : l,
        u = e.msgs,
        c = e.multicast,
        p = c === void 0 ? !1 : c,
        f = e.richResponseMediaCache,
        g = n.contact;
      if (o("WAWebContactGetters").getIsUser(g) && g.isContactBlocked)
        throw new (r("WAWebContactBlockedErrorAction"))(
          "Forwarded to contact is blocked",
          g,
        );
      var h = [];
      for (var y of u) {
        var C = s || o("WAWebMsgGetters").getHasOriginatedFromNewsletter(y);
        try {
          var b = o(
              "WAWebForwardAssociatedChildren",
            ).getForwardableAssociatedChildren(
              o("WAWebForwardAssociatedChildren").getForwardDestination(n),
              y,
            ),
            v = b.droppedPairedTypes,
            R = b.forwardable,
            L =
              o(
                "WAWebForwardAssociatedChildren",
              ).areForwardPairLabelsEnabled() &&
              o("WAWebForwardAssociatedChildren").carriesForwardableShadow(R)
                ? y.pairedMediaType
                : void 0,
            E = await _({
              chat: n,
              forwardReachScore: a == null ? void 0 : a.get(y.id.toString()),
              hatchJarvisSession: i,
              msg: y,
              multicast: p,
              includeCaption: C,
              appendedText: t,
              pairedMediaType: L,
              richResponseMediaCache: f,
            });
          (o(
            "WAWebIncrementNewsletterForwardCounterAction",
          ).incrementNewsletterForwardCounter(y, n),
            o("WAWebForwardAssociatedChildren")
              .forwardAssociatedChildren({
                chat: n,
                children: R,
                droppedPairedTypes: v,
                multicast: p,
                includeCaption: C,
                forwardedParent: E == null ? void 0 : E.msg,
                sendChild: function (t) {
                  return _(
                    babelHelpers.extends({}, t, {
                      forwardReachScore:
                        a == null ? void 0 : a.get(t.msg.id.toString()),
                    }),
                  );
                },
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[chat forward message] error forwarding associated children",
                      ])),
                  )
                  .sendLogs("forward-associated-children-fail");
              }));
        } catch (e) {
          (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[chat forward message] error during forwarding message",
              ])),
          ),
            S(y, e) && h.push(y));
        }
      }
      return h;
    }
    function S(e, t) {
      return L(e) || R(t);
    }
    function R(e) {
      return (
        o("WAWebHatchJarvisForwardSend").isHatchJarvisForwardFailure(e) ||
        o(
          "WAWebRichResponseForwardMediaFields",
        ).isRichResponseForwardMediaFailure(e)
      );
    }
    function L(e) {
      return (
        p(e) ||
        o("WAWebMessageAssociationConfig").isForwardContainerMsgType(e.type) ||
        E(e) ||
        o("WAWebPaymentRequestForwardPolicy").isPaymentRequestMsgModel(e) ||
        o("WAWebIsAccountBoundAiRichResponse").isAccountBoundAiRichResponse(e)
      );
    }
    function E(e) {
      return (
        o("WAWebMuseGroupRichResponseForward").isMuseGroupAgentRichResponse(
          e,
        ) &&
        o("WAWebMuseGroupRichResponseForward").getMuseGroupForwardMedia(e) !=
          null
      );
    }
    function k(e) {
      return (
        o("WAWebRichResponseForwardText").isHatchRichResponse(e) ||
        o("WAWebMuseGroupRichResponseForward").isMuseGroupAgentRichResponse(
          e,
        ) ||
        o("WAWebHatchJarvisPayload").hasHatchJarvisPayload(e.unifiedResponse)
      );
    }
    function I(e, t) {
      return (
        k(e) &&
        t.type === o("WAWebMsgType").MSG_TYPE.CHAT &&
        r("isStringNullOrEmpty")(t.body)
      );
    }
    function T(e, t) {
      var n, r;
      return k(e)
        ? ((t.body =
            (n =
              (r = o("WAWebRichResponseForwardText").getRichResponseForwardText(
                e,
              )) != null
                ? r
                : o("WAWebGetPlainTextFromBotMsg").getPlainTextFromBotMsg(e, {
                    includeBodyFallback: !1,
                  })) != null
              ? n
              : ""),
          (t.type = o("WAWebMsgType").MSG_TYPE.CHAT),
          (t.kind = o("WAWebMsgType").MsgKind.Chat),
          (t.richResponse = void 0),
          (t.unifiedResponse = void 0),
          (t.unifiedResponseRawData = void 0),
          (t.botSignatureVerificationMetadata = void 0),
          !0)
        : !1;
    }
    function D(e, t) {
      var n,
        a,
        i,
        l = new Set([
          "buttons",
          "caption",
          "pairedMediaType",
          "broadcast",
          "ephemeralDuration",
          "ephemeralSettingTimestamp",
          "ephemeralStartTimestamp",
          "ephemeralOutOfSync",
          "disappearingModeInitiatedByMe",
          "disappearingModeTrigger",
          "afterReadDuration",
          "expiredTimestamp",
          "dynamicReplyButtons",
          "replyButtons",
          "isMdHistoryMsg",
          "bizPrivacyStatus",
          "hostedBizEncStateMismatch",
          "aeaAutoUpgrade",
          "senderOrRecipientAccountTypeHosted",
          "instantPlayedSelf",
          "kicState",
          "kicKey",
          "kicTimestampMs",
          "kicNotified",
          "rcat",
          "latestEditMsgKey",
          "latestEditSenderTimestampMs",
          "invokedBotWid",
          "botMessageSecret",
          "forwardReachScore",
          "hatchMetadataSync",
          "isSmbAutomated",
          "botEditType",
          "botFeedbackKind",
          "botFeedbackText",
          "botTargetSenderJid",
          "bizBotType",
          "botPersonaId",
          "botMetricsMetadata",
          "botRespOrInvocationRevokeBotWid",
          "botResponseTargetId",
          "botResponseId",
          "botMessageOrigins",
          "botPluginType",
          "botPluginReferenceIndex",
          "botPluginSearchProvider",
          "botPluginSearchUrl",
          "botEditTargetId",
          "lastBotEditBodyLength",
          "botPluginMaybeParent",
          "unifiedResponseMutationMediaList",
          "rowId",
          "serverId",
          "viewCount",
          "messageSecret",
          "forwardsCount",
          "starsCount",
          "pollOptions",
          "pollSelectableOptionsCount",
          "pollInvalidated",
          "isQuestion",
          "questionReplyQuotedMessage",
          "questionResponsesCount",
          "myQuestionResponsesCount",
          "readQuestionResponsesCount",
          "groupHistoryBundleMessageKey",
          "groupHistoryIndividualMessageInfo",
          "hasPaidPartnershipLabel",
          "newsletterAdminProfile",
          "newsletterAdminProfileId",
          "experienceIds",
          "businessInteractionPills",
        ]),
        s =
          e.isDynamicReplyButtonsMsg === !0 &&
          e.type === o("WAWebMsgType").MSG_TYPE.CHAT;
      s || l.add("footer");
      var u =
        e.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
        e.nativeFlowName ===
          r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_REMINDER;
      (u && (l.delete("caption"), l.delete("footer")),
        ((n = e.quotedMsg) == null ? void 0 : n.type) !==
          o("WAWebMsgType").MSG_TYPE.PRODUCT &&
          (l.add("quotedMsg"),
          l.add("quotedParticipant"),
          l.add("quotedRemoteJid"),
          l.add("quotedStanzaID")));
      var c =
        o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
        r("WAWebWid").isNewsletter(t.id);
      (c || l.add("aiProvenance"),
        o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
          (l.add("isFromTemplate"),
          l.add("hydratedButtons"),
          l.add("carouselCardsParsed")));
      var d = babelHelpers.extends(
        {},
        r("filterObject")(e.toJSON(), function (e, t) {
          return !l.has(t);
        }),
        x(t),
      );
      (e.ctwaContext &&
        ((d.body = e.ctwaContext.sourceUrl),
        (d.type = o("WAWebMsgType").MSG_TYPE.CHAT),
        (d.mediaObject = void 0)),
        e.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION &&
          ((d.type = o("WAWebMsgType").MSG_TYPE.POLL_RESULT_SNAPSHOT),
          (d.pollVotesSnapshot = o(
            "WAWebGeneratePollVotesSnapshotFromPoll",
          ).generatePollVotesSnapshotFromPoll(
            r("nullthrows")(o("WAWebFrontendMsgGetters").getAsPollCreation(e)),
          ))));
      var m = T(e, d);
      if (
        (e.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE &&
          !m &&
          o("WAWebForwardRichResponseHandler").updateRichResponseFields(e, d),
        (d.forwardedNewsletterMessageInfo = o(
          "WAWebGetNewsletterContextForForwardedMsg",
        ).getNewsletterContextForForwardedMsg(e)),
        (d.forwardedAiBotMessageInfo = o(
          "WAWebGetAiBotContextForForwardedMsg",
        ).getAiBotContextForForwardedMsg(
          e,
          m ? o("WAWebMsgType").MSG_TYPE.CHAT : e.type,
        )),
        !(
          ((a = e.id.remote) != null && a.isBot()) ||
          ((i = e.mentionedJidList) == null
            ? void 0
            : i.find(function (e) {
                return e.isBot();
              })) != null
        ) &&
          t.isCAGAdmin() &&
          (d.messageSecret = self.crypto.getRandomValues(new Uint8Array(32))),
        t.id.isBot())
      ) {
        var p,
          _ =
            (p = o("WAWebBotProfileCollection").BotProfileCollection.get(
              t.id,
            )) == null
              ? void 0
              : p.personaId;
        _ != null && (d.botPersonaId = _);
      }
      return d;
    }
    function x(e) {
      var t = o("WAWebChatEphemerality").isEphemeralSettingOn(e)
          ? o("WAWebChatEphemerality").getAfterReadEnvelopeForChat(e)
          : {},
        n = o("WAWebChatEphemerality").getEphemeralSettingTimestamp(e),
        r = o("WAWebChatEphemerality").getDisappearingModeInitiator(e),
        a = o("WAWebChatEphemerality").getDisappearingModeTrigger(e),
        i = o("WAWebChatEphemerality").getDisappearingModeInitiatedByMe(e);
      return babelHelpers.extends({}, t, {
        ephemeralSettingTimestamp: n != null ? n : void 0,
        disappearingModeInitiator: r != null ? r : void 0,
        disappearingModeTrigger: a != null ? a : void 0,
        disappearingModeInitiatedByMe: i != null ? i : void 0,
      });
    }
    ((l.forwardMessages = v), (l.getForwardedMessageFields = D));
  },
  98,
);
