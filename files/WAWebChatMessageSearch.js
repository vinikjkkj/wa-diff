__d(
  "WAWebChatMessageSearch",
  [
    "WAWebBizAiAgentStatusUtils",
    "WAWebChatAssignmentUtils",
    "WAWebChatConstants",
    "WAWebChatGetters",
    "WAWebChatLoadMessages",
    "WAWebChatMsgsCollection",
    "WAWebChatSearchFilters",
    "WAWebCollectionConstants",
    "WAWebContactGetters",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebLeadStage",
    "WAWebLeadStageStore",
    "WAWebMessageAssociation.flow",
    "WAWebMetaAiChatFilter",
    "WAWebMsgCollection",
    "WAWebMsgCountReporter",
    "WAWebNewsletterMetadataGetters",
    "WAWebOrgChatListFilter",
    "WAWebProtobufsE2E.pb",
    "WAWebStateUtils",
    "WAWebThreadModelResolver",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWamEnumWebcQueryTriggerType",
    "isEmptyObject",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t,
        n,
        a,
        i = e.chat,
        l = e.msgKey,
        s = e.rootMsg,
        u = e.threadId,
        c = o("WAWebStateUtils").unproxy(i),
        d = o("WAWebMsgCollection").MsgCollection.get(l),
        m = l,
        p = s,
        _ = p == null,
        f = (t = d) == null ? void 0 : t.parentMsgKey;
      f &&
        ((n = d) == null ? void 0 : n.associationType) ===
          o("WAWebMessageAssociation.flow").MessageAssociationType
            .MEDIA_ALBUM &&
        !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          (a = d) == null ? void 0 : a.viewMode,
        ) &&
        ((d = o("WAWebMsgCollection").MsgCollection.get(f)),
        (m = f),
        (p = d),
        (_ = !1));
      var g = o("WAWebThreadModelResolver").resolveThreadOrChat(c, u),
        h = g !== c,
        y = h ? u : void 0,
        C = d != null ? d.getMsgChunk(y) : void 0,
        b = Math.trunc((o("WAWebCollectionConstants").PAGE_SIZE / 3) * 2);
      if (!C || !C.msgLoadState.contextLoaded) {
        var v;
        C ||
          ((C = new (o("WAWebChatMsgsCollection").ChatMsgsCollection)()),
          y != null && (C.threadId = y),
          g.msgChunks.push(C),
          d && C.add(d));
        var S = {
            anchor: d != null ? d.id : m,
            count: b,
            serverId: (v = d) == null ? void 0 : v.serverId,
            threadId: y,
          },
          R = function () {
            if (d) return d.getMsgChunk(y);
            if (m != null) {
              var e,
                t = o("WAWebMsgCollection").MsgCollection.get(m);
              return (e = t == null ? void 0 : t.getMsgChunk(y)) != null
                ? e
                : C;
            }
            return C;
          },
          L = o("WAWebMsgCountReporter").newMessageQueryEvent(
            o("WAWebWamEnumWebcQueryTriggerType").WEBC_QUERY_TRIGGER_TYPE
              .SEARCH_RESULT_CLICK,
          );
        o("WAWebChatLoadMessages")
          .loadMsgsPromiseLoop({
            chat: c,
            chatMightBeEmpty: _,
            cmc: C,
            dir: "around",
            event: L,
            msg: d,
            reqPromise: function () {
              return o("WAWebMsgCollection").MsgCollection.getContext(S, R);
            },
          })
          .then(function (e) {
            var t = R();
            t &&
              C &&
              t !== C &&
              g.notifyMsgCollectionMerge({ cmc1: t, cmc2: C, cmcResult: t });
            var n = e[0],
              a = m ? o("WAWebMsgCollection").MsgCollection.get(m) : d;
            if (a && Array.isArray(n) && n.length < b) {
              var i = a.getMsgChunk(y);
              ((r("nullthrows")(i).msgLoadState.noEarlierMsgs =
                c.endOfHistoryTransferType !==
                o("WAWebChatConstants")
                  .ConversationEndOfHistoryTransferModelPropType.INCOMPLETE),
                C &&
                  i !== C &&
                  (C.msgLoadState.noEarlierMsgs =
                    c.endOfHistoryTransferType !==
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .INCOMPLETE));
            }
          })
          .catch(function () {
            p && (p.isQuotedMsgAvailable = !1);
          });
      }
      return { collection: C, msg: d, key: m, highlightMsg: !0 };
    }
    function u(e) {
      var t = e.chat,
        n = e.count,
        r = e.page,
        a = r === void 0 ? 1 : r,
        i = e.searchTerm,
        l = o("WAWebStateUtils").unproxy(t);
      if (a === 1) {
        var s = l.ftsCache[i];
        if (s) return s;
        var u = o("WAWebMsgCollection").MsgCollection.search(i, a, n, l.id);
        l.ftsCache[i] = u;
        var c = function () {
          l.ftsCache[i] = null;
        };
        return (
          self.setTimeout(c, o("WAWebChatConstants").FTS_TTL),
          u.catch(c),
          u
        );
      }
      return o("WAWebMsgCollection").MsgCollection.search(i, a, n, l.id);
    }
    function c(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      t.ftsCache = {};
    }
    function d(e) {
      return (
        (!!o("WAWebChatGetters").getHasUnread(e) &&
          !o("WAWebChatGetters").getIsBroadcast(e)) ||
        (o("WAWebChatAssignmentUtils").canAssignChats() &&
          e.isAssignedToMe &&
          e.unopenedByAssignedAgent)
      );
    }
    function m(e) {
      return (
        o("WAWebFrontendContactGetters").getIsMyContact(e.contact) &&
        !o("WAWebContactGetters").getIsGroup(e.contact) &&
        !o("WAWebChatGetters").getIsBroadcast(e)
      );
    }
    function p(e) {
      return (
        !o("WAWebFrontendContactGetters").getIsMyContact(e.contact) &&
        !o("WAWebContactGetters").getIsGroup(e.contact) &&
        !o("WAWebChatGetters").getIsBroadcast(e)
      );
    }
    function _(e) {
      var t = o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(
        e.groupMetadata,
      );
      return (
        o("WAWebContactGetters").getIsGroup(e.contact) &&
        (t === o("WAWebGroupType").GroupType.COMMUNITY ||
          t === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP)
      );
    }
    function f(e) {
      return (
        e.capiThreadControl ===
          o("WAWebProtobufsE2E.pb")
            .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
            .CONTROL_PASSED &&
        o("WAWebBizAiAgentStatusUtils").shouldShowAiChipsForChat(e)
      );
    }
    var g = new Map([
      [(e = o("WAWebChatSearchFilters")).SearchFilters.UNREAD, d],
      [
        e.SearchFilters.FAVORITES,
        function (e) {
          return e.isFavorite;
        },
      ],
      [
        e.SearchFilters.CHANNELS,
        function (e) {
          var t = e.newsletterMetadata;
          return (
            t != null &&
            o("WAWebNewsletterMetadataGetters").getIsSubscribedOrOwned(t) &&
            !e.archive
          );
        },
      ],
      [e.SearchFilters.CONTACT, m],
      [e.SearchFilters.NON_CONTACT, p],
      [
        e.SearchFilters.ASSIGNED_TO_YOU,
        function (e) {
          return (
            o("WAWebChatAssignmentUtils").canAssignChats() && e.isAssignedToMe
          );
        },
      ],
      [e.SearchFilters.COMMUNITY, _],
      [
        e.SearchFilters.AI_RESPONDING,
        function (e) {
          return (
            e.capiThreadControl ===
              o("WAWebProtobufsE2E.pb")
                .Message$CloudAPIThreadControlNotification$CloudAPIThreadControl
                .CONTROL_TAKEN &&
            o("WAWebBizAiAgentStatusUtils").shouldShowAiChipsForChat(e)
          );
        },
      ],
      [e.SearchFilters.AI_HANDOFF, f],
      [
        e.SearchFilters.TO_YOU,
        function (e) {
          return e.hasUnreadMention && !e.archive;
        },
      ],
      [
        e.SearchFilters.META_AI,
        o("WAWebMetaAiChatFilter").isChatListedInAiFilter,
      ],
    ]);
    function h(e, t) {
      t === void 0 && (t = {});
      var n = o("WAWebStateUtils").unproxy(e);
      if (r("isEmptyObject")(t)) return !0;
      if (t.label != null && t.label !== "")
        return n.labels == null || !n.labels.includes(t.label) ? !1 : y(n, t);
      if (t.kind === o("WAWebChatSearchFilters").SearchFilters.NETWORK)
        return (
          t.orgId != null &&
          !n.archive &&
          o("WAWebOrgChatListFilter").isChatWithNetworkMembers(n, t.orgId)
        );
      var a = t.kind != null ? g.get(t.kind) : null;
      if (a != null) return a(n);
      var i = o("WAWebFrontendChatGetters").getKind(n);
      return (
        i != null &&
        t.kind === o("WAWebChatSearchFilters").SearchFilters.cast(i)
      );
    }
    function y(e, t) {
      return t.leadStage == null
        ? !0
        : o("WAWebLeadStage").getLeadStageForGrouping(
            o("WAWebLeadStageStore").getLeadStageFromStore(e.id.toString()),
          ) === t.leadStage;
    }
    ((l.getSearchContext = s),
      (l.fts = u),
      (l.clearFtsCache = c),
      (l.matchFilter = h),
      (l.leadStageMatches = y));
  },
  98,
);
