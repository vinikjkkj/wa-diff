__d(
  "PlatformBusinessOauthDialogWhatsAppFinishFbts",
  [
    "fbt",
    "ConstUriUtils",
    "WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder",
    "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
    "cr:7587",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner Name", t)]);
      },
      _ = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner Name", t)]);
      },
      f = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner name", t)]);
      },
      g = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(n("cr:7587"), {
            href: "https://www.whatsapp.com/legal/commerce-policy/",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      h = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            c.jsx(n("cr:7587"), {
              href: "https://www.whatsapp.com/legal/commerce-policy/",
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
          s._implicitParam(
            "=m6",
            c.jsx(n("cr:7587"), {
              href: t,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      y = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("newline", c.jsx("br", {})),
          s._param("second newline", c.jsx("br", {})),
          s._param(
            "Virtual Phone number that we assigned as part of Embedded Signup flow.",
            c.jsx("strong", { children: t }),
          ),
          s._implicitParam(
            "=m2",
            c.jsx(n("cr:7587"), {
              href: "https://www.whatsapp.com/legal/commerce-policy/",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      C = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(n("cr:7587"), {
            href:
              (e = r("WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder")
                .buildUri({ path: "commerce-policy" })
                .qualifyDomain(
                  o("ConstUriUtils").getUri("https://whatsapp.com/"),
                )) == null
                ? void 0
                : e.toString(),
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      b = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          c.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
      ]),
      v = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          c.jsx(n("cr:7587"), {
            href: "https://business.facebook.com/latest/settings/authorizations_verifications",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      S = function (t) {
        var e;
        return s._(/*BTDS*/ "", [
          s._param(
            "Virtual Phone number that we assigned as part of Embedded Signup flow.",
            c.jsx("strong", { children: t }),
          ),
          s._implicitParam(
            "=m4",
            c.jsx(n("cr:7587"), {
              href:
                (e = r("WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder")
                  .buildUri({ path: "commerce-policy" })
                  .qualifyDomain(
                    o("ConstUriUtils").getUri("https://whatsapp.com/"),
                  )) == null
                  ? void 0
                  : e.toString(),
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      R = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Virtual Phone number that we assigned as part of Embedded Signup flow.",
            c.jsx("strong", { children: t }),
          ),
        ]);
      },
      L = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Virtual Phone number that we assigned as part of Embedded Signup flow.",
            c.jsx("strong", { children: t }),
          ),
          s._param("newline", c.jsx("br", {})),
          s._param("secondline", c.jsx("br", {})),
          s._implicitParam(
            "=m5",
            c.jsx("strong", {
              children: s._(/*BTDS*/ "", [s._param("partner name", n)]),
            }),
          ),
        ]);
      },
      E = function (t, n) {
        return (
          n === void 0 && (n = !1),
          n
            ? s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m0",
                  c.jsx("strong", {
                    children: s._(/*BTDS*/ "", [s._param("partner name", t)]),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [s._param("partner name", t)])
        );
      },
      k = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Virtual Phone number that we assigned as part of Embedded Signup flow.",
            c.jsx("strong", { children: t }),
          ),
          s._param("newline", c.jsx("br", {})),
          s._param("secondline", c.jsx("br", {})),
          s._param("partner name", n),
        ]);
      },
      I = s._(/*BTDS*/ ""),
      T = function (t) {
        var e;
        return s._(/*BTDS*/ "", [
          s._param("Partner name", t),
          s._implicitParam(
            "=m3",
            c.jsx(n("cr:7587"), {
              href:
                (e = r("WAXWhatsAppLegalSingleDocWAUIControllerRouteBuilder")
                  .buildUri({ path: "commerce-policy" })
                  .qualifyDomain(
                    o("ConstUriUtils").getUri("https://whatsapp.com/"),
                  )) == null
                  ? void 0
                  : e.toString(),
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      D = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(n("cr:7587"), {
            href: "https://www.whatsapp.com/legal/commerce-policy/",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      x = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(n("cr:7587"), {
            href: "https://www.whatsapp.com/legal/commerce-policy/",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      $ = function (t) {
        return (t === void 0 && (t = !1), t ? x : D);
      },
      P = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner name", t)]);
      },
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Partner name", t),
          s._param("WABA name", n),
        ]);
      },
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ "");
    function q() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    q.displayName = q.name + " [from " + i.id + "]";
    function U() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    U.displayName = U.name + " [from " + i.id + "]";
    function V() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    V.displayName = V.name + " [from " + i.id + "]";
    var H = function (t) {
        var e = t.toLocaleString();
        return s._(/*BTDS*/ "", [s._plural(t), s._param("num_messages", e)]);
      },
      G = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("assigned_number", R(t)),
          s._implicitParam(
            "=m3",
            c.jsx("strong", {
              children: s._(/*BTDS*/ "", [s._param("5_messages", H(5))]),
            }),
          ),
        ]);
      },
      z = H(5),
      j = s._(/*BTDS*/ "");
    function K() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    K.displayName = K.name + " [from " + i.id + "]";
    var Q = s._(/*BTDS*/ "");
    function X() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    X.displayName = X.name + " [from " + i.id + "]";
    function Y() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    Y.displayName = Y.name + " [from " + i.id + "]";
    function J() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    J.displayName = J.name + " [from " + i.id + "]";
    function Z() {
      var e = r("gkx")("10627");
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    Z.displayName = Z.name + " [from " + i.id + "]";
    var ee = s._(/*BTDS*/ ""),
      te = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Learn more link", t),
          s._implicitParam(
            "=m1",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m4",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      ne = function (t, o) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m1",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
          s._implicitParam(
            "=m4",
            c.jsx(n("cr:7587"), {
              href: o,
              target: "_blank",
              onClick: function () {
                return r(
                  "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                ).dispatch(
                  {
                    action:
                      "WHATSAPP_SIGNUP_FINISHED_STEP_BIZ_VERIFICATION_CLICK",
                    actionPayload: { businessID: t },
                  },
                  {
                    line: "577",
                    module: "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                    moduleID: i.id,
                  },
                );
              },
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = function (t, n, r) {
        return s._(/*BTDS*/ "", [
          s._param("Application name", t),
          s._param("privacy policy link", n),
          s._param("terms of service link", r),
        ]);
      },
      le = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Application name", t),
          s._param("terms or policy link", n),
        ]);
      },
      se = function () {
        return r("gkx")("26370")
          ? s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m2",
                c.jsx(n("cr:7587"), {
                  href: "https://www.whatsapp.com/legal/WhatsApp-Terms-for-WhatsApp-Business-Platform",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "WHATSAPP_TERMS_LINK_CLICK" },
                      {
                        line: "625",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m4",
                c.jsx(n("cr:7587"), {
                  href: "https://business.facebook.com/legal/terms",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "FACEBOOK_TERMS_LINK_CLICK" },
                      {
                        line: "637",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m6",
                c.jsx(n("cr:7587"), {
                  href: "https://www.facebook.com/legal/terms/businesstools/",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "BUSINESS_TOOLS_TERMS_OF_SERVICE_LINK_CLICK" },
                      {
                        line: "649",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])
          : s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m2",
                c.jsx(n("cr:7587"), {
                  href: "https://www.whatsapp.com/legal/business-terms",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "WHATSAPP_TERMS_LINK_CLICK" },
                      {
                        line: "664",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m4",
                c.jsx(n("cr:7587"), {
                  href: "https://business.facebook.com/legal/terms",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "FACEBOOK_TERMS_LINK_CLICK" },
                      {
                        line: "676",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
              s._implicitParam(
                "=m6",
                c.jsx(n("cr:7587"), {
                  href: "https://www.facebook.com/legal/terms/businesstools/",
                  onClick: function () {
                    r(
                      "WhatsAppBusinessApiBusinessLoginStateLogFunnelAction",
                    ).dispatch(
                      { action: "BUSINESS_TOOLS_TERMS_OF_SERVICE_LINK_CLICK" },
                      {
                        line: "688",
                        module:
                          "PlatformBusinessOauthDialogWhatsAppFinishFbts.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  target: "_blank",
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]);
      },
      ue = s._(/*BTDS*/ ""),
      ce = s._(/*BTDS*/ ""),
      de = s._(/*BTDS*/ ""),
      me = s._(/*BTDS*/ ""),
      pe = s._(/*BTDS*/ ""),
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = s._(/*BTDS*/ ""),
      he = s._(/*BTDS*/ ""),
      ye = s._(/*BTDS*/ ""),
      Ce = s._(/*BTDS*/ ""),
      be = s._(/*BTDS*/ ""),
      ve = s._(/*BTDS*/ ""),
      Se = s._(/*BTDS*/ ""),
      Re = function (t) {
        return (t === void 0 && (t = !1), t ? s._(/*BTDS*/ "") : Se);
      },
      Le = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner name", t)]);
      },
      Ee = function (t) {
        return s._(/*BTDS*/ "", [s._param("Partner name", t)]);
      },
      ke = s._(/*BTDS*/ ""),
      Ie = s._(/*BTDS*/ ""),
      Te = s._(/*BTDS*/ ""),
      De = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the partner business is onboarding with.", t),
          s._param("Learn more link", n),
          s._implicitParam(
            "=m0",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      xe = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the partner business is onboarding with.", t),
          s._implicitParam(
            "=m0",
            c.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      $e = s._(/*BTDS*/ ""),
      Pe = s._(/*BTDS*/ ""),
      Ne = s._(/*BTDS*/ ""),
      Me = s._(/*BTDS*/ ""),
      we = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          c.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
        s._implicitParam(
          "=m3",
          c.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
      ]),
      Ae = s._(/*BTDS*/ ""),
      Fe = s._(/*BTDS*/ ""),
      Oe = s._(/*BTDS*/ ""),
      Be = s._(/*BTDS*/ "");
    ((l.WHATSAPP_SIGNUP_FINISHED_STEP_HEADING_V2 = d),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_HEADING_ALMOST_READY_TO_CHAT = m),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_GRANT_ONLY_API_ACCESS_HEADING = p),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_GRANT_ONLY_API_ACCESS_SUBHEADING = _),
      (l.whatsAppSignupFinishedStepHeadingCoex = f),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SUBHEADING_V2 = g),
      (l.whatsAppSignupFinishedStepSubheadingWithEventSharing = h),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SUBHEADING_WITH_VIRTUAL_NUMBER_V2_EXPIRY =
        y),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SUBHEADING_V2_FOR_ONLINE_GAMBLING = C),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_ONLINE_GAMBLING_TEXT = b),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_ONLING_GAMBLING_WITH_PERMS_LINK = v),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SUBHEADING_WITH_VIRTUAL_NUMBER_V2_FOR_ONLINE_GAMBLING_EXPIRY =
        S),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SUBHEADING_WITH_VIRTUAL_NUMBER_EXPIRY_FOR_LOW_TRUST_TIER =
        R),
      (l.getSubHeadingForLowTrustTierInstantBVWithVirtualNumberExpiry = L),
      (l.subHeadingForSPLBVExpansion = E),
      (l.getSubHeadingForBusinessLockedForVerificationWithVirtualNumberExpiry =
        k),
      (l.WHATSAPP_SIGNUP_MIGRATION_FINISHED_STEP_HEADING_V2 = I),
      (l.waPhoneMigrationFinishScreenSubHeadingForOnlineGambling = T),
      (l.WHATSAPP_SIGNUP_MIGRATION_FINISHED_STEP_SUBHEADING = D),
      (l.getWhatsAppSignupMigrationFinishedStepSubheading = $),
      (l.phoneMigrationNextStep = P),
      (l.WHATSAPP_SIGNUP_MIGRATION_SETUP_COMPLETE = N),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_HEADING = M),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_HEADING_LOW_TRUST_V2 = w),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_WABA_MIGRATION = A),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_HEADING_MID_TRUST_V2 = F),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_MESSAGE_ECHOES_TEXT = O),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_HEADING_ONLINE_GAMBLING = B),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_ONLINE_GAMBLING_REQUEST_PERMISSION_BUTTON_LABEL =
        W),
      (l.getWhatsAppLimitContainerLowTrustMessagingLimitDescription = q),
      (l.getWhatsAppLimitContainerMidTrustMessagingLimitDescription = U),
      (l.getWhatsAppLimitContainerHighTrustMessagingLimitDescription = V),
      (l.getVirtualNumbersSendDescriptionWithExpiry = G),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_1_5_LABEL = z),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_1_250_LABEL = j),
      (l.getWhatsAppSignUpFinishedStepContentStep1KLabel = K),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_1_100k_LABEL = Q),
      (l.getWhatsAppSignupFinishedLowTrustStepContentStep1Description = X),
      (l.getWhatsAppSignupFinishedLowTrustWabaMigrationDescription = Y),
      (l.getWhatsAppSignupFinishedMidTrustStepContentStep1Description = J),
      (l.getWhatsAppSignupFinishedMidTrustWabaMigrationDescription = Z),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_CONTENT_STEP_2_LABEL = ee),
      (l.whatsappSignupFinishedStepContentStep1 = te),
      (l.whatsappSignupFinishedStepContentStep2 = ne),
      (l.META_CLOUD_API_TERMS = re),
      (l.PRIVACY_POLICY = oe),
      (l.TERMS = ae),
      (l.appPrivacyPolicyAndTermsLink = ie),
      (l.appPrivacyPolicyOrTermsLink = le),
      (l.termsAndConditionsStatement = se),
      (l.RETRY_SAVING = ue),
      (l.NEXT_LABEL = ce),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SAVE_ERROR_HEADING = de),
      (l.WHATSAPP_SIGNUP_FINISHED_STEP_SAVE_ERROR_SUBHEADING = me),
      (l.META_BUSINESS_LABEL = pe),
      (l.FORK_LABEL = _e),
      (l.QR_STEP_LABEL = fe),
      (l.WHATSAPP_BUSINESS_SELECTION_LABEL = ge),
      (l.WHATSAPP_BLOCKER_STEP_LABEL = he),
      (l.WHATSAPP_BUSINESS_PROFILE_LABEL = ye),
      (l.PHONE_NUMBER_LABEL = Ce),
      (l.WHATSAPP_DISPLAY_NAME_LABEL = be),
      (l.EMBEDDED_SIGNUP_SAVE_ERROR = ve),
      (l.getEmbeddedSignupFailedToShareWabaError = Re),
      (l.multiPartnerErrorHeader = Le),
      (l.multiPartnerErrorDescription = Ee),
      (l.COMMERCE_REVIEW = ke),
      (l.BUSINESS_VERIFICATION = Ie),
      (l.BUSINESS_VERIFICATION_DESCRIPTION = Te),
      (l.BUSINESS_VERIFICATION_DESCRIPTION_FOR_INSTANT_BV = De),
      (l.BUSINESS_VERIFICATION_DESCRIPTION_FOR_PLBV_DOC_UPLOAD = xe),
      (l.DISPLAY_NAME_REVIEW = $e),
      (l.DISPLAY_NAME_REVIEW_DESCRIPTION = Pe),
      (l.ES_GENERIC_ERROR_HEADING = Ne),
      (l.ES_GENERIC_ERROR_DESC = Me),
      (l.WELCOME_TO_UNIFIED_ONBOARDING_DESCRIPTION = we),
      (l.BUSINESS_INFORMATION = Ae),
      (l.BUSINESS_ASSETS = Fe),
      (l.CONFIRM_SUBSCRIBERS = Oe),
      (l.GROW_AUDIENCE = Be));
  },
  226,
);
