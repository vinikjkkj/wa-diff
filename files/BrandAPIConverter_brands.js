__d(
  "BrandAPIConverter.brands",
  [
    "BrandValidator.brands",
    "FBLogger",
    "PageAPIConverter.brands",
    "UserAPIConverter.brands",
    "forEachObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        (e.sharingEligibilityStatus = e.sharing_eligibility_status),
        (e.isBusinessVerificationEligible =
          e.is_business_verification_eligible),
        (e.isTierRestricted = e.is_tier_restricted),
        (e.isTierPendingCompromiseReview = e.is_tier_pending_compromise_review),
        (e.canShareCustomAudiences = e.can_share_custom_audineces),
        (e.verificationStatus = e.verification_status),
        (e.businessVerificationDirectionalExperimentBucket =
          e.business_verification_directional_exp_bucket),
        (e.isWhatsappTechProvider = e.is_whatsapp_tech_provider),
        (e.whatsappBusinessManagerMessagingLimit =
          e.whatsapp_business_manager_messaging_limit),
        (e.isWhatsappBSP = e.is_whatsapp_bsp),
        e
      );
    }
    function s(e) {
      var t = c(e);
      return (d(t), t);
    }
    function u(e, t) {
      return {
        entry_point: e.entryPoint,
        name: e.name,
        primary_page: e.primaryPage ? e.primaryPage.id : null,
        two_factor_type: e.twoFactorType,
        allow_page_management_in_www: e.allowPageManagementInWWW,
        handleError: t,
      };
    }
    function c(e) {
      return {
        id: e.id + "",
        name: e.name,
        verticalID: e.vertical_id ? e.vertical_id.toString() : null,
        timezoneID: e.timezone_id,
        paymentAccountID: e.payment_account_id + "",
        picture: e.picture && e.picture.data.url,
        primaryPage: e.primary_page
          ? o("PageAPIConverter.brands").fromAPI(e.primary_page)
          : null,
        link: e.link || null,
        creationTime: e.created_time ? new Date(e.created_time * 1e3) : null,
        createdBy: e.created_by
          ? o("UserAPIConverter.brands").fromAPI(e.created_by)
          : null,
        updatedTime: e.updated_time ? new Date(e.updated_time * 1e3) : null,
        updatedBy: e.updated_by
          ? o("UserAPIConverter.brands").fromAPI(e.updated_by)
          : null,
        extendedUpdatedTime: e.extended_updated_time
          ? new Date(e.extended_updated_time * 1e3)
          : null,
        twoFactorType: e.two_factor_type || "none",
        allowPageManagementInWWW: e.allow_page_management_in_www,
        showAutoECApplicationInitiation:
          e.show_auto_ec_application_initiation || !1,
        blockOfflineAnalytics: e.block_offline_analytics,
        verificationStatus: e.verification_status,
        sharingEligibilityStatus: e.sharing_eligibility_status,
        objectStatus: null,
        canCreateAdAccount: e.can_create_ad_account,
        isTierRestricted: e.is_tier_restricted,
        isTierPendingCompromiseReview: e.is_tier_pending_compromise_review,
        canShareCustomAudiences: e.can_share_custom_audiences,
        canUseExtendedCredit: e.can_use_extended_credit,
        isBusinessVerificationEligible: e.is_business_verification_eligible,
        isNonDiscriminationCertified: e.is_non_discrimination_certified,
        isWhatsAppTechProvider: e.is_whatsapp_tech_provider,
        whatsappBusinessManagerMessagingLimit:
          e.whatsapp_business_manager_messaging_limit,
        isWhatsAppBSP: e.is_whatsapp_bsp,
        canAddOrCreatePage: e.can_add_or_create_page,
        hasOptedOutBusinessVerification: e.has_opted_out_business_verification,
        businessVerificationDirectionalExperimentBucket:
          e.business_verification_directional_exp_bucket,
        enterpriseID: e == null ? void 0 : e.enterprise_id,
        isPagelessAdvertiser: e == null ? void 0 : e.is_pageless_advertiser,
        linkedCatalogExists: e == null ? void 0 : e.linked_catalog_exists,
      };
    }
    function d(e) {
      var t = r("BrandValidator.brands").validateProperties(e);
      t &&
        r("forEachObject")(t, function (t, n) {
          r("FBLogger")("ads").mustfix(
            "brand %s: %s %s: %s",
            e.id,
            n,
            t.text != null ? t.text.toString() : "",
            t.value != null && typeof t.value == "object"
              ? t.value.toString()
              : "",
          );
        });
    }
    ((l.formatSelectedFields = e),
      (l.fromAPI = s),
      (l.getDAOParamsForUpdate = u));
  },
  98,
);
