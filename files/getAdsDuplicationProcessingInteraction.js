__d(
  "getAdsDuplicationProcessingInteraction",
  ["AdFLEXPerfConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e, t;
      return (e =
        r("AdFLEXPerfConfig") == null ||
        (t = r("AdFLEXPerfConfig").get()) == null
          ? void 0
          : t.adsPerfInteractionsDuplicationProcessingDuplicationEvent) != null
        ? e
        : "am.duplication.processing_duplication";
    }
    l.default = e;
  },
  98,
);
