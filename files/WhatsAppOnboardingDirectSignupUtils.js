__d(
  "WhatsAppOnboardingDirectSignupUtils",
  [
    "BizMsgPlatformUriBuilders",
    "ReactEventHelpers",
    "URI",
    "XAdsHelpCenterControllerRouteBuilder",
    "XBillingHubControllerRouteBuilder",
    "XBusinessDirectSupportHomeControllerRouteBuilder",
    "XDeveloperBugsHomeController",
    "XDeveloperSocialTechnologiesControllerRouteBuilder",
    "XDeveloperSupportHomeFunnelEntryController",
    "isNullish",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        "account_alerts",
        "account_review_update",
        "account_update",
        "calls",
        "message_template_quality_update",
        "message_template_status_update",
        "messages",
        "phone_number_name_update",
        "phone_number_quality_update",
        "security",
      ],
      u = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)("whatsapp/pricing")
          .build()
          .toString();
      },
      c = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/business-management-api/message-templates",
        )
          .build()
          .toString();
      },
      d = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)("whatsapp/cloud-api")
          .build()
          .toString();
      },
      m = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilderV2)(
          "business-messaging",
          "whatsapp/webhooks/overview",
        )
          .build()
          .toString();
      },
      p = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilderV2)(
          "business-messaging",
          "whatsapp/messages/send-messages",
        )
          .build()
          .toString();
      },
      _ = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "graph-api",
          "webhooks",
        ])
          .build()
          .toString();
      },
      f = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "graph-api",
          "webhooks",
          "getting-started",
        ])
          .setFragment("mtls-for-webhooks")
          .build()
          .toString();
      },
      g = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "graph-api",
          "webhooks",
          "getting-started",
        ])
          .setFragment("configure-webhooks-product")
          .build()
          .toString();
      },
      h = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t)
          .setParams({
            app_id: t,
            page: "whatsapp-business",
            tab: "wa-settings",
            business_id: n,
            phone_number_id: r != null ? r : "",
            use_case_enum: "WHATSAPP_BUSINESS_MESSAGING",
          })
          .build();
      },
      y = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t)
          .setParams({
            app_id: t,
            page: "whatsapp-business",
            tab: "wa-configurations",
            business_id: n,
            phone_number_id: r != null ? r : "",
            use_case_enum: "WHATSAPP_BUSINESS_MESSAGING",
          })
          .build();
      },
      C = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "wa-configurations-v2",
          r,
        ).build();
      },
      b = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t, n, "webhooks")
          .setParams({
            app_id: t,
            business_id: n,
            selected_tab: r != null ? r : void 0,
          })
          .build();
      },
      v = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t)
          .setParams({
            app_id: t,
            page: "whatsapp-business",
            tab: "onboard-customers",
            business_id: n,
          })
          .build();
      },
      S = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t)
          .setParams({
            app_id: t,
            page: "whatsapp-business",
            tab: "onboard-v2",
            business_id: n,
            use_case_enum: "WHATSAPP_BUSINESS_MESSAGING",
          })
          .build();
      },
      R = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "wa-resources",
          "WHATSAPP_BUSINESS_MESSAGING",
        ).build();
      },
      L = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "graph-api/webhooks/reference/" + t,
        )
          .setFragment(n)
          .build();
      },
      E = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/cloud-api",
        ).build();
      },
      k = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "whatsapp",
          "marketing-messages-lite-api",
        ]).build();
      },
      I = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "marketing-api",
          "conversions-api",
          "business-messaging",
        ]).build();
      },
      T = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)([
          "marketing-api",
          "ad-creative",
          "messaging-ads",
          "click-to-whatsapp",
        ]).build();
      },
      D = "2041148702652965",
      x = function () {
        var t;
        return new (e || (e = r("URI")))(
          (t = r("XAdsHelpCenterControllerRouteBuilder").buildUri({
            subpath: D,
          })) == null ||
            (t = t.removeSubdomain()) == null ||
            (t = t.setDomain("facebook.com")) == null ||
            (t = t.getQualifiedUri()) == null
            ? void 0
            : t.toString(),
        );
      },
      $ = function () {
        var t;
        return new (e || (e = r("URI")))(
          (t = r("XDeveloperSocialTechnologiesControllerRouteBuilder").buildUri(
            { path: "marketing-api" },
          )) == null || (t = t.getQualifiedUri()) == null
            ? void 0
            : t.toString(),
        );
      },
      P = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "app-review",
          "submissions",
        )
          .setParams({ app_id: t, ref: "whatsapp-onboarding" })
          .build()
          .toString();
      },
      N = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "fb-login",
          "settings",
        ).build();
      },
      M = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "business-login",
          "settings",
        ).build();
      },
      w = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "roles",
          "roles",
        )
          .build()
          .toString();
      },
      A = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "wa-dev-console",
          r,
        ).build();
      },
      F = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "api-testing",
          r,
        ).build();
      },
      O = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "api-testing-v2",
          r,
        ).build();
      },
      B = function (t, n, r, o) {
        return (r === void 0 && (r = !1), r ? F(t, n, o) : A(t, n, o));
      },
      W = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "wa-dev-quickstart",
        )
          .build()
          .toString();
      },
      q = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "overview",
        ).build();
      },
      U = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "business-verification",
        )
          .build()
          .toString();
      },
      V = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t, n, "go_live")
          .build()
          .toString();
      },
      H = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "whats-next",
        )
          .build()
          .toString();
      },
      G = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "onboard",
        )
          .build()
          .toString();
      },
      z = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "onboard-v2",
        )
          .build()
          .toString();
      },
      j = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "onboard",
        )
          .setParams({ app_id: t, view: "access-verification" })
          .build()
          .toString();
      },
      K = function (t) {
        return new (o("BizMsgPlatformUriBuilders").BusinessManagerUriBuilder)({
          businessID: t,
          tab: "security",
        })
          .build()
          .toString();
      },
      Q = function (t) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizSuiteSettingsSecurityCenterUriBuilder)({ businessID: t })
          .build()
          .toString();
      },
      X = function (n) {
        var t;
        return new (e || (e = r("URI")))(
          (t = r("XBillingHubControllerRouteBuilder")
            .buildUri({
              business_id: n,
              placement: "whatsapp_ads",
              account_type: "whatsapp-business-account",
            })
            .getQualifiedUri()) == null ||
            (t = t.setSubDomain("business")) == null
            ? void 0
            : t.toString(),
        );
      },
      Y = function (t) {
        return new (o("BizMsgPlatformUriBuilders").BusinessManagerUriBuilder)({
          businessID: t,
          tab: "payment-methods",
        }).build();
      },
      J = function (t, n) {
        return new (o("BizMsgPlatformUriBuilders").BusinessManagerUriBuilder)({
          businessID: t,
          wabaID: n,
          tab: "whatsapp-business-accounts",
        })
          .build()
          .addQueryData({ tab: "whatsapp_settings" });
      },
      Z = function (t) {
        return new (o("BizMsgPlatformUriBuilders").BusinessManagerUriBuilder)({
          businessID: t,
          tab: "system-users",
        }).build();
      },
      ee = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).WhatsAppBusinessAccountManagerUriBuilder)({
          businessID: t,
          tab: n != null ? n : "home",
        }).build();
      },
      te = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).WhatsAppBusinessAccountManagerUriBuilder)({
          businessID: t,
          tab: n != null ? n : "insights",
        }).build();
      },
      ne = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).WhatsAppBusinessAccountManagerUriBuilder)({
          businessID: t,
          tab: n != null ? n : "message-templates",
        }).build();
      },
      re = function (t, n, r) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).WhatsAppBusinessAccountManagerUriBuilder)({
          businessID: n,
          wabaID: t,
          tab: r != null ? r : "phone-numbers",
        })
          .build()
          .toString();
      };
    function oe(e, t, n, a, i, l, s) {
      var u = r("isNullish")(e) ? "" : e,
        c = l === !0 ? a : i === !0 ? "" + n + a : "",
        d = r("isNullish")(t) ? "<access token>" : t;
      return o("ReactEventHelpers").isMac
        ? "curl -i -X POST \\\n  https://graph.facebook.com/v" +
            s +
            "/" +
            u +
            "/messages \\\n  -H 'Authorization: Bearer " +
            d +
            '\' \\\n  -H \'Content-Type: application/json\' \\\n  -d \'{ "messaging_product": "whatsapp", "to": "' +
            c +
            '", "type": "template", "template": { "name": "hello_world", "language": { "code": "en_US" } } }\''
        : "curl -i -X POST `\n  https://graph.facebook.com/v" +
            s +
            "/" +
            u +
            "/messages `\n  -H 'Authorization: Bearer " +
            d +
            '\' `\n  -H \'Content-Type: application/json\' `\n  -d \'{ \\"messaging_product\\": \\"whatsapp\\", \\"to\\": \\"' +
            c +
            '\\", \\"type\\": \\"template\\", \\"template\\": { \\"name\\": \\"hello_world\\", \\"language\\": { \\"code\\": \\"en_US\\" } } }\'';
    }
    var ae = function (t, n, r) {
        r.logEvent(t, { phoneNumber: JSON.stringify(n) }, 2);
      },
      ie = function (t, n, r, o) {
        r.logEvent(
          t,
          o == null
            ? { phoneNumber: JSON.stringify(n) }
            : { exception: JSON.stringify(o), phoneNumber: JSON.stringify(n) },
          3,
        );
      },
      le = function (t) {
        var e = [];
        for (var n of t == null ? void 0 : t.values())
          n.forEach(function (t) {
            (t.use_custom_rendering ===
              "show_free_tier_removal_banner_warning_add_payment" ||
              t.use_custom_rendering ===
                "show_free_tier_removal_banner_warning_review_payment") &&
              e.push(t);
          });
        if ((e == null ? void 0 : e.length) > 0) {
          var r = e.filter(function (e) {
            return (
              e.use_custom_rendering ===
              "show_free_tier_removal_banner_warning_add_payment"
            );
          });
          return (r == null ? void 0 : r.length) > 0 ? r[0] : e[0];
        }
        return null;
      },
      se = function (t) {
        var e = t.filter(function (e) {
          return (
            e.use_custom_rendering !==
              "show_free_tier_removal_banner_warning_add_payment" &&
            e.use_custom_rendering !==
              "show_free_tier_removal_banner_warning_review_payment"
          );
        });
        return e.length > 0;
      },
      ue = function (t) {
        return t.find(function (e) {
          return e.use_custom_rendering === "partner_onboarding_disabled";
        });
      },
      ce = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "facebook-login/security",
        )
          .setFragment("https")
          .build()
          .toString();
      },
      de = function () {
        return new (e || (e = r("URI")))(
          "https://www.facebook.com/business/help/2058515294227817",
        ).setSubdomain("www");
      },
      me = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "development/release/access-verification",
        )
          .build()
          .toString();
      },
      pe = function () {
        return new (e || (e = r("URI")))("https://bmpartnerportal.com/");
      },
      _e = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "settings",
          "basic",
        ).build();
      },
      fe = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "development/create-an-app/app-dashboard/app-categories",
        ).build();
      },
      ge = function (t) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).WhatsAppBusinessAccountManagerUriBuilder)({
          businessID: t,
          tab: "flows",
        }).build();
      },
      he = function () {
        return r("XDeveloperSupportHomeFunnelEntryController")
          .getURIBuilder()
          .getURI();
      },
      ye = function () {
        return r("XDeveloperBugsHomeController").getURIBuilder().getURI();
      },
      Ce = function () {
        return new (e || (e = r("URI")))()
          .setDomain("facebook.com")
          .setSubdomain("www")
          .setPath("/business/marketing-partners/become-a-partner")
          .setProtocol("https");
      },
      be = function (n) {
        var t;
        return new (e || (e = r("URI")))(
          (t = r("XBusinessDirectSupportHomeControllerRouteBuilder")
            .buildUri({ business_id: n, call_site: "source_app_dashboard" })
            .getQualifiedUri()) == null ||
            (t = t.setSubDomain("business")) == null
            ? void 0
            : t.toString(),
        );
      },
      ve = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(t)
          .setParams({
            app_id: t,
            page: "whatsapp-business",
            tab: "partner-solutions",
            business_id: n,
            use_case_enum: "WHATSAPP_BUSINESS_MESSAGING",
          })
          .build();
      },
      Se = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "es-integration",
          "WHATSAPP_BUSINESS_MESSAGING",
        ).build();
      },
      Re = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "business-login",
          "configurations",
        ).build();
      },
      Le = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "facebook-login/facebook-login-for-business/",
        ).build();
      },
      Ee = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/cloud-api/ai-enabled-numbers",
        ).build();
      },
      ke = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/cloud-api/phone-numbers/conversational-components",
        ).build();
      },
      Ie = function () {
        return new (e || (e = r("URI")))()
          .setDomain("facebook.com")
          .setSubdomain("www")
          .setPath("/business/help/896873687365001")
          .setProtocol("https");
      },
      Te = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/solution-providers/get-started-for-tech-providers",
        )
          .build()
          .toString();
      },
      De = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/solution-providers/measurement-partners",
        )
          .build()
          .toString();
      },
      xe = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilderV2)(
          "business-messaging",
          "whatsapp/access-tokens",
        )
          .setFragment("system-user-access-tokens")
          .build()
          .toString();
      },
      $e = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilderV2)(
          "business-messaging",
          "whatsapp/reference/whatsapp-business-account/subscribed-apps-api",
        )
          .setFragment("post-version-waba-id-subscribed-apps")
          .build()
          .toString();
      },
      Pe = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilderV2)(
          "business-messaging",
          "whatsapp/business-phone-numbers/registration",
        )
          .build()
          .toString();
      },
      Ne = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "graph-api/reference/whats-app-business-account",
        )
          .build()
          .toString();
      },
      Me = function (t, n) {
        var e;
        return (e = t.find(function (e) {
          var t = e.phoneNumberID;
          return !n.has(t);
        })) != null
          ? e
          : null;
      },
      we = function () {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
          "whatsapp/account-sharing",
        ).build();
      },
      Ae = function () {
        return new (e || (e = r("URI")))()
          .setDomain("facebook.com")
          .setSubdomain("developers")
          .setPath("/docs/whatsapp/cloud-api/calling/sandbox")
          .setProtocol("https");
      },
      Fe = function (t, n) {
        return new (o(
          "BizMsgPlatformUriBuilders",
        ).BizMsgPlatformDeveloperAppControllerUriBuilder)(
          t,
          n,
          "whatsapp-business",
          "partner-tools",
        )
          .build()
          .toString();
      };
    ((l.REQUIRED_WEBHOOK_FIELDS = s),
      (l.getWhatsAppPricingURI = u),
      (l.getWhatsAppAboutMessageTemplatesURI = c),
      (l.getWhatsAppDocumentationLink = d),
      (l.getWebhookLearnMoreLink = m),
      (l.getSendMessagesLink = p),
      (l.getWebhookDocumentationLink = _),
      (l.getWebhookmTLSLearnMoreLink = f),
      (l.getIncludeValuesLearnMoreLink = g),
      (l.getConfigurationWithSelectedPhoneNumberURI = h),
      (l.getConfigurationV2TabURI = y),
      (l.getConfigurationsV2TabURI = C),
      (l.getWebhooksProductURI = b),
      (l.getOnboardCustomersURI = v),
      (l.getPartnerOnboardV2URI = S),
      (l.getDeveloperResourcesURI = R),
      (l.getWebhookDocsURI = L),
      (l.getCAPIDocsURI = E),
      (l.getMMLiteOnboardingGuideLink = k),
      (l.getCapiOnboardingGuideLink = I),
      (l.getMapiOnboardingGuideLink = T),
      (l.getCapiLearnMoreLink = x),
      (l.getMapiLearnMoreLink = $),
      (l.getDeveloperPortalAppReviewRequestsURI = P),
      (l.getDeveloperPortalFacebookLoginSettingsURI = N),
      (l.getDeveloperPortalFacebookLoginForBusinessSettingsURI = M),
      (l.getDeveloperPortalAdminRolesURI = w),
      (l.getDeveloperPortalWhatsAppDevConsoleURI = A),
      (l.getDeveloperPortalWhatsAppApiTestingURI = F),
      (l.getDeveloperPortalWhatsAppApiTestingV2URI = O),
      (l.getDeveloperPortalWhatsAppURI = B),
      (l.getDeveloperPortalWhatsAppQuickstartURI = W),
      (l.getDeveloperPortalWhatsAppOverviewURI = q),
      (l.getDeveloperPortalWhatsAppBusinessVerificationURI = U),
      (l.getDeveloperPortalWhatsAppGoLiveURI = V),
      (l.getDeveloperPortalWhatsAppWhatsNextURI = H),
      (l.getDeveloperPortalWhatsApp3PDOnboardingURI = G),
      (l.getDeveloperPortalWhatsApp3PDOnboardingV2URI = z),
      (l.getDeveloperPortalWhatsAppTechProviderOnboardingAccessVerificationURI =
        j),
      (l.getBusinessManagerVerificationPageURI = K),
      (l.getBizSuiteSettingsSecurityCenterPageURI = Q),
      (l.getBillingHubPaymentURI = X),
      (l.getBusinessManagerPaymentsPageURI = Y),
      (l.getBusinessManagerWhatsAppAccountSettingsURI = J),
      (l.getBusinessSystemUserURI = Z),
      (l.getWabaOverviewURI = ee),
      (l.getWabaMetricsURI = te),
      (l.getMessageTemplateURI = ne),
      (l.getWabaManagementURI = re),
      (l.createSendMessageCurlCommand = oe),
      (l.onRegisterSubscribeSuccess = ae),
      (l.onRegisterSubscribeFail = ie),
      (l.getShowFreeTierRemovalBannerAlertUtil = le),
      (l.hasNonShowFreeTierRemovalBannertAlertsUtil = se),
      (l.getShowPartnerOnboardingDisabledBannerAlertUtil = ue),
      (l.getDevDocsFBLoginSDKSecurityHttpsURI = ce),
      (l.getBusinessVerificationHelpCenterURI = de),
      (l.getDevDocsAccessVerificationURI = me),
      (l.getWhatsAppPartnerPortalURI = pe),
      (l.getAppBasicSettingsURI = _e),
      (l.getAppCategoryDocsURI = fe),
      (l.getFlowsManagementURI = ge),
      (l.getDeveloperSupportHomeURI = he),
      (l.getDeveloperSupportBugsURI = ye),
      (l.getMetaBusinessPartnerPortalURI = Ce),
      (l.getBusinessDirectSupportURI = be),
      (l.getPartnerSolutionsURI = ve),
      (l.getESIntegrationHelperURI = Se),
      (l.getDeveloperPortalFacebookLoginForBusinessConfigurationsURI = Re),
      (l.getFacebookLoginForBusinessDocsURI = Le),
      (l.getAIEnabledNumbersDevDocsURI = Ee),
      (l.getAIConversationalComponentsDevDocsURI = ke),
      (l.getMetaBusinessQualityRatingURI = Ie),
      (l.getDevDocsTechProviderOnboardingURI = Te),
      (l.getDevDocsMeasurementPartnersURI = De),
      (l.getDevDocsPermanentTokenURI = xe),
      (l.getSubscribedAppsApiDocURI = $e),
      (l.getPhoneNumberRegistrationDocsURI = Pe),
      (l.getAboutWhatsAppBusinessAccountsURI = Ne),
      (l.getFirstSelectableNumber = Me),
      (l.getWhatsAppAccountSharingURI = we),
      (l.getWhatsAppCallingDocsURI = Ae),
      (l.getDeveloperPortalPartnerToolsURI = Fe));
  },
  98,
);
