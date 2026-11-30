__d(
  "AdsUEditorCampaignSetAppReducerPlugin",
  [
    "AdsAPIBidStrategies",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAppCustomConversionCampaignUtils",
    "AdsAppCustomConversionIdentityUtils",
    "AdsAppMutationUtils",
    "AdsAppUrlUtils",
    "AdsAppUtils",
    "AdsBuyingTypes",
    "AdsCampaignBudgetMutationUtils",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsFlexibleTargetingConstants",
    "AdsMutators",
    "AdsPlacementReducerUtils",
    "AdsPromotedObjectAppUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetAppActionFlux",
    "AppAndWebLPVUtils",
    "LoadObject",
    "ads-app-platforms",
    "adsBillingEventGetDefaultDEPRECATED",
    "adsCampaignIsMobileAppEngagementSupportedObjective",
    "adsUEditorAccountSelector",
    "immutable",
    "isTruthy",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
        {
          account: r("adsUEditorAccountSelector"),
          campaignGroups: o(
            "AdsUEditorCampaignSelectors",
          ).adObjectsList.mapTransform(
            o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
          ),
          eligibilityInformation: o("AdsUEditorCampaignSelectors")
            .eligibilityInformationSelector,
        },
        function (e, t, n) {
          var a = n.account,
            l = n.campaignGroups,
            u = n.eligibilityInformation,
            m = t.app,
            p = t.productSetID,
            _ = t.url;
          return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e, t) {
            var n = r("nullthrows")(l.get(t)),
              f = r("LoadObject").withValue(n, { creatorModuleID: i.id }),
              g = n.objective,
              h = n.bid_strategy
                ? n.bid_strategy
                : r("AdsAPIBidStrategies").NONE,
              y = o(
                "AdsAppCustomConversionIdentityUtils",
              ).hasAppCustomConversionRecordTarget(e);
            return o("AdsMutators").chain(
              function (e) {
                return s(
                  g,
                  e,
                  m,
                  _,
                  p,
                  u,
                  h,
                  o("AdsAPICampaignGroupRecordUtils").isSKAdNetworkAttribution(
                    n,
                  ),
                );
              },
              function (e) {
                return y ? e : c(n, _, e);
              },
              function (e) {
                return d(g, _, e, a);
              },
              function (e) {
                return o("AdsAPICampaignGroupRecordUtils").hasBudget_LEGACY(n)
                  ? e
                  : o("AdsCampaignBudgetMutationUtils").resetBudgetToDefault(
                      a,
                      g,
                      _,
                      e,
                      f,
                    );
              },
            )(e);
          });
        },
        o("AdsUEditorCampaignSetAppActionFlux").actionType,
      ),
    };
    function s(e, t, n, a, i, l, s, u) {
      var c, d, m, p, _, f;
      u === void 0 && (u = !1);
      var g = (c = t.promoted_object) == null ? void 0 : c.application_id,
        h = o(
          "AdsAppCustomConversionIdentityUtils",
        ).hasAppCustomConversionRecordTarget(t),
        y = (d = t.promoted_object) == null ? void 0 : d.object_store_url;
      if ((n.id || n.app_id) === g && a === y && (!h || a != null)) return t;
      var C = o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").promoted_object.application_id.set(
            n.id || n.app_id,
          ),
          r("AdsCampaignRecordAccessors").promoted_object.object_store_url.set(
            a,
          ),
          r("AdsCampaignRecordAccessors").promoted_object.product_set_id.set(i),
        )(t),
        b =
          a == null
            ? null
            : r("AdsAppUrlUtils").getMobileAppStoreNameFromUrl(a),
        v =
          h &&
          g != null &&
          (n.id || n.app_id) === g &&
          o(
            "AdsAppCustomConversionCampaignUtils",
          ).isAppCustomConversionAssignmentCompatible(C, g) &&
          o(
            "AdsAppCustomConversionCampaignUtils",
          ).isAppCustomConversionCampaignSupported(
            C.optimization_goal,
            e,
            b,
            u,
            ((m =
              (p = C.promoted_object) == null ||
              (p = p.custom_attribution_source_ids) == null
                ? void 0
                : p.size) != null
              ? m
              : 0) > 0,
          );
      (h &&
        !v &&
        (C = r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_conversion_id.set(null, C)),
        v ||
          (C = o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").promoted_object.custom_event_str
              .delete,
            r("AdsCampaignRecordAccessors").promoted_object.custom_event_type
              .delete,
          )(C)),
        (C = r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_attribution_source_ids.delete(C)),
        typeof a == "string" &&
          (C = o("AdsAppMutationUtils").setTargetingAppOS(C, a)));
      var S = o("AdsAPICampaignRecordUtils").getPromotedObjectType(e, C);
      r("AdsAppUtils").isRoasOptimization(e, t.optimization_goal, S) &&
        s === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS &&
        (C = r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_event_type.set("PURCHASE", C));
      var R = r("adsCampaignIsMobileAppEngagementSupportedObjective")(e);
      if (R && o("AdsPromotedObjectAppUtils").isAppType(S)) {
        var L = "installed";
        r("AdsAppUtils").storeUrlRequiresUserLevelEntitledTargeting(a) &&
          (L = "entitled");
        var E =
          e === r("AdsAPIObjectives").LINK_CLICKS &&
          S === r("AdsPromotedObjectTypes").MOBILE_APP &&
          t.optimization_goal ===
            r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS;
        C = E
          ? r("AdsCampaignRecordAccessors").targeting.app_install_state.delete(
              C,
            )
          : r("AdsCampaignRecordAccessors").targeting.app_install_state.set(
              L,
              C,
            );
      }
      var k = babelHelpers.extends({}, l, {
        promotedObjectType: S,
        objectStoreURL: a,
      });
      C = o("AdsPlacementReducerUtils").resetPlacement(C, k);
      var I = Array.from(
        (_ = (f = C.promoted_object) == null ? void 0 : f.object_store_urls) !=
          null
          ? _
          : r("immutable").List(),
      );
      if (
        I.length > 0 &&
        !r("AdsAppUrlUtils").hasBothAndroidAndIOSPlatforms(I)
      ) {
        var T = [],
          D = [];
        (I.forEach(function (e) {
          var t = r("AdsAppUrlUtils").getMobileAppStoreNameFromUrl(e);
          if (r("isTruthy")(t)) {
            var n = r("AdsAppUtils").getPlatformFromStoreName(t),
              a = o("ads-app-platforms").getMobileOSForPlatform(n),
              i = r("AdsAppUtils").getDefaultUserDevices(e);
            (a !== void 0 && (T = T.concat([a])),
              i !== void 0 && (D = D.concat(i)));
          }
        }),
          (C = r("AdsCampaignRecordAccessors").targeting.user_os.set(
            r("immutable").List(T),
            C,
          )),
          (C = r("AdsCampaignRecordAccessors").targeting.user_device.set(
            r("immutable").List(D),
            C,
          )));
      }
      if (r("AdsAppUrlUtils").isGalaxyStoreURL(a)) {
        var x = r("immutable").fromJS([
          r("AdsFlexibleTargetingConstants").TARGETING_OEM_STORE
            .SAMSUNG_DEVICES,
        ]);
        C = r("AdsCampaignRecordAccessors").targeting.behaviors.set(x, C);
      }
      return C;
    }
    function u(e, t) {
      var n = r("AdsAPIObjectives").CANVAS_APP_ENGAGEMENT;
      return e === r("AdsAPIObjectives").LINK_CLICKS &&
        r("AdsAppUrlUtils").isCanvasLink(t)
        ? n
        : e;
    }
    function c(e, t, n) {
      var a,
        i,
        l = u(e.objective, t),
        s = o("AdsAPICampaignRecordUtils").getPromotedObjectType(l, n),
        c =
          ((a = n.promoted_object) == null ? void 0 : a.application_id) != null;
      if (
        o("AppAndWebLPVUtils").shouldUseAppLpv() &&
        l === r("AdsAPIObjectives").LINK_CLICKS &&
        s === r("AdsPromotedObjectTypes").MOBILE_APP &&
        c
      )
        return n;
      var d = r("AdsCampaignOptimizationPluginResolver").resolve({
          objective: l,
          promotedObjectType: s,
          destinationType: o("AdsAPICampaignRecordUtils").getDestinationType(n),
        }),
        m = n.optimization_goal,
        p =
          (i =
            d.getSupportedOptimizationGoals == null
              ? void 0
              : d.getSupportedOptimizationGoals({
                  objective: l,
                  promotedObjectType: s,
                })) != null
            ? i
            : [];
      if (m != null && p.includes(m)) return n;
      var _ = d.getDefaultOptimizationGoal({
        campaignGroup: e,
        hasBackingApplication: c,
        appURL: t,
      });
      return r("AdsCampaignRecordAccessors").optimization_goal.set(_, n);
    }
    function d(e, t, n, a) {
      var i = n.optimization_goal,
        l = u(e, t),
        s = o("AdsAPICampaignRecordUtils").getPromotedObjectType(e, n),
        c = r("adsBillingEventGetDefaultDEPRECATED")(
          r("AdsBuyingTypes").AUCTION,
          l,
          i,
          s,
          a,
        );
      return r("AdsCampaignRecordAccessors").billing_event.set(c, n);
    }
    var m = e;
    l.default = m;
  },
  98,
);
