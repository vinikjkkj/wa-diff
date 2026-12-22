__d(
  "WAWebSearchUserJourneyLogger",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebChatModel",
    "WAWebContactModel",
    "WAWebGlobalSearchPeopleWam",
    "WAWebMsgModel",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSearchUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumSearchUjItemType",
    "WAWebWamEnumSearchUseCase",
    "WAWebWamEnumSearchUserJourneyAction",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["item", "itemTypeOverride"],
      s,
      u,
      c,
      d = (function () {
        function t() {
          ((this.loggingEnabled = !1),
            (this.$6 = !1),
            (this.$7 = !1),
            (this.$8 = !1),
            (this.loggingEnabled = o("WAWebABProps").getABPropConfigValue(
              "search_user_journey_logging_wam_enabled",
            )));
        }
        var n = t.prototype;
        return (
          (n.updateSections = function (t) {
            this.$4 = this.$1 == null ? null : t;
          }),
          (n.chatChanged = function (t, n) {
            var e;
            (e = this.$5) == null || e.chatChanged(t, n);
          }),
          (n.clearSelection = function () {
            var e;
            ((e = this.$5) == null || e.clear(), (this.$5 = null));
          }),
          (n.messageSent = function (t, n) {
            var e = this.$5;
            if (!(!this.loggingEnabled || e == null || !e.hasSelection()))
              try {
                e.sent(t, n);
              } catch (e) {
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[uj] [search] Failed to record downstream send",
                    ])),
                );
              }
          }),
          (n.searchCtaClicked = function (t) {
            t == null ||
              this.$8 ||
              ((this.$8 = !0),
              this.$9({
                uiSurface: t,
                action: o("WAWebWamEnumSearchUserJourneyAction")
                  .SEARCH_USER_JOURNEY_ACTION.SEARCH_CTA_CLICKED,
              }));
          }),
          (n.nullStateShow = function (t) {
            this.$9({
              action: o("WAWebWamEnumSearchUserJourneyAction")
                .SEARCH_USER_JOURNEY_ACTION.NULL_STATE_SHOW,
              aiSuggestionCount: t,
            });
          }),
          (n.nullStateItemClick = function (t, n, r) {
            this.$9({
              action: o("WAWebWamEnumSearchUserJourneyAction")
                .SEARCH_USER_JOURNEY_ACTION.NULL_STATE_ITEM_CLICK,
              itemType: t,
              selectedItemRank: n,
              aiSuggestionCount: r,
            });
          }),
          (n.recentSearchesClearAllClick = function () {
            this.$9({
              action: o("WAWebWamEnumSearchUserJourneyAction")
                .SEARCH_USER_JOURNEY_ACTION.RECENT_SEARCHES_CLEAR_ALL_CLICK,
            });
          }),
          (n.searchStart = function (t, n) {
            t == null ||
              this.$6 ||
              ((this.$6 = !0),
              this.$9({
                action: o("WAWebWamEnumSearchUserJourneyAction")
                  .SEARCH_USER_JOURNEY_ACTION.SEARCH_START,
                criteriaType: n,
              }));
          }),
          (n.updatePeople = function (t) {
            this.$3 = this.$1 == null ? null : t;
          }),
          (n.resultPageShow = function (t) {
            if (!this.$7) {
              this.$7 = !0;
              var e =
                t.chatsCount +
                t.contactsCount +
                t.messagesCount +
                t.groupsInCommonCount +
                t.ftsMessagesCount;
              this.$9(
                babelHelpers.extends(
                  {
                    action: o("WAWebWamEnumSearchUserJourneyAction")
                      .SEARCH_USER_JOURNEY_ACTION.RESULT_PAGE_SHOW,
                    people: this.$3,
                    sections: this.$4,
                    resultCount: e,
                  },
                  t,
                ),
              );
            }
          }),
          (n.resultItemClick = function (n) {
            this.clearSelection();
            var t = n.item,
              a = n.itemTypeOverride,
              i = babelHelpers.objectWithoutPropertiesLoose(n, e),
              l = a;
            if (
              (l == null &&
                (t instanceof o("WAWebMsgModel").Msg
                  ? (l = o("WAWebWamEnumSearchUjItemType").SEARCH_UJ_ITEM_TYPE
                      .MESSAGE)
                  : t instanceof o("WAWebChatModel").Chat
                    ? (l = o("WAWebWamEnumSearchUjItemType").SEARCH_UJ_ITEM_TYPE
                        .CHAT)
                    : t instanceof r("WAWebContactModel") &&
                      (l = o("WAWebWamEnumSearchUjItemType").SEARCH_UJ_ITEM_TYPE
                        .CONTACT)),
              l == null)
            ) {
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[uj] [search] Unsupported item type: ",
                    "",
                  ])),
                t.constructor.name,
              );
              return;
            }
            this.$9(
              babelHelpers.extends(
                {
                  action: o("WAWebWamEnumSearchUserJourneyAction")
                    .SEARCH_USER_JOURNEY_ACTION.RESULT_ITEM_CLICK,
                  contact: t instanceof r("WAWebContactModel") ? t : null,
                  itemType: l,
                },
                i,
              ),
            );
          }),
          (n.dismiss = function (t) {
            this.$9({
              action: o("WAWebWamEnumSearchUserJourneyAction")
                .SEARCH_USER_JOURNEY_ACTION.DISMISS,
              people: this.$3,
              sections: this.$4,
              dismissType: t,
            });
          }),
          (n.$9 = function (t) {
            var e;
            if (this.loggingEnabled) {
              var n = o(
                "WAWebUnifiedSession",
              ).UnifiedSessionManager.getSessionId();
              if (n == null) {
                o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[uj] [search] Unified session ID is null",
                    ])),
                );
                return;
              }
              p(t.action) &&
                this.$1 == null &&
                (this.clearSelection(),
                (this.$1 = r("WAWebPonyfillsCryptoRandomUUID")()),
                (this.$2 = r("WAWebPonyfillsCryptoRandomUUID")()));
              var a = this.$1;
              if (a != null) {
                var i = new (o(
                  "WAWebSearchUserJourneyWamEvent",
                ).SearchUserJourneyWamEvent)();
                ((i.unifiedSessionId = n), (i.userJourneyFunnelId = a));
                var l = o("WATimeUtils").unixTimeMs();
                ((i.userJourneyEventMs = l),
                  (i.searchUserJourneyAction = t.action),
                  (i.searchUseCase = o(
                    "WAWebWamEnumSearchUseCase",
                  ).SEARCH_USE_CASE.GLOBAL_SEARCH),
                  (i.uiSurface =
                    (e = t.uiSurface) != null
                      ? e
                      : o("WAWebWamEnumTsSurface").TS_SURFACE.SEARCH),
                  this.$2 != null && (i.searchUniqueSessionId = this.$2),
                  t.itemType != null && (i.searchUjItemType = t.itemType),
                  t.selectedItemRank != null &&
                    (i.searchUjSelectedItemRank = t.selectedItemRank),
                  t.resultCount != null &&
                    (i.searchUjResultCount = t.resultCount),
                  t.chatsCount != null && (i.searchUjChatsCount = t.chatsCount),
                  t.contactsCount != null &&
                    (i.searchUjContactsCount = t.contactsCount),
                  t.messagesCount != null &&
                    (i.searchUjMessagesCount = t.messagesCount),
                  t.bizCount != null && (i.searchUjBizCount = t.bizCount),
                  t.groupsInCommonCount != null &&
                    (i.searchUjGroupsInCommonCount = t.groupsInCommonCount),
                  t.aiSuggestionCount != null &&
                    (i.searchUjAiSuggestionCount = t.aiSuggestionCount),
                  t.hasFuzzyResults != null &&
                    (i.searchUjHasFuzzyResults = t.hasFuzzyResults),
                  t.criteriaType != null &&
                    (i.searchUjCriteriaType = t.criteriaType),
                  t.filterCount != null &&
                    (i.searchUjFilterCount = t.filterCount),
                  t.filterType != null && (i.searchUjFilterType = t.filterType),
                  t.dismissType != null &&
                    (i.searchUjDismissType = t.dismissType),
                  t.selectedMessageSource != null &&
                    (i.searchSelectedMessageSource = t.selectedMessageSource),
                  t.selectedMessageDistance != null &&
                    (i.selectedMessageDistance = t.selectedMessageDistance),
                  t.ftsMessagesCount != null &&
                    (i.searchFtsMessagesCount = t.ftsMessagesCount),
                  t.semanticMessagesCount != null &&
                    (i.searchSemanticMessagesCount = t.semanticMessagesCount),
                  t.ftsAndSemanticMessagesCount != null &&
                    (i.searchFtsAndSemanticMessagesCount =
                      t.ftsAndSemanticMessagesCount),
                  t.hasSemanticSearchResults != null &&
                    (i.searchHasSemanticSearchResults =
                      t.hasSemanticSearchResults),
                  m(i, t.sections, t.selection),
                  o("WAWebGlobalSearchPeopleWam").applyPeopleMetrics(
                    i,
                    t.people,
                  ),
                  i.commit());
                var s = t.contact,
                  u = t.people,
                  d = this.$2;
                (s != null &&
                  (u == null ? void 0 : u.selectedRank) != null &&
                  d != null &&
                  (this.$5 =
                    t.trackSend == null ? void 0 : t.trackSend(s, a, d, l)),
                  _(t.action) &&
                    ((this.$3 = null),
                    (this.$4 = null),
                    (this.$1 = null),
                    (this.$2 = null),
                    (this.$8 = !1),
                    (this.$6 = !1),
                    (this.$7 = !1)));
              }
            }
          }),
          t
        );
      })();
    function m(e, t, n) {
      t != null &&
        ((e.searchUjChatsRowCount = t.chats),
        (e.searchUjPeopleRowCount = t.people),
        n != null &&
          ((e.searchUjSelectedSection = n.section),
          n.rank != null && (e.searchUjSelectedSectionRank = n.rank)));
    }
    function p(e) {
      return (
        e ===
          o("WAWebWamEnumSearchUserJourneyAction").SEARCH_USER_JOURNEY_ACTION
            .SEARCH_CTA_CLICKED ||
        e ===
          o("WAWebWamEnumSearchUserJourneyAction").SEARCH_USER_JOURNEY_ACTION
            .SEARCH_START
      );
    }
    function _(e) {
      return (
        e ===
          o("WAWebWamEnumSearchUserJourneyAction").SEARCH_USER_JOURNEY_ACTION
            .DISMISS ||
        e ===
          o("WAWebWamEnumSearchUserJourneyAction").SEARCH_USER_JOURNEY_ACTION
            .NULL_STATE_ITEM_CLICK ||
        e ===
          o("WAWebWamEnumSearchUserJourneyAction").SEARCH_USER_JOURNEY_ACTION
            .RESULT_ITEM_CLICK
      );
    }
    var f = new d();
    l.SearchUserJourneyLogger = f;
  },
  98,
);
