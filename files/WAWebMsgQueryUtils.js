__d(
  "WAWebMsgQueryUtils",
  [
    "WAPromiseProps",
    "WATypeUtils",
    "WAWebBackendRuntime",
    "WAWebCollectionConstants",
    "WAWebDBGetGroupMemberUpdateMessages",
    "WAWebDBGroupAgentRichResponseLinkBackfill",
    "WAWebDBMessageFindLocal",
    "WAWebLegacyEventDetailsProvenance",
    "WAWebMessageQueryService",
    "WAWebMsgCollection",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r =
          typeof t == "number" && !isNaN(t)
            ? t
            : o("WAWebCollectionConstants").PAGE_SIZE,
        a = { add: "search" },
        i = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageQueryService").MessageQueryService,
              ).msgFindStarred
            : o("WAWebDBMessageFindLocal").msgFindStarred
        )({ count: r, chat: e != null ? e : void 0, anchor: n });
      return o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
        void 0,
        i,
        a,
        "msgCollectionGetStarred",
      );
    }
    function s(e) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebMessageQueryService").MessageQueryService,
            ).msgCountStarred
          : o("WAWebDBMessageFindLocal").msgCountStarred
      )({ chat: e });
    }
    async function u(e, t, n) {
      var r =
          typeof t == "number" && !Number.isNaN(t)
            ? t
            : o("WAWebCollectionConstants").PAGE_SIZE,
        a = { add: "search" },
        i = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageQueryService").MessageQueryService,
              ).msgFindEvents
            : o("WAWebDBMessageFindLocal").msgFindEvents
        )({ count: r, chat: e, anchor: n }),
        l = await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
          void 0,
          i,
          a,
          "msgCollectionGetEvents",
        );
      return (
        l.forEach(
          o("WAWebLegacyEventDetailsProvenance").markLegacyEventLoadedForList,
        ),
        l
      );
    }
    async function c(e, t, n) {
      var r =
          typeof t == "number" && !Number.isNaN(t)
            ? t
            : o("WAWebCollectionConstants").PAGE_SIZE,
        a = { add: "search" },
        i = await o(
          "WAWebDBGetGroupMemberUpdateMessages",
        ).getGroupMemberUpdateMessagesForChat(e, r, n);
      return o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
        void 0,
        i,
        a,
        "msgCollectionGetGroupMemberUpdates",
      );
    }
    async function d(e, t) {
      var n =
          typeof e == "number" && !isNaN(e)
            ? e
            : o("WAWebCollectionConstants").PAGE_SIZE,
        r = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageQueryService").MessageQueryService,
              ).msgFindCallLog
            : o("WAWebDBMessageFindLocal").msgFindCallLog
        )({ count: n, anchor: t });
      return o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
        void 0,
        r,
        { add: "search" },
        "msgCollectionGetVoipCallLogs",
      );
    }
    async function m(e) {
      var t = e.count,
        n = e.direction,
        r = e.msgKey,
        a = t != null ? t : o("WAWebMsgCollection").MEDIA_QUERY_LIMIT,
        i = n === "after" ? "after" : "before",
        l = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageQueryService").MessageQueryService,
              ).getAllDocsMessages
            : o("WAWebDBMessageFindLocal").getAllDocsMessages
        )({
          chat: r == null ? void 0 : r.remote,
          count: a,
          direction: i,
          msgKey: r,
        });
      return o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
        void 0,
        l,
        { add: "search" },
        "msgCollectionGetAllMedia",
      );
    }
    async function p(e) {
      var t = await o(
        "WAWebDBGroupAgentRichResponseLinkBackfill",
      ).backfillGroupAgentRichResponseLinkIndex(e);
      return t.length === 0
        ? []
        : o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
            void 0,
            t,
            { add: "search" },
            "msgCollectionQueryMedia",
          );
    }
    async function _(e, t, n, r, a) {
      var i =
          o("WATypeUtils").isNumber(t) && t !== 0
            ? t
            : o("WAWebCollectionConstants").PAGE_SIZE,
        l = n || "before",
        s = { add: "search" },
        u = await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebMessageQueryService").MessageQueryService,
              ).msgFindMedia
            : o("WAWebDBMessageFindLocal").msgFindMedia
        )({ count: i, mediaType: a, direction: l, chat: e, anchor: r });
      return Array.isArray(u)
        ? o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
            void 0,
            u,
            { add: "search" },
            "msgCollectionQueryMedia",
          )
        : o("WAPromiseProps").promiseProps({
            docCount: u.docCount,
            linkCount: u.linkCount,
            mediaCount: u.mediaCount,
            messages: o(
              "WAWebMsgCollection",
            ).MsgCollection.processMultipleMessages(
              void 0,
              u.messages,
              s,
              "msgCollectionQueryMedia",
            ),
          });
    }
    ((l.getStarred = e),
      (l.countStarred = s),
      (l.getEventMsgs = u),
      (l.getGroupMemberUpdateMsgs = c),
      (l.getVoipCallLogMsgs = d),
      (l.getAllDocsMsgs = m),
      (l.backfillGroupAgentRichResponseLinks = p),
      (l.queryMedia = _));
  },
  98,
);
