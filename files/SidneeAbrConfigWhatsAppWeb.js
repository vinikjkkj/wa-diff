__d(
  "SidneeAbrConfigWhatsAppWeb",
  ["MetaConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return {
        avgSegmentDurationMs: (e = r("MetaConfig"))._("534"),
        badUploadQualityRewardCurve: e._("535"),
        badUploadQualityRewardCurveFallback: e._("536"),
        badUploadQualityThreshold: e._("537"),
        bitrateMultiplier: e._("538"),
        bufferReductionMs: e._("539"),
        defaultVideoDurationMs: e._("540"),
        displayName: i.id,
        encodingRisk: e._("541"),
        goodUploadQualityRewardCurve: e._("542"),
        goodUploadQualityRewardCurveFallback: e._("543"),
        isInitialBitrateEnabled: e._("544"),
        lookAheadMs: e._("545"),
        maxAggressiveRisk: e._("546"),
        maxBandwidthConfidencePct: e._("547"),
        maxConservativeRisk: e._("548"),
        maxNormalRisk: e._("549"),
        maxVeryAggressiveRisk: e._("550"),
        minBandwidthConfidencePct: e._("551"),
        minBitrateMultiplier: e._("552"),
        rewardRatioRoundDigits: e._("553"),
        riskCurve: e._("554"),
        riskCurveFallback: e._("555"),
        riskRatioRoundDigits: e._("556"),
        riskRewardRatioRoundDigits: e._("557"),
        useDpr: e._("558"),
        useSidnee: e._("533"),
      };
    }
    function s() {
      return r("MetaConfig")._("748");
    }
    ((l.createSidneeAbrConfig = e),
      (l.shouldUseDefaultPlayerDimensionsForZeroSize = s));
  },
  98,
);
