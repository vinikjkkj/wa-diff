__d(
  "LSProtectedCallables",
  ["LSProtectedCallableNames", "LSServerProgramHardening"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
      s = null;
    function u(t) {
      return (
        e == null &&
          (e = new Set(
            r("LSProtectedCallableNames").nativeOperations.map(
              o("LSServerProgramHardening").getCallableModuleKey,
            ),
          )),
        e.has(o("LSServerProgramHardening").getCallableModuleKey(t))
      );
    }
    function c(e) {
      return (
        s == null &&
          (s = new Set(
            r("LSProtectedCallableNames").storedProcedures.map(
              o("LSServerProgramHardening").getCallableModuleKey,
            ),
          )),
        s.has(o("LSServerProgramHardening").getCallableModuleKey(e))
      );
    }
    ((l.isProtectedNativeOperation = u), (l.isProtectedStoredProcedure = c));
  },
  98,
);
