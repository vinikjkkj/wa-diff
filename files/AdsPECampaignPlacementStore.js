__d(
  "AdsPECampaignPlacementStore",
  [
    "AdsAPICampaignGroupRecord",
    "AdsAccountStore",
    "AdsCampaignGroupCombinedStore",
    "AdsDataAtom",
    "AdsPECampaignRawCombinedTableStore",
    "AdsPlacementStoreUtils",
    "FluxDerivedStore",
    "LoadObject",
    "MarketingMessagesHighTrustDataStore",
    "cr:11285",
    "isFalsey",
    "observeRuntimeType",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsPECampaignPlacementStore.getCampaignAndCampaignGroupRecordImpl.allowFetch",
        ),
        function (t) {
          var n = e
              ? r("AdsPECampaignRawCombinedTableStore").getRecord(t)
              : r("AdsPECampaignRawCombinedTableStore").getCachedRecord(t),
            o = n.map(function (t) {
              var n = t.campaign_id;
              if (r("isFalsey")(n)) {
                var o = new (r("AdsAPICampaignGroupRecord"))();
                return r("LoadObject").withValue(o, { creatorModuleID: i.id });
              }
              return e
                ? r("AdsCampaignGroupCombinedStore").getRecord(n)
                : r("AdsCampaignGroupCombinedStore").getCachedRecord(n);
            });
          return [n, o];
        }
      );
    }
    function u(e) {
      var t;
      r("observeRuntimeType")(
        e,
        "AdsPECampaignPlacementStore.getIsBusinessHighTrustForMM.allowFetch",
      );
      var n = r("AdsAccountStore").getSelectedAccountID();
      if (n == null)
        return r("observeRuntimeType")(
          null,
          "AdsPECampaignPlacementStore.getIsBusinessHighTrustForMM.return",
        );
      var o = e
        ? r("MarketingMessagesHighTrustDataStore").get(n)
        : r("MarketingMessagesHighTrustDataStore").getCached(n);
      return r("observeRuntimeType")(
        (t = o.getValue()) == null ? void 0 : t.isBusinessHighTrustForMM,
        "AdsPECampaignPlacementStore.getIsBusinessHighTrustForMM.return",
      );
    }
    var c = (function (e) {
      function t() {
        for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
          r[o] = arguments[o];
        return (
          (t = e.call.apply(e, [this].concat(r)) || this),
          (t.$AdsPECampaignPlacementStore$p_1 = s(!0)),
          (t.$AdsPECampaignPlacementStore$p_2 = s(!1)),
          babelHelpers.assertThisInitialized(t) ||
            babelHelpers.assertThisInitialized(t)
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var a = t.prototype;
      return (
        (a.__getStores = function () {
          var e = [
            r("AdsAccountStore"),
            r("AdsCampaignGroupCombinedStore"),
            r("MarketingMessagesHighTrustDataStore"),
            r("AdsPECampaignRawCombinedTableStore"),
          ].concat(
            n("cr:11285") != null
              ? n("cr:11285").getAccountPlacementExclusionStores()
              : [],
          );
          return r("observeRuntimeType")(
            e,
            "AdsPECampaignPlacementStore.__getStores.return",
          );
        }),
        (a.__areEqual = function (t, n) {
          return (
            r("observeRuntimeType")(
              t,
              "AdsPECampaignPlacementStore.__areEqual.one",
            ),
            r("observeRuntimeType")(
              n,
              "AdsPECampaignPlacementStore.__areEqual.two",
            ),
            r("observeRuntimeType")(
              r("shallowEqual")(t, n),
              "AdsPECampaignPlacementStore.__areEqual.return",
            )
          );
        }),
        (a.__getData = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPECampaignPlacementStore.__getData.key",
          );
          var e = r("AdsAccountStore").getSelectedAccount(),
            a =
              n("cr:11285") != null
                ? n("cr:11285").getAccountPlacementExclusions()
                : void 0,
            i = a != null && a.length > 0 ? a : void 0;
          return r("observeRuntimeType")(
            babelHelpers.extends(
              {},
              o("AdsPlacementStoreUtils").getPlacementDependencyData(
                e,
                t,
                this.$AdsPECampaignPlacementStore$p_1,
              ),
              {
                accountPlacementExclusions: i,
                isBusinessHighTrustForMM: u(!0),
              },
            ),
            "AdsPECampaignPlacementStore.__getData.return",
          );
        }),
        (a.__getCachedData = function (t) {
          r("observeRuntimeType")(
            t,
            "AdsPECampaignPlacementStore.__getCachedData.key",
          );
          var e = r("AdsAccountStore").getSelectedAccount(),
            a =
              n("cr:11285") != null
                ? n("cr:11285").getAccountPlacementExclusions()
                : void 0,
            i = a != null && a.length > 0 ? a : void 0;
          return r("observeRuntimeType")(
            babelHelpers.extends(
              {},
              o("AdsPlacementStoreUtils").getPlacementDependencyData(
                e,
                t,
                this.$AdsPECampaignPlacementStore$p_2,
              ),
              {
                accountPlacementExclusions: i,
                isBusinessHighTrustForMM: u(!1),
              },
            ),
            "AdsPECampaignPlacementStore.__getCachedData.return",
          );
        }),
        (a.__computeResult = function (t, n) {
          r("observeRuntimeType")(
            n,
            "AdsPECampaignPlacementStore.__computeResult.data",
          );
          var e = o(
            "AdsPlacementStoreUtils",
          ).placementDependencyDataToDependency(n);
          return r("observeRuntimeType")(
            o(
              "AdsPlacementStoreUtils",
            ).getPlacementSpecLoadObjectFromDependency(e),
            "AdsPECampaignPlacementStore.__computeResult.return",
          );
        }),
        t
      );
    })(r("FluxDerivedStore"));
    c.__moduleID = i.id;
    var d = new c(e || (e = r("AdsDataAtom")));
    l.default = d;
  },
  98,
);
