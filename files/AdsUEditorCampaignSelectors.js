__d(
  "AdsUEditorCampaignSelectors",
  [
    "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
    "AdsAPIObjectives",
    "AdsAuctionFrequencyControlProvider",
    "AdsFrequencyControlEditorConstants",
    "AdsPlacementEligibilityInfoUtils",
    "AdsTargetFrequencyInAuctionUtils",
    "VultureJSDeadSelector",
    "WAMOStatusAdsManagerUtils",
    "WAMOStatusAppStoreData",
    "adAccountAccountControlInfoSelector",
    "adsAdvertiserProfileMessageMarketingActivationStatusSelector",
    "adsCTVPlacementEligibilitySelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsMarketingMessagesHighTrustSelector",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "adsRTAPublisherStandardBrandSafetyBootloadedSelector",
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
        var t = r("adsUEditorAdObjectsForSelectedCampaignsSelector").getStores(
          e,
        );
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
      { isGetStoresPure: !1, name: i.id + ".wamoAppStoreSelector" },
    );
    function _(e) {
      return r("adsUEditorAdObjectsForSelectedCampaignsSelector")(e).some(
        function (e) {
          return e.campaignGroup.is_reels_trending_ads_enabled === !0;
        },
      );
    }
    var f = r("adsCreateStoreSelector")(
        function (e) {
          var t = r(
            "adsUEditorAdObjectsForSelectedCampaignsSelector",
          ).getStores(e);
          return _(e)
            ? [].concat(
                t,
                r(
                  "adsRTAPublisherStandardBrandSafetyBootloadedSelector",
                ).getStores(),
              )
            : t;
        },
        function (t) {
          return _(t)
            ? r("adsRTAPublisherStandardBrandSafetyBootloadedSelector")()
            : void 0;
        },
        {
          isGetStoresPure: !1,
          name: i.id + ".rtaPublisherStandardBrandSafetySelector",
        },
      ),
      g = (u = r("adsCreateSelector"))(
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
      h = u(
        [
          d,
          e.adAccountPlacementExclusionSelector,
          r("adsAdvertiserProfileMessageMarketingActivationStatusSelector"),
          r("whatsAppMarketingMessageTOSBootloadedSelector"),
          r("AdsAuctionFrequencyControlProvider").toFluxSelector(),
          e.adAccountObjectivePlacementExclusionSelector,
          r("adsMarketingMessagesHighTrustSelector"),
          p,
          r("adsCTVPlacementEligibilitySelector"),
          f,
        ],
        function (t, n, r, o, a, i, l, s, u, c) {
          var e,
            d = t.account,
            m = t.accountBlockLists,
            p = t.adObjectsList;
          return y(d, m, p, n != null ? n : [], r.getValue(), o, a, {
            ctvPlacementEligibilityByObjective: u.getValue(),
            isRTAPublisherStandardBrandSafetyEligible: c,
            selectedAppStore: s,
            isBusinessHighTrustForMM: l == null ? void 0 : l.getValue(),
            messengerMessageMarketingActivationStatus:
              (e = d.marketing_messages_account_settings) == null
                ? void 0
                : e.messenger_activation_status,
            objectivePlacementExclusions: i,
          });
        },
        { name: i.id + ".eligibilityInformationMap" },
      );
    function y(e, t, n, a, i, l, s, u) {
      var c = u.ctvPlacementEligibilityByObjective,
        d = u.isBusinessHighTrustForMM,
        m = u.isRTAPublisherStandardBrandSafetyEligible,
        p = u.messengerMessageMarketingActivationStatus,
        _ = u.objectivePlacementExclusions,
        f = u.selectedAppStore;
      return r("immutable").Map(
        n == null
          ? void 0
          : n.map(function (n) {
              var u,
                g,
                h,
                y,
                C,
                b = n.campaignGroup.buying_type,
                v =
                  (u = n.campaign.promoted_object) == null
                    ? void 0
                    : u.full_funnel_objective,
                S = v || n.campaignGroup.objective,
                R = o(
                  "AdAccountBusinessConstraintsPerObjectivePlacementControlsGatingUtils",
                ).isPerObjectivePlacementControlsEnabled()
                  ? (g = r("getAccountLevelPlacementExclusionsForObjective")(
                      _,
                      S,
                    )) != null
                    ? g
                    : []
                  : a,
                L =
                  (h = n.campaign.promoted_object) == null
                    ? void 0
                    : h.object_store_url,
                E = n.campaignGroup.special_ad_categories,
                k = n.campaignGroup.special_ad_category_country,
                I = n.campaignGroup.is_opted_into_experiments,
                T = n.campaignGroup.campaign_group_creation_source,
                D =
                  (y = n.campaign.promoted_object) == null ? void 0 : y.page_id,
                x =
                  o(
                    "AdsTargetFrequencyInAuctionUtils",
                  ).isCompatibleWithTargetFrequencyInAuction(
                    b,
                    S,
                    n.campaign.optimization_goal,
                  ) &&
                  (s == null ? void 0 : s.get(n.campaign.id)) ===
                    o("AdsFrequencyControlEditorConstants")
                      .TARGET_FREQUENCY_SELECTOR_OPTION_INDEX,
                $ = o(
                  "AdsPlacementEligibilityInfoUtils",
                ).buildEligibilityInformationFromCampaignSpec(
                  n.campaign,
                  b,
                  e == null ? void 0 : e.capabilities,
                  S,
                  t,
                  L,
                  D,
                  void 0,
                  e,
                  n.campaignGroup.buy_with_integration_partner,
                  n.campaignGroup.buy_with_prime_type,
                  void 0,
                  Array.isArray(E) ? E : E == null ? void 0 : E.toArray(),
                  I,
                  T,
                  R,
                  n.campaignGroup.is_odax_campaign_group,
                  x,
                );
              return (
                f != null &&
                  o("WAMOStatusAdsManagerUtils").isWAMOStatusAppPromotion(
                    n.campaignGroup.objective,
                  ) &&
                  ($.selectedAppStore = f),
                ($.isBaSkipDelayedEligible =
                  (C = n.campaign.is_ba_skip_delayed_eligible) != null
                    ? C
                    : !0),
                ($.messageMarketingActivationStatus = i),
                ($.messengerMessageMarketingActivationStatus = p),
                ($.specialAdCategoryCountry = Array.isArray(k)
                  ? k
                  : k == null
                    ? void 0
                    : k.toArray()),
                ($.isBusinessHighTrustForMM = d),
                (S === r("AdsAPIObjectives").OUTCOME_AWARENESS ||
                  S === r("AdsAPIObjectives").OUTCOME_SALES) &&
                  ($.ctvPlacementEligibility = c == null ? void 0 : c[S]),
                l != null && ($.isWhatsAppMarketingMessageTOSAccepted = l),
                n.campaignGroup.is_reels_trending_ads_enabled === !0 &&
                  (($.isReelsTrendingAds = !0),
                  (m == null ? void 0 : m(n.campaign.id)) === !0 &&
                    ($.isReelsTrendingAdsPublisherStandardBrandSafety = !0)),
                n.campaignGroup.is_meta_moment_maker_enabled === !0 &&
                  ($.isMetaMomentMaker = !0),
                [n.campaign.id, $]
              );
            }),
      );
    }
    var C = u(
        [h],
        function (t) {
          return t.toArray();
        },
        { name: i.id + ".eligibilityInformationArray" },
      ),
      b = u(
        [C],
        function (t) {
          return o("placementSpecsLogic").placementSpecsLogic(t);
        },
        { name: i.id + ".placementSpecs" },
      ),
      v = u(
        [r("adsUEditorSelectedRawCampaignsSelector")],
        function (t) {
          return S(
            t.map(function (e) {
              return e.toJSCached();
            }),
          );
        },
        { name: i.id + ".rawPlacementSpecs" },
      );
    function S(e) {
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
    var R = u(
      [r("adsUEditorSelectedRawCampaignsSelector")],
      function (t) {
        return L(t);
      },
      { name: i.id + ".rawPlacementSpecsMap" },
    );
    function L(e) {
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
    var E = u(
      [h, R],
      function (t, n) {
        return k(t, n);
      },
      { name: i.id + ".rawEligibilityInformationMap" },
    );
    function k(e, t) {
      return e.map(function (e, n) {
        var r = t.get(n);
        return babelHelpers.extends({}, e, { spec: r });
      });
    }
    var I = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdObjectsForSelectedCampaignsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      T = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorAdObjectsForSelectedCampaignsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      D = function (t) {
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
      x = function (t) {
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
      $ = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      P = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.some(t);
          },
          { name: i.id },
        );
      },
      N = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.every(t);
          },
          { name: i.id },
        );
      },
      M = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.every(t);
          },
          { name: i.id },
        );
      },
      w = function (t) {
        return r("VultureJSDeadSelector")(i.id, "campaignsNoneSelector");
      },
      A = function (t) {
        return r("VultureJSDeadSelector")(i.id, "campaignsFilterSelector");
      },
      F = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.filter(t);
          },
          { name: i.id },
        );
      },
      O = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      B = function (t) {
        return r("adsCreateSelector")(
          [r("adsUEditorSelectedCampaignPlainObjectsSelector")],
          function (n) {
            return n.map(t);
          },
          { name: i.id },
        );
      },
      W = function (t) {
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
      q = function (t) {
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
      U = {
        some: (s = r("memoizeByReference"))(I),
        map: s(T),
        mapTransform: s(D),
        mapTransformPlainObject: s(x),
      },
      V = {
        some: s($),
        somePlainObject: s(P),
        every: s(N),
        everyPlainObject: s(M),
        none: s(w),
        filter: s(A),
        filterPlainObject: s(F),
        map: s(O),
        mapPlainObject: s(B),
        mapTransform: s(W),
        mapTransformPlainObject: s(q),
      };
    ((l.eligibilityInformationDependencies = d),
      (l.eligibilityInformationSelector = g),
      (l.eligibilityInformationMap = h),
      (l.getEligibilityInformationMap = y),
      (l.eligibilityInformationArray = C),
      (l.placementSpecs = b),
      (l.rawPlacementSpecs = v),
      (l.getRawPlacementSpecs = S),
      (l.rawPlacementSpecsMap = R),
      (l.getRawPlacementSpecsMap = L),
      (l.rawEligibilityInformationMap = E),
      (l.getRawEligibilityInformationMap = k),
      (l.adObjectsList = U),
      (l.campaigns = V));
  },
  98,
);
