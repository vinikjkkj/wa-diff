__d(
  "LSKeyReturningSprocs",
  ["LSServerProgramHardening"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "deriveOnboardingMaterial",
        "getLatestEpochKeys",
        "getOpenEpochKeys",
        "generateLocalKeys",
      ],
      s = new Set(e.map(o("LSServerProgramHardening").getCallableModuleKey));
    function u(e) {
      return s.has(o("LSServerProgramHardening").getCallableModuleKey(e));
    }
    l.isKeyReturningStoredProcedure = u;
  },
  98,
);
