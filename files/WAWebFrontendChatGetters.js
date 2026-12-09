__d(
  "WAWebFrontendChatGetters",
  [
    "WALogger",
    "WAWebAiThreadCreationUtils",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProHiddenChatClassifier",
    "WAWebBotFrontendGating",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebChatConstants",
    "WAWebChatFlowTypes",
    "WAWebChatGetters",
    "WAWebChatModelDerivedMethods",
    "WAWebChatOpeningNotice",
    "WAWebChatUnreadConstants",
    "WAWebChatViewMode.flow",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebGetters",
    "WAWebGettersCaches",
    "WAWebGroupHistoryPostJoinLocalJoinTimes",
    "WAWebGroupHistorySupportedMessageTypesUtil",
    "WAWebGroupType",
    "WAWebHistorySyncUtils",
    "WAWebLastAddOnDBSerialization",
    "WAWebLimitSharingGatingUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebPrivacyModeSystemMsg",
    "WAWebSilentPaymentMsg",
    "WAWebSilentProtocolMsg",
    "WAWebSystemMessagePluginIsHidden",
    "WAWebThreadMsgUtils",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWid",
    "WAWebWorkFeature",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = o("WAWebGetters").createGetterFactories({
        root: (s = o("WAWebChatGetters")).getChatUnsafe,
        createCache: o("WAWebGettersCaches").createFrontendChatCache,
      }),
      c = u.clearCacheFor,
      d = u.computed,
      m = u.field,
      p = c,
      _ = m("groupMetadata"),
      f = m("broadcastMetadata"),
      g = m("contact"),
      h = m("bizBotSystemMsgType"),
      y = m("forceDismissAiAgentBlockBar", { default: !1 }),
      C = m("hasRequestedWelcomeMsg", { default: !1 }),
      b = m("afterReadDuration"),
      v = m("ephemeralDuration"),
      S = m("linkCount", { default: 0 }),
      R = m("docCount", { default: 0 }),
      L = m("productCount", { default: 0 }),
      E = m("pendingSeenCount", { default: 0 }),
      k = m("unreadMsgAnchor"),
      I = m("composeQuotedMsg"),
      T = m("composeQuotedMsgRemoteJid"),
      D = m("quotedMsgAdminGroupJid"),
      x = m("quotedMsgAdminGroupSubject"),
      $ = m("quotedMsgAdminParentGroupJid"),
      P = m("msgs"),
      N = m("msgsLength"),
      M = m("msgsChanged"),
      w = m("noEarlierMsgs", { default: !1 }),
      A = d(
        function (e) {
          var t = e[0];
          return t.length > 0;
        },
        [P, N],
      ),
      F = m("lastReceivedKey"),
      O = m("isParentGroup"),
      B = m("broadcastRecipientCount", { default: 0 }),
      W = m("groupType"),
      q = m("hasCapi"),
      U = m("capiCallingPermissionType"),
      V = m("createdLocally"),
      H = d(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          return (
            a.length > 0 &&
            (!t.isUser() ||
              n !== !0 ||
              r != null ||
              a.some(function (e) {
                return (
                  !o("WAWebChatOpeningNotice").isChatOpeningNotice(e) &&
                  !o("WAWebSilentProtocolMsg").isSilentProtocolMsg(e) &&
                  !o("WAWebSilentPaymentMsg").isSilentPaymentMsg(e)
                );
              }))
          );
        },
        [s.getId, V, s.getT, P, N, M],
      ),
      G = m("previewActivityVersion"),
      z = m("chatViewMode"),
      j = m("pendingDeleteForMeCount"),
      K = m("attachMediaContents"),
      Q = m("isCameraCaptureDrawerOpen", { default: !1 }),
      X = m("formattedTitle"),
      Y = m("assignedAgent"),
      J = m("isAssignedToMe", { default: !1 }),
      Z = m("mute"),
      ee = m("presence"),
      te = m("newsletterMetadata"),
      ne = m("limitSharing"),
      re = m("acp2Setting"),
      oe = m("wallpaperValue"),
      ae = m("chatThemeValue"),
      ie = m("isAnnounceGrpRestrict", { default: !1 }),
      le = m("promises", {
        getDefault: function () {
          return {
            reportSpamAndBlockSender: void 0,
            reportSpamBlockClear: void 0,
            reportSpamExitClear: void 0,
            sendNotSpam: void 0,
            sendUnstarAll: void 0,
            updateSortTime: void 0,
            setPin: void 0,
            setArchive: void 0,
            updateDraftMessage: void 0,
          };
        },
      }),
      se = m("isFavorite", { default: !1 }),
      ue = m("trusted"),
      ce = m("notSpam"),
      de = m("active"),
      me = m("canSend", { default: !1 }),
      pe = m("pendingAction"),
      _e = m("pttRecordingSession"),
      fe = m("unopenedByAssignedAgent", { default: !1 }),
      ge = m("mmSignalSharingExpirationWindow"),
      he = d(
        function (t) {
          var n = t[0],
            r = t[1],
            a = t[2],
            i = t[3],
            l = t[4],
            s = t[5];
          if (r)
            return s === o("WAWebGroupType").GroupType.COMMUNITY
              ? o("WAWebChatFlowTypes").ChatKindType.Community
              : o("WAWebChatFlowTypes").ChatKindType.Group;
          if (a) return o("WAWebChatFlowTypes").ChatKindType.Broadcast;
          if (i) return o("WAWebChatFlowTypes").ChatKindType.Chat;
          if (l) return o("WAWebChatFlowTypes").ChatKindType.Newsletter;
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "chat:unknown kind id:",
                "",
              ])),
            n.toLogString(),
          );
        },
        [
          s.getId,
          s.getIsGroup,
          s.getIsBroadcast,
          s.getIsUser,
          s.getIsNewsletter,
          W,
        ],
      ),
      ye = d(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t && n === o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
          );
        },
        [s.getIsGroup, W],
      ),
      Ce = d(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n === o("WAWebGroupType").GroupType.COMMUNITY;
        },
        [s.getIsGroup, W],
      ),
      be = d(
        function (e) {
          var t = e[0];
          return t === !0;
        },
        [q],
      ),
      ve = d(
        function (e) {
          var t = e[0],
            n = e[1];
          if (!n) return !1;
          if (t === o("WAWebChatFlowTypes").ChatKindType.Chat) {
            var r = o("WAWebPrivacyModeSystemMsg").getReducedPrivacyMode(
              n.privacyMode,
            );
            if (
              r === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.FB ||
              r === o("WAWebPrivacyModeSystemMsg").ReducedPrivacyMode.BSP
            )
              return !1;
          }
          return n.isHosted !== !0;
        },
        [he, g],
      ),
      Se = d(
        function (e) {
          var t = e[0],
            n = e[1];
          return t === o("WAWebChatUnreadConstants").MARKED_AS_UNREAD
            ? t
            : Math.max(0, t - n);
        },
        [s.getUnreadCount, E],
      ),
      Re = d(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          if (t === 0) return !1;
          if (n) {
            var a = n.getMsgChunk(),
              i = a ? a.getModelsArray() : [];
            return (
              n !==
              i.find(function (e) {
                return o("WAWebMsgGetters").getIsUnreadType(e);
              })
            );
          }
          var l = r.last(),
            s = l != null && o("WAWebMsgGetters").getIsSentByMe(l);
          if (s) return !1;
          if (r.msgLoadState.noEarlierMsgs) {
            var u = r.filter(function (e) {
              return o("WAWebMsgGetters").getIsUnreadType(e);
            });
            return u.length !== t;
          }
          return !0;
        },
        [s.getUnreadCount, k, P],
      ),
      Le = d(
        function (e) {
          var t,
            n = e[0],
            r = e[1],
            o = e[2],
            a = n == null || (t = n.text) == null ? void 0 : t.trim();
          return a != null && a !== "" ? !0 : r != null || o != null;
        },
        [s.getDraftMessage, K, _e],
      ),
      Ee = d(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          return o("WAWebWorkFeature").isWork() || !n
            ? !1
            : t.user === "chat" || r
              ? !0
              : o(
                    "WAWebBizBroadcastDeviceCapabilityCommon",
                  ).isBizBroadcastEnabledAndDeviceSupported()
                ? a > 0
                : !1;
        },
        [s.getId, s.getIsBroadcast, s.getBBProEntrypointEnabled, B],
      ),
      ke = d(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2],
            i = e[3],
            l = e[4],
            s = e[5],
            u = e[6],
            c = e[7],
            d = e[8],
            m = e[9],
            p = e[10],
            _ = e[11],
            f = e[12],
            g = e[13];
          return n ||
            o("WAWebBotFrontendGating").isBotChatUnavailable(t) ||
            o("WAWebBotUtils").isHiddenBotWid(t)
            ? !1
            : a
              ? g
              : r("WAWebWid").isStatus(t) ||
                  (l && s === !0) ||
                  (d ===
                    o("WAWebChatViewMode.flow").ChatViewModeType
                      .ONLY_MARKETING_FROM_SELF &&
                    !f &&
                    o(
                      "WAWebBizBroadcastProHiddenChatClassifier",
                    ).isBizBroadcastProHiddenChatsEnabled()) ||
                  (!l &&
                    c === !0 &&
                    u.every(function (e) {
                      return (
                        e.broadcast && o("WAWebMsgGetters").getIsSentByMe(e)
                      );
                    }) &&
                    r("justknobx")._("310"))
                ? !1
                : Ie({
                    createdLocally: c,
                    endOfHistoryTransferType: i,
                    hasDraftMessage: f,
                    isGroup: l,
                    msgs: u,
                  });
        },
        [
          s.getId,
          s.getIsLocked,
          s.getIsBroadcast,
          s.getEndOfHistoryTransferType,
          s.getIsGroup,
          O,
          P,
          V,
          z,
          N,
          M,
          G,
          Le,
          Ee,
        ],
      );
    function Ie(e) {
      var t = e.createdLocally,
        n = e.endOfHistoryTransferType,
        r = e.hasDraftMessage,
        a = e.isGroup,
        i = e.msgs,
        l =
          n ===
          o("WAWebChatConstants").ConversationEndOfHistoryTransferModelPropType
            .NOT_INCLUDED_IN_HIST_SYNC;
      return l && a
        ? r || i.some(Te)
        : l && i.length === 0
          ? !1
          : t !== !0 ||
            r ||
            i.some(o("WAWebMsgGetters").isLocalChatListActivity);
    }
    function Te(e) {
      return (
        o("WAWebChatModelDerivedMethods").isPreviewMessage(e) &&
        (e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG ||
          o("WAWebMsgGetters").isRealMessage(e))
      );
    }
    var De = d(
      function (e) {
        for (
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3],
            i = e[4],
            l = e[5],
            s = e[6],
            u =
              o("WAWebBotUtils").isMetaAiBot(a) &&
              o("WAWebBotGating").isDefaultThreadRoutingEnabled(),
            c = u
              ? o("WAWebAiThreadCreationUtils").getHistoricalMetaAiThreadId()
              : null,
            d = Pe(a, i),
            m = xe(a, l, s),
            p = void 0,
            _ = t.length - 1;
          _ >= 0;
          _--
        ) {
          var f = t.at(_);
          if (
            !(
              f == null ||
              o("WAWebSystemMessagePluginIsHidden").isSystemMessageHidden(
                f.type,
                f.subtype,
              )
            ) &&
            (p != null || (p = $e(f, m)), Ne(f, d))
          ) {
            if (c != null && !o("WAWebThreadMsgUtils").isMsgInThread(f, c))
              continue;
            return f;
          }
        }
        return p;
      },
      [P, M, j, s.getId, re, V, s.getEndOfHistoryTransferType],
    );
    function xe(e, t, n) {
      return (
        t === !0 ||
        (e.isGroup() &&
          n ===
            o("WAWebChatConstants")
              .ConversationEndOfHistoryTransferModelPropType
              .NOT_INCLUDED_IN_HIST_SYNC)
      );
    }
    function $e(e, t) {
      return t &&
        !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT_LIST,
          e.viewMode,
        )
        ? void 0
        : e;
    }
    function Pe(e, t) {
      return (
        (t == null ? void 0 : t.enabled) === !0 &&
        o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(e)
      );
    }
    function Ne(e, t) {
      return (
        o("WAWebChatModelDerivedMethods").isPreviewMessage(e) ||
        (t && o("WAWebChatModelDerivedMethods").isAcp2RestrictionNotice(e))
      );
    }
    var Me = d(
        function (e) {
          for (var t = e[0], n = e[1], r = t.length - 1; r >= 0; r--) {
            var a = t.at(r);
            if (a != null) {
              if (
                a.subtype ===
                o("WAWebCommonMsgSubtypeTypes").MsgSubtype
                  .ScheduledMessageCreated
              )
                return a;
              if (o("WAWebChatModelDerivedMethods").isPreviewMessage(a))
                return null;
            }
          }
          return null;
        },
        [P, M],
      ),
      we = d(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2],
            i = e[3],
            l =
              i != null &&
              o("WAWebHistorySyncUtils").primaryHasMoreMessagesReadyToLoad(i),
            s = a && !l;
          if (!s)
            return {
              startOfHistoryLoaded: !1,
              earliestShareableMsgT: null,
              latestShareableMsgT: null,
            };
          for (var u = null, c = null, d = 0; d < t.length; d++) {
            var m = t.at(d);
            if (
              m != null &&
              r("WAWebGroupHistorySupportedMessageTypesUtil")(m.type)
            ) {
              var p = m.t;
              p != null &&
                ((u == null || p < u) && (u = p),
                (c == null || p > c) && (c = p));
            }
          }
          return {
            startOfHistoryLoaded: !0,
            earliestShareableMsgT: u,
            latestShareableMsgT: c,
          };
        },
        [P, M, w, s.getEndOfHistoryTransferType],
      ),
      Ae = d(
        function (e) {
          var t = e[0];
          return o(
            "WAWebGroupHistoryPostJoinLocalJoinTimes",
          ).computeLocalJoinTimeFallbacks(t.getModelsArray());
        },
        [P, M],
      ),
      Fe = d(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          if (!n || (!r && !a)) return !1;
          var i = o("WAWebContactCollection").ContactCollection.get(a || t);
          return !(
            i != null && o("WAWebFrontendContactGetters").getIsMyContact(i)
          );
        },
        [
          s.getId,
          s.getIsUser,
          s.getChangeNumberOldJid,
          s.getChangeNumberNewJid,
        ],
      ),
      Oe = d(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t) return t;
          if (n)
            return o(
              "WAWebLastAddOnDBSerialization",
            ).lastAddOnPreviewFromDeprecatedLastReactionPreview(n);
        },
        [s.getChatlistPreview, s.getLastReactionPreview],
      );
    ((l.clearFrontendChatGetterCacheFor = p),
      (l.getGroupMetadata = _),
      (l.getBroadcastMetadata = f),
      (l.getContact = g),
      (l.getBizBotSystemMsgType = h),
      (l.getForceDismissAiAgentBlockBar = y),
      (l.getHasRequestedWelcomeMsg = C),
      (l.getAfterReadDuration = b),
      (l.getEphemeralDuration = v),
      (l.getLinkCount = S),
      (l.getDocCount = R),
      (l.getProductCount = L),
      (l.getComposeQuotedMsg = I),
      (l.getComposeQuotedMsgRemoteJid = T),
      (l.getQuotedMsgAdminGroupJid = D),
      (l.getQuotedMsgAdminGroupSubject = x),
      (l.getQuotedMsgAdminParentGroupJid = $),
      (l.getMsgs = P),
      (l.getHasLoadedMsgs = A),
      (l.getLastReceivedKey = F),
      (l.getIsParentGroup = O),
      (l.getCapiCallingPermissionType = U),
      (l.getHasMessagesForSpamPanel = H),
      (l.getAttachMediaContents = K),
      (l.getIsCameraCaptureDrawerOpen = Q),
      (l.getFormattedTitle = X),
      (l.getAssignedAgent = Y),
      (l.getIsAssignedToMe = J),
      (l.getMute = Z),
      (l.getPresence = ee),
      (l.getNewsletterMetadata = te),
      (l.getLimitSharing = ne),
      (l.getAcp2Setting = re),
      (l.getWallpaperValue = oe),
      (l.getChatThemeValue = ae),
      (l.getIsAnnounceGrpRestrict = ie),
      (l.getPromises = le),
      (l.getIsFavorite = se),
      (l.getTrusted = ue),
      (l.getNotSpam = ce),
      (l.getActive = de),
      (l.getCanSend = me),
      (l.getPendingAction = pe),
      (l.getPttRecordingSession = _e),
      (l.getUnopenedByAssignedAgent = fe),
      (l.getMmSignalSharingExpirationWindow = ge),
      (l.getKind = he),
      (l.getIsCAG = ye),
      (l.getIsCommunity = Ce),
      (l.getIsCapiHostedGroup = be),
      (l.getIsE2ee = ve),
      (l.getOptimisticUnreadCount = Se),
      (l.getShouldShowUnreadDivider = Re),
      (l.getHasDraftMessage = Le),
      (l.getShouldBroadcastAppearInList = Ee),
      (l.getShouldAppearInList = ke),
      (l.isOmittedGroupPreviewActivity = Te),
      (l.getPreviewMessage = De),
      (l.getLastScheduledCreatedMsg = Me),
      (l.getShareableHistoryInfo = we),
      (l.getLatestJoinTimeByParticipant = Ae),
      (l.getShowChangeNumberNotification = Fe),
      (l.getDerivedLastAddOnPreview = Oe));
  },
  98,
);
