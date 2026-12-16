__d(
  "WAWebBotProfileFetchPause",
  [],
  function (t, n, r, o, a, i) {
    var e = 864e5,
      l = 5171003,
      s = new Set([l, 5171004]);
    function u(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.pauseOnGroupMembershipError,
        o = r === void 0 ? !0 : r;
      return (e != null ? e : []).some(function (e) {
        var t = e.code;
        return s.has(t) && (o || t !== l);
      });
    }
    function c(t) {
      return t + e;
    }
    function d(e, t) {
      return e != null && t < e;
    }
    ((i.BOT_PROFILE_FETCH_PAUSE_MS = e),
      (i.isPausingBotProfileErrorCode = u),
      (i.getBotProfileFetchPauseUntilMs = c),
      (i.isBotProfileFetchPaused = d));
  },
  66,
);
