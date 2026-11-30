__d(
  "getAdsReachFrequencyError",
  [
    "errorDesc",
    "invariant",
    "AdsAPICampaignPaths",
    "AdsInterfacesLogger",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyLoggingConstants",
    "ads-lib-formatters",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = r("ads-lib-formatters").createIntlNumberFormatter();
    function c(t, n, a) {
      var i = o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes.cast(t);
      i != null || u(0, 12297, t);
      var l = { id: i, active: n },
        c;
      switch (i) {
        case o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
          .AUDIENCE_NOT_ALLOWLISTED_FOR_RMG:
          c = {
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .AUDIENCE_NOT_ALLOWLISTED_FOR_RMG,
            message: s._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            priority: 1,
            path: r("AdsAPICampaignPaths").TARGETING.path,
          };
          break;
        case o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
          .AUDIENCE_TOO_SMALL:
          ((a != null && a.minimum_reach != null) || u(0, 1250),
            (c = {
              code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
                .REACH_FREQUENCY_AUDIENCE_TOO_SMALL,
              message: s._(
                function (e, t) {
                  return e._(/*BTDS*/ "", [e._param("min_reach", t.min_reach)]);
                },
                { min_reach: e(a.minimum_reach) },
              ),
              path: r("AdsAPICampaignPaths").TARGETING.GEO_LOCATIONS.path,
              priority: 2,
            }),
            r("AdsInterfacesLogger").log({
              eventName: "audience_too_small",
              eventCategory: o("AdsReachFrequencyLoggingConstants")
                .RF_FRONT_END_ERROR,
              data: { minimum_reach_audience: a.minimum_reach },
            }));
          break;
        case o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
          .AUDIENCE_TOO_LARGE:
          ((a != null && a.maximum_reach != null) || u(0, 1251),
            (c = {
              code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
                .REACH_FREQUENCY_AUDIENCE_TOO_LARGE,
              message: s._(
                function (e, t) {
                  return e._(/*BTDS*/ "", [e._param("max_reach", t.max_reach)]);
                },
                { max_reach: e(a.maximum_reach) },
              ),
              path: r("AdsAPICampaignPaths").TARGETING.GEO_LOCATIONS.path,
              priority: 2,
            }),
            r("AdsInterfacesLogger").log({
              eventName: "audience_too_large",
              eventCategory: o("AdsReachFrequencyLoggingConstants")
                .RF_FRONT_END_ERROR,
              data: { maximum_reach_audience: a.maximum_reach },
            }));
          break;
        case o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
          .TRP_UNSUPPORTED_COUNTRIES:
          c = {
            code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
              .TRP_UNSUPPORTED_COUNTRIES,
            message: s._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            priority: 1,
            path: r("AdsAPICampaignPaths").TARGETING.path,
          };
          break;
        case o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
          .INVALID_RF_SAC_TARGETING:
          (r("AdsInterfacesLogger").log({
            eventName: "invalid_rf_sac_targeting",
            eventCategory: o("AdsReachFrequencyLoggingConstants")
              .RF_FRONT_END_ERROR,
          }),
            (c = {
              code: o("AdsReachFrequencyConstants").ApiErrorCodeMap
                .INVALID_RF_SAC_TARGETING,
              message: s._(function (e, t) {
                return e._(/*BTDS*/ "");
              }, {}),
              priority: 1,
              path: r("AdsAPICampaignPaths").TARGETING.path,
            }));
          break;
        default:
          break;
      }
      return babelHelpers.extends({}, l, c);
    }
    l.default = c;
  },
  226,
);
