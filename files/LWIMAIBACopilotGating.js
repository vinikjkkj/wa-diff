__d(
  "LWIMAIBACopilotGating",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map(),
      l = 1,
      s = new Set();
    function u() {
      s.forEach(function (e) {
        return e();
      });
    }
    function c() {
      var e = l;
      return ((l += 1), e);
    }
    function d(t, n) {
      if (t != null) {
        var r = n != null ? n : null;
        (e.delete(r), e.set(r, t), u());
      }
    }
    function m(t) {
      e.delete(t) && u();
    }
    function p(e) {
      return (
        s.add(e),
        function () {
          s.delete(e);
        }
      );
    }
    function _() {
      var t = !1;
      return (
        e.forEach(function (e) {
          t = e;
        }),
        t
      );
    }
    function f() {
      (e.clear(), u());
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
