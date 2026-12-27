__d(
  "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
  [
    "fbt",
    "ix",
    "AdsCAPISetupWithCAPIGRecommendationModalEntryPoints",
    "AdsEventsManagerAhpGatewayAddDatasourceDataAction",
    "AdsEventsManagerCAPIAdoptionHoldoutUtils",
    "AdsEventsManagerConversionsAPIFocusedPixelCreateAssets",
    "AdsEventsManagerConversionsAPIGatewayOnboardingStateAction",
    "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateAction",
    "AdsEventsManagerFreeCapigStringUtils",
    "AdsEventsManagerSGWNavigationHelper",
    "AdsEventsManagerSGWProductUtils",
    "AhpDataSourceType",
    "AhpGatewayProduct",
    "CAPIForWebTermsTooltipContent",
    "ConversionsAPIGatewayFocusedSetupModalEntryPoint",
    "ConversionsAPIGatewayOnboardingSteps",
    "PartnerIntegrationFBConvServiceInstanceTypeEnum",
    "PartnerIntegrationFBConvServiceIsNewInstanceOnboardingAction",
    "PartnerIntegrationFBConvServiceMultipleDatasetsAction",
    "PartnerIntegrationFBConvServiceSetInstanceTypeAction",
    "PartnerIntegrationFBConvServiceSetSkipInstanceTypeSelectionStepAction",
    "PartnerIntegrationSetupIntegrationTypeAction",
    "PartnerIntegrationSetupIntegrationTypes",
    "SignalsConversionsAPISetupModalWithCAPIGRecommendationAction",
    "SignalsPartnerIntegrationSharedAssets",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e) {
      e === void 0 && (e = !1);
      var t = {
        Birch: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("876034"),
        },
        Datahash: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("435292"),
        },
        Madgicx: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("834569"),
        },
        Stape: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("868791"),
        },
        aws_apprunner: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("868790"),
        },
        aws_ecs: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("868790"),
        },
        aws_eks: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("868790"),
        },
        capi_for_web: {
          benefits: [
            o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits
              .OneClickSetup,
            o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits
              .ForWebEventsOnly,
            o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits
              .FreeSetup,
          ],
          description: e
            ? o(
                "AdsEventsManagerFreeCapigStringUtils",
              ).getDataSourceCreationDatasetLevelFreeCapigCheckBoxLabel()
            : o(
                "AdsEventsManagerFreeCapigStringUtils",
              ).getDataSourceCreationBusinessLevelFreeCapigCheckBoxLabel(),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("851383"),
        },
        existing_connection: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("362798"),
        },
        gcp_gke: {
          description: s._(/*BTDS*/ ""),
          header: s._(/*BTDS*/ ""),
          imageSrc: u("885577"),
        },
      };
      return (
        o("AdsEventsManagerSGWProductUtils").isEksDeprecated() &&
          delete t.aws_eks,
        t
      );
    }
    function c(t, n, r, a, i) {
      if (t.product_detail.length > 0) {
        var l = t.product_detail;
        l === "aws_apprunner" &&
          o("AdsEventsManagerSGWProductUtils").isECSEnabled() &&
          (l = "aws_ecs");
        var s = e((i == null ? void 0 : i.shouldOptInDataset) === !0)[l];
        return {
          description: s.description,
          disabledMessage: n,
          heading: s.header,
          imageSrc: s.imageSrc,
          isDisabled: r,
          isLoading: a,
          key: t,
          partnerBenefits: s.benefits,
          testID:
            "CAPIG_RECOMMENDATION_MODEL_CAPIG_" +
            t.product_detail.toUpperCase() +
            "_OPTION",
        };
      }
      return {
        content: o("AdsEventsManagerConversionsAPIFocusedPixelCreateAssets")
          .CAPI_FOCUSED_SETUP_OPTIONS_CAPI_GATEWAY_CONTENT,
        description: o("AdsEventsManagerConversionsAPIFocusedPixelCreateAssets")
          .CAPI_FOCUSED_SETUP_OPTIONS_CAPI_GATEWAY_DESCRIPTION_RECOMMENDED,
        disabledMessage: n,
        heading: o("AdsEventsManagerConversionsAPIFocusedPixelCreateAssets")
          .CAPI_FOCUSED_SETUP_OPTIONS_CAPI_GATEWAY_HEADER,
        imageSrc: u("1528463"),
        isDisabled: r,
        isLoading: a,
        key: t,
        partnerBenefits: [
          o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits.CodeFree,
          o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits.FreeTrial,
          o("SignalsPartnerIntegrationSharedAssets").PartnerBenefits
            .LessThanTwoHours,
        ],
        testID: "CAPIG_RECOMMENDATION_MODEL_CAPI_GATEWAY_OPTION",
      };
    }
    function d(e, t) {
      e.product_detail === "Stape"
        ? _()
        : e.product_detail === "Datahash"
          ? f()
          : e.product_detail === "Madgicx"
            ? g()
            : e.product_detail === "Birch"
              ? h()
              : e.product_detail === "aws_apprunner" ||
                  e.product_detail === "aws_ecs"
                ? C()
                : e.product_detail === "aws_eks"
                  ? o("AdsEventsManagerSGWProductUtils").isEksDeprecated()
                    ? C()
                    : b()
                  : e.product_detail === "gcp_gke"
                    ? v()
                    : e.product_detail === "existing_connection"
                      ? y(t)
                      : e.product_detail === "capi_for_web" && S();
    }
    var m = function (t) {
        (r(
          "SignalsConversionsAPISetupModalWithCAPIGRecommendationAction",
        ).dispatch(
          {
            entryPoint: o("AdsCAPISetupWithCAPIGRecommendationModalEntryPoints")
              .AdsCAPISetupWithCAPIGRecommendationModalEntryPoints
              .EVENTS_MANAGER_CONNECT_DATA_SOURCES,
            isModalShown: !1,
          },
          {
            line: "286",
            module: "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
            moduleID: i.id,
          },
        ),
          r(
            "AdsEventsManagerConversionsAPIGatewaySetupFocusedModalStateAction",
          ).dispatch(
            {
              entryPoint: r("ConversionsAPIGatewayFocusedSetupModalEntryPoint")
                .CAPI_PRODUCT_SELECTION_WITH_CAPIG_RECOMMENDATION_MODAL,
              firstStep: t,
              isModalShown: !0,
            },
            {
              line: "292",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ),
          r("AdsEventsManagerAhpGatewayAddDatasourceDataAction").dispatch(
            {
              ahpGatewayProduct: r("AhpGatewayProduct").CAPIG,
              dataSourceType: r("AhpDataSourceType").CAPIG,
            },
            {
              line: "300",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ));
      },
      p = function (t) {
        (m(t),
          r(
            "AdsEventsManagerConversionsAPIGatewayOnboardingStateAction",
          ).dispatch(
            { currentStep: t },
            {
              line: "308",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ));
      },
      _ = function () {
        var e = o(
          "AdsEventsManagerCAPIAdoptionHoldoutUtils",
        ).canSeeCAPIGOnboardByBusinessForStape()
          ? r("ConversionsAPIGatewayOnboardingSteps")
              .ConversionsAPIOnboardByBusinessPartner
          : r("ConversionsAPIGatewayOnboardingSteps")
              .ConversionsAPIThroughStapeAPIs;
        (r("PartnerIntegrationFBConvServiceMultipleDatasetsAction").dispatch(
          { autoConfigDatasetIds: [] },
          {
            line: "317",
            module: "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
            moduleID: i.id,
          },
        ),
          p(e));
      },
      f = function () {
        var e = r(
          "ConversionsAPIGatewayOnboardingSteps",
        ).ConversionsAPIThroughDatahashAPIs;
        p(e);
      },
      g = function () {
        var e = r(
          "ConversionsAPIGatewayOnboardingSteps",
        ).ConversionsAPIThroughMadgicxAPIs;
        p(e);
      },
      h = function () {
        var e = r(
          "ConversionsAPIGatewayOnboardingSteps",
        ).ConversionsAPIThroughBirchAPIs;
        p(e);
      },
      y = function (t) {
        o(
          "AdsEventsManagerSGWNavigationHelper",
        ).navigateToGatewayOnboardingPage({ pixelID: r("nullthrows")(t) });
      },
      C = function () {
        (r("PartnerIntegrationFBConvServiceSetInstanceTypeAction").dispatch(
          {
            instanceType: o("AdsEventsManagerSGWProductUtils").isECSEnabled()
              ? o("PartnerIntegrationFBConvServiceInstanceTypeEnum")
                  .PartnerIntegrationFBConvServiceInstanceTypeEnum.AWS_ECS
              : o("PartnerIntegrationFBConvServiceInstanceTypeEnum")
                  .PartnerIntegrationFBConvServiceInstanceTypeEnum.AWS_LCS,
          },
          {
            line: "347",
            module: "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
            moduleID: i.id,
          },
        ),
          R());
      },
      b = function () {
        (r("PartnerIntegrationFBConvServiceSetInstanceTypeAction").dispatch(
          {
            instanceType: o("PartnerIntegrationFBConvServiceInstanceTypeEnum")
              .PartnerIntegrationFBConvServiceInstanceTypeEnum.AWS_EKS,
          },
          {
            line: "358",
            module: "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
            moduleID: i.id,
          },
        ),
          R());
      },
      v = function () {
        (r("PartnerIntegrationFBConvServiceSetInstanceTypeAction").dispatch(
          {
            instanceType: o("PartnerIntegrationFBConvServiceInstanceTypeEnum")
              .PartnerIntegrationFBConvServiceInstanceTypeEnum.GCP_CLOUD_RUN,
          },
          {
            line: "367",
            module: "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
            moduleID: i.id,
          },
        ),
          R());
      },
      S = function () {
        p(r("ConversionsAPIGatewayOnboardingSteps").ConversionsAPICAPIForWeb);
      },
      R = function () {
        (m(
          r("ConversionsAPIGatewayOnboardingSteps")
            .ConversionsAPIOnboardByBusiness,
        ),
          r(
            "PartnerIntegrationFBConvServiceIsNewInstanceOnboardingAction",
          ).dispatch(
            { isNewInstanceOnboarding: !0 },
            {
              line: "387",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ),
          r("PartnerIntegrationFBConvServiceMultipleDatasetsAction").dispatch(
            { autoConfigDatasetIds: [] },
            {
              line: "391",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ),
          r(
            "PartnerIntegrationFBConvServiceSetSkipInstanceTypeSelectionStepAction",
          ).dispatch(
            { skipInstanceTypeSelectionStep: !0 },
            {
              line: "395",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ),
          r("PartnerIntegrationSetupIntegrationTypeAction").dispatch(
            {
              setupIntegrationType: r("PartnerIntegrationSetupIntegrationTypes")
                .CREATE_NEW_MULTIPIXEL,
            },
            {
              line: "402",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ),
          r(
            "AdsEventsManagerConversionsAPIGatewayOnboardingStateAction",
          ).dispatch(
            {
              currentStep: r("ConversionsAPIGatewayOnboardingSteps")
                .ConversionsAPIOnboardByBusiness,
            },
            {
              line: "407",
              module:
                "SignalsConversionsAPICapigIntegrationsSetupTileDetails.js",
              moduleID: i.id,
            },
          ));
      };
    ((l.getCAPIForWebTermsTooltipContent = o(
      "CAPIForWebTermsTooltipContent",
    ).getCAPIForWebTermsTooltipContent),
      (l.getCAPIIntegrationCapigSetupTileDetails = c),
      (l.openCapigOnboardingFlow = d));
  },
  226,
);
