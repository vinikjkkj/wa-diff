__d(
  "AdsTargetingPlacementsUtils",
  [
    "AdsAPITargetFields",
    "AdsPlacementPlatformLabelConstant",
    "AdsPlacementPositionLabelConstant",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        (e = r("AdsAPITargetFields")).FACEBOOK_POSITIONS,
        e.INSTAGRAM_POSITIONS,
        e.MESSENGER_POSITIONS,
        e.AUDIENCE_NETWORK_POSITIONS,
        e.WHATSAPP_POSITIONS,
      ];
    function u(e) {
      var t = [];
      return (
        e &&
          s.map(function (n) {
            var o = e[n];
            if (!(!o || o.length === 0)) {
              var a = o.map(function (e) {
                return {
                  positionType: e,
                  label: r("AdsPlacementPositionLabelConstant")[e],
                };
              });
              t.push({
                label: r("AdsPlacementPlatformLabelConstant")[n],
                platformType: n,
                positions: a,
              });
            }
          }),
        t
      );
    }
    l.getLabelsFromAPISpec = u;
  },
  98,
);
