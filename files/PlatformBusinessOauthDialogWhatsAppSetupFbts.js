__d(
  "PlatformBusinessOauthDialogWhatsAppSetupFbts",
  [
    "fbt",
    "Text.react",
    "WhatsAppBizxPlatformL10nUtils",
    "cr:7587",
    "cr:7589",
    "cr:7590",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = function (t) {
        if ((t === void 0 && (t = !1), t)) return j;
      },
      Q = s._(/*BTDS*/ ""),
      X = s._(/*BTDS*/ ""),
      Y = function (t) {
        return (t === void 0 && (t = !1), t ? X : Q);
      },
      J = s._(/*BTDS*/ ""),
      Z = s._(/*BTDS*/ ""),
      ee = s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ ""),
      ne = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of business integrating with", t),
        ]);
      },
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = s._(/*BTDS*/ ""),
      le = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Business Solution Provider (BSP)", t),
        ]);
      },
      se = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of business integrating with", t),
        ]);
      },
      ue = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of business integrating with", t),
        ]);
      },
      ce = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of business integrating with", t),
        ]);
      },
      de = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of first business integrating with ", t),
          s._param("Working with multipartner business", n),
          s._param("First business sharing permissinos", t),
          s._param("Sharing permissions also with multipartner business", n),
        ]);
      },
      me = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Business Solution Provider (BSP)", t),
        ]);
      },
      pe = s._(/*BTDS*/ ""),
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = s._(/*BTDS*/ ""),
      he = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Main Partner", t),
          s._param(
            "and the name of the Secondary Partner",
            n != null ? "and " + n : null,
          ),
        ]);
      },
      ye = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Main Partner", t),
          s._param(
            "and the name of the Secondary Partner",
            n != null ? "and " + n : null,
          ),
        ]);
      },
      Ce = function (t) {
        return s._(/*BTDS*/ "", [s._param("Name of the Main Partner", t)]);
      },
      be = function (t, n) {
        return n != null
          ? s._(/*BTDS*/ "", [
              s._param("Name of the Main Partner", t),
              s._param("Name of the Secondary Partner", n),
            ])
          : s._(/*BTDS*/ "", [s._param("Name of the Main Partner", t)]);
      },
      ve = s._(/*BTDS*/ ""),
      Se = s._(/*BTDS*/ ""),
      Re = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Business Solution Provider (BSP)", t),
        ]);
      },
      Le = function (t) {
        return s._(/*BTDS*/ "", [
          s._param("Name of the Business Solution Provider (BSP)", t),
        ]);
      },
      Ee = s._(/*BTDS*/ ""),
      ke = s._(/*BTDS*/ ""),
      Ie = s._(/*BTDS*/ ""),
      Te = s._(/*BTDS*/ ""),
      De = s._(/*BTDS*/ ""),
      xe = s._(/*BTDS*/ ""),
      $e = s._(/*BTDS*/ ""),
      Pe = s._(/*BTDS*/ ""),
      Ne = s._(/*BTDS*/ ""),
      Me = s._(/*BTDS*/ ""),
      we = s._(/*BTDS*/ ""),
      Ae = s._(/*BTDS*/ ""),
      Fe = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            u.jsx("div", {
              className: "x1e56ztr",
              children: s._(/*BTDS*/ "", [
                s._param("Name of partner sharing data", t),
              ]),
            }),
          ),
        ]);
      },
      Oe = s._(/*BTDS*/ ""),
      Be = s._(/*BTDS*/ ""),
      We = s._(/*BTDS*/ ""),
      qe = s._(/*BTDS*/ ""),
      Ue = s._(/*BTDS*/ ""),
      Ve = s._(/*BTDS*/ ""),
      He = s._(/*BTDS*/ ""),
      Ge = s._(/*BTDS*/ ""),
      ze = s._(/*BTDS*/ ""),
      je = s._(/*BTDS*/ ""),
      Ke = s._(/*BTDS*/ ""),
      Qe = s._(/*BTDS*/ ""),
      Xe = s._(/*BTDS*/ ""),
      Ye = s._(/*BTDS*/ ""),
      Je = s._(/*BTDS*/ ""),
      Ze = s._(/*BTDS*/ ""),
      et = s._(/*BTDS*/ ""),
      tt = s._(/*BTDS*/ ""),
      nt = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
      ]),
      rt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(n("cr:7587"), {
              href: t,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      ot = s._(/*BTDS*/ ""),
      at = s._(/*BTDS*/ ""),
      it = s._(/*BTDS*/ ""),
      lt = s._(/*BTDS*/ ""),
      st = s._(/*BTDS*/ ""),
      ut = s._(/*BTDS*/ ""),
      ct = s._(/*BTDS*/ ""),
      dt = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
          s._implicitParam(
            "=m1",
            u.jsx(r("Text.react"), {
              className: "x1fp01tm x1nxh6w3 x1iog12x",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      mt = s._(/*BTDS*/ ""),
      pt = s._(/*BTDS*/ ""),
      _t = s._(/*BTDS*/ ""),
      ft = s._(/*BTDS*/ ""),
      gt = s._(/*BTDS*/ ""),
      ht = s._(/*BTDS*/ ""),
      yt = s._(/*BTDS*/ ""),
      Ct = s._(/*BTDS*/ ""),
      bt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [s._param("time remaining", t)]),
            }),
          ),
        ]);
      },
      vt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(n("cr:7587"), {
              "data-testid": void 0,
              onClick: t,
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      St = s._(/*BTDS*/ ""),
      Rt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(n("cr:7587"), {
              href: t,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      Lt = s._(/*BTDS*/ ""),
      Et = s._(/*BTDS*/ ""),
      kt = s._(/*BTDS*/ ""),
      It = s._(/*BTDS*/ ""),
      Tt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            u.jsx("div", {
              className: "xkpwil5 x1e56ztr x117nqv4",
              children: s._(/*BTDS*/ ""),
            }),
          ),
          s._implicitParam(
            "=m3",
            u.jsx(n("cr:7587"), {
              href: t,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      Dt = function (t) {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m0",
            u.jsx(n("cr:7590"), {
              content: Tt(t),
              position: "below",
              children: s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m1",
                  u.jsx(n("cr:7589"), { children: s._(/*BTDS*/ "") }),
                ),
              ]),
            }),
          ),
        ]);
      },
      xt = s._(/*BTDS*/ ""),
      $t = s._(/*BTDS*/ ""),
      Pt = s._(/*BTDS*/ ""),
      Nt = s._(/*BTDS*/ ""),
      Mt = s._(/*BTDS*/ ""),
      wt = s._(/*BTDS*/ ""),
      At = s._(/*BTDS*/ ""),
      Ft = s._(/*BTDS*/ ""),
      Ot = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
        ]);
      },
      Bt = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
        ]);
      },
      Wt = function (t) {
        return s._(/*BTDS*/ "", [
          s._param(
            "phone number",
            o("WhatsAppBizxPlatformL10nUtils").isolateLTR(t),
          ),
        ]);
      },
      qt = s._(/*BTDS*/ ""),
      Ut = s._(/*BTDS*/ ""),
      Vt = s._(/*BTDS*/ ""),
      Ht = s._(/*BTDS*/ ""),
      Gt = s._(/*BTDS*/ ""),
      zt = s._(/*BTDS*/ "");
    ((l.GET_STARTED_BUTTON = c),
      (l.FINISH_BUTTON = d),
      (l.SAVE_STEP_LABEL = m),
      (l.MESSAGING_CUSTOMER_BASE_STEP_LABEL = p),
      (l.FINISH_STEP_LABEL = _),
      (l.FINISH_BUTTON_WITH_PAYMENT = f),
      (l.FINISH_BUTTON_WITH_UPLOAD_DOCUMENT = g),
      (l.FINISH_BUTTON_WITH_VIEW_SETUP_GUIDANCE = h),
      (l.FINISH_BUTTON_WITH_ALIPAY_BV = y),
      (l.FINISH_BUTTON_WITH_CONTINUE_SETUP = C),
      (l.FINISH_BUTTON_WITH_CONTINUE_TO_CAMPAIGN_CREATION = b),
      (l.CANCEL_BUTTON = v),
      (l.CONTINUE_TO_STEP_2_BUTTON = S),
      (l.CONTINUE_TO_STEP_3_BUTTON = R),
      (l.SEND_CODE_BUTTON = L),
      (l.VERIFY_BUTTON = E),
      (l.BUSINESS_NAME_LABEL_TEXT = k),
      (l.BUSINESS_NAME_PLACEHOLDER_TEXT = I),
      (l.BUSINESS_EMAIL_LABEL_TEXT = T),
      (l.BUSINESS_EMAIL_PLACEHOLDER_TEXT = D),
      (l.BUSINESS_EMAIL_DESCRIPTION_TEXT = x),
      (l.BUSINESS_EMAIL_TOOLTIP_TEXT = $),
      (l.BUSINESS_PHONE_LABEL_TEXT = P),
      (l.BUSINESS_PHONE_PLACEHOLDER_TEXT = N),
      (l.BUSINESS_PHONE_ERROR_TEXT = M),
      (l.BUSINESS_WEBSITE_LABEL_TEXT = w),
      (l.BUSINESS_WEBSITE_PLACEHOLDER_TEXT = A),
      (l.BUSINESS_WEBSITE_DESCRIPTION_TEXT = F),
      (l.BUSINESS_WEBSITE_ERROR_TEXT = O),
      (l.EMPTY_TYPEAHEAD_RESULTS_MESSAGE = B),
      (l.BUSINESS_COUNTRY_LABEL_TEXT = W),
      (l.BUSINESS_COUNTRY_PLACEHOLDER_TEXT = q),
      (l.BUSINESS_STREET_ADDRESS_1_LABEL_TEXT = U),
      (l.BUSINESS_STREET_ADDRESS_2_LABEL_TEXT = V),
      (l.BUSINESS_TIMEZONE_LABEL_TEXT = H),
      (l.BUSINESS_TIMEZONE_PLACEHOLDER_TEXT = G),
      (l.BUSINESS_TIMEZONE_TOOLTIP_TEXT = z),
      (l.getOptionalBusinessTimezoneTooltipText = K),
      (l.BUSINESS_TIMEZONE_TOOLTIP_TEXT_ONBOARDING_PLATFORM = Q),
      (l.getBusinessTimezoneTooltipTextOnboardingPlatform = Y),
      (l.BUSINESS_TIMEZONE_TOOLTIP_TEXT_ONBOARDING_PLATFORM_DISABLED = J),
      (l.WHATSAPP_ACCOUNT_NAME_LABEL_TEXT = Z),
      (l.WHATSAPP_ACCOUNT_NAME_ERROR_TEXT = ee),
      (l.WHATSAPP_WELCOME_STEP_HEADING = te),
      (l.whatsappWelcomeStepSubheading = ne),
      (l.WHATSAPP_WELCOME_STEP_CONTENT_HEADING = re),
      (l.WHATSAPP_WELCOME_STEP_CONTENT_LIST_ITEM_1 = oe),
      (l.WHATSAPP_WELCOME_STEP_CONTENT_LIST_ITEM_2 = ae),
      (l.WHATSAPP_WELCOME_STEP_CONTENT_LIST_ITEM_3 = ie),
      (l.whatsappPermissionsStepHeading = le),
      (l.whatsappPermissionsStepSubheading = se),
      (l.whatsappPermissionsStepSubheadingWithBillingPermissionHidden = ue),
      (l.whatsappPermissionsStepSubheadingForMeasurementPartners = ce),
      (l.whatsappPermissionsStepMultiPartnerSubheading = de),
      (l.whatsappPermissionsHeading = me),
      (l.WHATSAPP_ACCOUNT_PERMISSIONS_HEADING = pe),
      (l.PAID_MESSAGING_ACCOUNT_PERMISSIONS_HEADING = _e),
      (l.WHATSAPP_ACCOUNT_PERMISSIONS_HEADING_WAME = fe),
      (l.BUSINESS_ACCOUNT_PERMISSIONS_HEADING = ge),
      (l.businessAccountPermissionsContent = he),
      (l.whatsappAccountPermissionsContent = ye),
      (l.whatsappAccountPermissionsContentMeasurementPartner = Ce),
      (l.whatsappAccountPermissionsContentWame = be),
      (l.WHATSAPP_BILLING_PERMISSIONS_HEADING = ve),
      (l.WHATSAPP_ADS_MANAGEMENT_PERMISSON_HEADING = Se),
      (l.adsManagementDescription = Re),
      (l.whatsappBillingPermissionsContent = Le),
      (l.BUSINESS_ACCOUNT_SELECTION_STEP_HEADING = Ee),
      (l.BUSINESS_ACCOUNT_SELECTION_STEP_SUBHEADING = ke),
      (l.BUSINESS_ACCOUNT_SELECTION_STEP_TOOLTIP_HEADING = Ie),
      (l.BUSINESS_ACCOUNT_SELECTION_STEP_TOOLTIP_SUBHEADING = Te),
      (l.BUSINESS_ACCOUNT_LIST_CREATE_NEW = De),
      (l.WHATSAPP_ACCOUNT_SELECTION_STEP_HEADING = xe),
      (l.WHATSAPP_ACCOUNT_SELECTION_STEP_SUBHEADING = $e),
      (l.WHATSAPP_ACCOUNT_LIST_CREATE_NEW = Pe),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_1_HEADING = Ne),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_1_SUBHEADING = Me),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_1_TOOLTIP_HEADING = we),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_1_TOOLTIP_CONTENT = Ae),
      (l.businessAccountCreationPrefillTooltipContent = Fe),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_2_HEADING = Oe),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_2_SUBHEADING = Be),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_2_TOOLTIP_HEADING = We),
      (l.BUSINESS_ACCOUNT_CREATION_STEP_2_TOOLTIP_CONTENT = qe),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_1_HEADING = Ue),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_1_SUBHEADING = Ve),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_1_TOOLTIP_HEADING = He),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_2_HEADING = Ge),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_2_SUBHEADING = ze),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_2_TOOLTIP_HEADING = je),
      (l.BUSINESS_ACCOUNT_UPDATE_STEP_2_TOOLTIP_CONTENT = Ke),
      (l.SETTING_UP_HEADING = Qe),
      (l.ACCOUNT_SETUP_PROCESSING_HEADING = Xe),
      (l.ACCOUNT_SETUP_PROCESSING_SUBHEADING = Ye),
      (l.ACCOUNT_SETUP_COMPLETE_HEADING = Je),
      (l.ACCOUNT_SETUP_CANT_COMPLETE_HEADING = Ze),
      (l.WHATSAPP_PHONE_SETUP_OPTIONS_LABEL = et),
      (l.WHATSAPP_PHONE_SETUP_OPTION_OTHER_LABEL = tt),
      (l.WHATSAPP_PHONE_SETUP_OPTION_OTHER_LABEL_BOLD = nt),
      (l.WhatsAppPhoneSetupOptionOtherDescription = rt),
      (l.WHATSAPP_PHONE_SETUP_OPTION_OTHER_CODE_VERIFICATION_MESSAGE = ot),
      (l.WHATSAPP_ACCOUNT_CREATION_TOOLTIP_HEADING = at),
      (l.WHATSAPP_ACCOUNT_CREATION_TOOLTIP_CONTENT = it),
      (l.WHATSAPP_PHONE_SELECTION_STEP_HEADING = lt),
      (l.WHATSAPP_PHONE_SELECTION_STEP_SUBHEADING = st),
      (l.WHATSAPP_PHONE_SELECTION_LIST_HEADING = ut),
      (l.WHATSAPP_PHONE_SELECTION_LIST_CREATE_NEW_LABEL = ct),
      (l.whatsappPhoneListVerifiedItem = dt),
      (l.WHATSAPP_PHONE_CREATION_HEADING = mt),
      (l.WHATSAPP_PHONE_CREATION_SUBHEADING = pt),
      (l.WHATSAPP_PHONE_VERIFICATION_INPUT_PLACEHOLDER = _t),
      (l.WHATSAPP_PHONE_VERIFICATION_RESEND_BUTTON = ft),
      (l.WHATSAPP_PHONE_VERIFICATION_RESENDING_LABEL = gt),
      (l.WHATSAPP_PHONE_VERIFICATION_METHODS_LABEL = ht),
      (l.WHATSAPP_PHONE_VERIFICATION_METHOD_TEXT_MESSAGE = yt),
      (l.WHATSAPP_PHONE_VERIFICATION_METHOD_VOICE_CALL = Ct),
      (l.whatsappPhoneVerificationRetryCountdown = bt),
      (l.whatsappPhoneVerificationWrongPhoneMessage = vt),
      (l.WHATSAPP_PHONE_PROFILE_DISPLAY_NAME_INPUT_LABEL = St),
      (l.WhatsAppPhoneProfileDisplayNameInputDescription = Rt),
      (l.WHATSAPP_PHONE_PROFILE_DISPLAY_NAME_INPUT_ERROR = Lt),
      (l.WHATSAPP_PHONE_PROFILE_DISPLAY_NAME_FORMATTING_HEADING = Et),
      (l.WHATSAPP_PHONE_PROFILE_DISPLAY_NAME_VIOLATION_HEADING = kt),
      (l.WHATSAPP_PHONE_PROFILE_DESCRIPTION_INPUT_LABEL = It),
      (l.WhatsAppPhoneProfileWebsiteInputCheckboxLabel = Dt),
      (l.WHATSAPP_PHONE_PROFILE_WEBSITE_INPUT_LABEL = xt),
      (l.WHATSAPP_PHONE_PROFILE_WEBSITE_INPUT_PLACEHOLDER = $t),
      (l.WHATSAPP_PHONE_PROFILE_WEBSITE_INPUT_HINT = Pt),
      (l.WHATSAPP_PHONE_PROFILE_WEBSITE_INPUT_ERROR = Nt),
      (l.WHATSAPP_PHONE_PROFILE_DESCRIPTION_INPUT_PLACEHOLDER = Mt),
      (l.WHATSAPP_PHONE_PROFILE_CATEGORY_INPUT_LABEL = wt),
      (l.WHATSAPP_PHONE_PROFILE_CATEGORY_INPUT_PLACEHOLDER = At),
      (l.WHATSAPP_PHONE_VERIFICATION_HEADING = Ft),
      (l.whatsappPhoneVerificationSubheading = Ot),
      (l.whatsappPhoneVerificationMethodHeading = Bt),
      (l.whatsappPhoneVerificationMethodSubheading = Wt),
      (l.WHATSAPP_PHONE_VERIFICATION_CODE_SEND_MEDIUM_WAIT_WARNING = qt),
      (l.WHATSAPP_PHONE_VERIFICATION_CODE_SEND_LONG_WAIT_WARNING = Ut),
      (l.WHATSAPP_PHONE_VERIFICATION_FAILED_MEDIUM_WAIT_ERROR = Vt),
      (l.WHATSAPP_PHONE_VERIFICATION_FAILED_LONG_WAIT_ERROR = Ht),
      (l.WHATSAPP_PHONE_PROFILE_HEADING = Gt),
      (l.WHATSAPP_PHONE_PROFILE_SUBHEADING = zt));
  },
  226,
);
