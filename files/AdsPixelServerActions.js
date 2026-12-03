__d(
  "AdsPixelServerActions",
  [
    "AdsInterfacesLogger",
    "AdsPixelLoggingPrefix",
    "AdsPixelServerPixelCreatedDataAction",
    "AdsPixelServerReceiveAudienceDataAction",
    "AdsPixelServerReceiveDefaultPixelDataAction",
    "AdsPixelServerReceiveDefaultPromotedObjectDataAction",
    "AdsPixelServerReceiveErrorDataAction",
    "AdsPixelServerReceivePixelStatsDataAction",
    "AdsPixelServerReceivePixelsDataAction",
    "AdsPixelServerWaitForServerResponseDataAction",
    "AdsTargetingViewActionsLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsTargetingViewActionsLogger").attachLog(
        {
          createPixel: function (t) {
            r("AdsPixelServerPixelCreatedDataAction").dispatch(
              { pixel: t },
              {
                line: "90",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
          receiveError: function (t, n) {
            var e;
            (r("AdsPixelServerReceiveErrorDataAction").dispatch(
              { feedback: { error: t } },
              {
                line: "95",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            ),
              r("AdsInterfacesLogger").log(
                {
                  data:
                    ((e = {}),
                    (e.signals_ui_event_data = JSON.stringify({
                      error: t,
                      source: n,
                    })),
                    e),
                  eventName: "pixel_interface_error",
                },
                r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
              ));
          },
          updateAudiences: function (t, n) {
            r("AdsPixelServerReceiveAudienceDataAction").dispatch(
              { feedback: { audience: n, audienceID: t } },
              {
                line: "116",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
          updateDefaultPixelID: function (t) {
            r("AdsPixelServerReceiveDefaultPixelDataAction").dispatch(
              { data: t },
              {
                line: "121",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
          updateDefaultPromotedObject: function (t) {
            r("AdsPixelServerReceiveDefaultPromotedObjectDataAction").dispatch(
              { data: t },
              {
                line: "126",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
          updatePixels: function (t) {
            r("AdsPixelServerReceivePixelsDataAction").dispatch(
              { feedback: { pixelList: t } },
              {
                line: "134",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
          updatePixelStats: function (t) {
            var e = t.event,
              n = t.eventsSourceFilter,
              o = t.isUnixTime,
              a = t.pixelID;
            switch (t.statsType) {
              case "pii_lift": {
                r("AdsPixelServerReceivePixelStatsDataAction").dispatch(
                  {
                    event: e,
                    eventsSourceFilter: n,
                    feedback: { isUnixTime: o, pixelID: a, stats: t.stats },
                    statsType: "pii_lift",
                    type: "RECEIVE_PIXEL_STATS",
                  },
                  {
                    line: "144",
                    module: "AdsPixelServerActions.js",
                    moduleID: i.id,
                  },
                );
                break;
              }
              case "pii_keys": {
                r("AdsPixelServerReceivePixelStatsDataAction").dispatch(
                  {
                    event: e,
                    eventsSourceFilter: n,
                    feedback: { isUnixTime: o, pixelID: a, stats: t.stats },
                    statsType: "pii_keys",
                    type: "RECEIVE_PIXEL_STATS",
                  },
                  {
                    line: "158",
                    module: "AdsPixelServerActions.js",
                    moduleID: i.id,
                  },
                );
                break;
              }
              case "had_pii": {
                r("AdsPixelServerReceivePixelStatsDataAction").dispatch(
                  {
                    event: e,
                    eventsSourceFilter: n,
                    feedback: { isUnixTime: o, pixelID: a, stats: t.stats },
                    statsType: "had_pii",
                    type: "RECEIVE_PIXEL_STATS",
                  },
                  {
                    line: "172",
                    module: "AdsPixelServerActions.js",
                    moduleID: i.id,
                  },
                );
                break;
              }
              case "match_keys": {
                r("AdsPixelServerReceivePixelStatsDataAction").dispatch(
                  {
                    event: e,
                    eventsSourceFilter: n,
                    feedback: { isUnixTime: o, pixelID: a, stats: t.stats },
                    statsType: "match_keys",
                    type: "RECEIVE_PIXEL_STATS",
                  },
                  {
                    line: "186",
                    module: "AdsPixelServerActions.js",
                    moduleID: i.id,
                  },
                );
                break;
              }
              default: {
                r("AdsPixelServerReceivePixelStatsDataAction").dispatch(
                  {
                    event: e,
                    eventsSourceFilter: n,
                    feedback: { isUnixTime: o, pixelID: a, stats: t.stats },
                    statsType: t.statsType,
                    type: "RECEIVE_PIXEL_STATS",
                  },
                  {
                    line: "200",
                    module: "AdsPixelServerActions.js",
                    moduleID: i.id,
                  },
                );
                break;
              }
            }
          },
          waitForServerResponse: function () {
            r("AdsPixelServerWaitForServerResponseDataAction").dispatch(
              {},
              {
                line: "219",
                module: "AdsPixelServerActions.js",
                moduleID: i.id,
              },
            );
          },
        },
        {
          prefix: o("AdsPixelLoggingPrefix").AdsPixelLoggingPrefix
            .PIXEL_SERVER_ACTION_,
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
