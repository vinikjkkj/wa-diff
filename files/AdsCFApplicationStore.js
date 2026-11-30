__d(
  "AdsCFApplicationStore",
  [
    "AdsAccountStore",
    "AdsCFApplicationStoreState",
    "AdsCFConstants",
    "AdsCMStateConfig",
    "AdsCMURIUtil",
    "AdsCreationCampaignGroupsLoadedDataActionFlux",
    "AdsCreationInitDataLoadedActionFlux",
    "AdsCreationInitStartedDataActionFlux",
    "AdsDataAtom",
    "AdsGuidedOnboardingStartCreationDataActionFlux",
    "AdsManagerRelayEnvironment",
    "AdsODAXObjectiveListWithRecommendationParamsUtil",
    "AdsPageTransitionActionFlux",
    "AdsQuickCreateDialogRelayEP.entrypoint",
    "AdsUEditorHostIDs",
    "AdsUEditorUtils",
    "FluxReduceStore",
    "RelayHooks",
    "URI",
    "adsCreateStoreSelector",
    "emptyFunction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e) {
      var t = e.getQueryData();
      return t.rf_prediction_id
        ? o("AdsCFConstants").CreateMode.IMPORT_PREDICTION
        : t.adgroup_id
          ? o("AdsCFConstants").CreateMode.CREATE_SIMILAR
          : t.campaign
            ? o("AdsCFConstants").CreateMode.CREATE_NEW_CAMPAIGN
            : t.ad_set
              ? o("AdsCFConstants").CreateMode.CREATE_NEW_AD_GROUP
              : o("AdsCFConstants").CreateMode.CREATE_NEW_CAMPAIGN_GROUP;
    }
    function c(e) {
      return {
        closeCreation: r("emptyFunction"),
        dataState: o("AdsCFConstants").DataStates.IN_PROGRESS,
        externalCreationSource: null,
        isCFActive: !1,
        isLoading: !0,
        currentMode: u(e),
        entryPointReference: null,
      };
    }
    var d = (function (t) {
      function n() {
        for (var e, n = arguments.length, a = new Array(n), l = 0; l < n; l++)
          a[l] = arguments[l];
        return (
          (e = t.call.apply(t, [this].concat(a)) || this),
          (e.getDataState = r("adsCreateStoreSelector")(
            [babelHelpers.assertThisInitialized(e)],
            function () {
              return e.getState().dataState;
            },
            { name: i.id },
          )),
          (e.isImportingPrediction = r("adsCreateStoreSelector")(
            [babelHelpers.assertThisInitialized(e)],
            function () {
              return (
                e.getState().currentMode ===
                o("AdsCFConstants").CreateMode.IMPORT_PREDICTION
              );
            },
            { name: i.id },
          )),
          babelHelpers.assertThisInitialized(e) ||
            babelHelpers.assertThisInitialized(e)
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.getInitialState = function () {
          return new (r("AdsCFApplicationStoreState"))(
            c((e || (e = r("URI"))).getRequestURI()),
          );
        }),
        (a.closeCreation = function () {
          this.getState().closeCreation();
        }),
        (a.reduce = function (n, a) {
          var t = a.action;
          if (
            !o("AdsUEditorUtils").shouldHostHandleAction(
              t,
              r("AdsUEditorHostIDs").CREATION,
            )
          )
            return n;
          var i = n;
          switch (t.actionType) {
            case "ADS_CM_PAGE_CHANGE":
              if (
                t.data.state.PAGE !==
                r("AdsCMStateConfig").PAGE.values.CREATION_PAGE
              )
                return i;
              var l = o("AdsCMURIUtil").generateURI(t.data.state);
              return i.merge(babelHelpers.extends({ uri: l }, c(l)));
            case o("AdsCreationInitStartedDataActionFlux").actionType:
            case r("AdsGuidedOnboardingStartCreationDataActionFlux").actionType:
              return i.merge({
                closeCreation: t.closeCreation,
                creationExperienceMode: t.creationExperienceMode,
                entryPointReference: null,
                externalCreationSource: t.externalCreationSource,
                isCFActive: !0,
                isLoading: !0,
              });
            case o("AdsCreationInitDataLoadedActionFlux").actionType: {
              var s = r("AdsAccountStore").getSelectedAccountID(),
                u = null;
              if (s != null) {
                var d = r("AdsODAXObjectiveListWithRecommendationParamsUtil")(
                  s,
                );
                u = o("RelayHooks").loadEntryPoint(
                  {
                    getEnvironment: function () {
                      return r("AdsManagerRelayEnvironment");
                    },
                  },
                  r("AdsQuickCreateDialogRelayEP.entrypoint"),
                  d,
                );
              }
              return i.merge({
                dataState: o("AdsCFConstants").DataStates.SUCCESS,
                entryPointReference: u,
              });
            }
            case o("AdsPageTransitionActionFlux").actionType:
              var m = i.uri || (e || (e = r("URI"))).getRequestURI();
              return i.merge(c(m));
            case o("AdsCreationCampaignGroupsLoadedDataActionFlux").actionType:
              return i.merge({ isLoading: !1 });
            default:
              return i;
          }
        }),
        n
      );
    })(r("FluxReduceStore"));
    d.__moduleID = i.id;
    var m = new d(s || (s = r("AdsDataAtom"))),
      p = m;
    l.default = p;
  },
  98,
);
