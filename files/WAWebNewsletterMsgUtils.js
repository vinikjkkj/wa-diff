__d(
  "WAWebNewsletterMsgUtils",
  [
    "WAAckLevel",
    "WALogger",
    "WATimeUtils",
    "WAWebE2EProtoParser",
    "WAWebMsgAIProvenance",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNewsletterAdminProfilesSmaxUtils",
    "WAWebNewsletterFutureProofUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMsgStanzaAdapters",
    "WAWebProtobufsE2E.pb",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "decodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t;
      if (e != null) {
        if (e.name === "NewsletterViewsCountDeprecated")
          return e.value.viewsCountCount;
        var n = e.value.viewsCount;
        if (
          o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterViewsVPVDefinitionEnabled()
        ) {
          var r, a, i;
          return (r =
            (a = n.find(function (e) {
              return e.type === "views";
            })) == null
              ? void 0
              : a.count) != null
            ? r
            : (i = n.find(function (e) {
                  return e.type == null;
                })) == null
              ? void 0
              : i.count;
        }
        return (t = n.find(function (e) {
          return e.type == null;
        })) == null
          ? void 0
          : t.count;
      }
    }
    function u(t, n) {
      var a,
        i,
        l,
        s,
        u,
        m = t.msg,
        _ = t.msgContext,
        f = new (r("WAWebMsgKey"))({
          remote: m.from,
          fromMe: m.isSender,
          id: m.id,
        });
      switch (m.type) {
        case "NewsletterReaction":
        case "NewsletterReactionRevoke":
          return o("WAWebNewsletterMsgStanzaAdapters").mapReactionMsgStanza(
            f,
            m,
            _,
          );
        case "NewsletterPollVote":
          return o("WAWebNewsletterMsgStanzaAdapters").mapPollVoteMsgStanza(
            f,
            m,
            _,
          );
      }
      var g = p(f, m);
      if (m.type === "NewsletterRevoke")
        return o("WAWebNewsletterMsgStanzaAdapters").mapRevokeMsgStanza({
          msgKey: f,
          msg: m,
          msgContext: _,
          baseMsgData: g,
          parsingContext: n,
        });
      var h = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          m.payload,
        ),
        y = o("WAWebE2EProtoParser").parseMsgProto({
          messageProtobuf: h,
          message: g,
          msgContext: n,
        }),
        C = d(
          babelHelpers.extends({}, y, {
            isNewMsg: _.isNewMsg,
            viewCount: (a = _.viewCount) != null ? a : void 0,
            forwardsCount: (i = _.forwardsCount) != null ? i : void 0,
            starsCount: (l = _.starsCount) != null ? l : void 0,
            questionResponsesCount:
              (s = _.questionResponsesCount) != null ? s : 0,
            hasReaction: !!_.hasReaction,
            latestEditSenderTimestampMs: _.latestEditSenderTimestampMs,
            lastUpdateFromServerTs:
              (u = _.lastUpdateFromServerTs) != null ? u : void 0,
            latestEditMsgKey: _.isEdited === !0 ? f : void 0,
            serverId: m.serverId,
          }),
        );
      if (
        _.isWamoSub != null &&
        o("WAWebNewsletterGatingUtils").isWamoSubMessagesProcessingEnabled()
      ) {
        var b;
        C.isWamoSub = (b = _.isWamoSub) != null ? b : void 0;
      }
      c(C, m);
      var v = _.hasPaidPartnershipLabel;
      (v != null &&
        o("WAWebNewsletterGatingUtils").isChannelDSA26ReceiverEnabled() &&
        (C.hasPaidPartnershipLabel = v),
        _.hasSelfDisclosedAiContent === !0 &&
          o("WAWebNewsletterGatingUtils").isChannelSGIReceiverEnabled() &&
          (C.aiProvenance = o("WAWebMsgAIProvenance").withSelfDisclosed(
            C.aiProvenance,
          )),
        _.isNewsletterStatus === !0 && (C.isNewsletterStatus = !0));
      var S = o("WAWebNewsletterFutureProofUtils").isMsgSupported(C),
        R = S.reason,
        L = S.supported;
      switch (
        (L ||
          ((C.type = o("WAWebMsgType").MSG_TYPE.UNKNOWN),
          (C.subtype = R),
          (C.kind = o("WAWebMsgType").MsgKind.Unknown),
          (C.futureproofType = y.type),
          (C.futureproofSubtype = y.subtype),
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] unsupported msg type=",
                  " sub=",
                  "",
                ])),
              y.type,
              y.subtype,
            )
            .sendLogs("unsupported-newsletter-message", { sampling: 0.1 })),
        m.type)
      ) {
        case "NewsletterEdit":
          return o("WAWebNewsletterMsgStanzaAdapters").mapEditMsgStanza(
            C,
            n,
            _,
          );
        case "NewsletterPollCreation":
        case "NewsletterPollResultSnapshot":
        case "NewsletterText":
        case "NewsletterMedia":
          return C;
        case "NewsletterWAMOEmpty":
          return babelHelpers.extends({}, C, {
            isWamoSub: !0,
            viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
          });
        default:
          throw (m.type, r("err")("unreachable code"));
      }
    }
    function c(e, t) {
      t.newsletterAdminProfile != null
        ? (e.newsletterAdminProfile = t.newsletterAdminProfile)
        : t.newsletterAdminProfileId != null &&
          (e.newsletterAdminProfileId = t.newsletterAdminProfileId);
    }
    function d(e) {
      return (
        (e.streamingSidecar = null),
        (e.mediaKey = null),
        (e.mediaKeyTimestamp = null),
        e
      );
    }
    function m(e) {
      var t,
        n,
        r,
        a,
        i = e.from,
        l = e.hasReaction,
        c = l === void 0 ? !1 : l,
        d = e.lastUpdateFromServerTs,
        m = e.message,
        p = m.newsletterMessageHistoryContent,
        _ = m.id,
        f = m.serverId,
        g = m.t;
      if (p == null || _ == null || g == null) return null;
      var h = m.isSender === "true",
        y = {
          id: _,
          from: i,
          isSender: h,
          to: h ? i : o("WAWebUserUtils").getMeUserOrThrow(),
          t: g,
          serverId: f,
          offline: null,
          newsletterAdminProfile: o(
            "WAWebNewsletterAdminProfilesSmaxUtils",
          ).mapAdminProfileInfoFromAdminProfileMixin(m.adminProfileMetaMixin),
          newsletterAdminProfileId: o(
            "WAWebNewsletterAdminProfilesSmaxUtils",
          ).getSlimAdminProfileIdFromAdminProfileMixin(m.adminProfileMetaMixin),
        },
        C =
          (t = m.newsletterMessageOriginalTimestampMixin) == null
            ? void 0
            : t.metaOriginalMsgT,
        b = babelHelpers.extends(
          {
            hasReaction: c,
            lastUpdateFromServerTs: d,
            viewCount: s(m.newsletterViewsCountViewsOrDeprecatedMixinGroup),
            questionResponsesCount:
              (n = m.newsletterResponsesCountMixin) == null
                ? void 0
                : n.responsesCountCount,
            forwardsCount:
              (r = m.newsletterForwardsCountMixin) == null
                ? void 0
                : r.forwardsCountCount,
            starsCount:
              (a = m.newsletterStarsCountMixin) == null
                ? void 0
                : a.starsCountCount,
            isEdited: p.name === "NewsletterEdit",
            metaOriginalMsgT: C,
          },
          m.hasPaidPartnershipContentMixin != null && {
            hasPaidPartnershipLabel: m.hasPaidPartnershipContentMixin,
          },
        );
      if (
        (m.hasNewsletterAIContentMetaMixin != null &&
          (b.hasSelfDisclosedAiContent = m.hasNewsletterAIContentMetaMixin),
        o("WAWebNewsletterGatingUtils").isWamoSubMessagesProcessingEnabled())
      ) {
        var v;
        b.isWamoSub =
          ((v = m.newsletterMessageHistoryContent) == null ||
          (v = v.value.wAMOSubMixin) == null
            ? void 0
            : v.metaIsWamoSub) === "true";
      }
      var S = "history";
      switch (p.name) {
        case "NewsletterEdit": {
          var R,
            L =
              (R = m.newsletterMessageLastEditTimestampMixin) == null
                ? void 0
                : R.metaMsgEditT,
            E = L != null ? o("WATimeUtils").castToMillisTime(L) : void 0,
            k = C != null ? C : g,
            I = p.value.newsletterQuestionReplyOrTextOrMediaMixinGroup;
          return (
            I.name === "NewsletterQuestionReply" &&
              (I = I.value.newsletterTextOrMediaMixinGroup),
            u(
              {
                msg: babelHelpers.extends({}, y, {
                  type: p.name,
                  t: k,
                  payload: I.value.plaintextPayloadMixin.elementValue,
                  msgEditT: L,
                  msgOriginalT: g,
                }),
                msgContext: babelHelpers.extends({}, b, {
                  latestEditSenderTimestampMs: E,
                }),
              },
              S,
            )
          );
        }
        case "NewsletterQuestion":
        case "NewsletterQuestionReply": {
          var T =
            p.value.newsletterTextOrMediaMixinGroup.value.plaintextPayloadMixin
              .elementValue;
          return p.value.newsletterTextOrMediaMixinGroup.name ===
            "NewsletterMedia"
            ? u(
                {
                  msg: babelHelpers.extends({}, y, {
                    payload: T,
                    type: "NewsletterMedia",
                  }),
                  msgContext: b,
                },
                S,
              )
            : u(
                {
                  msg: babelHelpers.extends({}, y, {
                    payload: T,
                    type: "NewsletterText",
                  }),
                  msgContext: b,
                },
                S,
              );
        }
        case "NewsletterText":
          return u(
            {
              msg: babelHelpers.extends({}, y, {
                payload: p.value.plaintextPayloadMixin.elementValue,
                type: "NewsletterText",
              }),
              msgContext: b,
            },
            S,
          );
        case "NewsletterQuizCreation":
        case "NewsletterPollCreation":
          return u(
            {
              msg: babelHelpers.extends({}, y, {
                payload: p.value.plaintextPayloadMixin.elementValue,
                type: "NewsletterPollCreation",
              }),
              msgContext: b,
            },
            S,
          );
        case "NewsletterPollResultSnapshot":
          return u(
            {
              msg: babelHelpers.extends({}, y, {
                payload: p.value.plaintextPayloadMixin.elementValue,
                type: p.name,
              }),
              msgContext: b,
            },
            S,
          );
        case "NewsletterMedia":
          return u(
            {
              msg: babelHelpers.extends({}, y, {
                payload: p.value.plaintextPayloadMixin.elementValue,
                type: p.name,
              }),
              msgContext: b,
            },
            S,
          );
        case "NewsletterRevoke":
          return u(
            {
              msg: babelHelpers.extends({}, y, { type: p.name }),
              msgContext: b,
            },
            S,
          );
        case "NewsletterWAMOEmpty":
          return u(
            {
              msg: babelHelpers.extends({}, y, { type: p.name }),
              msgContext: b,
            },
            S,
          );
        default:
          return (p.name, null);
      }
    }
    function p(e, t) {
      return {
        ack: o("WAAckLevel").ACK.SENT,
        from: t.from,
        t: t.t,
        to: t.to,
        id: e,
        type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
        count: null,
        invis: !1,
      };
    }
    ((l.getNewsletterViewCount = s),
      (l.mapMsgStanzaToMsgData = u),
      (l.cleanupMediaFields = d),
      (l.mapNewsletterMsgToMsgData = m));
  },
  98,
);
