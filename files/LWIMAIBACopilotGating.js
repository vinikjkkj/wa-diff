__d(
  "LWIMAIBACopilotGating",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null,
      l = null,
      s = 1,
      u = new Set();
    function c() {
      var e = s;
      return ((s += 1), e);
    }
    function d(t, n) {
      (t == null && e === !0) ||
        ((e = t),
        (l = n != null ? n : null),
        u.forEach(function (e) {
          return e();
        }));
    }
    function m(t) {
      l === t &&
        ((e = null),
        (l = null),
        u.forEach(function (e) {
          return e();
        }));
    }
    function p(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function _() {
      return e === !0;
    }
    function f() {
      ((e = null),
        (l = null),
        u.forEach(function (e) {
          return e();
        }));
    }
    ((i.createCopilotGateOwner = c),
      (i.publishCopilotEntryEnabled = d),
      (i.clearCopilotEntryEnabledIfOwner = m),
      (i.subscribeCopilotEntryEnabled = p),
      (i.isCopilotEntryEnabled = _),
      (i.clearCopilotEntryEnabled = f));
  },
  66,
);
