__d(
  "WAWebContactsAndGroupsJoinRequestsBannerSeen",
  ["WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsJoinRequestsBannerSeenUpTo";
    function s() {
      var t = r("WAWebUserPrefsStore").getUser(e);
      return typeof t == "number" ? t : 0;
    }
    function u(t) {
      var n = r("WAWebUserPrefsStore").getUser(e, { ignoreCache: !0 }),
        o = Math.max(t, typeof n == "number" ? n : 0);
      return (r("WAWebUserPrefsStore").setUser(e, o), o);
    }
    function c(e) {
      var t = s();
      return e.pendingRequestGroups.some(function (e) {
        var n = e.requests;
        return n.some(function (e) {
          var n = e.t;
          return n > t;
        });
      });
    }
    ((l.readJoinRequestsBannerSeenUpTo = s),
      (l.saveJoinRequestsBannerSeenUpTo = u),
      (l.hasUnseenJoinRequests = c));
  },
  98,
);
