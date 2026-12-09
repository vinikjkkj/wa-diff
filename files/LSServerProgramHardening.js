__d(
  "LSServerProgramHardening",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /^[A-Za-z_][A-Za-z0-9_]*$/;
    function l(t) {
      return e.test(t);
    }
    function s(e) {
      return e.charAt(0).toUpperCase() + e.slice(1);
    }
    ((i.isCanonicalCallableName = l), (i.getCallableModuleKey = s));
  },
  66,
);
