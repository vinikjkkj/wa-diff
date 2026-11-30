__d(
  "AdsReachFrequencyHelper",
  [
    "fbt",
    "AdsAPICampaignRecord",
    "AdsCampaignPlacementMutators",
    "AdsEditingCampaignDataReducerUtils",
    "AdsGraphAPI",
    "AdsInstagramUserIdMigrationUtils",
    "AdsPlannerCurrencyConverter",
    "AdsPlannerPlanTypeUtils",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyCreationConstants",
    "AdsReachFrequencyCreativeFormatUtils",
    "AdsReachFrequencyEnvironment",
    "AdsReachFrequencyFrequencyConstants",
    "AdsReachFrequencyLiftStudyScheduleUtils",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyOptimizationGoalHelper",
    "AdsReachFrequencyPlacementUtils",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "AdsReelsTrendingAdsUtils",
    "AdsRegulatedCategory",
    "AdsTargetingCountryUtils",
    "DateConsts",
    "DateTime",
    "LoadObject",
    "ReachFrequencyBalancedFrequencySitevarConfig.experimental",
    "adsCommonTargetingGetDefaultCountry",
    "adsGetUEditorCampaignReducerPlugins",
    "adsReachFrequencyAdFormatsGetAdFormatsFromPrediction",
    "adsReachFrequencyAdFormatsGetDefaultAdFormats",
    "adsReachFrequencyStateGetInterpolatedReach",
    "adsReachFrequencyStateGetStaticOptionsFromCampaignLength",
    "adsReservationAdFrictionExperimentsGKUtils",
    "cr:7051",
    "getByPath",
    "getReservationAdAccountExclusionsIfGkEnabled",
    "gkx",
    "immutable",
    "isEmpty",
    "isValidTargetingSpec",
    "nullthrows",
    "promiseDone",
    "setByPath",
    "whitelistObjectKeys",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = ["US"],
      c = [
        o("AdsReachFrequencyConstants").ReachFrequencyFlowSteps.REACH_FREQUENCY,
        o("AdsReachFrequencyConstants").ReachFrequencyFlowSteps.RESERVATION,
      ],
      d = s._(/*BTDS*/ ""),
      m = { key: "1728", name: "Delhi", country: "IN" },
      p = 3;
    function _(e, t) {
      if (!r("gkx")("9636")) return {};
      var n = o(
          "AdsInstagramUserIdMigrationUtils",
        ).convertIGIDV2FromStrongTypeToString(e),
        a = null;
      n != null &&
        (a = o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(String(n)));
      var i = null;
      return (
        a != null && (i = { instagramDestinationID: t, instagramUserID: a }),
        { instagramDestinationV2: i }
      );
    }
    var f = {
      hasUnlimitedHeight: function (t) {
        var e = o("AdsReachFrequencyConstants").ReachFrequencyFlowSteps.cast(t);
        return e != null && c.includes(e);
      },
      getDefaultTargetingSpec: function (t, n) {
        var e = o(
            "AdsPlannerPlanTypeUtils",
          ).getShouldUseRestrictedNielsenTargeting(n)
            ? u
            : [r("adsCommonTargetingGetDefaultCountry")(t)],
          a = {
            age_max: o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MAX,
            age_min: o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MIN,
            genders: [],
            geo_locations: {
              cities: [],
              countries: e,
              regions: [],
              zips: [],
              location_types: ["home", "recent"],
            },
          },
          i = r("getByPath")(t, ["rf_spec", "countries"]),
          l = o("AdsTargetingCountryUtils").getUniqueCountriesSorted(
            a.geo_locations || {},
          );
        return (
          i &&
            l &&
            !i.includes(l[0]) &&
            r("setByPath")(a, ["geo_locations", "countries"], [i[0]]),
          r("getByPath")(a, ["geo_locations", "countries"], []).includes(
            "IN",
          ) &&
            (r("setByPath")(a, ["geo_locations", "regions"], [m]),
            r("setByPath")(a, ["geo_locations", "countries"], [])),
          a
        );
      },
      filterTargetingSpec: function (t) {
        var e = {};
        return (
          Object.keys(t).forEach(function (n) {
            o("AdsReachFrequencyConstants")
              .PLACEMENT_PROPERTIES()
              .includes(n) || (e[n] = t[n]);
          }),
          e
        );
      },
      filterPlacementSpec: function (t) {
        return r("whitelistObjectKeys")(
          t,
          o("AdsReachFrequencyConstants").PLACEMENT_PROPERTIES(),
        );
      },
      processPlacementAction: function (t, o) {
        var e,
          a = (t.ids || t.campaignIDs)[0],
          l = r("immutable").Map(
            ((e = {}),
            (e[a] = r("LoadObject").withValue(
              new (r("AdsAPICampaignRecord"))({
                targeting: babelHelpers.extends({}, o),
              }),
              { creatorModuleID: i.id },
            )),
            e),
          );
        ((l = r("AdsCampaignPlacementMutators").reduce(function (e, n) {
          return n.reduce(e, { action: t });
        }, l)),
          n("AdsEditingCampaignDataReducerUtils"));
        var s = r("adsGetUEditorCampaignReducerPlugins")();
        return (
          (l = s.reduce(function (e, r) {
            var o = r.reduce.editingReducer(e, t);
            return (
              o !== e &&
                (n("cr:7051") == null ||
                  n("cr:7051").logFirstAction(
                    i.id,
                    t.actionType,
                    r.reduce.name,
                  )),
              o
            );
          }, l)),
          f.filterPlacementSpec(
            r("nullthrows")(l.get(a)).getValueEnforcing().toJS().targeting,
          )
        );
      },
      getStateInitial: function (t, n, a, i, l, s) {
        l === void 0 && (l = !1);
        var e = o("AdsReachFrequencyCreationConstants").INITIAL_STATE,
          u = f.getDefaultTargetingSpec(t, a),
          c = r(
            "AdsReachFrequencyOptimizationGoalHelper",
          ).getDefaultOptimizationGoal(n),
          d = o("AdsReachFrequencyPlacementUtils").getDefaultPlacement(
            n,
            c,
            t.capabilities,
            o("AdsReachFrequencyOptimization").OPTIMIZATION_DEFAULT_EVENT,
            l,
            r("getReservationAdAccountExclusionsIfGkEnabled")(),
          ),
          m = d.partialEligibilityInfo,
          _ = d.placement,
          g = babelHelpers.extends({}, u || {}, _ || {}),
          h = o("AdsReachFrequencyCreativeFormatUtils").getDefaultVector(
            n,
            a,
            c,
          ),
          y = 2,
          C = o("DateConsts").DAYS_PER_WEEK,
          b = r(
            "ReachFrequencyBalancedFrequencySitevarConfig.experimental",
          ).MINIMUM_TARGET_FREQUENCY,
          v = f.getNextMidnight(t.timezone_id),
          S = v.addMonths(y).addMinutes(-1);
        if (
          ((l ||
            o(
              "adsReservationAdFrictionExperimentsGKUtils",
            ).isAccountEligibleForOneWeekCampaignLength()) &&
            (S = v.addDays(C).addMinutes(-1)),
          !l && s != null && s.length > 0)
        ) {
          var R = o(
              "AdsReachFrequencyLiftStudyScheduleUtils",
            ).getDatesFromLiftStudySchedules(s, S, v, t.timezone_id),
            L = R.overrideEndDate,
            E = R.overrideStartDate;
          ((v = E), (S = L));
        }
        var k =
            a != null &&
            o("AdsPlannerPlanTypeUtils").getIsPlanClassifiedUnderInstream(a)
              ? o("AdsReachFrequencyFrequencyConstants")
                  .DEFAULT_INSTREAM_RESERVE_FREQUENCY_OPTION_INDEX
              : o("AdsReachFrequencyFrequencyConstants")
                  .DEFAULT_FREQUENCY_OPTION_INDEX,
          I = r("adsReachFrequencyStateGetStaticOptionsFromCampaignLength")(
            C,
            !1,
            !1,
          )[k],
          T = I.frequency,
          D = I.interval,
          x = null,
          $ = babelHelpers.extends({}, e, {
            auctionEntryOptionIndex: k,
            endDate: S,
            event: o("AdsReachFrequencyOptimization")
              .OPTIMIZATION_DEFAULT_EVENT,
            frequencyCap: l ? p : T,
            intervalFrequencyCapResetPeriod: D,
            optimizationGoal: c,
            placement: _,
            publisherTier: x,
            startDate: v,
            storyEventType: h,
            targeting: u,
            isBalancedFrequency: !l,
            targetFrequency: b,
            targetFrequencyResetPeriod: C,
            targetingMetaInfo: g.geo_locations,
            targetingSpec: g,
          });
        if (t && r("AdsReachFrequencyEnvironment").isAdsInterfaces()) {
          var P = babelHelpers.extends({}, $, {
            adFormats: r("adsReachFrequencyAdFormatsGetDefaultAdFormats")(n, l),
          });
          return { initialState: P, partialEligibilityInfo: m };
        }
        return { initialState: $, partialEligibilityInfo: m };
      },
      getStateFromPrediction: function (t, n, a, i, l) {
        var e = f.getStateInitial(
            n,
            t.objective_name,
            null,
            r("AdsRegulatedCategory").NONE,
            o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromPrediction(
              t,
            ),
          ),
          s = e.initialState,
          u = s,
          c = t.parsed_target_spec || {},
          m = r("DateTime").fromLegacyArgs(
            t.campaign_time_start * o("DateConsts").MS_PER_SEC,
            t.timezone_id,
          ),
          p = r("DateTime").fromLegacyArgs(
            t.campaign_time_stop * o("DateConsts").MS_PER_SEC,
            t.timezone_id,
          ),
          g = t.frequency_cap,
          h = null;
        t.interval_frequency_cap && (g = t.interval_frequency_cap);
        var y =
          t.interval_frequency_cap_reset_period / o("DateConsts").HOUR_PER_DAY;
        y
          ? (h = y)
          : (h = o("AdsReachFrequencyUtils").getDaysBetween(
              m.toDate(),
              p.toDate(),
            ));
        var C = null;
        t.target_frequency_reset_period &&
          (C = t.target_frequency_reset_period / o("DateConsts").HOUR_PER_DAY);
        var b =
            t.auction_entry_option_index != null
              ? t.auction_entry_option_index
              : -1,
          v = t.buying_type;
        i || (u = babelHelpers.extends({}, u, { prediction: t }));
        var S = r("adsReachFrequencyStateGetInterpolatedReach")(t);
        t.ad_formats != null &&
          (u.adFormats = r(
            "adsReachFrequencyAdFormatsGetAdFormatsFromPrediction",
          )(t.ad_formats));
        var R = l ? t.odax_objective_name : t.objective_name,
          L = l ? t.optimization_goal_name : null;
        if (
          (o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromPrediction(
            t,
          ) && (u.trending_topics_spec = t.trending_topics_spec),
          t.meta_moment_maker_spec != null &&
            (u.meta_moment_maker_spec = t.meta_moment_maker_spec),
          (u = babelHelpers.extends({}, u, {
            auctionEntryOptionIndex: b,
            buyingType: v,
            startDate: m,
            endDate: p,
            event: f.getBuyingEventType(
              t.is_conversion_goal !== 0,
              t.video_view_length_constraint,
            ),
            frequencyCap: g,
            frequencyDistribution: t.frequencyDistribution,
            holdoutPercentage: t.holdout_percentage || 0,
            impression: t.external_impression,
            intervalFrequencyCapResetPeriod: h,
            isBalancedFrequency: t.is_balanced_frequency,
            isBonusMedia: t.is_bonus_media,
            isDayPartingEditMode: !1,
            isHigherAverageFrequency: t.is_higher_average_frequency,
            placement: f.filterPlacementSpec(c),
            planType: t.plan_type,
            previous_prediction: t,
            targetFrequency: t.target_frequency,
            targetFrequencyResetPeriod: C,
            targeting: f.filterTargetingSpec(c),
            originalPredictionID: t.id + "",
            originalReservationID: t.id + "",
            destinationID: t.destination_id ? t.destination_id + "" : null,
            instagramDestinationID: t.instagram_destination_id
              ? t.instagram_destination_id + ""
              : null,
            budgetValue: t.external_budget,
            link: "",
            objective: R,
            objectiveType: o("AdsReachFrequencyConstants").ObjectiveTypes
              .BUDGET,
            name: t.name || "",
            reachValue: S,
            storyEventType: t.story_event_type,
            targetingMetaInfo: c.geo_locations,
            targetingSpec: c,
            trpAudienceSize: t.grp_audience_size,
            reservationStatus: t.reservation_status,
            audienceSizeLowerBound: t.audience_size_lower_bound,
            audienceSizeUpperBound: t.audience_size_upper_bound,
          })),
          (u = babelHelpers.extends(
            {},
            u,
            _(t.instagram_destination_id_v2, u.instagramDestinationID),
          )),
          a === "planner" && !u.name && (u.name = d.toString()),
          L && (u = babelHelpers.extends({}, u, { optimizationGoal: L })),
          t.day_parting_schedule &&
            (u.campaignSchedule = t.day_parting_schedule),
          t.instream_packages &&
            t.instream_packages.length > 0 &&
            (u.publisherTier = t.instream_packages[0]),
          t.curve_budget_reach)
        ) {
          var E = n.rf_spec,
            k =
              (E != null &&
                o("AdsReachFrequencyUtils").getMinimumReach(
                  c.geo_locations,
                  E,
                )) ||
              0;
          u = babelHelpers.extends(
            {},
            u,
            f.getStateCurveParams(
              t.curve_budget_reach,
              !!t.is_conversion_goal,
              k,
              t.target_audience_size,
            ),
          );
        }
        return u;
      },
      getBuyingEventType: function (t, n) {
        if (t) {
          if (n === r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S)
            return r("AdsReachFrequencyOptimizationEvents")
              .VIDEO_VIEW_2_SECONDS;
          if (
            n === r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S
          )
            return r("AdsReachFrequencyOptimizationEvents")
              .VIDEO_VIEW_15_SECONDS;
        }
        return n ===
          r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_10S
          ? r("AdsReachFrequencyOptimizationEvents").IMPRESSION_10_SECONDS
          : n === r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S
            ? r("AdsReachFrequencyOptimizationEvents").IMPRESSION_15_SECONDS
            : o("AdsReachFrequencyOptimization").OPTIMIZATION_DEFAULT_EVENT;
      },
      getStateCurveParams: function (t, n, r, o) {
        typeof t == "string" && (t = JSON.parse(t));
        var e = f.getProcessedCurveFromPrediction_DEPRECATED(t);
        return {
          rawCurve: f.getNormalizedCurve(t, n),
          budgetReachCurve: e,
          maximumCurvePoint: f.getInterpolatedCurvePoint(e, o, function (e) {
            return e.reach;
          }),
          minimumCurvePoint: f.getInterpolatedCurvePoint(e, r, function (e) {
            return e.reach;
          }),
        };
      },
      getCurveInCurrency: function (t, n, o) {
        return t.map(function (e) {
          return babelHelpers.extends({}, e, {
            budget: r("AdsPlannerCurrencyConverter").getInCurrency(
              e.budget || 0,
              n,
              o,
            ),
          });
        });
      },
      createTargetingSentencesFetcher: function (t) {
        var e = function (n, a) {
          if (!r("isValidTargetingSpec")(n)) {
            a({ next: null, params: n, targetingsentencelines: [] });
            return;
          }
          r("promiseDone")(
            o("AdsGraphAPI")
              .get(i.id)
              .adaccount(t)
              .edge("targetingsentencelines")
              .get({ discard_placements: !0, targeting_spec: n }),
            function (e) {
              a(e);
            },
          );
        };
        return e;
      },
      getNormalizedCurve: function (t, n) {
        if (n) {
          var e = t.raw_reach || [];
          return (
            e.length === 0 && (e = t.reach),
            {
              reach: e,
              budget: t.budget || [],
              impression: t.raw_impression || [],
              conversion: t.impression || [],
              conversion_reach: t.reach || [],
            }
          );
        } else
          return {
            reach: t.reach || [],
            budget: t.budget || [],
            impression: t.impression || [],
            conversion: [],
            conversion_reach: [],
          };
      },
      getNearestPoint: function (t, n, r) {
        var e = function (t, n) {
            return Math.abs(t - n);
          },
          o = t[0],
          a = e(r(o), n);
        return (
          t.forEach(function (t) {
            var i = e(r(t), n);
            i < a && ((a = i), (o = t));
          }),
          o
        );
      },
      getProcessedCurveFromPrediction: function (t) {
        for (var e = [], n = 0; n < t.reach.length; n++)
          e.push({
            reach: t.reach[n] || 0,
            budget: t.budget[n] || 0,
            impression: t.impression[n] || 0,
            conversion: t.conversion[n] || 0,
            conversionReach: t.conversion_reach[n] || 0,
          });
        return e;
      },
      getProcessedCurveFromPrediction_DEPRECATED: function (t) {
        for (var e = [], n = 0; n < t.num_points; n++) {
          var r = t.reach[n],
            o = t.budget[n],
            a = t.impression[n];
          e.push({ x: r, y: o, budget: o, impression: a, reach: r });
        }
        return e;
      },
      getInterpolatedCurvePoint: function (t, n, r) {
        if (n <= r(t[0])) return t[0];
        if (n >= r(t[t.length - 1])) return t[t.length - 1];
        for (
          var e = function (t, n, r) {
              var e = n - t;
              return t + e * r;
            },
            o = 1;
          o < t.length;
          o++
        ) {
          var a = t[o - 1],
            i = t[o];
          if ((r(a) <= n && r(i) >= n) || (r(i) <= n && r(a) >= n)) {
            var l = r(i) - r(a);
            if (l === 0) return a;
            var s = (n - r(a)) / l,
              u = { x: 0, y: 0, budget: 0, reach: 0, impression: 0 };
            for (var c in a) u[c] = e(a[c], i[c], s);
            return u;
          }
        }
        return t[0];
      },
      fetchErrorMessage: function (t, n) {
        t.sort(function (e, t) {
          return e.priority - t.priority;
        });
        var e = n ? t.slice(0, 1) : t;
        return e.map(function (e) {
          return e.message;
        });
      },
      getErrorsByCode: function (n, o, a) {
        if (
          (a === void 0 && (a = !1),
          (e || (e = r("isEmpty")))(o) || (e || (e = r("isEmpty")))(n))
        )
          return [];
        var t = n.filter(function (e) {
          return e.active && o.includes(e.id);
        });
        return f.fetchErrorMessage(t, a);
      },
      hasDateTimeChanged: function (t, n) {
        return !n || !t.isEqual(n);
      },
      hasObjectiveChanged: function (t, n) {
        return t !== n;
      },
      isErrorActive: function (t, n) {
        if (!t) return !1;
        var e = t.filter(function (e) {
          return e.active && e.id === n;
        });
        return e.length > 0;
      },
      getNextMidnight: function (t) {
        return r("DateTime").now(t).addDays(1).startOfDay();
      },
      getByID: function (t, n) {
        return t.find(function (e) {
          return e && e.id + "" == n + "";
        });
      },
      getIsVideoViews15SecondsOr2SecondsBuying: function (t) {
        var e =
            t.is_conversion_goal != null &&
            t.is_conversion_goal &&
            t.video_view_length_constraint ===
              r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S,
          n =
            t.is_conversion_goal != null &&
            t.is_conversion_goal &&
            t.video_view_length_constraint ===
              r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S;
        return e || n;
      },
      getConversionChoice: function (t, n, o) {
        var e = r("getByPath")(t, ["pixel_id"]),
          a = r("getByPath")(t, ["custom_event_type"]),
          i = a.getValue()
            ? r("getByPath")(o, [e.getValue() + "_" + a.getValue()])
            : r("getByPath")(n, [e.getValue()]);
        return i;
      },
      getImpressionsPerDaysMessage: function (t, n) {
        return s._(/*BTDS*/ "", [s._plural(t, "number"), s._plural(n, "days")]);
      },
      resetStartTimeToCurrent: function (t) {
        var e = t.campaign_time_stop - t.campaign_time_start,
          n = Date.now(),
          r = Date.now() + e * o("DateConsts").MS_PER_SEC;
        return (
          (t = babelHelpers.extends({}, t, {
            campaign_time_start: Math.floor(n / o("DateConsts").MS_PER_SEC),
            campaign_time_stop: Math.floor(r / o("DateConsts").MS_PER_SEC),
          })),
          t
        );
      },
      interpolate: function (t, n, r) {
        return t + (n - t) * r;
      },
      getClosestPoints: function (t, n, r, o) {
        for (
          var e = f.getProcessedCurveFromPrediction(t), a = 1;
          a < e.length;
          a++
        ) {
          var i = r(e[a - 1], o),
            l = r(e[a], o);
          if (i <= n && n <= l) return { left: e[a - 1], right: e[a] };
        }
        return null;
      },
      getConfidenceRangeValueFromInterpolation: function (t, n, r) {
        if (!t || !n || t.length === 0) return r;
        for (var e, o = 1; o < t.length; o++) {
          var a = t[o - 1],
            i = t[o];
          if (a <= r && r <= i) {
            e = { leftIndex: o - 1, rightIndex: o };
            break;
          }
        }
        if (!e) return r;
        var l = e,
          s = l.leftIndex,
          u = l.rightIndex,
          c = t[u] - t[s];
        if (c === 0) return r;
        var d = (r - t[s]) / c;
        return n[s] + (n[u] - n[s]) * d;
      },
      getSelectedCurvePoint: function (t, n) {
        if (t.reach.length === 0) return null;
        if (n < t.reach[0] || n > t.reach[t.reach.length - 1]) {
          var e = n < t.reach[0] ? 0 : t.reach.length - 1;
          return {
            reach: t.reach[e],
            budget: t.budget[e],
            impression: t.impression[e],
            conversion: t.conversion[e],
            conversionReach: t.conversion_reach[e],
          };
        }
        for (var r = 1; r < t.reach.length; r++) {
          var o = t.reach[r - 1],
            a = t.reach[r];
          if (o <= n && n <= a) {
            var i = a - o;
            if (i === 0)
              return {
                reach: n,
                budget: t.budget[r],
                impression: t.impression[r],
                conversion: t.conversion[r],
                conversionReach: t.conversion_reach[r],
              };
            var l = (n - o) / i;
            return {
              reach: n,
              budget: f.interpolate(t.budget[r - 1], t.budget[r], l),
              impression: f.interpolate(
                t.impression[r - 1],
                t.impression[r],
                l,
              ),
              conversion:
                t.conversion.length === 0
                  ? 0
                  : f.interpolate(t.conversion[r - 1], t.conversion[r], l),
              conversionReach:
                t.conversion_reach.length === 0
                  ? 0
                  : f.interpolate(
                      t.conversion_reach[r - 1],
                      t.conversion_reach[r],
                      l,
                    ),
            };
          }
        }
      },
    };
    i.exports = f;
  },
  162,
);
