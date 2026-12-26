__d(
  "AdsInsightsColumnPresetAction",
  [
    "AdsInsightsCreateColumnPresetAction",
    "AdsInsightsDeleteColumnPresetAction",
    "AdsInsightsUpdateColumnPresetAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        create: function (t) {
          r("AdsInsightsCreateColumnPresetAction").dispatch(
            { columnPreset: t },
            {
              line: "21",
              module: "AdsInsightsColumnPresetAction.js",
              moduleID: i.id,
            },
          );
        },
        delete: function (t) {
          r("AdsInsightsDeleteColumnPresetAction").dispatch(
            { id: t },
            {
              line: "27",
              module: "AdsInsightsColumnPresetAction.js",
              moduleID: i.id,
            },
          );
        },
        update: function (t) {
          r("AdsInsightsUpdateColumnPresetAction").dispatch(
            { columnPreset: t },
            {
              line: "33",
              module: "AdsInsightsColumnPresetAction.js",
              moduleID: i.id,
            },
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
