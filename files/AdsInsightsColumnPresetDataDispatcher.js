__d(
  "AdsInsightsColumnPresetDataDispatcher",
  [
    "AdsAddToastCardAction",
    "AdsInsightsColumnPresetDataLoader",
    "AdsInsightsColumnPresetSaveToast",
    "AdsInsightsCreateColumnPresetSuccessAction",
    "AdsInsightsDeleteColumnPresetErrorAction",
    "AdsInsightsDeleteColumnPresetSuccessAction",
    "AdsInsightsFetchColumnPresetErrorAction",
    "AdsInsightsFetchColumnPresetSuccessAction",
    "AdsInsightsUpdateColumnPresetErrorAction",
    "AdsMgmtAdAccountUserSettingsAPIErrorAction",
    "performanceNow",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      r("AdsAddToastCardAction").dispatch(
        {
          toastCard: o(
            "AdsInsightsColumnPresetSaveToast",
          ).getColumnPresetSaveErrorToastCard(),
        },
        {
          line: "32",
          module: "AdsInsightsColumnPresetDataDispatcher.js",
          moduleID: i.id,
        },
      );
    }
    function u(e) {
      r("promiseDone")(
        r("AdsInsightsColumnPresetDataLoader").create(e),
        function (t) {
          return r("AdsInsightsCreateColumnPresetSuccessAction").dispatch(
            { accountID: e.accountID, newID: t, oldID: e.id },
            {
              line: "41",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
        function (t) {
          (r("AdsMgmtAdAccountUserSettingsAPIErrorAction").dispatch(
            { fieldSet: "column", accountID: e.accountID },
            {
              line: "47",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          ),
            s());
        },
      );
    }
    function c(e) {
      r("promiseDone")(
        r("AdsInsightsColumnPresetDataLoader").delete(e),
        function () {
          return r("AdsInsightsDeleteColumnPresetSuccessAction").dispatch(
            { accountID: e.accountID, id: e.id },
            {
              line: "60",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
        function (t) {
          return r("AdsInsightsDeleteColumnPresetErrorAction").dispatch(
            { accountID: e.accountID, error: t },
            {
              line: "65",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
      );
    }
    function d(t) {
      var n = (e || (e = r("performanceNow")))();
      r("promiseDone")(
        r("AdsInsightsColumnPresetDataLoader").fetch(t),
        function (o) {
          r("AdsInsightsFetchColumnPresetSuccessAction").dispatch(
            {
              accountID: t,
              columnPresets: o,
              requestTime: (e || (e = r("performanceNow")))() - n,
            },
            {
              line: "77",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
        function (e) {
          r("AdsInsightsFetchColumnPresetErrorAction").dispatch(
            { accountID: t, error: e },
            {
              line: "84",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
      );
    }
    function m(e) {
      r("promiseDone")(
        r("AdsInsightsColumnPresetDataLoader").update(e),
        null,
        function (t) {
          (r("AdsInsightsUpdateColumnPresetErrorAction").dispatch(
            { accountID: e.accountID, error: t },
            {
              line: "97",
              module: "AdsInsightsColumnPresetDataDispatcher.js",
              moduleID: i.id,
            },
          ),
            s());
        },
      );
    }
    ((l.createColumnPreset = u),
      (l.deleteColumnPreset = c),
      (l.loadColumnPresets = d),
      (l.updateColumnPreset = m));
  },
  98,
);
