__d(
  "WAWebGlobalSearchPeopleSend",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebGlobalSearchPeopleOrder",
    "WAWebSearchUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumSearchUseCase",
    "WAWebWamEnumSearchUserJourneyAction",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s(e, t, n, r) {
      var a = o("WAWebGlobalSearchPeopleOrder").getEligibleLid(e);
      if (a == null) return null;
      var i = new u();
      return (i.select({ lid: a, funnelId: t, searchId: n, clickedAt: r }), i);
    }
    var u = (function () {
      function t() {}
      var n = t.prototype;
      return (
        (n.hasSelection = function () {
          return this.$1 != null;
        }),
        (n.select = function (n) {
          var t = this;
          (this.clear(),
            (this.$1 = n),
            (this.$2 = window.setTimeout(function () {
              return t.clear();
            }, e + 1)));
        }),
        (n.clear = function () {
          (this.$2 != null && window.clearTimeout(this.$2),
            (this.$2 = null),
            (this.$1 = null));
        }),
        (n.chatChanged = function (t, n) {
          this.$1 != null &&
            (t.accountLid === this.$1.lid) !== n &&
            this.clear();
        }),
        (n.sent = function (n, r) {
          var t = o("WAWebChatCollection").ChatCollection.getActive(),
            a = this.$1;
          if (
            !(
              a == null ||
              t == null ||
              t.accountLid !== a.lid ||
              !t.id.equals(n) ||
              r < Math.floor(a.clickedAt / 1e3)
            )
          ) {
            this.clear();
            var i = o("WATimeUtils").unixTimeMs(),
              l = i - a.clickedAt,
              s = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
            if (!(l < 0 || l > e || s == null)) {
              var u = new (o(
                "WAWebSearchUserJourneyWamEvent",
              ).SearchUserJourneyWamEvent)({
                unifiedSessionId: s,
                userJourneyFunnelId: a.funnelId,
                searchUniqueSessionId: a.searchId,
                userJourneyEventMs: i,
                searchUserJourneyAction: o(
                  "WAWebWamEnumSearchUserJourneyAction",
                ).SEARCH_USER_JOURNEY_ACTION.DOWNSTREAM_SEND,
                searchUseCase: o("WAWebWamEnumSearchUseCase").SEARCH_USE_CASE
                  .GLOBAL_SEARCH,
                uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
                searchDsTimeSpentMs: l,
              });
              u.commit();
            }
          }
        }),
        t
      );
    })();
    ((l.trackPeopleSend = s), (l.PeopleSendAttribution = u));
  },
  98,
);
