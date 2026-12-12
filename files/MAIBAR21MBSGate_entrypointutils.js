__d(
  "MAIBAR21MBSGate.entrypointutils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("28628") && r("qex")._("2584") === !0;
    }
    function s(e) {
      return e === !0 || r("qex")._("5807") !== !0;
    }
    ((l.isMAIBAR21MBSActorEnabled = e), (l.isMAIBAR21AnalyzeAllowed = s));
  },
  98,
);
