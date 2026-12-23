__d(
  "WAWebBotInteractionQPLContext",
  [
    "WAWebBotInteractionQPLEvents",
    "WAWebBotRequestMetadataSources",
    "WAWebBotUtils",
    "WAWebEncryptedRid",
    "WAWebMeEpdCountry",
    "WAWebMsgType",
    "WAWebProtobufsAICommon.pb",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamEnumBotType",
    "WAWebWamEnumMediaType",
    "WAWebWamMsgUtils",
    "isStringNullOrEmpty",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        a = d(e);
      return a == null
        ? null
        : {
            annotations: a.annotations,
            collectionKey: c(e),
            event:
              a.engagementType ===
              o("WAWebWamEnumAgentEngagementEnumType")
                .AGENT_ENGAGEMENT_ENUM_TYPE.MEMBER
                ? r("qpl")._(261897397, "484")
                : r("qpl")._(261881857, "711"),
            expectedMediaCount:
              (t =
                (n = e.aiMediaCollectionInfo) == null
                  ? void 0
                  : n.expectedMediaCount) != null
                ? t
                : null,
            requestKey: s(e),
          };
    }
    function s(e) {
      return o(
        "WAWebBotInteractionQPLEvents",
      ).getBotInteractionQplCorrelationKey(e.id.remote, e.id.id);
    }
    function u(e) {
      var t = e.botResponseTargetId;
      return t == null
        ? null
        : o("WAWebBotInteractionQPLEvents").getBotInteractionQplCorrelationKey(
            e.id.remote,
            t,
          );
    }
    function c(e) {
      var t,
        n = (t = e.aiMediaCollectionInfo) == null ? void 0 : t.collectionId;
      return n == null
        ? null
        : o("WAWebBotInteractionQPLEvents").getBotInteractionQplCorrelationKey(
            e.id.remote,
            n,
          );
    }
    function d(e) {
      var t = e.aiMediaCollectionInfo;
      if (
        (t != null && t.expectedMediaCount == null) ||
        (e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL && t == null)
      )
        return null;
      var n = m(e);
      if (n == null) return null;
      var r = n.botWid,
        a = n.engagementType,
        i = { agent_engagement_type: a, bot_type: _(r) };
      f(e, i);
      var l = {};
      g(e, l);
      var s = o("WAWebBotRequestMetadataSources").getBotRequestMetadataSources(
        e.id,
      );
      b({ annotations: l, request: e, sources: s });
      var u = s == null ? void 0 : s.isManualRetry;
      return {
        annotations: babelHelpers.extends(
          { int: i, string: l },
          u != null ? { bool: { is_manual_retry: u } } : {},
        ),
        engagementType: a,
      };
    }
    function m(e) {
      var t = e.botGroupParticipant,
        n = e.invokedBotWid,
        r = e.to;
      return p(t)
        ? {
            botWid: t,
            engagementType: o("WAWebWamEnumAgentEngagementEnumType")
              .AGENT_ENGAGEMENT_ENUM_TYPE.MEMBER,
          }
        : p(r)
          ? {
              botWid: r,
              engagementType: o("WAWebWamEnumAgentEngagementEnumType")
                .AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT,
            }
          : p(n)
            ? {
                botWid: n,
                engagementType: o("WAWebWamEnumAgentEngagementEnumType")
                  .AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED,
              }
            : null;
    }
    function p(e) {
      return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
    }
    function _(e) {
      return o("WAWebBotUtils").isTeeBotWid(e)
        ? o("WAWebWamEnumBotType").BOT_TYPE.TEE_BOT
        : o("WAWebWamMsgUtils").getWamMetaAiBotType({ botWid: e });
    }
    function f(e, t) {
      var n,
        r,
        a,
        i = o("WAWebWamMsgUtils").getWamMessageType(e);
      (i != null && (t.message_type = i), (t.request_media_type = y(e)));
      var l =
        (n = e.aiMediaCollectionInfo) == null ? void 0 : n.expectedMediaCount;
      l != null && (t.request_media_count = l);
      var s = (r = e.botModeSelection) == null ? void 0 : r[0];
      s != null && (t.model_mode = s);
      var u = (a = e.botModeOverride) == null ? void 0 : a[0];
      u != null && (t.dynamic_bot_mode_id = u);
    }
    function g(e, t) {
      var n,
        r,
        a =
          (n = e.botMetricsMetadata) == null ? void 0 : n.destinationEntryPoint,
        i =
          a == null
            ? null
            : o("WAWebProtobufsAICommon.pb").BotMetricsEntryPoint.getName(a);
      (i != null && (t.entry_point = i),
        e.botMsgBodyType != null && (t.request_source = e.botMsgBodyType),
        ((r = e.aiThreadInfo) == null ? void 0 : r.aiThreadType) != null &&
          (t.ai_thread_type = e.aiThreadInfo.aiThreadType),
        h(e, t));
    }
    function h(e, t) {
      var n;
      if (!o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown()) {
        t.request_id = e.id.id;
        var r = o("WAWebEncryptedRid").getEncryptedRid();
        r != null && (t.encrypted_rid = r);
        var a = (n = e.botMetricsMetadata) == null ? void 0 : n.destinationId;
        a != null && (t.prompter_session_id = a);
      }
    }
    function y(e) {
      var t;
      if (
        ((t = e.aiMediaCollectionInfo) == null
          ? void 0
          : t.expectedMediaCount) != null
      )
        return o("WAWebWamEnumMediaType").MEDIA_TYPE.DOC_COLLECTION;
      var n = o("WAWebWamMsgUtils").getWamMediaType(e);
      return n === o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE &&
        e.type === o("WAWebMsgType").MSG_TYPE.CHAT
        ? o("WAWebWamEnumMediaType").MEDIA_TYPE.TEXT
        : n;
    }
    var C = "not_recorded";
    function b(e) {
      var t,
        n,
        r = e.annotations,
        o = e.request,
        a = e.sources;
      ((r.send_path = v(o)),
        (r.entry_point_source =
          (t = a == null ? void 0 : a.entryPointSource) != null ? t : C),
        (r.dynamic_mode_source =
          (n = a == null ? void 0 : a.dynamicModeSource) != null ? n : C));
    }
    function v(e) {
      return e.aiMediaCollectionInfo != null
        ? "collection"
        : e.isForwarded === !0
          ? "forward"
          : r("isStringNullOrEmpty")(e.quotedStanzaID)
            ? e.type === o("WAWebMsgType").MSG_TYPE.CHAT
              ? "text"
              : o("WAWebWamMsgUtils").getWamMediaType(e) ===
                  o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE
                ? "other"
                : "media"
            : "quote";
    }
    ((l.getBotInteractionQplRequestContext = e),
      (l.getBotInteractionQplRequestKey = s),
      (l.getBotInteractionQplRequestKeyForResponse = u),
      (l.getBotInteractionQplCollectionKey = c),
      (l.getBotInteractionQplRequestMediaType = y));
  },
  98,
);
