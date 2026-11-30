__d(
  "AdsCFDefaultCampaignPlugin",
  [
    "AdsAPICampaignRecord",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAdgroupFetchAfcPromotableObjectsSuccessDataActionFlux",
    "AdsBuyingTypes",
    "AdsCFReachFrequencyUtils",
    "AdsCampaignBudgetPluginResolver",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsCampaignRecordAccessors",
    "AdsFrequencyControlGKUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsOptimizationUtils",
    "AdsPlacementTargetingFields",
    "AdsPlacementUtils",
    "URIInitDataUtil",
    "adsCFGetSavedAudience_HACK",
    "adsCampaignGetDefaultDailyBudget",
    "adsCampaignGetDefaultLifetimeBudget",
    "adsCampaignGetDefaultStartTimeString",
    "adsDeliveryTranslateOldAttributionWindowSpec",
    "adsTargetingGetDefaultTargetingSpec",
    "adsTargetingGetIsEmbargoedCountry",
    "adsTargetingLocationAreLocationSpecEqual",
    "filterObject",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsAPICampaignRecord").getSpec().targeting;
    function s(e, t, n) {
      return t.mergeWith(function (t, n, r) {
        if (n === void 0) return t;
        var o = e.get(r);
        return t === void 0 || u(r, o, t) ? n : t;
      }, n);
    }
    function u(e, t, n) {
      switch (e) {
        case "geo_locations":
        case "excluded_geo_locations":
          return (
            n instanceof r("immutable").Iterable &&
            t instanceof r("immutable").Iterable &&
            r("adsTargetingLocationAreLocationSpecEqual")(n.toJS(), t.toJS())
          );
      }
      return r("immutable").is(t, n);
    }
    function c() {
      var e = o("URIInitDataUtil").getDefaultSavedAudience();
      return e != null && e !== "" ? r("adsCFGetSavedAudience_HACK")(e) : null;
    }
    var d = {
        type: "campaign",
        key: "default",
        pivots: {},
        criticalDependenciesLoadedSelector: null,
        mergeStaticDefaults: function (t, n) {
          return this.__mergeObjectiveSpecificStaticDefaults(
            this._mergeCommonStaticDefaults(t, n),
            n,
          );
        },
        _mergeCommonStaticDefaults: function (t, n) {
          var e,
            a = n.account,
            i = n.alternativeCountries,
            l = n.buyingType,
            s = n.campaignGroupDailyBudget,
            u = n.campaignGroupLifetimeBudget,
            c = n.campaignGroupPageID,
            d = n.objective,
            m = r("adsCampaignGetDefaultStartTimeString")(a),
            p = o("AdsOptimizationUtils").getDefaultAttributionWindowDays(),
            _ = o("AdsAPICampaignRecordUtils").getPromotedObjectType(d, t),
            f = t,
            g = this._getTargetingDefaults(l, a, d, _, c, i),
            h = this._getSavedAudienceAndIDFromURI(),
            y = h.savedAudience,
            C = h.savedAudienceID,
            b,
            v,
            S;
          return (
            !s &&
              !u &&
              (d === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
              o(
                "AdsFrequencyControlGKUtils",
              ).isAccountEligibleForTargetFrequencyAuctionDefaulting()
                ? ((v = r("adsCampaignGetDefaultLifetimeBudget")(
                    a.currency,
                    r("AdsCampaignBudgetPluginResolver").resolve({
                      objective: d,
                      promotedObjectType: _,
                      destinationType: o(
                        "AdsAPICampaignRecordUtils",
                      ).getDestinationType(t),
                    }),
                    null,
                    null,
                    d,
                  )),
                  (b = 0))
                : ((b = this._getDefaultDailyBudget(t, d, a.currency, a)),
                  (v = 0)),
              (S = ["standard"])),
            (f = f.mergeDeepWith(
              function (e, t) {
                return t != null ? t : e;
              },
              new (r("AdsAPICampaignRecord"))(
                ((e = {}),
                (e.name = ""),
                (e.status = "ACTIVE"),
                (e.budget_remaining = v != null && v > 0 ? v : b),
                (e.daily_budget = b),
                (e.lifetime_budget = v),
                (e.pacing_type = S),
                (e.saved_audience = y),
                (e.saved_audience_id = C),
                (e.start_time = m),
                (e.targeting = g),
                (e.attribution_spec = r(
                  "adsDeliveryTranslateOldAttributionWindowSpec",
                )({ attribution_window_days: p })),
                e),
              ),
            )),
            o(
              "AdsCampaignLiveVideoAdsUtils",
            ).shouldDefaultCurrentLiveToggleOnForSLVA(a)
              ? (f = r(
                  "AdsCampaignRecordAccessors",
                ).live_video_ad_campaign_config.live_video_ad_type.set(
                  "CURRENT_LIVE",
                  f,
                ))
              : o(
                    "AdsCampaignLiveVideoAdsUtils",
                  ).shouldDefaultScheduledLiveToggleOnForSLVA(a)
                ? (f = r(
                    "AdsCampaignRecordAccessors",
                  ).live_video_ad_campaign_config.live_video_ad_type.set(
                    "SCHEDULED_LIVE",
                    f,
                  ))
                : o(
                    "AdsCampaignLiveVideoAdsUtils",
                  ).shouldDefaultLVAToggleOnForSLVA(a) &&
                  (f = r(
                    "AdsCampaignRecordAccessors",
                  ).live_video_ad_campaign_config.live_video_ad_type.set(
                    "NONE",
                    f,
                  )),
            l === r("AdsBuyingTypes").RESERVED
              ? o(
                  "AdsCFReachFrequencyUtils",
                ).deleteNonRFFieldsForCampaignRecord(f)
              : f
          );
        },
        __mergeObjectiveSpecificStaticDefaults: function (t, n) {
          return t;
        },
        _getTargetingDefaultNoPlacements: function (t, n) {
          var e = c();
          if (e)
            return o("AdsLoadStateUtils_LEGACY").isLoaded(e) ? e.targeting : {};
          var a = this._getURITargetingNoPlacements();
          if (a) return a;
          var i = t.business_country_code;
          return (
            r("adsTargetingGetIsEmbargoedCountry")(i) && (i = null),
            o(
              "adsTargetingGetDefaultTargetingSpec",
            ).adsTargetingGetDefaultTargetingSpec(
              t,
              i,
              this.pivots.objective || r("AdsAPIObjectives").NONE,
              {},
              n,
            )
          );
        },
        _getTargetingDefaults: function (t, n, o, a, i, l) {
          var e = r("AdsPlacementUtils").getAutomaticCampaignPlacement({
            account: n,
            objective: o,
            buyingType: t,
            capabilities: n.capabilities,
            promotedObjectType: a,
            promotedPageID: i,
          });
          return babelHelpers.extends(
            {},
            this._getTargetingDefaultNoPlacements(n, l),
            e,
          );
        },
        _getDefaultDailyBudget: function (t, n, a, i) {
          var e = this.pivots.objective;
          if (e == null) return 0;
          var l = o("AdsAPICampaignRecordUtils").getPromotedObjectType(e, t);
          return r("adsCampaignGetDefaultDailyBudget")(
            a,
            r("AdsCampaignBudgetPluginResolver").resolve({
              objective: e,
              promotedObjectType: l,
              destinationType: o(
                "AdsAPICampaignRecordUtils",
              ).getDestinationType(t),
            }),
            n,
            !0,
            i,
            !1,
            t.id,
          );
        },
        __mergeTargetingWithNewDefault: function (n, o, a) {
          var t = new e(o),
            i = new e(this._getTargetingDefaultNoPlacements(a)),
            l = s(i, n.targeting, t);
          return r("AdsCampaignRecordAccessors").targeting.set(l, n);
        },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsAdgroupFetchAfcPromotableObjectsSuccessDataActionFlux")
              .actionType,
          ]);
        },
        isAsyncDefaultingEnabled: function () {
          return !1;
        },
        calculateDependencies: function (t) {
          return {};
        },
        mergeDependenciesToCampaign: function (t, n) {
          return t;
        },
        _getSavedAudienceAndIDFromURI: function () {
          var e,
            t,
            n = c();
          return (
            n &&
              (o("AdsLoadStateUtils_LEGACY").isError(n) ||
                (t = o("URIInitDataUtil").getDefaultSavedAudience()),
              o("AdsLoadStateUtils_LEGACY").isLoaded(n) &&
                (e = { id: n.id, name: n.name })),
            { savedAudienceID: t, savedAudience: e }
          );
        },
        _getURITargetingNoPlacements: function () {
          var e = o("URIInitDataUtil").getDefaultTargeting();
          if (e) {
            var t = new Set(r("AdsPlacementTargetingFields"));
            e = r("filterObject")(e, function (e, n) {
              return !t.has(n);
            });
          }
          return e;
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
