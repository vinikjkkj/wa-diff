__d(
  "WAWebBizAiHandoffToSuggestions",
  [],
  function (t, n, r, o, a, i) {
    var e = 1e3,
      l = new WeakMap(),
      s = new Set();
    function u(t, n) {
      var r,
        o = t.aiHandoffStartedAt;
      o == null ||
        ((r = l.get(t)) == null ? void 0 : r.startedAt) === o ||
        (l.set(t, {
          handoffAt: n == null ? o : Math.floor(n / e),
          startedAt: o,
        }),
        s.forEach(function (e) {
          return e();
        }));
    }
    function c(e) {
      return d(e) != null;
    }
    function d(e) {
      var t = l.get(e);
      return t != null && t.startedAt === e.aiHandoffStartedAt
        ? t.handoffAt
        : null;
    }
    function m(e) {
      return (
        s.add(e),
        function () {
          s.delete(e);
        }
      );
    }
    ((i.recordHandoffToSuggestions = u),
      (i.isHandoffToSuggestions = c),
      (i.getHandoffToSuggestionsUnixTime = d),
      (i.subscribeToHandoffToSuggestions = m));
  },
  66,
);
