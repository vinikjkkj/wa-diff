__d(
  "BIActorSpokeGKOverrides",
  ["$InternalEnum", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored(["FBS_HOME", "FBS_SETTINGS"]);
    function s(t) {
      switch (t) {
        case e.FBS_HOME:
          return r("gkx")("21482");
        case e.FBS_SETTINGS:
          return r("gkx")("21483");
      }
    }
    ((l.BIActorSpokeGKOverrides = e), (l.assessGK = s));
  },
  98,
);
