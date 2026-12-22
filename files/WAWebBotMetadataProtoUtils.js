__d(
  "WAWebBotMetadataProtoUtils",
  [
    "WALogger",
    "WAWebAddBotTransparencyNotice",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebParseAiMediaCollectionMetadata",
    "WAWebParseBotSessionTransparencyNotice",
    "WAWebProtobufsAICommon.pb",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      var a, i, l, s, d, _, g, h, y, C, b, v;
      n === void 0 && (n = !1);
      var S =
          t == null || (a = t.botMetadata) == null
            ? void 0
            : a.botGroupMetadata,
        R = (i = S == null ? void 0 : S.participantsMetadata) != null ? i : [],
        L =
          ((l = e.id) == null || (l = l.remote) == null
            ? void 0
            : l.isGroup()) === !0 &&
          u(R, o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled);
      if (S != null && L) {
        var E,
          k = (E = e.id) == null ? void 0 : E.participant,
          I = [];
        if (k != null && k.isFbidBot()) I.push(k);
        else {
          var T, D;
          I.push.apply(
            I,
            (T =
              (D = e.mentionedJidList) == null
                ? void 0
                : D.filter(function (e) {
                    return e instanceof r("WAWebWid") && e.isFbidBot();
                  })) != null
              ? T
              : [],
          );
        }
        var x = m(e, R),
          $ = p(x, I);
        $ != null && (e.botGroupParticipant = $);
      }
      var P =
        t == null || (s = t.botMetadata) == null ? void 0 : s.botResponseId;
      if ((P != null && (e.botResponseId = P), !n)) {
        ((t == null ||
        (d = t.botMetadata) == null ||
        (d = d.pluginMetadata) == null
          ? void 0
          : d.pluginType) != null
          ? (e.botPluginType = t.botMetadata.pluginMetadata.pluginType)
          : (t == null || (_ = t.botMetadata) == null
              ? void 0
              : _.pluginMetadata) != null && (e.botPluginMaybeParent = !0),
          (t == null ||
          (g = t.botMetadata) == null ||
          (g = g.pluginMetadata) == null
            ? void 0
            : g.referenceIndex) != null &&
            (e.botPluginReferenceIndex =
              t.botMetadata.pluginMetadata.referenceIndex),
          (t == null ||
          (h = t.botMetadata) == null ||
          (h = h.pluginMetadata) == null
            ? void 0
            : h.provider) != null &&
            (e.botPluginSearchProvider = t.botMetadata.pluginMetadata.provider),
          (t == null ||
          (y = t.botMetadata) == null ||
          (y = y.pluginMetadata) == null
            ? void 0
            : y.searchProviderUrl) != null &&
            (e.botPluginSearchUrl =
              t.botMetadata.pluginMetadata.searchProviderUrl),
          (t == null ||
          (C = t.botMetadata) == null ||
          (C = C.pluginMetadata) == null
            ? void 0
            : C.thumbnailCdnUrl) != null &&
            (e.botReelPluginThumbnailCdnUrl =
              t.botMetadata.pluginMetadata.thumbnailCdnUrl),
          (t == null ||
          (b = t.botMetadata) == null ||
          (b = b.pluginMetadata) == null
            ? void 0
            : b.searchQuery) != null &&
            (e.botPluginSearchQuery = t.botMetadata.pluginMetadata.searchQuery),
          c({
            message: e,
            originMetadata:
              t == null || (v = t.botMetadata) == null
                ? void 0
                : v.botMessageOriginMetadata,
          }));
        var N = o(
          "WAWebParseAiMediaCollectionMetadata",
        ).parseAiMediaCollectionMetadata(t);
        (N != null && (e.aiMediaCollectionInfo = N), f(e, t));
      }
    }
    function u(e, t) {
      return e.some(function (e) {
        var n = e.botFbid;
        if (n == null || n === "") return !1;
        try {
          return t(o("WAWebWidFactory").createWid(n + "@bot"));
        } catch (e) {
          return !1;
        }
      });
    }
    function c(e) {
      var t,
        n = e.message,
        r = e.originMetadata,
        o = ((t = r == null ? void 0 : r.origins) != null ? t : [])
          .map(function (e) {
            var t = e.type;
            return d(t);
          })
          .filter(Boolean);
      o.length > 0 && (n.botMessageOrigins = o);
    }
    function d(e) {
      return e == null
        ? "ai_initiated"
        : (function (e) {
            if (
              e ===
              o("WAWebProtobufsAICommon.pb")
                .BotMessageOrigin$BotMessageOriginType
                .BOT_MESSAGE_ORIGIN_TYPE_AI_INITIATED
            )
              return "ai_initiated";
            if (
              e ===
              o("WAWebProtobufsAICommon.pb")
                .BotMessageOrigin$BotMessageOriginType
                .BOT_MESSAGE_ORIGIN_TYPE_META_AI_THREAD_WELCOME
            )
              return "meta_ai_thread_welcome";
            if (e === void 0) return null;
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(
            o(
              "WAWebProtobufsAICommon.pb",
            ).BotMessageOrigin$BotMessageOriginType.cast(e),
          );
    }
    function m(e, t) {
      var n = [];
      for (var r of t) {
        var o = r.botFbid;
        if (!(o == null || o === "")) {
          var a = _(o);
          a != null && n.push(a);
        }
      }
      return (n.length > 0 && (e.botGroupParticipants = n), n);
    }
    function p(e, t) {
      var n = null,
        r = function (r) {
          var e = o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(r),
            a = o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(r);
          if (!o("WAWebBotGroupGatingUtils").isGroupBotParticipantEnabled(r))
            return 0;
          if (
            (n == null && (e || a) && (n = r),
            t.some(function (e) {
              return e.equals(r);
            }))
          )
            return { v: r };
        },
        a;
      for (var i of e) if (((a = r(i)), a !== 0 && a)) return a.v;
      return n;
    }
    function _(t) {
      try {
        return o("WAWebWidFactory").createWid(t + "@bot");
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot group] botGroupMetadata failed with error: ",
                  "",
                ])),
              t,
            )
            .sendLogs("failed-to-process-bot-group-meta"),
          null
        );
      }
    }
    function f(e, t) {
      var n,
        r = e.id.remote,
        a = o(
          "WAWebParseBotSessionTransparencyNotice",
        ).parseBotSessionTransparencyNotice(r, t);
      if (a != null) {
        o("WAWebAddBotTransparencyNotice").addBotSessionTransparencyNotice(
          r,
          a,
        );
        return;
      }
      if (
        (t == null || (n = t.botMetadata) == null
          ? void 0
          : n.messageDisclaimerText) != null
      ) {
        var i;
        e.botMessageDisclaimerText =
          t == null || (i = t.botMetadata) == null
            ? void 0
            : i.messageDisclaimerText;
      }
    }
    ((l.parseBotMetadataProto = s), (l.hasGroupBotMetadata = u));
  },
  98,
);
