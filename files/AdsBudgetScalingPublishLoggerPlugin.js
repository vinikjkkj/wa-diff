__d(
  "AdsBudgetScalingPublishLoggerPlugin",
  ["AdsBudgetScalingPublishLogging", "FBLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t) {
          if (t.isCurrentlyPublishing !== !0)
            try {
              o(
                "AdsBudgetScalingPublishLogging",
              ).logBudgetScalingPublishOnPublish(t.fragmentIDs);
            } catch (e) {
              r("FBLogger")("ads")
                .catching(r("getErrorSafe")(e))
                .warn("Failed to log budget scaling publish");
            }
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
