__d(
  "adsReachFrequencyStateGetPredictionAPISpec",
  [
    "AdsAPIDevicePlatform",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignDraftFragmentStore",
    "AdsPlannerPlanTypeUtils",
    "AdsReachFrequencyEnvironment",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyOptimizationUtils",
    "AdsReachFrequencyTiers",
    "AdsReelsTrendingAdsUtils",
    "adsReachFrequencyAdFormatsGetBackendAdFormatsForPrediction",
    "adsReachFrequencyIsReservedBuying",
    "adsReachFrequencyStateGetAdFormats",
    "adsReachFrequencyStateGetAdjustedEndDate",
    "adsReachFrequencyStateGetAdjustedStartDate",
    "adsReachFrequencyStateGetAuctionEntryFrequencyStaticOptions",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetHasInstagramPlacement",
    "adsReachFrequencyStateGetMinimumReach",
    "adsReachFrequencyStateGetObjective",
    "adsReachFrequencyStateGetPublisherTier",
    "adsReachFrequencyStateGetResetPeriodInHours",
    "adsReachFrequencyStateGetRestrictedFormatsVector",
    "adsReachFrequencyStateGetTargetFrequencyResetPeriodInHours",
    "adsReachFrequencyStateIsConversionGoal",
    "getByPath",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
      "effective_audience_network_positions",
      "effective_device_platforms",
      "effective_facebook_positions",
      "effective_instagram_positions",
      "effective_messenger_positions",
      "effective_oculus_positions",
      "effective_publisher_platforms",
      "effective_threads_positions",
      "effective_whatsapp_positions",
    ];
    function s(e, t) {
      var n = e != null ? [].concat(e) : [];
      return (n.includes(t) || n.push(t), n);
    }
    function u(t) {
      var n = babelHelpers.extends({}, t);
      return (
        e.forEach(function (e) {
          delete n[e];
        }),
        delete n.page_types,
        n
      );
    }
    function c(e) {
      var t, n;
      return (
        ((t = e.publisher_platforms) == null
          ? void 0
          : t.includes("facebook")) === !0 &&
        ((n = e.facebook_positions) == null
          ? void 0
          : n.includes("facebook_reels")) === !0
      );
    }
    function d(e) {
      return e.instagram_positions != null
        ? !e.instagram_positions.includes("reels")
        : e.publisher_platforms != null &&
            !e.publisher_platforms.includes("instagram");
    }
    function m(e) {
      var t,
        n = c(e),
        o = !d(e),
        a = o
          ? s(e.publisher_platforms, "instagram")
          : ((t = e.publisher_platforms) != null ? t : []).filter(function (e) {
              return e !== "instagram";
            }),
        i = n
          ? s(a, "facebook")
          : a.filter(function (e) {
              return e !== "facebook";
            }),
        l = babelHelpers.extends({}, u(e), {
          device_platforms: s(
            e.device_platforms,
            r("AdsAPIDevicePlatform").MOBILE,
          ),
          publisher_platforms: i,
        });
      return (
        o
          ? (l.instagram_positions = s(e.instagram_positions, "reels"))
          : delete l.instagram_positions,
        n
          ? (l.facebook_positions = s(e.facebook_positions, "facebook_reels"))
          : delete l.facebook_positions,
        l
      );
    }
    function p(e) {
      var t = r("nullthrows")(e.targetingSpec);
      return o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromFlowState(e)
        ? m(t)
        : babelHelpers.extends({}, t);
    }
    function _(e) {
      var t = [];
      return (
        e.destinationID != null && t.push(e.destinationID),
        e.instagramDestinationID != null &&
          r("adsReachFrequencyStateGetHasInstagramPlacement")(e) &&
          t.push(e.instagramDestinationID),
        t
      );
    }
    function f(e) {
      var t = [],
        n = !1;
      if (
        r("AdsReachFrequencyEnvironment").isAdsInterfaces() ||
        (r("AdsReachFrequencyEnvironment").isPlanner() &&
          o("AdsPlannerPlanTypeUtils").getDoesPlanSupportContentPackaging(
            e.planType,
          ))
      ) {
        var a = r("adsReachFrequencyStateGetPublisherTier")(e);
        a && ((t = [a]), (n = r("adsReachFrequencyIsReservedBuying")(a)));
      }
      return { instream_packages: t, is_reserved_buying: n };
    }
    function g(e, t) {
      return {
        prediction_mode: "REACH",
        reach:
          e.isMidCampaignEdit === !0
            ? t
            : r("adsReachFrequencyStateGetMinimumReach")(e),
      };
    }
    function h(e, t, n) {
      var a = r("adsReachFrequencyStateGetAdjustedStartDate")(t),
        i = r("adsReachFrequencyStateGetAdjustedEndDate")(t),
        l = t.campaignSchedule,
        s = _(t),
        u = o("AdsReachFrequencyMetricUtils").toInt(
          parseInt(String(t.reachValue), 10) || 1e9,
        ),
        c = g(t, u),
        d = f(t),
        m = d.instream_packages,
        h = d.is_reserved_buying,
        y = r("adsReachFrequencyStateGetObjective")(t),
        C = p(t),
        b = babelHelpers.extends({}, c, {
          budget: o("AdsReachFrequencyMetricUtils").toInt(
            parseInt(String(t.budgetValue), 10) || 1e8,
          ),
          buying_type: t.buyingType,
          currency: r("getByPath")(t, ["accountInfo", "currency"]),
          day_parting_schedule: l,
          destination_ids: s,
          frequency_cap: t.frequencyCap,
          grp_buying: t.planType
            ? o("AdsPlannerPlanTypeUtils").getIsPlanTypeBasedOnTRP(t.planType)
            : !1,
          holdout_percentage:
            t.holdoutPercentage != null ? t.holdoutPercentage / 100 : 0,
          impression: null,
          interpolated_reach: t.reachValue,
          interval_frequency_cap: null,
          interval_frequency_cap_reset_period: r(
            "adsReachFrequencyStateGetResetPeriodInHours",
          )(t),
          is_higher_average_frequency: !!t.isHigherAverageFrequency,
          is_reserved_buying: h,
          is_reach_and_frequency_io_buying:
            o("AdsPlannerPlanTypeUtils").getIsReachAndFrequencyIOInstream(
              t.planType,
            ) ||
            o("AdsPlannerPlanTypeUtils").getIsReachAndFrequencyIOGeneral(
              t.planType,
            ),
          instream_packages: m,
          objective: y,
          optimization_goal: t.optimizationGoal,
          object_store_url: t.link,
          reuse_estimate_id: t.originalPredictionID,
          source: n,
          start_time: r("nullthrows")(a).getTime() / 1e3,
          stop_time: r("nullthrows")(i).getTime() / 1e3,
          story_event_type: r(
            "adsReachFrequencyStateGetRestrictedFormatsVector",
          )(t),
          target_spec: C,
          timezone: r("getByPath")(t, ["accountInfo", "timezone_id"]),
        });
      (o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromFlowState(t) &&
        (b.trending_topics_spec = t.trending_topics_spec),
        t.meta_moment_maker_spec != null &&
          (b.meta_moment_maker_spec = t.meta_moment_maker_spec));
      var v =
        t.optimizationGoal === r("AdsAPIOptimizationGoals").AD_RECALL_LIFT;
      if (
        (v && delete b.frequency_cap,
        t.accountID != null &&
          t.accountID !== "" &&
          (b.account_id = t.accountID),
        r("gkx")("21364"))
      ) {
        var S;
        ((b.tier =
          (S = t.tier) != null ? S : r("AdsReachFrequencyTiers").PRODUCTION),
          t.developerPredictionBackend != null &&
            (b.developer_prediction_backend = t.developerPredictionBackend));
      }
      (r("AdsReachFrequencyEnvironment").isAdsInterfaces() &&
        (b.ad_formats = r(
          "adsReachFrequencyAdFormatsGetBackendAdFormatsForPrediction",
        )(r("adsReachFrequencyStateGetAdFormats")(t))),
        v ||
          ((b.is_balanced_frequency = t.isBalancedFrequency),
          (b.target_frequency = t.targetFrequency),
          (b.target_frequency_reset_period = r(
            "adsReachFrequencyStateGetTargetFrequencyResetPeriodInHours",
          )(t))),
        t.campaignGroupID != null &&
          parseInt(t.campaignGroupID, 10) > 0 &&
          (b.campaign_group_id = t.campaignGroupID),
        y === r("AdsAPIObjectives").VIDEO_VIEWS &&
          ((b.is_conversion_goal = r("adsReachFrequencyStateIsConversionGoal")(
            t,
          )),
          (b.video_view_length_constraint = o(
            "AdsReachFrequencyOptimizationUtils",
          ).getOptimizationFromEvent(r("adsReachFrequencyStateGetEvent")(t)))));
      var R = r("AdsCampaignDraftFragmentStore").isNew(e);
      if (
        ((t.isMidCampaignEdit === !0 || (h && !R)) &&
          (b.existing_campaign_id = e),
        t.auctionEntryOptionIndex !== void 0 &&
          (b.auction_entry_option_index = t.auctionEntryOptionIndex),
        r("AdsReachFrequencyEnvironment").isPlanner())
      ) {
        var L = r(
          "adsReachFrequencyStateGetAuctionEntryFrequencyStaticOptions",
        )(t);
        b.auction_entry_option_index = L.length;
      }
      return (t.dealID != null && (b.deal_id = t.dealID), b);
    }
    l.default = h;
  },
  98,
);
