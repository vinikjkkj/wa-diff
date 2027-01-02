__d(
  "WAWebPipelineStageOverrides",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 5e3,
      l = new Map();
    function s(e, t) {
      var n = e.fromStage,
        r = e.recentDropStages;
      return n != null && t.includes(n)
        ? e
        : t.length === 0
          ? n == null && r == null
            ? null
            : e
          : t.every(function (e) {
                return (r == null ? void 0 : r.has(e)) === !0;
              })
            ? n == null
              ? e
              : babelHelpers.extends({}, e, { fromStage: null })
            : null;
    }
    function u(e, t, n) {
      var r = e.get(t);
      return r == null || r.moveId !== n
        ? e
        : new Map(e).set(
            t,
            babelHelpers.extends({}, r, { recentDropStages: void 0 }),
          );
    }
    ((i.RECENT_DROP_MS = e),
      (i.EMPTY_PIPELINE_STAGE_OVERRIDES = l),
      (i.settlePipelineStageOverride = s),
      (i.forgetRecentDrops = u));
  },
  66,
);
