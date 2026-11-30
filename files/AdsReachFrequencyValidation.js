__d(
  "AdsReachFrequencyValidation",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "$InternalEnum",
    "AdsAPICampaignPaths",
    "AdsAPIObjectives",
    "AdsAPITargetFields",
    "AdsError",
    "AdsInterfacesLogger",
    "AdsPlacementAPISpecReaderUtils",
    "AdsReachFrequencyConfig",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyLoggingConstants",
    "AdsReachFrequencyMessages",
    "AdsReachFrequencyUtils",
    "DateConsts",
    "DateTime",
    "FBLogger",
    "adsPlacementAPISpecReaderIsActiveFacebookPosition",
    "adsReservationAdFrictionExperimentsGKUtils",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "ALL",
      "NONE",
      "NO_PLACEMENT",
      "NOT_DISPLAY_ONLY",
      "RHC_AND_FEED",
      "RHC_AND_DESKTOP",
      "RHC_AND_MOBILE",
      "RHC_AND_IG",
    ]);
    function d(t) {
      switch (t) {
        case e.RHC_AND_DESKTOP:
          return c._(/*BTDS*/ "");
        case e.RHC_AND_MOBILE:
          return c._(/*BTDS*/ "");
        case e.RHC_AND_FEED:
          return c._(/*BTDS*/ "");
        case e.RHC_AND_IG:
          return c._(/*BTDS*/ "");
        case e.NO_PLACEMENT:
          return c._(/*BTDS*/ "");
        case e.NOT_DISPLAY_ONLY:
          return u._(function (e, t) {
            return e._(/*BTDS*/ "");
          }, {});
        default:
          return null;
      }
    }
    function m(e) {
      var t = g(e);
      return (
        t &&
          r("AdsInterfacesLogger").log({
            eventName: "placement_empty",
            eventCategory: o("AdsReachFrequencyLoggingConstants")
              .RF_FRONT_END_ERROR,
            data: { target_spec: e },
          }),
        [
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .PLACEMENT_EMPTY,
            active: t,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .PLACEMENT_EMPTY,
            message: f(e) || "",
            priority: 1,
          },
        ]
      );
    }
    function p(e, t, n) {
      var a = e && y(t) && !n;
      return (
        a &&
          r("AdsInterfacesLogger").log({
            eventName: "instagram_account_not_set",
            eventCategory: o("AdsReachFrequencyLoggingConstants")
              .RF_FRONT_END_ERROR,
            data: { instagram_account_id: n, target_spec: t },
          }),
        [
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .INSTAGRAM_ACCOUNT_NOT_SET,
            active: a,
            code: 1885768,
            message: u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            priority: 1,
          },
        ]
      );
    }
    function _(t) {
      var n = t[r("AdsAPITargetFields").PUBLISHER_PLATFORMS];
      if (!n || n.length === 0)
        return (
          r("FBLogger")("ads").mustfix(
            "Empty placement should not be achievable",
          ),
          e.NO_PLACEMENT
        );
      var a = r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(
        t,
        "right_hand_column",
      );
      if (a) {
        var i =
          o("AdsPlacementAPISpecReaderUtils").isOnlyActivePublisherPlatform(
            t,
            "facebook",
          ) &&
          o(
            "AdsPlacementAPISpecReaderUtils",
          ).isOnlyActivePublisherPlatformGroup(
            t,
            "facebook",
            "facebook/right_column",
          );
        if (!i) return e.NOT_DISPLAY_ONLY;
      }
      return e.NONE;
    }
    function f(e) {
      return d(_(e));
    }
    function g(t) {
      var n = _(t);
      return n !== e.NONE;
    }
    function h(e, t, n, a, i, l, s, c, d, m) {
      m === void 0 && (m = !1);
      var p = e.getEquivalentInTimezone(n),
        _ = t.getEquivalentInTimezone(n),
        f = o("AdsReachFrequencyUtils").getPassedDays(r("DateTime").now(n), _),
        g = r("DateTime").now(n),
        h = o("AdsReachFrequencyUtils").isValidDaysToFinish(f, a, i || {}),
        y = o(
          "adsReservationAdFrictionExperimentsGKUtils",
        ).isAccountEligibleForM4ShortBurstReservationAdsBuying(),
        C = y || m,
        S = o("AdsReachFrequencyMessages").getErrorInvalidDuration(
          a,
          i,
          c,
          C,
          d,
        ),
        L = o("AdsReachFrequencyMessages").getErrorInvalidEndDate(a, i),
        E = r("AdsReachFrequencyConfig").flexible_time_last_day_min_hours,
        k = r("AdsReachFrequencyConfig").flexible_time_first_day_max_hours,
        I = !s && p.getUnixTimestamp() < g.getUnixTimestamp();
      I &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_start_time",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            start_time: p.getUnixTimestamp(),
            current_time: g.getUnixTimestamp(),
          },
        });
      var T = _.getUnixTimestamp() < g.getUnixTimestamp();
      T &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_start_time",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            stop_time: _.getUnixTimestamp(),
            current_time: g.getUnixTimestamp(),
          },
        });
      var D =
        !!a && !!i && !(d != null ? b(p, _, a, i, d, c) : v(p, _, a, i, c, C));
      D &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_duration",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            start_time: p.getUnixTimestamp(),
            stop_time: _.getUnixTimestamp(),
            country: a,
            rfSpec: i,
          },
        });
      var x = _.getUnixTimestamp() < p.getUnixTimestamp();
      x &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_stop_earlier",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            start_time: p.getUnixTimestamp(),
            stop_time: _.getUnixTimestamp(),
          },
        });
      var $ = !!a && !!i && !h,
        P =
          !m && _.getHours() < E && !o("AdsReachFrequencyUtils").isMidnight(_);
      P &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_flexible_stop_time",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            stop_time: _.getUnixTimestamp(),
            flexible_last_day_min_hours: E,
            is_stop_time_midnight: o("AdsReachFrequencyUtils").isMidnight(_),
          },
        });
      var N =
        p.getHours() > k - 1 && !o("AdsReachFrequencyUtils").isMidnight(p);
      N &&
        r("AdsInterfacesLogger").log({
          eventName: "dates_invalid_flexible_start_time",
          eventCategory: o("AdsReachFrequencyLoggingConstants")
            .RF_FRONT_END_ERROR,
          data: {
            start_time: p.getUnixTimestamp(),
            flexible_first_day_max_hours: k,
            is_start_time_midnight: o("AdsReachFrequencyUtils").isMidnight(p),
          },
        });
      var M = R(p, _, l, C);
      return (
        M &&
          r("AdsInterfacesLogger").log({
            eventName: "dates_invalid_active_time",
            eventCategory: o("AdsReachFrequencyLoggingConstants")
              .RF_FRONT_END_ERROR,
            data: {
              start_time: p.getUnixTimestamp(),
              stop_time: _.getUnixTimestamp(),
              campaign_schedule: l,
            },
          }),
        [
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_START_TIME,
            active: I,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_START_TIME,
            message: u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            priority: 1,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").START_TIME,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_STOP_TIME,
            active: T,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_STOP_TIME,
            message: u._(
              function (e, t) {
                return e._(/*BTDS*/ "", [
                  e._param("current_time", t.current_time),
                ]);
              },
              { current_time: g },
            ),
            priority: 2,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").END_TIME,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_STOP_EARLIER,
            active: x,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_STOP_EARLIER,
            message: u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            priority: 3,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").END_TIME,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_DURATION,
            active: D,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_DURATION,
            message: S,
            priority: 4,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").ADSET_SCHEDULE,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_START_EARLIER,
            active: $,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_START_EARLIER,
            message: L,
            priority: 5,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").END_TIME,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_FLEXIBLE_STOP_TIME,
            active: P,
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_FLEXIBLE_STOP_TIME,
            message: u._(
              function (e, t) {
                return e._(/*BTDS*/ "", [
                  e._param(
                    "flexible_time_restriction",
                    t.flexible_time_restriction,
                  ),
                ]);
              },
              {
                flexible_time_restriction: _.setHours(E)
                  .setMinutes(0)
                  .format("g:i A"),
              },
            ),
            priority: 6,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").END_TIME,
          },
          {
            id: o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
              .DATES_INVALID_FLEXIBLE_START_TIME,
            active:
              p.getHours() > k - 1 &&
              !o("AdsReachFrequencyUtils").isMidnight(p),
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .DATES_INVALID_FLEXIBLE_START_TIME,
            message: u._(
              function (e, t) {
                return e._(/*BTDS*/ "", [
                  e._param(
                    "flexible_time_first_day_restriction",
                    t.flexible_time_first_day_restriction,
                  ),
                ]);
              },
              {
                flexible_time_first_day_restriction: p
                  .setHours(k)
                  .setMinutes(0)
                  .format("g:i A"),
              },
            ),
            priority: 7,
            level: r("AdsError").Level.WARN,
            path: r("AdsAPICampaignPaths").START_TIME,
          },
        ]
      );
    }
    function y(e) {
      var t = (e && e.publisher_platforms) || [];
      return t.includes("instagram");
    }
    function C(e) {
      return e === r("AdsAPIObjectives").CONVERSIONS;
    }
    function b(e, t, n, r, a, i) {
      var l =
          (a - 1) * o("DateConsts").SEC_PER_DAY * o("DateConsts").MS_PER_SEC,
        s = i ? r.global_io_max_campaign_duration : r.max_campaign_duration[n];
      return (
        t.getUnixTimestamp() > e.getUnixTimestamp() + l &&
        o("AdsReachFrequencyUtils").getPassedDays(e, t) <= s
      );
    }
    function v(e, t, n, r, a, i) {
      (a === void 0 && (a = !1), i === void 0 && (i = !1));
      var l = o("AdsReachFrequencyUtils").getPassedDays(e, t),
        s = o("AdsReachFrequencyUtils").getDaysBetween(e.toDate(), t.toDate());
      if (n == null) return !1;
      var u = i ? 0 : r.min_campaign_duration[n],
        c = a ? r.global_io_max_campaign_duration : r.max_campaign_duration[n];
      return n != null && s >= u && l <= c;
    }
    function S(e, t) {
      return e
        ? e.length === 0
          ? !0
          : e.length !== t
            ? !1
            : !e.some(function (e) {
                return e === null;
              })
        : !1;
    }
    function R(e, t, n, a) {
      a === void 0 && (a = !1);
      var i = a
        ? r("AdsReachFrequencyConfig").min_active_hours_m4_short_burst
        : r("AdsReachFrequencyConfig").min_active_hours;
      if (!n || o("AdsReachFrequencyUtils").isDefaultSchedule(n))
        return (
          e.secondsUntil(t.addMinutes(1)) < i * o("DateConsts").SEC_PER_HOUR
        );
      for (
        var l = 0, s = e.startOfDay();
        s.getUnixTimestamp() < t.addDays(1).startOfDay().getUnixTimestamp();
        s = s.addDays(1)
      ) {
        var u =
            s.getUnixTimestamp() < e.getUnixTimestamp()
              ? e.getMinutes() + e.getHours() * o("DateConsts").MIN_PER_HOUR
              : 0,
          c =
            s.addDays(1).getUnixTimestamp() < t.getUnixTimestamp()
              ? o("DateConsts").MIN_PER_HOUR * o("DateConsts").HOUR_PER_DAY
              : t.getMinutes() + t.getHours() * o("DateConsts").MIN_PER_HOUR;
        l += Math.max(
          0,
          Math.min(c, n[0].end_minute) - Math.max(u, n[0].start_minute),
        );
      }
      return l + 1 < i * o("DateConsts").MIN_PER_HOUR;
    }
    ((l.getPlacementErrors = m),
      (l.getInstagramAccountErrors = p),
      (l.getPlacementErrorMessage = f),
      (l.isPlacementInValid = g),
      (l.getDatesErrors = h),
      (l.hasInstagramPlacement = y),
      (l.isPixelRequired = C),
      (l.isValidDuration = v),
      (l.isValidCreativeSequence = S),
      (l.isInvalidActiveTime = R));
  },
  226,
);
