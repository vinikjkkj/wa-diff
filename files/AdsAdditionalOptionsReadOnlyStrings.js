__d(
  "AdsAdditionalOptionsReadOnlyStrings",
  [
    "fbt",
    "AdsBudgetUsabilityGKUtils",
    "AdsBulkValueUtils",
    "AdsPlacementCopy",
    "AdsTargetingConstants",
    "BulkValueContainmentStatus",
    "FacebookReelsOverlayStoreUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = {
        liveIsExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelInstreamPlatformPosition",
            (e = o(
              "FacebookReelsOverlayStoreUtils",
            )).getReelInstreamPlatformPositionFbt(),
          ),
        ]),
        isInstreamNonPartnerExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelInstreamPlatformPosition",
            e.getReelInstreamPlatformPositionFbt(),
          ),
        ]),
        isFBReelsNonPartnerExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelOverlayPlatformPosition",
            e.getReelOverlayPlatformPositionFbt(),
          ),
        ]),
        isFBInstreamReelsNonPartnerExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelInstreamPlatformPosition",
            e.getReelInstreamPlatformPositionFbt(),
          ),
          s._param(
            "reelOverlayPlatformPosition",
            e.getReelOverlayPlatformPositionFbt(),
          ),
        ]),
      },
      p = {
        nothingSelected: s._(/*BTDS*/ ""),
        liveIsExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelInstreamPlatformPosition",
            e.getReelInstreamPlatformPositionFbt(),
          ),
        ]),
        isInstreamNonPartnerExcluded: s._(/*BTDS*/ ""),
        isFBReelsNonPartnerExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelOverlayPlatformPosition",
            e.getReelOverlayPlatformPositionFbt(),
          ),
        ]),
        isFBInstreamReelsNonPartnerExcluded: s._(/*BTDS*/ "", [
          s._param(
            "reelInstreamPlatformPosition",
            e.getReelInstreamPlatformPositionFbt(),
          ),
          s._param(
            "reelOverlayPlatformPosition",
            e.getReelOverlayPlatformPositionFbt(),
          ),
        ]),
      },
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ "");
    function v(e) {
      switch (e) {
        case o("AdsTargetingConstants").GENDERS.Men:
          return s._(/*BTDS*/ "");
        case o("AdsTargetingConstants").GENDERS.Women:
          return s._(/*BTDS*/ "");
        case o("AdsTargetingConstants").GENDERS.All:
          return s._(/*BTDS*/ "");
        default:
          return null;
      }
    }
    function S(e) {
      var t = o("AdsBulkValueUtils").getUniformValue(e),
        n =
          t != null && t.size == 1
            ? t.first()
            : o("AdsTargetingConstants").GENDERS.All;
      return v(n);
    }
    function R(e) {
      return e === r("AdsPlacementCopy").DEFAULT_PLACEMENT_DEVICE_PLATFORM_LABEL
        ? s._(/*BTDS*/ "")
        : e;
    }
    function L(e) {
      return e === r("BulkValueContainmentStatus").ALL
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function E(e, t) {
      return t &&
        o(
          "AdsBudgetUsabilityGKUtils",
        ).isEligibleForH12025UsabilityBudgetSchedulingRenamePreTest({
          shouldLogExposure: !0,
        })
        ? e === "standard"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : e === "standard"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function k(e) {
      return s._(/*BTDS*/ "", [s._param("timezone", e)]);
    }
    function I(e, t, n, r) {
      return (
        r === void 0 && (r = !1),
        r
          ? s._(/*BTDS*/ "", [
              s._plural(t, "max_frequency"),
              s._plural(n, "frequency_interval_reset_period_in_days"),
              s._param("option_type", e),
            ])
          : s._(/*BTDS*/ "", [
              s._plural(t),
              s._plural(n),
              s._param("option_type", e),
              s._param("max_frequency", t),
              s._param("frequency_interval_reset_period_in_days", n),
            ])
      );
    }
    function T(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("total spent", t),
        s._param("spendCap", e),
      ]);
    }
    ((l.TOGGLE_ON_LABEL = u),
      (l.TOGGLE_OFF_LABEL = c),
      (l.NONE_SELECTED_LABEL = d),
      (l.BRAND_SAFETY_LABEL_CONTENT_TYPE_EXCLUSION_FOBRS = m),
      (l.BRAND_SAFETY_LABEL_MAP = p),
      (l.MIN_SPEND_LIMIT_FIELD_LABEL = _),
      (l.MAX_SPEND_LIMIT_FIELD_LABEL = f),
      (l.NONE_ADDED_LABEL = g),
      (l.CUSTOM_FREQUENCY_OPTION = h),
      (l.DEFAULT_FREQUENCY_OPTION = y),
      (l.LOADING_ERROR_MESSAGE = C),
      (l.TIME_SUGGESTION_ENABLED_LABEL = b),
      (l.getGenderStringFromSwitch = v),
      (l.getGenderString = S),
      (l.getDeviceTypeString = R),
      (l.getDeliveryTypeString = L),
      (l.getAdsSchedulingString = E),
      (l.getTimeZoneString = k),
      (l.getFrequencyCapString = I),
      (l.getCampaignGroupSpendLimitsString = T));
  },
  226,
);
