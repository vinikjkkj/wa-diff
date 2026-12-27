__d(
  "getBizKitSettingsFlowOutcome",
  ["getBizKitSettingsFlowErrorCategory"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.error,
        n = e.failedCount,
        r = e.failedItemsErrorCategory,
        a = e.itemCount,
        i = e.succeededCount;
      if (t != null)
        return {
          errorCategory: o(
            "getBizKitSettingsFlowErrorCategory",
          ).getBizKitSettingsFlowErrorCategory(t),
          itemCount: a,
          outcome: "failure",
        };
      var l = i != null ? i : a - (n != null ? n : 0),
        s = n != null ? n : a - l;
      return a > 0 && l <= 0
        ? {
            errorCategory: r != null ? r : "unknown",
            itemCount: a,
            outcome: "failure",
          }
        : s > 0
          ? {
              errorCategory: r != null ? r : "unknown",
              itemCount: a,
              outcome: "partial_success",
            }
          : { itemCount: a, outcome: "success" };
    }
    l.default = e;
  },
  98,
);
