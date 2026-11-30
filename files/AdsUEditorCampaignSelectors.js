__d(
  "AdsUEditorCampaignSelectors",
  [
    "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
    "AdsAuctionFrequencyControlProvider",
    "AdsFrequencyControlEditorConstants",
    "AdsPlacementEligibilityInfoUtils",
    "AdsTargetFrequencyInAuctionUtils",
    "VultureJSDeadSelector",
    "WAMOStatusAdsManagerUtils",
    "WAMOStatusAppStoreData",
    "adAccountAccountControlInfoSelector",
    "adsAdvertiserProfileMessageMarketingActivationStatusSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsMarketingMessagesHighTrustSelector",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "adsUEditorAccountSelector",
    "adsUEditorAdObjectsForSelectedCampaignsSelector",
    "adsUEditorAdPlainObjectsForSelectedCampaignsSelector",
    "adsUEditorBlockListAccountListSelector",
    "adsUEditorSelectedCampaignPlainObjectsSelector",
    "adsUEditorSelectedCampaignsSelector",
    "adsUEditorSelectedRawCampaignsSelector",
    "getAccountLevelPlacementExclusionsForObjective",
    "immutable",
    "memoizeByReference",
    "placementSpecsLogic",
    "whatsAppMarketingMessageTOSBootloadedSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = [
        r("adsUEditorAccountSelector"),
        r("adsUEditorBlockListAccountListSelector"),
        r("adsUEditorAdObjectsForSelectedCampaignsSelector"),
      ],
      d = r("adsCreateStoreSelector")(
        function (e) {
          return c.flatMap(function (t) {
            return t.getStores(e);
          });
        },
        function (t) {
          var e = r("adsUEditorAccountSelector")(t),
            n = r("adsUEditorBlockListAccountListSelector")(t),
            o = r("adsUEditorAdObjectsForSelectedCampaignsSelector")(t);
          return { account: e, accountBlockLists: n, adObjectsList: o };
        },
        {
          isGetStoresPure: c.every(function (e) {
            return e.isGetStoresPure;
          }),
          name: i.id + ".eligibilityInformationDependencies",
        },
      );
    function m(e) {
      return r("adsUEditorAdObjectsForSelectedCampaignsSelector")(e).some(
        function (e) {
          return o("WAMOStatusAdsManagerUtils").isWAMOStatusAppPromotion(
            e.campaignGroup.objective,
          );
        },
      );
    }
    var p = r("adsCreateStoreSelector")(
        function (e) {
          var t = r(
            "adsUEditorAdObjectsForSelectedCampaignsSelector",
          ).getStores(e);
          return m(e)
            ? [].concat(
                t,
                o("WAMOStatusAppStoreData")
                  .getSelectedAppStoreSelector()
                  .getStores(void 0),
              )
            : t;
        },
        function (t) {
          return m(t)
            ? o("WAMOStatusAppStoreData").getSelectedAppStoreSelector()()
            : void 0;
        },
        { name: i.id + ".wamoAppStoreSelector" },
      ),
      _ = (u = r("adsCreateSelector"))(
        [
          d,
          (e = o("adAccountAccountControlInfoSelector"))
            .adAccountPlacementExclusionSelector,
          r("adsAdvertiserProfileMessageMarketingActivationStatusSelector"),
          e.adAccountObjectivePlacementExclusionSelector,
          r("adsMarketingMessagesHighTrustSelector"),
          p,
        ],
        function (t, n, r, a, i, l) {
          var e,
            s = t.account,
            u = t.accountBlockLists,
            c = t.adObjectsList,
            d = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromAdObjectsList(
              s.capabilities,
              u,
              c,
              s,
              {
                accountPlacementExclusions: n != null ? n : [],
                isBusinessHighTrustForMM: i == null ? void 0 : i.getValue(),
                messageMarketingActivationStatusLoadObject: r,
                messengerMessageMarketingActivationStatus:
                  (e = s.marketing_messages_account_settings) == null
                    ? void 0
                    : e.messenger_activation_status,
                objectivePlacementExclusions: a,
              },
            );
          return l != null &&
            o("WAMOStatusAdsManagerUtils").isWAMOStatusAppPromotion(d.objective)
            ? babelHelpers.extends({}, d, { selectedAppStore: l })
            : d;
        },
        { name: i.id + ".eligibilityInformationSelector" },
      ),
      f = u(
        [
          d,
          e.adAccountPlacementExclusionSelector,
          r("adsAdvertiserProfileMessageMarketingActivationStatusSelector"),
          r("whatsAppMarketingMessageTOSBootloadedSelector"),
          r("AdsAuctionFrequencyControlProvider").toFluxSelector(),
          e.adAccountObjectivePlacementExclusionSelector,
          r("adsMarketingMessagesHighTrustSelector"),
          p,
        ],
        function (t, n, r, o, a, i, l, s) {
          var e,
            u = t.account,
            c = t.accountBlockLists,
            d = t.adObjectsList;
          return g(u, c, d, n != null ? n : [], r.getValue(), o, a, {
            selectedAppStore: s,
            isBusinessHighTrustForMM: l == null ? void 0 : l.getValue(),
            messengerMessageMarketingActivationStatus:
              (e = u.marketing_messages_account_settings) == null
                ? void 0
                : e.messenger_activation_status,
            objectivePlacementExclusions: i,
          });
        },
        { name: i.id + ".eligibilityInformationMap" },
      );
    function g(e, t, n, a, i, l, s, u) {
      var c = u.isBusinessHighTrustForMM,
        d = u.messengerMessageMarketingActivationStatus,
        m = u.objectivePlacementExclusions,
        p = u.selectedAppStore;
      return r("immutable").Map(
        n == null
          ? void 0
          : n.map(function (n) {
              var u,
                _,
                f,
                g,
                h,
                y = n.campaignGroup.buying_type,
                C =
                  (u = n.campaign.promoted_object) == null
                    ? void 0
                    : u.full_funnel_objective,
                b = C || n.campaignGroup.objective,
                v = o(
                  "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
                ).isPerObjectivePlacementControlsEnabled()
                  ? (_ = r("getAccountLevelPlacementExclusionsForObjective")(
                      m,
                      b,
                    )) != null
                    ? _
                    : []
                  : a,
                S =
                  (f = n.campaign.promoted_object) == null
                    ? void 0
                    : f.object_store_url,
                R = n.campaignGroup.special_ad_categories,
                L = n.campaignGroup.special_ad_category_country,
                E = n.campaignGroup.is_opted_into_experiments,
                k = n.campaignGroup.campaign_group_creation_source,
                I =
                  (g = n.campaign.promoted_object) == null ? void 0 : g.page_id,
                T =
                  o(
                    "AdsTargetFrequencyInAuctionUtils",
                  ).isCompatibleWithTargetFrequencyInAuction(
                    y,
                    b,
                    n.campaign.optimization_goal,
                  ) &&
                  (s == null ? void 0 : s.get(n.campaign.id)) ===
                    o("AdsFrequencyControlEditorConstants")
                      .TARGET_FREQUENCY_SELECTOR_OPTION_INDEX,
                D = o(
                  "AdsPlacementEligibilityInfoUtils",
                ).buildEligibilityInformationFromCampaignSpec(
                  n.campaign,
                  y,
                  e == null ? void 0 : e.capabilities,
                  b,
                  t,
                  S,
                  I,
                  void 0,
                  e,
                  n.campaignGroup.buy_with_integration_partner,
                  n.campaignGroup.buy_with_prime_type,
                  void 0,
                  Array.isArray(R) ? R : R == null ? void 0 : R.toArray(),
                  E,
                  k,
                  v,
                  n.campaignGroup.is_odax_campaign_group,
                  T,
                );
              return (
                p != null &&
                  o("WAMOStatusAdsManagerUtils").isWAMOStatusAppPromotion(
                    n.campaignGroup.objective,
                  ) &&
                  (D.selectedAppStore = p),
                (D.isBaSkipDelayedEligible =
                  (h = n.campaign.is_ba_skip_delayed_eligible) != null
                    ? h
                    : !0),
                (D.messageMarketingActivationStatus = i),
                (D.messengerMessageMarketingActivationStatus = d),
                (D.specialAdCategoryCountry = Array.isArray(L)
                  ? L
                  : L == null
                    ? void 0
                    : L.toArray()),
                (D.isBusinessHighTrustForMM = c),
                l != null && (D.isWhatsAppMarketingMessageTOSAccepted = l),
                n.campaignGroup.is_reels_trending_ads_enabled === !0 &&
                  (D.isReelsTrendingAds = !0),
                n.campaignGroup.is_meta_moment_maker_enabled === !0 &&
                  (D.isMetaMomentMaker = !0),
                [n.campaign.id, D]
              );
            }),
      );
    }
    var h = u(
        [f],
        function (t) {
          return t.toArray();
        },
        { name: i.id + ".eligibilityInformationArray" },
      ),
      y = u(
        [h],
        function (t) {
          return o("placementSpecsLogic").placementSpecsLogic(t);
        },
        { name: i.id + ".placementSpecs" },
      ),
      C = u(
        [r("adsUEditorSelectedRawCampaignsSelector")],
        function (t) {
          return b(
            t.map(function (e) {
              return e.toJSCached();
            }),
          );
        },
        { name: i.id + ".rawPlacementSpecs" },
      );
    function b(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.map(function (e) {
              return o(
                "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
              ).convertCampaignRecordToPlacementSpec(e);
            })) != null
        ? t
        : [];
    }
    var v = u(
      [r("adsUEditorSelectedRawCampaignsSelector")],
      function (t) {
        return S(t);
      },
      { name: i.id + ".rawPlacementSpecsMap" },
    );
    function S(e) {
      return r("immutable").Map(
        e == null
          ? void 0
          : e.map(function (e) {
              return [
                e.id,
                o(
                  "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
                ).convertCampaignRecordToPlacementSpec(e),
              ];
            }),
      );
    }
    var R = u(
      [f, v],
      function (t, n) {
        return L(t, n);
      },
      { name: i.id + ".rawEligibilityInformationMap" },
    );
    function L(e, t) {
      return e.map(function (e, n) {
        var r = t.get(n);
        return babelHelpers.extends({}, e, { spec: r });
      });
    }
    var E = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdObjectsForSelectedCampaignsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      k = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdObjectsForSelectedCampaignsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      I = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdObjectsForSelectedCampaignsSelector")],
          function (n) {
            return r("immutable").Map(
              n.map(function (e, n, r) {
                return [e.campaign.id, t(e, n, r)];
              }),
            );
          },
          { name: i.id },
        );
      },
      T = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdPlainObjectsForSelectedCampaignsSelector")],
          function (n) {
            return new Map(
              n.map(function (e, n, r) {
                return [e.campaign.id, t(e, n, r)];
              }),
            );
          },
          { name: i.id },
        );
      },
      D = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      x = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      $ = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.every(t);
          },
          { name: i.id },
        );
      },
      P = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.every(t);
          },
          { name: i.id },
        );
      },
      N = function (t) {
        return r("VultureJSDeadSelector")(i.id, "campaignsNoneSelector");
      },
      M = function (t) {
        return r("VultureJSDeadSelector")(i.id, "campaignsFilterSelector");
      },
      w = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.filter(t);
          },
          { name: i.id },
        );
      },
      A = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      F = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      O = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return r("immutable").Map(
              n.map(function (e, n, r) {
                return [e.id, t(e, n, r)];
              }),
            );
          },
          { name: i.id },
        );
      },
      B = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return r("immutable").Map(
              n.map(function (e, n, r) {
                return [e.id, t(e, n, r)];
              }),
            );
          },
          { name: i.id },
        );
      },
      W = {
        some: (s = r("memoizeByReference"))(E),
        map: s(k),
        mapTransform: s(I),
        mapTransformPlainObject: s(T),
      },
      q = {
        some: s(D),
        somePlainObject: s(x),
        every: s($),
        everyPlainObject: s(P),
        none: s(N),
        filter: s(M),
        filterPlainObject: s(w),
        map: s(A),
        mapPlainObject: s(F),
        mapTransform: s(O),
        mapTransformPlainObject: s(B),
      };
    ((l.eligibilityInformationDependencies = d),
      (l.eligibilityInformationSelector = _),
      (l.eligibilityInformationMap = f),
      (l.getEligibilityInformationMap = g),
      (l.eligibilityInformationArray = h),
      (l.placementSpecs = y),
      (l.rawPlacementSpecs = C),
      (l.getRawPlacementSpecs = b),
      (l.rawPlacementSpecsMap = v),
      (l.getRawPlacementSpecsMap = S),
      (l.rawEligibilityInformationMap = R),
      (l.getRawEligibilityInformationMap = L),
      (l.adObjectsList = W),
      (l.campaigns = q));
  },
  98,
);
