__d(
  "AdsCFCampaignSelectAppStore",
  [
    "AdsCampaignSelectAppStoreAction",
    "AdsCampaignSelectAppStoreActionFlux",
    "AdsCampaignSelectAppStoreCountryAction",
    "AdsCampaignSelectAppStoreCountryActionFlux",
    "AdsCampaignShouldShowAppStoreCountryCheckboxActionFlux",
    "AdsDataAtom",
    "FluxReduceStore",
    "ads-app-platforms",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.initAppStore = function (t) {
            r("AdsCampaignSelectAppStoreAction").dispatch(
              { selectedAppStore: t },
              {
                line: "43",
                module: "AdsCFCampaignSelectAppStore.js",
                moduleID: i.id,
              },
            );
          }),
          (n.initAppStoreCountry = function (t) {
            r("AdsCampaignSelectAppStoreCountryAction").dispatch(
              { selectedAppStoreCountry: t },
              {
                line: "49",
                module: "AdsCFCampaignSelectAppStore.js",
                moduleID: i.id,
              },
            );
          }),
          (n.getInitialState = function () {
            return {
              selectedAppStore: o("ads-app-platforms").MOBILE_STORE.GOOGLE_PLAY,
              selectedAppStoreCountry: "US",
              shouldShowAppStoreCountryCheckbox: !1,
            };
          }),
          (n.__getActionTypes = function () {
            return [
              o("AdsCampaignSelectAppStoreActionFlux").actionType,
              o("AdsCampaignSelectAppStoreCountryActionFlux").actionType,
              o("AdsCampaignShouldShowAppStoreCountryCheckboxActionFlux")
                .actionType,
            ];
          }),
          (n.reduce = function (t, n) {
            var e = n.action;
            switch (e.type) {
              case o("AdsCampaignSelectAppStoreActionFlux").actionType:
                return babelHelpers.extends({}, t, {
                  selectedAppStore: e.selectedAppStore,
                });
              case o("AdsCampaignSelectAppStoreCountryActionFlux").actionType:
                return babelHelpers.extends({}, t, {
                  selectedAppStoreCountry: e.selectedAppStoreCountry,
                });
              case o("AdsCampaignShouldShowAppStoreCountryCheckboxActionFlux")
                .actionType:
                return babelHelpers.extends({}, t, {
                  shouldShowAppStoreCountryCheckbox:
                    e.shouldShowAppStoreCountryCheckbox,
                });
              default:
                return t;
            }
          }),
          t
        );
      })(r("FluxReduceStore"));
    s.__moduleID = i.id;
    var u = new s(e || (e = r("AdsDataAtom")));
    l.default = u;
  },
  98,
);
