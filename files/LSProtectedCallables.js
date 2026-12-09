__d(
  "LSProtectedCallables",
  ["LSProtectedCallableNames", "LSServerProgramHardening"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
      s = null,
      u = null;
    function c(t) {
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
    function d(e) {
      if (s == null) {
        var t;
        s = new Set(
          ((t = r("LSProtectedCallableNames").nativeTypeOperations) != null
            ? t
            : []
          ).map(o("LSServerProgramHardening").getCallableModuleKey),
        );
      }
      return s.has(o("LSServerProgramHardening").getCallableModuleKey(e));
    }
    function m(e) {
      return (
        u == null &&
          (u = new Set(
            r("LSProtectedCallableNames").storedProcedures.map(
              o("LSServerProgramHardening").getCallableModuleKey,
            ),
          )),
        u.has(o("LSServerProgramHardening").getCallableModuleKey(e))
      );
    }
    ((l.isProtectedNativeOperation = c),
      (l.isProtectedNativeTypeOperation = d),
      (l.isProtectedStoredProcedure = m));
  },
  98,
);
