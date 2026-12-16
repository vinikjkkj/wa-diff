__d(
  "WAWebCreateAiMediaCollectionMsgData",
  [
    "WAWebMaybeGetAppendedAiThreadAttributes",
    "WAWebMsgDataUtils",
    "WAWebMsgType",
    "WAWebPrepareBotMetricsMetadata",
    "WAWebResolveMetaAiPersonaId",
    "WAWebViewMode.flow",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.botPersonaId,
        n = e.chat,
        r = e.collectionId,
        a = e.expectedMediaCount,
        i = e.hasGlobalCaption,
        l = e.threadId,
        s = self.crypto.getRandomValues(new Uint8Array(32)),
        u =
          t != null && t !== ""
            ? t
            : o("WAWebResolveMetaAiPersonaId").resolveMetaAiPersonaId(n),
        c = babelHelpers.extends(
          {},
          await o("WAWebMsgDataUtils").genOutgoingMsgData(
            n,
            o("WAWebMsgType").MSG_TYPE.PROTOCOL,
          ),
          {
            type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
            kind: o("WAWebMsgType").MsgKind.AiMediaCollection,
            subtype: "ai_media_collection",
            viewMode: o("WAWebViewMode.flow").ViewModeType.HIDDEN,
            messageSecret: s,
            aiMediaCollectionInfo: {
              collectionId: r,
              expectedMediaCount: a,
              hasGlobalCaption: i,
            },
            botPersonaId: u,
            threadIds: l != null ? [l] : void 0,
          },
        ),
        d = await Promise.all([
          o(
            "WAWebMaybeGetAppendedAiThreadAttributes",
          ).maybeGetAppendedAiThreadAttributes(c),
          o("WAWebPrepareBotMetricsMetadata").prepareBotMetricsMetadata(c),
        ]),
        m = d[0],
        p = m[0],
        _ = m[1],
        f = d[1];
      return babelHelpers.extends({}, c, {
        threadIds: p,
        aiThreadInfo: _,
        botMetricsMetadata: f,
      });
    }
    l.createAiMediaCollectionMsgData = e;
  },
  98,
);
