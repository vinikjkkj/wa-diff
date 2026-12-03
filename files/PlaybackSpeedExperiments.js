__d(
  "PlaybackSpeedExperiments",
  ["CurrentUser", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("26216");
    }
    function s() {
      return !1;
    }
    function u() {
      return !!(e() || s());
    }
    var c =
      r("CurrentUser").getID() !== "0"
        ? function () {
            return !0;
          }
        : function () {
            return !1;
          };
    function d() {
      return !0;
    }
    ((l.enableWwwPlaybackSpeedControl = u),
      (l.enableCometPlaybackSpeedControl = c),
      (l.enablePlaybackSpeedLogging = d));
  },
  98,
);
