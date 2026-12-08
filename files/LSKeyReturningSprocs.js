__d(
  "LSKeyReturningSprocs",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set([
      "deriveOnboardingMaterial",
      "getLatestEpochKeys",
      "getOpenEpochKeys",
      "generateLocalKeys",
    ]);
    function l(t) {
      return e.has(t);
    }
    i.isKeyReturningStoredProcedure = l;
  },
  66,
);
