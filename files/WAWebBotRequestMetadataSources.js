__d(
  "WAWebBotRequestMetadataSources",
  ["WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 32,
      s = new Map();
    function u(t, n) {
      var r, o, a;
      if (d(t)) {
        var i = t.id.toString(),
          l = s.get(i),
          u = {
            dynamicModeSource:
              (r = l == null ? void 0 : l.dynamicModeSource) != null
                ? r
                : n.dynamicModeSource,
            entryPointSource:
              (o = l == null ? void 0 : l.entryPointSource) != null
                ? o
                : n.entryPointSource,
            isManualRetry:
              (a = n.isManualRetry) != null
                ? a
                : l == null
                  ? void 0
                  : l.isManualRetry,
          };
        if ((s.delete(i), s.set(i, u), s.size > e)) {
          var c = s.keys().next().value;
          c != null && s.delete(c);
        }
      }
    }
    function c(e) {
      return s.get(e.toString());
    }
    function d(e) {
      var t = e.botGroupParticipant,
        n = e.invokedBotWid,
        r = e.to;
      return [t, r, n].some(function (e) {
        return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
      });
    }
    ((l.recordBotRequestMetadataSources = u),
      (l.getBotRequestMetadataSources = c));
  },
  98,
);
