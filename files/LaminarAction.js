__d(
  "LaminarAction",
  [
    "AdsDataAtomShared",
    "AdsDataDispatchUtils",
    "LaminarInfiniteDispatchDetector",
    "filterNulls",
    "renameFunction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l) {
      var s = i,
        u = function (l, u) {
          (s == null || s(), (s = void 0));
          var i = u == null ? void 0 : u.module,
            c = u == null ? void 0 : u.line;
          o("LaminarInfiniteDispatchDetector").trackDispatch(n, i, c);
          var d = r("filterNulls")(e()),
            m = r("filterNulls")(t());
          r("AdsDataAtomShared").dispatchAction(
            o("AdsDataDispatchUtils").mergeParameters(n, d, m, l, a, u),
            u,
          );
        };
      return (r("renameFunction")(u, n), { dispatch: l(u), actionType: n });
    }
    l.create = e;
  },
  98,
);
