__d(
  "AdsPixelIntegrationDataManager",
  [
    "invariant",
    "AdsAdsPixelCmsLoadErrorDataAction",
    "AdsAdsPixelCmsLoadSuccessDataAction",
    "AsyncRequest",
    "XAdsPixelIntegrationsContentControllerRouteBuilder",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n) {
      (e || s(0, 3744), t || s(0, 3745));
      var o = r("XAdsPixelIntegrationsContentControllerRouteBuilder").buildUri({
        email_params: {
          aly_acr_event_coverage_recommendation_email_params:
            n == null ? void 0 : n.alyAcrEventCoverageRecommendationEmailParams,
          capi_param_builder_recommendation_email_params:
            n == null ? void 0 : n.capiParamBuilderRecommendationEmailParams,
          catalog_margin_email_params:
            n == null ? void 0 : n.catalogMarginEmailParams,
          custom_attribution_send_to_developer_instructions_email_params:
            n == null
              ? void 0
              : n.customAttributionSendToDeveloperInstructionsEmailParams,
          dedupe_low_coverage_parameters:
            n == null ? void 0 : n.dedupeLowCoverageParameters,
          dedupe_low_overlap_parameters:
            n == null ? void 0 : n.dedupeLowOverlapParameters,
          event_coverage_event_id_diagnostic_email_params:
            n == null ? void 0 : n.eventCoverageEventIDDiagnosticEmailParams,
          low_coverage_email_params:
            n == null ? void 0 : n.lowCoverageEmailParams,
          low_overlap_email_params:
            n == null ? void 0 : n.dedupeLowOverlapParameters,
          match_key_feedback_coverage_recommendation_email_params:
            n == null
              ? void 0
              : n.matchKeyFeedbackCoverageRecommendationEmailParams,
          match_key_feedback_quality_recommendation_email_params:
            n == null
              ? void 0
              : n.matchKeyFeedbackQualityRecommendationEmailParams,
          missing_event_email_params:
            n == null ? void 0 : n.missingEventEmailParams,
          missing_parameter_email_params:
            n == null ? void 0 : n.missingParameterEmailParams,
          offline_catalog_low_content_id_coverage_email_params:
            n == null
              ? void 0
              : n.offlineCatalogLowContentIdCoverageEmailParams,
          offline_low_coverage_email_params:
            n == null ? void 0 : n.offlineLowCoverageEmailParams,
          omni_beta_inactive_data_upload_email_params:
            n == null ? void 0 : n.omniBetaInactiveDataUploadEmailParams,
          omni_beta_low_purchase_volume_upload_email_params:
            n == null ? void 0 : n.omniBetaLowPurchaseVolumeUploadEmailParams,
          omni_beta_zero_value_purchase_upload_email_params:
            n == null ? void 0 : n.omniBetaZeroValuePurchaseUploadEmailParams,
          pixel_aam_or_mam_not_setup_send_to_developer_email_params:
            n == null
              ? void 0
              : n.pixelAAMOrMAMNotSetupSendToDeveloperEmailParams,
          pixel_invalid_pii_send_to_developer_email_params:
            n == null ? void 0 : n.pixelInvalidPIISendToDeveloperEmailParams,
          pixel_low_event_coverage_send_to_developer_email_params:
            n == null
              ? void 0
              : n.pixelLowEventCoverageSendToDeveloperEmailParams,
          pixel_low_pii_coverage_send_to_developer_email_params:
            n == null
              ? void 0
              : n.pixelLowPIICoverageSendToDeveloperEmailParams,
          rmn_signal_quality_email_params:
            n == null ? void 0 : n.rmnSignalQualityEmailParams,
          sgw_pixel_event_coverage_recommendation_email_params:
            n == null
              ? void 0
              : n.sgwPixelEventCoverageRecommendationEmailParams,
          signals_gvo_append_value_join_key_low_coverage_email_params:
            n == null
              ? void 0
              : n.signalsGVOAppendValueJoinKeyLowCoverageEmailParams,
          signals_gvo_append_value_join_key_low_event_match_rate_email_params:
            n == null
              ? void 0
              : n.signalsGVOAppendValueJoinKeyLowEventMatchRateEmailParams,
          signals_gvo_append_value_join_key_low_user_match_rate_email_params:
            n == null
              ? void 0
              : n.signalsGVOAppendValueJoinKeyLowUserMatchRateEmailParams,
          signals_gvo_diagnostic_warning_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsGVODiagnosticWarningSendToDeveloperEmailParams,
          signals_gvo_low_lookback_rate_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsGVOLowLookbackRateSendToDeveloperEmailParams,
          signals_gvo_margin_eligibility_insufficient_values_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsGVOMarginEligibilityInsufficientValuesSendToDeveloperEmailParams,
          signals_npvo_diagnostic_warning_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsNPVODiagnosticWarningSendToDeveloperEmailParams,
          signals_plr_diagnostic_warning_send_to_developer_email_params:
            n == null
              ? void 0
              : n.SignalsPLRDiagnosticWarningSendToDeveloperEmailParams,
          signals_value_coe_diagnostic_warning_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsValueCoEDiagnosticWarningSendToDeveloperEmailParams,
          signals_vo_eligibility_insufficient_unique_values_send_to_developer_email_params:
            n == null
              ? void 0
              : n.signalsVOEligibilityInsufficientUniqueValuesSendToDeveloperEmailParams,
          suggested_parameter_email_params:
            n == null ? void 0 : n.suggestedParameterEmailParams,
        },
        name: t,
        pixel_id: e,
      });
      new (r("AsyncRequest"))()
        .setURI(o)
        .setHandler(function (o) {
          var a = o.payload,
            l = a.attributes,
            s = a.children;
          if (!l || !s) {
            r("AdsAdsPixelCmsLoadErrorDataAction").dispatch(
              {
                error: r("err")("Missing field in CMS content"),
                name: t,
                pixelID: e,
              },
              {
                line: "403",
                module: "AdsPixelIntegrationDataManager.js",
                moduleID: i.id,
              },
            );
            return;
          }
          r("AdsAdsPixelCmsLoadSuccessDataAction").dispatch(
            { additionalParams: n, content: a, name: t, pixelID: e },
            {
              line: "411",
              module: "AdsPixelIntegrationDataManager.js",
              moduleID: i.id,
            },
          );
        })
        .setErrorHandler(function (o) {
          r("AdsAdsPixelCmsLoadErrorDataAction").dispatch(
            { additionalParams: n, error: o.toError(), name: t, pixelID: e },
            {
              line: "419",
              module: "AdsPixelIntegrationDataManager.js",
              moduleID: i.id,
            },
          );
        })
        .send();
    }
    l.setIntegration = e;
  },
  98,
);
