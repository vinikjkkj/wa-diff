__d(
  "WAWebNewsletterChatListUtils",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebChatComparator",
    "WAWebChatGetters",
    "WAWebChatMessageSearch",
    "WAWebChatModel",
    "WAWebChatSearchFilters",
    "WAWebContactSearchGatingUtils",
    "WAWebNewsletterCollection",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMetadataGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      o("WAWebChatSearchFilters").SearchFilters.UNREAD,
      o("WAWebChatSearchFilters").SearchFilters.CHANNELS,
    ]);
    function s(e) {
      var t = e.newsletterMetadata;
      return (
        t != null &&
        o("WAWebNewsletterMetadataGetters").getIsSubscribedOrOwned(t) &&
        !e.isLocked
      );
    }
    function u(e) {
      return s(e) && !e.archive;
    }
    function c(e) {
      return s(e) && e.archive;
    }
    function d(t) {
      return t == null
        ? !0
        : t.label != null && t.label !== ""
          ? !1
          : t.kind == null || e.has(t.kind);
    }
    function m(e) {
      return (e == null ? void 0 : e.kind) ===
        o("WAWebChatSearchFilters").SearchFilters.CHANNELS &&
        o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled()
        ? {
            kind: o("WAWebChatSearchFilters").SearchFilters.CHANNELS,
            label: null,
          }
        : null;
    }
    function p(e, t, n) {
      var r = e.getSelected().filter(function (e) {
        return e instanceof o("WAWebChatModel").Chat && e.id.isNewsletter();
      });
      (r.length > 0 && e.setVals(r, !1, !1),
        t.kind === o("WAWebChatSearchFilters").SearchFilters.CHANNELS && n());
    }
    function _(e) {
      return e.newsletterShowInAll === !0;
    }
    function f(e) {
      var t = e.activeChat,
        n = e.filterKind,
        r = e.includeArchived,
        a = r === void 0 ? !1 : r,
        i = e.isFolderMode,
        l = i === void 0 ? !1 : i,
        c = e.matchesFilter,
        d = e.newsletters,
        m = e.searchText,
        p = e.stickyIds,
        f =
          l &&
          m === "" &&
          n !== o("WAWebChatSearchFilters").SearchFilters.CHANNELS,
        g = function (n) {
          return d.flatMap(function (e) {
            var r = a ? s(e) : u(e);
            if (!r || (f && !_(e))) return [];
            if (t === e || (p != null && p.has(e.id.toString())))
              return [{ chat: e }];
            if (!c(e)) return [];
            if (n == null) return [{ chat: e }];
            var o = n(e);
            return o != null ? [{ chat: e, searchMatch: o }] : [];
          });
        };
      if (!m) return g(null);
      var h = g(function (e) {
        var t;
        return (t = e.newsletterMetadata) == null
          ? void 0
          : t.searchMatchExact(m);
      });
      return h.length > 0 ||
        !o("WAWebContactSearchGatingUtils").canTermsMeetFuzzySearchThreshold(
          m.split(/\s+/).filter(Boolean),
        )
        ? h
        : g(function (e) {
            var t;
            return (t = e.newsletterMetadata) == null
              ? void 0
              : t.searchMatchFuzzy(m);
          });
    }
    function g(e, t) {
      return t.length === 0
        ? e
        : [].concat(e, t).sort(function (e, t) {
            return r("WAWebChatComparator")(e.chat, t.chat);
          });
    }
    function h() {
      if (!o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled())
        return 0;
      var e = o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled();
      return r("WAWebNewsletterCollection").countWhere(function (t) {
        return s(t) && t.showUnreadInTitle && (!e || _(t));
      });
    }
    function y() {
      return o("WAWebChatCollection").ChatCollection.getUnreadCount() + h();
    }
    function C() {
      var e = 0,
        t = 0;
      if (!o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled())
        return { channelsPillCount: e, unreadPillCount: t };
      var n = o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled();
      return (
        r("WAWebNewsletterCollection").forEach(function (r) {
          u(r) &&
            ((!n || _(r)) &&
              o("WAWebChatMessageSearch").matchFilter(r, {
                kind: o("WAWebChatSearchFilters").SearchFilters.UNREAD,
              }) &&
              t++,
            o("WAWebChatGetters").getHasUnread(r) && e++);
        }),
        { channelsPillCount: e, unreadPillCount: t }
      );
    }
    function b(e) {
      return e.map(function (e) {
        var t,
          n =
            (t = r("WAWebNewsletterCollection").get(e.id)) == null
              ? void 0
              : t.t;
        return n == null || (e.t != null && e.t >= n)
          ? e
          : babelHelpers.extends({}, e, {
              t: o("WATimeUtils").castToUnixTime(n),
            });
      });
    }
    ((l.isUnlockedSubscribedOrOwnedChannel = s),
      (l.isArchivedChatListChannel = c),
      (l.shouldIncludeChannelsForFilter = d),
      (l.getChannelsMultiSelectPreservedFilter = m),
      (l.handleChannelsFolderMultiSelectRollback = p),
      (l.getChatListChannelResults = f),
      (l.mergeChatListResults = g),
      (l.getChannelsTitleUnreadCount = h),
      (l.getTotalTitleUnreadCount = y),
      (l.getChannelsFilterPillUnreadCounts = C),
      (l.getNewsletterChatsWithLatestTimestamps = b));
  },
  98,
);
