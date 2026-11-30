__d(
  "registerRelayResolverVultureHits",
  ["ReactiveExecutorResolverFragments", "vulture"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(t, n) {
      var r,
        o = (r = t.metadata) == null ? void 0 : r.vultureHash;
      o != null && !e.has(o) && (e.add(o), n(o));
    }
    function u(e) {
      (e === void 0 && (e = r("vulture")),
        o("ReactiveExecutorResolverFragments").setResolverFragmentReadObserver(
          function (t) {
            return s(t, e);
          },
        ));
    }
    l.default = u;
  },
  98,
);
