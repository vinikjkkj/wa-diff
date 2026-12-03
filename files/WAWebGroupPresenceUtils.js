__d(
  "WAWebGroupPresenceUtils",
  [
    "WAWebABProps",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebPresenceGetters",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 8,
      s = 1024;
    function u() {
      return e;
    }
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_small_group_presence_enabled",
      );
    }
    function d() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_large_group_presence_enabled",
      );
    }
    function m(e) {
      if (!e.id.isGroup()) return !1;
      var t = e.groupMetadata;
      return !(
        t == null ||
        t.isSuspendedOrTerminated() === !0 ||
        o("WAWebGroupMetadataGetters").getIsCag(t) ||
        o("WAWebGroupMetadataGetters").getGroupType(t) ===
          o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP ||
        o("WAWebGroupMetadataGetters").getGroupType(t) ===
          o("WAWebGroupType").GroupType.COMMUNITY
      );
    }
    function p(e, t, n) {
      var r;
      if (o("WAWebPresenceGetters").getIsGroup(e) && c()) {
        var a = t.get(e.id),
          i =
            a == null || (r = a.groupMetadata) == null
              ? void 0
              : r.participants;
        if (i != null && !(i.length > u())) {
          var l = 0;
          i.forEach(function (e) {
            var t = e.id;
            if (
              !o("WAWebUserUtils").isMeAccount(t) &&
              !t.isBot() &&
              t.isLid()
            ) {
              var r = n.get(t);
              (r == null ? void 0 : r.isOnline) === !0 && (l += 1);
            }
          });
          var s = l >= 1 ? l + 1 : 0;
          (e.groupOnlineCount !== s || !e.hasData) &&
            e.set({ groupOnlineCount: s, hasData: !0 });
        }
      }
    }
    ((l.WEB_SMALL_MAX = e),
      (l.WEB_LARGE_MAX = s),
      (l.getSmallGroupPresenceThreshold = u),
      (l.isSmallGroupPresenceEnabled = c),
      (l.isLargeGroupPresenceEnabled = d),
      (l.isGroupEligibleForPresence = m),
      (l.syncGroupOnlineCountFromParticipants = p));
  },
  98,
);
