__d(
  "SignalsS2SSetupFlowActions",
  [
    "AsyncRequest",
    "SignalsS2SSetupFlowAccessTokenResetAction",
    "SignalsS2SSetupFlowSelectedPixelIDAction",
    "SignalsS2SSetupLogger",
    "XAdsPixelCodeEmailControllerRouteBuilder",
    "XBusinessAddBusinessObjectConnectionsAsyncControllerRouteBuilder",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.businessID,
        n = e.fromAssetType,
        o = e.fromID,
        a = e.roleID,
        i = e.toAssetType,
        l = e.toID,
        s = babelHelpers.extends(
          {
            business_id: t,
            from_asset_type: n,
            from_id: o,
            to_asset_type: i,
            to_id: l,
          },
          a != null ? { role_id: a } : null,
        );
      return r(
        "XBusinessAddBusinessObjectConnectionsAsyncControllerRouteBuilder",
      ).buildUri(s);
    }
    function s(e) {
      (r("SignalsS2SSetupFlowAccessTokenResetAction").dispatch(
        {},
        { line: "56", module: "SignalsS2SSetupFlowActions.js", moduleID: i.id },
      ),
        r("SignalsS2SSetupFlowSelectedPixelIDAction").dispatch(
          { pixelID: e },
          {
            line: "57",
            module: "SignalsS2SSetupFlowActions.js",
            moduleID: i.id,
          },
        ));
    }
    function u(e) {
      var t = e.businessID,
        n = e.emailCMS,
        a = e.emailList,
        i = e.emailParams,
        l = e.logger,
        s = e.onError,
        u = e.onSuccess,
        c = e.pixelID,
        d = babelHelpers.extends(
          {
            email_cms: n,
            email_params: {
              ads_manager_setup_quality_email_params:
                i == null ? void 0 : i.adsManagerSetupQualityEmailParams,
              aly_acr_event_coverage_recommendation_email_params:
                i == null
                  ? void 0
                  : i.alyAcrEventCoverageRecommendationEmailParams,
              capi_param_builder_recommendation_email_params:
                i == null
                  ? void 0
                  : i.capiParamBuilderRecommendationEmailParams,
              catalog_margin_email_params:
                i == null ? void 0 : i.catalogMarginEmailParams,
              crm_integration_send_to_developer_email_params:
                i == null ? void 0 : i.crmIntegrationEmailParams,
              custom_attribution_send_to_developer_instructions_email_params:
                i == null
                  ? void 0
                  : i.customAttributionSendToDeveloperInstructionsEmailParams,
              dedupe_low_coverage_parameters:
                i == null ? void 0 : i.dedupeLowCoverageParameters,
              dedupe_low_overlap_parameters:
                i == null ? void 0 : i.dedupeLowOverlapParameters,
              event_coverage_event_id_diagnostic_email_params:
                i == null
                  ? void 0
                  : i.eventCoverageEventIDDiagnosticEmailParams,
              low_coverage_email_params:
                i == null ? void 0 : i.lowCoverageEmailParams,
              match_key_feedback_coverage_recommendation_email_params:
                i == null
                  ? void 0
                  : i.matchKeyFeedbackCoverageRecommendationEmailParams,
              match_key_feedback_quality_recommendation_email_params:
                i == null
                  ? void 0
                  : i.matchKeyFeedbackQualityRecommendationEmailParams,
              missing_event_email_params:
                i == null ? void 0 : i.missingEventEmailParams,
              missing_parameter_email_params:
                i == null ? void 0 : i.missingParameterEmailParams,
              multiple_identifiers_email_params:
                i == null ? void 0 : i.multipleIdentifersEmailParams,
              offline_catalog_low_content_id_coverage_email_params:
                i == null
                  ? void 0
                  : i.offlineCatalogLowContentIdCoverageEmailParams,
              offline_low_coverage_email_params:
                i == null ? void 0 : i.offlineLowCoverageEmailParams,
              offsite_clo_event_mismatch_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.offsiteCLOEventMismatchSendToDeveloperEmailParams,
              omni_beta_inactive_data_upload_email_params:
                i == null ? void 0 : i.omniBetaInactiveDataUploadEmailParams,
              omni_beta_low_purchase_volume_upload_email_params:
                i == null
                  ? void 0
                  : i.omniBetaLowPurchaseVolumeUploadEmailParams,
              omni_beta_zero_value_purchase_upload_email_params:
                i == null
                  ? void 0
                  : i.omniBetaZeroValuePurchaseUploadEmailParams,
              pixel_aam_or_mam_not_setup_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.pixelAAMOrMAMNotSetupSendToDeveloperEmailParams,
              pixel_invalid_pii_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.pixelInvalidPIISendToDeveloperEmailParams,
              pixel_low_event_coverage_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.pixelLowEventCoverageSendToDeveloperEmailParams,
              pixel_low_pii_coverage_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.pixelLowPIICoverageSendToDeveloperEmailParams,
              rmn_signal_quality_email_params:
                i == null ? void 0 : i.rmnSignalQualityEmailParams,
              sgw_pixel_event_coverage_recommendation_email_params:
                i == null
                  ? void 0
                  : i.sgwPixelEventCoverageRecommendationEmailParams,
              signals_datasource_metadata_email_params:
                i == null ? void 0 : i.signalsDatasourceMetadataEmailParams,
              signals_gvo_append_value_join_key_low_coverage_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOAppendValueJoinKeyLowCoverageEmailParams,
              signals_gvo_append_value_join_key_low_event_match_rate_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOAppendValueJoinKeyLowEventMatchRateEmailParams,
              signals_gvo_append_value_join_key_low_user_match_rate_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOAppendValueJoinKeyLowUserMatchRateEmailParams,
              signals_gvo_diagnostic_warning_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsGVODiagnosticWarningSendToDeveloperEmailParams,
              signals_gvo_low_lookback_rate_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOLowLookbackRateSendToDeveloperEmailParams,
              signals_gvo_margin_eligibility_insufficient_values_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOMarginEligibilityInsufficientValuesSendToDeveloperEmailParams,
              signals_gvo_percent_of_dropped_append_value_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsGVOPercentOfDroppedAppendValueSendToDeveloperEmailParams,
              signals_npvo_diagnostic_warning_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsNPVODiagnosticWarningSendToDeveloperEmailParams,
              signals_passback_attribute_diagnostic_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsPassbackAttributeDiagnosticSendToDeveloperEmailParams,
              signals_plr_diagnostic_warning_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.SignalsPLRDiagnosticWarningSendToDeveloperEmailParams,
              signals_value_coe_diagnostic_warning_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsValueCoEDiagnosticWarningSendToDeveloperEmailParams,
              signals_vo_eligibility_insufficient_unique_values_send_to_developer_email_params:
                i == null
                  ? void 0
                  : i.signalsVOEligibilityInsufficientUniqueValuesSendToDeveloperEmailParams,
            },
            pixel_id: c,
            recipients: a,
            show_new_email: !0,
          },
          t != null ? { business_id: t } : null,
        );
      new (r("AsyncRequest"))()
        .setURI(r("XAdsPixelCodeEmailControllerRouteBuilder").buildUri(d))
        .setHandler(function (e) {
          (u(),
            l.logCustomActionUseSparingly(
              o("SignalsS2SSetupLogger").Actions.SEND_EMAIL_SUCCESS,
            ));
        })
        .setErrorHandler(function (e) {
          s();
          var t = r("err")(String(e.getErrorDescription()));
          l.logError(t, o("SignalsS2SSetupLogger").Actions.SEND_EMAIL_FAIL);
        })
        .send();
    }
    ((l.resetS2SSetupFlowState = s), (l.sendEmailInstructionsRequest = u));
  },
  98,
);
