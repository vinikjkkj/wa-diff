__d(
  "MAIBAConversationViewLoggedImpressionsContext",
  ["clearTimeout", "react", "setTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.createContext,
      c = 3e3;
    function d() {
      var e = new Map(),
        t = new Map();
      return {
        markLogged: function (o, a, i) {
          var n;
          if (i) {
            var l = t.get(o);
            l != null && (r("clearTimeout")(l), t.delete(o));
          }
          var s = (n = e.get(o)) != null ? n : new Set();
          return s.has(a) ? !1 : (e.set(o, s.add(a)), !0);
        },
        releaseMessage: function (o) {
          t.has(o) ||
            t.set(
              o,
              r("setTimeout")(function () {
                (t.delete(o), e.delete(o));
              }, c),
            );
        },
      };
    }
    var m = u(null);
    ((l.MAIBA_CONVERSATION_VIEW_IMPRESSION_RELEASE_MS = c),
      (l.createMAIBAConversationViewLoggedImpressions = d),
      (l.MAIBAConversationViewLoggedImpressionsContext = m));
  },
  98,
);
