__d(
  "AdsReachFrequencyUtils",
  [
    "cx",
    "fbt",
    "invariant",
    "$InternalEnum",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAppUtils",
    "AdsBuyingTypes",
    "AdsLearnMore.react",
    "AdsLoadStateUtils_LEGACY",
    "AdsPlannerConstants",
    "AdsPromotableAppStore",
    "AdsPromotablePageStore",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyContinentMap",
    "AdsReachFrequencyGKUtils",
    "AdsReachFrequencyGuidanceConstants",
    "AdsReasonBindings",
    "AdsRunStatusType",
    "AdsTargetingCountryUtils",
    "AdsUniqueMetricsHelpID",
    "Currency",
    "DateConsts",
    "DateTime",
    "GeoLink.react",
    "GeoPopover.react",
    "GeoTooltip.react",
    "NumberFormatConfig",
    "ReachFrequencyPredictionModes",
    "ServerTime",
    "ads-lib-formatters",
    "adsReachFrequencyStateGetMergedRFSpec",
    "getByPath",
    "immutable",
    "react",
    "unixTimestampFromDate",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d = e || (e = o("react")),
      m = o("ads-lib-formatters").createIntlNumberFormatter(0),
      p = "DUPLICATION",
      _ = o("DateConsts").SEC_PER_DAY * o("DateConsts").MS_PER_SEC,
      f = 1e3,
      g = 1e3,
      h = 5e7,
      y = 1e6,
      C = o("DateConsts").SEC_PER_HOUR + o("DateConsts").SEC_PER_MIN,
      b = C * o("DateConsts").MS_PER_SEC,
      v = u._(/*BTDS*/ "", [
        u._implicitParam(
          "=m0",
          d.jsx(r("GeoLink.react"), {
            href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
            target: "_blank",
            children: u._(/*BTDS*/ ""),
          }),
        ),
      ]),
      S = u._(/*BTDS*/ ""),
      R = u._(/*BTDS*/ ""),
      L = u._(/*BTDS*/ ""),
      E = u._(/*BTDS*/ ""),
      k = u._(/*BTDS*/ "", [
        u._param(
          "link to Meta pixel help center",
          d.jsx(r("AdsLearnMore.react"), { cmsID: "1000688343301256" }),
        ),
      ]),
      I = u._(/*BTDS*/ "", [
        u._param("people word containing url", v),
        u._param(
          "link to Meta help center",
          d.jsx(r("AdsLearnMore.react"), { cmsID: "1000688343301256" }),
        ),
      ]);
    function T(e) {
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.BUDGET)
        return r("ReachFrequencyPredictionModes").BUDGET.value;
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.REACH)
        return r("ReachFrequencyPredictionModes").REACH.value;
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.PREDEFINED)
        return r("ReachFrequencyPredictionModes").PREDEFINED.value;
      c(0, 3289);
    }
    function D(e) {
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.BUDGET)
        return r("ReachFrequencyPredictionModes").BUDGET.name;
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.REACH)
        return r("ReachFrequencyPredictionModes").REACH.name;
      if (e === o("AdsReachFrequencyConstants").ObjectiveTypes.PREDEFINED)
        return r("ReachFrequencyPredictionModes").PREDEFINED.name;
      c(0, 3289);
    }
    function x() {
      return d.jsxs("div", {
        className: "_2zi5",
        children: [
          d.jsx("div", { className: "_2zi6", children: u._(/*BTDS*/ "") }),
          d.jsx("div", { className: "_2zi7", children: u._(/*BTDS*/ "") }),
        ],
      });
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $(e) {
      var t = e.campaignEffectiveStatus,
        n = e.isNewCampaign,
        a = e.originalEndDate,
        i = e.originalStartDate,
        l = o("ServerTime").getMillis(),
        s =
          i != null
            ? r("unixTimestampFromDate")(i) * o("DateConsts").MS_PER_SEC < l
            : !1,
        u =
          a != null
            ? r("unixTimestampFromDate")(a) * o("DateConsts").MS_PER_SEC > l
            : !1,
        c = s && u && !n,
        d = !(n || c || !s) || t === r("AdsRunStatusType").ARCHIVED;
      return { isMidCampaignEdit: c, immutableCampaign: d };
    }
    function P(e, t) {
      var n = null;
      if (e) {
        for (var o = 0; o < t.length; o++)
          if (t[o].id === e) {
            n = o;
            break;
          }
      }
      return n !== null
        ? {
            name: t[n].global_brand_page_name,
            id: t[n].id,
            photo: r("getByPath")(t[n], ["picture", "data", "url"]),
          }
        : null;
    }
    function N(e, t, n) {
      var r = n.max_days_to_finish;
      return e <= r[t];
    }
    function M(e, t) {
      if (!t || t.length === 0) return p;
      var n = r("immutable").Set(e),
        o = t;
      if (
        t
          .toString()
          .indexOf(r("AdsPlannerConstants").DUPLICATED_NAME_SEPARATOR) > 0
      ) {
        for (
          var a = t.toString().length - 1;
          a > 0 &&
          t.toString()[a - 1] !==
            r("AdsPlannerConstants").DUPLICATED_NAME_SEPARATOR;
        )
          a--;
        var i = t.toString().slice(a, t.toString().length);
        !isNaN(Number(i)) &&
          parseInt(i, 10) > 1 &&
          (o = t.toString().slice(0, a - 1));
      }
      for (var l = o, s = 2; n.has(l); )
        ((l =
          "" +
          o.toString() +
          r("AdsPlannerConstants").DUPLICATED_NAME_SEPARATOR +
          s.toString()),
          s++);
      return l;
    }
    function w(e) {
      if (e.length >= 255) return !1;
      var t = /\S/,
        n = /[|\"^~><\\]/;
      return !n.test(e) && t.test(e);
    }
    function A(e, t) {
      var n = o("Currency").getSymbol(e),
        r = o("Currency").getOffset(e) || 100;
      return n + O(t / r, 2);
    }
    function F(e, t, n, a) {
      if (
        (n === void 0 && (n = 1),
        a === void 0 && (a = !0),
        t === 0 || (Math.abs(e) > Math.abs(t) && a))
      )
        return "-";
      var i = o("ads-lib-formatters").formatNumber(
        (e / t) * 100,
        n,
        r("NumberFormatConfig").numberDelimiter,
        r("NumberFormatConfig").decimalSeparator,
      );
      return parseInt(i, 10) === 0 ? "< 1%" : i + "%";
    }
    function O(e, t) {
      return e >= 1e9
        ? ((e /= 1e9), Number(e).toFixed(t != null ? t : 1) + "B")
        : e >= 1e6
          ? ((e /= 1e6), Number(e).toFixed(t != null ? t : 2) + "M")
          : e >= 1e3
            ? ((e /= 1e3), Number(e).toFixed(t != null ? t : 0) + "K")
            : m(e);
    }
    function B(e) {
      return e.buying_type === r("AdsBuyingTypes").RESERVED;
    }
    function W(e, t) {
      return t.toLowerCase().indexOf(e.toLowerCase()) !== -1;
    }
    function q(e) {
      return e >= h ? Math.ceil(e / y) * y : e >= f ? Math.ceil(e / g) * g : e;
    }
    function U(e) {
      return e.getHours() === 0 && e.getMinutes() === 0;
    }
    function V(e, t) {
      var n = e.startOfDay(),
        r = U(t) ? t : t.addDays(1).startOfDay();
      return Math.floor(
        (n.secondsUntil(r) * o("DateConsts").MS_PER_SEC + b) / _,
      );
    }
    function H(e, t) {
      return e.getEquivalentInUTC().format(t);
    }
    function G(e, t, n) {
      if (!t) return null;
      var a = r("AdsAppUtils").isAppObjective(n)
          ? r("AdsPromotableAppStore")
          : r("AdsPromotablePageStore"),
        i = a.getFor(e, t);
      return o("AdsLoadStateUtils_LEGACY").isLoaded(i) ? i.name : null;
    }
    function z(e) {
      return o("AdsReachFrequencyConstants").INSTAGRAM_SUPPORTED_OBJECTIVES.has(
        e,
      );
    }
    function j(e) {
      return !r("AdsAppUtils").isAppObjective(e) && z(e);
    }
    function K(e) {
      return !e || e.length === 0
        ? !0
        : !(
            e.length !== 1 ||
            e[0].start_minute !== 0 ||
            e[0].end_minute !== 1440 ||
            e[0].days.length !== 7
          );
    }
    var Q = n("$InternalEnum").Mirrored([
      "CAMPAIGN_ENDED",
      "ACTIVE_ONE_DAY_CAMPAIGN",
    ]);
    function X(e, t, n, o) {
      var a = { disabledReason: null, disabledCause: null, isEditDisabled: !1 };
      if (n) {
        var i = t == null ? void 0 : t.timezone_id;
        if (!i) return a;
        var l = new (r("DateTime"))(e.campaign_time_start, i),
          s = new (r("DateTime"))(e.campaign_time_stop, i),
          u = V(l, s);
        if (u <= 1)
          return {
            disabledReason: S,
            disabledCause: Q.ACTIVE_ONE_DAY_CAMPAIGN,
            isEditDisabled: !0,
          };
      }
      return o
        ? {
            disabledReason: R,
            disabledCause: Q.CAMPAIGN_ENDED,
            isEditDisabled: !0,
          }
        : a;
    }
    function Y(e, t) {
      var n = r("DateTime").now(Number(t)).getUnixTimestampSeconds();
      return (
        e.getUnixTimestampSeconds() - n <=
        o("AdsReachFrequencyConstants").MIN_HOURS_BEFORE_CAMPAIGN_END *
          o("DateConsts").SEC_PER_HOUR
      );
    }
    function J(e, t) {
      var n = o("adsReachFrequencyStateGetMergedRFSpec").getMergedRFSpec(
          o("AdsTargetingCountryUtils").getUniqueCountriesSorted(e),
          t,
        ),
        r = n.minReachLimits;
      return r;
    }
    function Z(e) {
      var t = r("AdsReachFrequencyContinentMap").country_regions;
      return !(
        new Set(
          e.map(function (e) {
            return t[e];
          }),
        ).size > 1
      );
    }
    function ee(e) {
      return (
        e === r("AdsAPIObjectives").OUTCOME_AWARENESS ||
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
      );
    }
    function te(e, t) {
      var n = !0;
      return (
        t &&
          (n = e.isBefore(
            t.subtractDays(
              o("AdsReachFrequencyConstants")
                .MAX_DAYS_BETWEEN_UNPAUSE_AND_CAMPAIGN_END,
            ),
          )),
        e.isAfter(r("DateTime").now(e.timezoneID)) && n
      );
    }
    function ne(e) {
      return e.some(function (e) {
        return (
          e.formatType === "stories_carousel" ||
          e.formatType === "canvas" ||
          e.formatType === "spherical_image"
        );
      });
    }
    function re(e) {
      switch (e) {
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return [r("AdsAPIOptimizationGoals").POST_ENGAGEMENT];
        default:
          return [];
      }
    }
    function oe(e) {
      switch (e) {
        case r("AdsAPIOptimizationGoals").IMPRESSIONS:
          return d.jsx(r("GeoPopover.react"), {
            content: k,
            heading: "",
            isSticky: !1,
            position: "right",
          });
        case r("AdsAPIOptimizationGoals").POST_ENGAGEMENT:
          return d.jsx(r("GeoTooltip.react"), {
            align: "start",
            content: I,
            heading: "",
            position: "below",
          });
        default:
          return null;
      }
    }
    function ae(e) {
      return o("AdsReachFrequencyGKUtils").isAccountEligibleFor6sVVReservation()
        ? [].concat(e, [r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS])
        : e;
    }
    function ie(e) {
      switch (e) {
        case r("AdsAPIObjectives").OUTCOME_AWARENESS:
          return ae(
            o("AdsReachFrequencyConstants")
              .AVAILABLE_OPTIMIZATION_GOAL_FOR_OUTCOME_AWARENESS_SIMPLIFIED,
          );
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return ae(
            o(
              "AdsReachFrequencyGKUtils",
            ).isAccountEligibleForPostEngagementEnhancements2025()
              ? o("AdsReachFrequencyConstants")
                  .AVAILABLE_OPTIMIZATION_GOAL_FOR_OUTCOME_ENGAGEMENT
              : o("AdsReachFrequencyConstants")
                  .AVAILABLE_OPTIMIZATION_GOAL_FOR_OUTCOME_ENGAGEMENT_PE_DEPRECATION,
          );
        default:
          return [];
      }
    }
    function le() {
      return u._(/*BTDS*/ "", [
        u._param("line-break", d.jsx("br", {})),
        u._param(
          "about-thruplay",
          d.jsx(r("AdsLearnMore.react"), {
            cmsID: o("AdsReachFrequencyGuidanceConstants").HELP_ID_RF_THRUPLAY,
            label: L,
          }),
        ),
      ]);
    }
    ((le.displayName = le.name + " [from " + i.id + "]"),
      (l.DEFAULT_DUPLICATION_NAME = p),
      (l.OPTIMIZATION_DELIVERY_EDITOR_CARD_CAMPAIGN_ENDED_TOOLTIP_MESSAGE = E),
      (l.getPredictionMode = T),
      (l.getPredictionModeName = D),
      (l.getMidFlightEditLowPerformanceMessage = x),
      (l.getIsMidCampaignEditAndImmutableCampaign = $),
      (l.findPageByID = P),
      (l.isValidDaysToFinish = N),
      (l.getValidNameForDuplication = M),
      (l.isValidNielsenName = w),
      (l.abbreviateCurrency = A),
      (l.formatPercentage = F),
      (l.abbrevLargeNumber = O),
      (l.isReachAndFrequencyCampaign = B),
      (l.isSubstring = W),
      (l.roundBigNumber = q),
      (l.isMidnight = U),
      (l.getPassedDays = V),
      (l.getFormattedDate = H),
      (l.getDestinationName = G),
      (l.isInstagramSupportedObjective = z),
      (l.hasInstagram = j),
      (l.isDefaultSchedule = K),
      (l.EditDisabledCause = Q),
      (l.getEditingDisabled = X),
      (l.isCampaignCloseToEnd = Y),
      (l.getMinimumReach = J),
      (l.hasSingleRegion = Z),
      (l.isODAXObjective = ee),
      (l.isValidPauseEnd = te),
      (l.isMobilePlatformOnlyForAdFormats = ne),
      (l.getIneligibleOptimizationGoals = re),
      (l.getOptimizationGoalSelectorTooltipContent = oe),
      (l.getAvailableOptimizationGoal = ie),
      (l.getDaysBetween = o("AdsReasonBindings").getDaysBetween),
      (l.getOptimizationGoalSelectorDisabledMessage = le));
  },
  226,
);
