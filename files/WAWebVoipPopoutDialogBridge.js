__d(
  "WAWebVoipPopoutDialogBridge",
  ["WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new WeakMap();
    function s(t) {
      var n = e.get(t);
      if (n != null) return n;
      var r = o("WDSDialogBridge").createWDSDialogBridge();
      return (e.set(t, r), r);
    }
    l.getVoipPopoutDialogBridge = s;
  },
  98,
);
