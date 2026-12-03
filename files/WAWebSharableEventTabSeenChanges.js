__d(
  "WAWebSharableEventTabSeenChanges",
  ["WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "SharableEventTabSeenChanges";
    function s() {
      var t = r("WAWebUserPrefsStore").get(e);
      if (t == null || typeof t != "object" || Array.isArray(t)) return {};
      var n = {};
      return (
        Object.keys(t).forEach(function (e) {
          var r = t[e];
          typeof r == "number" && Number.isFinite(r) && (n[e] = r);
        }),
        n
      );
    }
    function u(t) {
      r("WAWebUserPrefsStore").set(e, t);
    }
    ((l.getSharableEventTabSeenChanges = s),
      (l.saveSharableEventTabSeenChanges = u));
  },
  98,
);
