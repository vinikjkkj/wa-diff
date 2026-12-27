__d(
  "WhatsAppBusinessSettingsFBTs",
  [
    "fbt",
    "BusinessInfoBusinessVerificationStrings",
    "ConstUriUtils",
    "GeoLink.react",
    "GeoTooltip.react",
    "PlatformBusinessOauthDialogWhatsAppContants",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = o("ConstUriUtils").getUri("/business/help/311431749591255"),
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
      K = s._(/*BTDS*/ ""),
      Q = s._(/*BTDS*/ "", [
        s._param(
          "Link to Facebook Terms for WhatsApp Business",
          u.jsx(r("GeoLink.react"), {
            href: o("PlatformBusinessOauthDialogWhatsAppContants")
              .FB_TERMS_WHATSAPP_BUSINESS_LINK,
            target: "_blank",
            children: r("gkx")("26370") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      X = s._(/*BTDS*/ ""),
      Y = s._(/*BTDS*/ ""),
      J = s._(/*BTDS*/ ""),
      Z = s._(/*BTDS*/ ""),
      ee = s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ ""),
      ne = s._(/*BTDS*/ ""),
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = s._(/*BTDS*/ ""),
      le = s._(/*BTDS*/ ""),
      se = s._(/*BTDS*/ ""),
      ue = s._(/*BTDS*/ ""),
      ce = function (t) {
        switch (t) {
          case "verified":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_VERIFIED;
          case "not_verified":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_NOT_VERIFIED;
          case "rejected":
          case "failed":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_NOT_VERIFIED;
          case "pending_submission":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_PENDING_SUBMISSION;
          case "pending":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_PENDING_REVIEW;
          case "pending_need_more_info":
            return o("BusinessInfoBusinessVerificationStrings")
              .BUSINESS_VERIFICATION_NOT_VERIFIED;
          default:
            return w;
        }
      },
      de = function (t) {
        switch (t) {
          case "failed":
          case "pending":
          case "pending_submission":
          case "pending_need_more_info":
          case "not_verified":
            return x;
          case "verified":
            return null;
          default:
            return $;
        }
      },
      me = function (t) {
        switch (t) {
          case "PASSED":
            return d;
          case "OBO_REQUEST_PENDING":
          case "OBO_REQUEST_NOT_APPROVED":
          case "VERIFICATION_PENDING":
          case "VERIFICATION_FAILED":
            return h;
          case "PENDING_REVIEW":
            return g;
          case "OWNER_NOT_APPROVED":
          case "OBO_NOT_APPROVED":
          case "OWNER_AND_OBO_NOT_APPROVED":
            return _;
          case "BANNED":
            return m;
          case "RESTRICTED":
            return p;
          default:
            return N;
        }
      },
      pe = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("expiryMonth", t),
          s._param("expiryYear", n),
        ]);
      },
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ "", [
        s._param("tooltip", u.jsx(r("GeoTooltip.react"), { content: _e })),
      ]),
      ge = s._(/*BTDS*/ "", [
        s._param("tooltip", u.jsx(r("GeoTooltip.react"), { content: _e })),
      ]),
      he = s._(/*BTDS*/ "", [
        s._param(
          "tooltip",
          u.jsx(r("GeoTooltip.react"), { content: s._(/*BTDS*/ "") }),
        ),
      ]),
      ye = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("expiryMonth", t),
          s._param("expiryYear", n),
        ]);
      },
      Ce = s._(/*BTDS*/ ""),
      be = s._(/*BTDS*/ ""),
      ve = s._(/*BTDS*/ ""),
      Se = s._(/*BTDS*/ ""),
      Re = s._(/*BTDS*/ ""),
      Le = s._(/*BTDS*/ ""),
      Ee = s._(/*BTDS*/ ""),
      ke = s._(/*BTDS*/ ""),
      Ie = s._(/*BTDS*/ ""),
      Te = s._(/*BTDS*/ ""),
      De = s._(/*BTDS*/ ""),
      xe = s._(/*BTDS*/ ""),
      $e = s._(/*BTDS*/ ""),
      Pe = s._(/*BTDS*/ "");
    function Ne(e) {
      return s._(/*BTDS*/ "", [s._param("phone number", e)]);
    }
    Ne.displayName = Ne.name + " [from " + i.id + "]";
    var Me = s._(/*BTDS*/ ""),
      we = s._(/*BTDS*/ ""),
      Ae = s._(/*BTDS*/ ""),
      Fe = s._(/*BTDS*/ ""),
      Oe = s._(/*BTDS*/ ""),
      Be = s._(/*BTDS*/ ""),
      We = s._(/*BTDS*/ ""),
      qe = s._(/*BTDS*/ ""),
      Ue = s._(/*BTDS*/ ""),
      Ve = s._(/*BTDS*/ ""),
      He = "https://www.facebook.com/business/help/3659695297667072",
      Ge = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: He,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      ze = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: He,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      je = "https://www.facebook.com/legal/technology_terms",
      Ke = s._(/*BTDS*/ ""),
      Qe = s._(/*BTDS*/ ""),
      Xe = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: He,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      Ye = s._(/*BTDS*/ ""),
      Je = s._(/*BTDS*/ ""),
      Ze = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: je,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      et = s._(/*BTDS*/ ""),
      tt = s._(/*BTDS*/ ""),
      nt = s._(/*BTDS*/ "");
    ((l.HELP_CENTER_LINK = c),
      (l.bixPresenceQualityRating = f),
      (l.bizPresenceStatusHeading = y),
      (l.bizPresenceMessageLimit = C),
      (l.bizPresenceCannotDeleteNumberBeingDeleted = b),
      (l.bizPresenceCannotDeleteLinkedToMessagingAccount = v),
      (l.bizPresenceCannotDeleteMultipleNumbers = S),
      (l.bizPresenceCannotDeleteRecentPaidNumber = R),
      (l.bizAddressHeading = L),
      (l.bizCurrencyHeading = E),
      (l.bizNameHeading = k),
      (l.bizStatusHeading = I),
      (l.bizDisplayNameHeading = T),
      (l.bizTimeZoneHeading = D),
      (l.bizVerificationHeading = P),
      (l.defaultAddress = M),
      (l.defaultCurrency = A),
      (l.defaultName = F),
      (l.defaultTimeZone = O),
      (l.editWABAModalCancel = B),
      (l.editWABAModalConfirm = W),
      (l.editWABAModalHeading = q),
      (l.editMessagingAccountModalHeading = U),
      (l.gotoWhatsAppManagerBtn = V),
      (l.contactSupportBtn = H),
      (l.contactSupportMenuLink = G),
      (l.integrateWithLeadAdsMenuItem = z),
      (l.layoutHeading = j),
      (l.businessPresenceLayoutHeading = K),
      (l.legalDisclaimer = Q),
      (l.paymentMethodCreditLineText = X),
      (l.paymentMethodHeading = Y),
      (l.paymentMethodInfo = J),
      (l.privacyAndDataSharingHeading = Z),
      (l.privacyAndDataSharingDescription = ee),
      (l.BusinessInfoDataSharingHeading = te),
      (l.detectedOutcomeLeadsAndOrdersCombinedSetting = ne),
      (l.paymentSettingsRedirectBtn = re),
      (l.startVerificationText = oe),
      (l.accountName = ae),
      (l.currency = ie),
      (l.disabledMessageCurrency = le),
      (l.disabledMessageTimeZone = se),
      (l.timeZone = ue),
      (l.getStatusLabelText = ce),
      (l.getBizVerificationTooltipText = de),
      (l.getBizAccountStatusLabelText = me),
      (l.CARD_EXPIRY_DATE = pe),
      (l.MARKETING_MESSAGE_EVENT_SHARING_SETTING = fe),
      (l.MARKETING_MESSAGE_EVENT_SHARING_SETTING_ALPHA = ge),
      (l.MARKETING_MESSAGE_CLOUDAPI_EVENT_SHARING_SETTING = he),
      (l.CARD_DATA = ye),
      (l.CLONE_WABA = Ce),
      (l.CREATE_NEW_WABA_HEADING = be),
      (l.LINK_WHATSAPP_ACCOUNT = ve),
      (l.YOUR_BUSINESS = Se),
      (l.MESSAGING_FOR = Re),
      (l.PHONE_NUMBER = Le),
      (l.LINK_WHATSAPP_BUSINESS_MODAL_TITLE = Ee),
      (l.META_VERIFIED_UNLINKING_WARNING_MODAL_TITLE = ke),
      (l.META_VERIFIED_UNLINKING_WARNING_MODAL_BODY = Ie),
      (l.META_VERIFIED_WARNING_MODAL_TITLE_V2 = Te),
      (l.META_VERIFIED_WARNING_MODAL_BODY_V2 = De),
      (l.META_VERIFIED_WARNING_MODAL_SECONDARY_BUTTON_LABEL = xe),
      (l.START_2_FAC_BODY = $e),
      (l.FINISH_2_FAC_BODY_NO_PHONE_NUMBER = Pe),
      (l.finish2FacBodyText = Ne),
      (l.WHATSAPP_PHONE_VERIFICATION_INPUT_LABEL = Me),
      (l.SUCCESS_LINK_DESCRIPTION = we),
      (l.SUCCESS_LINK_TITLE_BPS = Ae),
      (l.SUCCESS_LINK_TOAST_BPS = Fe),
      (l.SUCCESS_LINK_DESCRIPTION_BPS = Oe),
      (l.PO_LABEL = Be),
      (l.PO_TOOLTIP = We),
      (l.CURRENCY_TOOLTIP = qe),
      (l.PROFILE_PHOTO = Ue),
      (l.WABA_CREATED_STEP_HEADING = Ve),
      (l.BusinessInfoDataSharingLegalDisclaimer1 = Ge),
      (l.BusinessInfoDataSharingLegalDisclaimer1Alpha = ze),
      (l.BusinessInfoDataSharingSubheader = Ke),
      (l.BusinessInfoDataSharingCloudAPILabel = Qe),
      (l.BusinessInfoDataSharingCloudAPIDescription = Xe),
      (l.BusinessInfoDataSharingMarketingMessagesLabel = Ye),
      (l.BusinessInfoDataSharingMarketingMessagesDescription = Je),
      (l.BusinessInfoDataSharingLegalDisclaimer2 = Ze),
      (l.UPDATE_PAYMENT_METHOD = et),
      (l.FINISH_BUTTON = tt),
      (l.CONTINUE_BUTTON = nt));
  },
  226,
);
