__d(
  "AdsTargetingConstants",
  [
    "fbt",
    "AdsCommonTargetingDefaultConstants",
    "AdsPersonalSettingsBusinessConstraintsMinAgeConstants",
    "LocationConstants",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 65,
      u = { All: 0, Empty: -1, Men: 1, Women: 2 },
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = 180,
      C = 180,
      b = 730;
    function v(e, t) {
      var n = {
        geo_locations: {
          cities: [],
          countries: [e],
          regions: [],
          zips: [],
          location_types: r("LocationConstants").DEFAULT_LOCATION_TYPES,
        },
        age_max: o("AdsCommonTargetingDefaultConstants").DEFAULT_MAX_AGE,
        age_min: t,
        genders: o("AdsCommonTargetingDefaultConstants").DEFAULT_GENDER,
      };
      return n;
    }
    var S = s._(/*BTDS*/ "");
    ((l.DEFAULT_MIN_SELECTABLE_AGE = r(
      "AdsPersonalSettingsBusinessConstraintsMinAgeConstants",
    ).DEFAULT_MIN_AGE_BUSINESS_CONSTRAINTS),
      (l.DEFAULT_MAX_SELECTABLE_AGE = e),
      (l.GENDERS = u),
      (l.ALL_LABEL = c),
      (l.MEN_LABEL = d),
      (l.WOMEN_LABEL = m),
      (l.GENDER_LABEL = p),
      (l.TARGETING_APP_INSTALL_STATE_LABEL = _),
      (l.TARGETING_APP_INSTALL_STATE_HELP_MESSAGE = f),
      (l.TARGETING_APP_INSTALL_STATE_NOT_INSTALLED_READ_ONLY_TEXT = g),
      (l.TARGETING_APP_INSTALL_STATE_UNCHECKED_READ_ONLY_TEXT = h),
      (l.DEFAULT_CUSTOM_AUDIENCE_MAXIMUM_RETENTION_DAYS = y),
      (l.DEFAULT_CUSTOM_AUDIENCE_RETENTION_DAYS = C),
      (l.ENGAGEMENT_CUSTOM_AUDIENCE_MAXIMUM_RETENTION_DAYS = b),
      (l.getDefaultTargetingSpec = v),
      (l.CUSTOM_AUDIENCE_LEARN_MORE = S));
  },
  226,
);
