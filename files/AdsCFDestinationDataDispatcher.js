__d(
  "AdsCFDestinationDataDispatcher",
  [
    "AdsCreationDestinationAppDestinationDataLoadedDataAction",
    "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
    "AdsCreationDestinationPageDestinationDataLoadedDataAction",
    "AdsCreationDestinationWebsiteDestinationDataLoadedDataAction",
    "AdsCreationDestinationWebsiteDestinationLoadingFailedDataAction",
    "AdsXDestinationDataLoader",
    "FBLogger",
    "getErrorSafe",
    "isEmpty",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, a) {
      function l() {
        r("FBLogger")("ads")
          .addMetadata("ADS_INTERFACES", "APP_ID", t)
          .addMetadata("ADS_INTERFACES", "ACCOUNT_ID", n)
          .addMetadata(
            "ADS_INTERFACES",
            "SELECTED_STORE",
            a != null ? a : "null",
          )
          .mustfix("Failed to load CF destination");
      }
      r("promiseDone")(
        o("AdsXDestinationDataLoader")
          .loadApp(t, n, a)
          .then(
            function (n) {
              n ||
                (l(),
                r(
                  "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
                ).dispatch(
                  { data: { appID: t } },
                  {
                    line: "50",
                    module: "AdsCFDestinationDataDispatcher.js",
                    moduleID: i.id,
                  },
                ));
              var o = n.data;
              !o || (e || (e = r("isEmpty")))(o[0])
                ? (l(),
                  r(
                    "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
                  ).dispatch(
                    { data: { appID: t } },
                    {
                      line: "59",
                      module: "AdsCFDestinationDataDispatcher.js",
                      moduleID: i.id,
                    },
                  ))
                : r(
                    "AdsCreationDestinationAppDestinationDataLoadedDataAction",
                  ).dispatch(
                    { data: { appID: t, destinationData: o[0] } },
                    {
                      line: "65",
                      module: "AdsCFDestinationDataDispatcher.js",
                      moduleID: i.id,
                    },
                  );
            },
            function (e) {
              (l(),
                r(
                  "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
                ).dispatch(
                  { data: { appID: t } },
                  {
                    line: "72",
                    module: "AdsCFDestinationDataDispatcher.js",
                    moduleID: i.id,
                  },
                ));
            },
          )
          .catch(function (e) {
            (r("FBLogger")("ads")
              .catching(r("getErrorSafe")(e))
              .addMetadata("ADS_INTERFACES", "APP_ID", t)
              .addMetadata("ADS_INTERFACES", "ACCOUNT_ID", n)
              .addMetadata(
                "ADS_INTERFACES",
                "SELECTED_STORE",
                a != null ? a : "null",
              )
              .mustfix("Failed to load CF destination"),
              r(
                "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
              ).dispatch(
                { data: { appID: t } },
                {
                  line: "88",
                  module: "AdsCFDestinationDataDispatcher.js",
                  moduleID: i.id,
                },
              ));
          }),
      );
    }
    function u(e, t) {
      r("promiseDone")(
        o("AdsXDestinationDataLoader").loadAppByStoreURL(e, t),
        function (e) {
          var t = e.data;
          r(
            "AdsCreationDestinationAppDestinationDataLoadedDataAction",
          ).dispatch(
            { data: { appID: t[0].id, destinationData: t[0] } },
            {
              line: "102",
              module: "AdsCFDestinationDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
      );
    }
    function c(e) {
      r("promiseDone")(
        o("AdsXDestinationDataLoader").loadPage(e),
        function (t) {
          var n = t.data;
          r(
            "AdsCreationDestinationPageDestinationDataLoadedDataAction",
          ).dispatch(
            { data: { pageID: e, destinationData: n[0] } },
            {
              line: "111",
              module: "AdsCFDestinationDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
      );
    }
    function d(e, t) {
      r("promiseDone")(
        o("AdsXDestinationDataLoader").loadWebsite(e, t),
        function (t) {
          var n = t.data;
          r(
            "AdsCreationDestinationWebsiteDestinationDataLoadedDataAction",
          ).dispatch(
            { data: { key: e, destinationData: n[0] } },
            {
              line: "124",
              module: "AdsCFDestinationDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
        function (t) {
          r(
            "AdsCreationDestinationWebsiteDestinationLoadingFailedDataAction",
          ).dispatch(
            { data: { key: e, error: t } },
            {
              line: "129",
              module: "AdsCFDestinationDataDispatcher.js",
              moduleID: i.id,
            },
          );
        },
      );
    }
    ((l.loadAppByAppID = s),
      (l.loadAppByStoreURL = u),
      (l.loadPage = c),
      (l.loadWebsite = d));
  },
  98,
);
