__d(
  "MAIBAR21MBSGate.entrypointutils",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        r("gkx")("28628") && r("qex")._("5997") === "maiba_2_0_lwi_gp1_p00"
      );
    }
    function s(e) {
      return e === !0 || r("qex")._("5807") !== !0;
    }
    ((l.isMAIBAR21MBSActorEnabled = e), (l.isMAIBAR21AnalyzeAllowed = s));
  },
  98,
);
