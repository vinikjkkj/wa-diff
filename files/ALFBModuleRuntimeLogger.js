__d(
  "ALFBModuleRuntimeLogger",
  ["FBLogger", "SimpleHook"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new (o("SimpleHook").SimpleHook)(),
      s = new (o("SimpleHook").SimpleHook)(),
      u = 0,
      c = 3;
    function d(e) {
      return function (t) {
        (u++ === 0
          ? e.call(t)
          : u < c &&
            r("FBLogger")("ads_manager_auto_logging").warn(
              "caught recursion when processing module %s",
              t.id,
            ),
          --u);
      };
    }
    ((t.__onBeforeModuleFactory = d(e)),
      (t.__onAfterModuleFactory = d(s)),
      (l.onBeforeModuleFactory = e),
      (l.onAfterModuleFactory = s));
  },
  98,
);
