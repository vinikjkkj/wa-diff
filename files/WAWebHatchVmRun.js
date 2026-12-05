__d(
  "WAWebHatchVmRun",
  ["WAWebHatchVmConnection"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
        new AbortController().signal,
      );
      if (!e()) return { kind: "stale" };
      if (n.kind !== "ready") return { kind: "no_vm" };
      var r = await t(n.api);
      return e() ? { kind: "ran", value: r } : { kind: "stale" };
    }
    function s(e) {
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      return function () {
        return (
          e() && t === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
        );
      };
    }
    ((l.runWithHatchVmApi = e), (l.createHatchVmCurrentCheck = s));
  },
  98,
);
