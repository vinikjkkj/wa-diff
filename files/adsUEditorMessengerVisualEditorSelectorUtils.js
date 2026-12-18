__d(
  "adsUEditorMessengerVisualEditorSelectorUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsBulkValueUtils",
    "AdsCallToActionTypesUtils",
    "AdsDestinationUtils",
    "AdsEmptyValue",
    "AdsGetStandardTemplateDefaultJSONHelperForWhatsAppAutofillMessage",
    "AdsMessengerCTMAdsAPI",
    "AdsMessengerJSONMediaFormatType",
    "AdsMessengerJSONPaths",
    "AdsMessengerVisualEditorLandingScreenType",
    "AdsMessengerVisualEditorUtils",
    "AdsPWMRead",
    "AdsUEditorMessagingDestinationUtils",
    "AdsUEditorMessengerVisualContentEditorStoreUtils",
    "AdsUEditorSelectors",
    "AdsWhatsAppFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "adsMessengerDataModelGetLandingScreenType",
    "getByPath",
    "maybeConvertGetCallsTemplateToStartConversations",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsUEditorSelectors").adgroup.bulkBySemanticField(
      o("AdsPWMRead").getWelcomeMessageFromSpecPlugin,
    );
    function s(
      e,
      t,
      n,
      a,
      i,
      l,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
    ) {
      var L, E, k;
      c
        ? ((L = t),
          (E = S instanceof r("AdsEmptyValue") ? n : S),
          (k = o("AdsBulkValueUtils").getUniformValueOrDefault(u, null)))
        : ((L = e),
          (E = S instanceof r("AdsEmptyValue") ? i : S),
          (k = o("AdsBulkValueUtils").getUniformValueOrDefault(s, null)));
      var I = m.introMessage,
        T = m.confirmationMessage,
        D = r("adsMessengerDataModelGetLandingScreenType")(L),
        x = o("AdsBulkValueUtils").getUniformValueOrDefault(E, null),
        $ = null,
        P = null;
      D === r("AdsMessengerVisualEditorLandingScreenType").CTM_LEAD_GEN_NEW &&
        (($ = o(
          "AdsUEditorMessengerVisualContentEditorStoreUtils",
        ).getVideoPreviewFromMessage(I, x)),
        (P = o(
          "AdsUEditorMessengerVisualContentEditorStoreUtils",
        ).getVideoPreviewFromMessage(T, x)));
      var N = o(
          "AdsUEditorMessengerVisualContentEditorStoreUtils",
        ).getVideoInfo(L, E, d),
        M = N.isLoading,
        w = N.videoErrorSpec,
        A = N.videoID,
        F = N.videoURL,
        O = w || k,
        B = !!o(
          "AdsMessengerCTMAdsAPI",
        ).getIsMessengerPlatformBotGetStartedEnabled(x),
        W = o("AdsBulkValueUtils").getUniformValue(p),
        q = o("AdsBulkValueUtils").getUniformValue(v),
        U = o("AdsBulkValueUtils").getUniformValue(b),
        V = a == null ? void 0 : a.bulkPostCTAType,
        H = V != null ? o("AdsBulkValueUtils").getUniformValue(V, null) : null,
        G = o("AdsDestinationUtils").getDestinationTypeForCTXUnifiedCreation(
          q,
          U,
          W,
          C,
          H,
        ),
        z =
          (G === r("AdCampaignDestination").INSTAGRAM_DIRECT ||
            G ===
              r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP) &&
          f,
        j = r("getByPath")(L, r("AdsMessengerJSONPaths").TEMPLATE_ID);
      L = r("maybeConvertGetCallsTemplateToStartConversations")(
        L,
        G,
        q,
        x,
        D,
        j,
      );
      var K = o("AdsBulkValueUtils").getUniformValueOrDefault(R, null);
      return {
        accountID: l.account_id,
        confirmationMessage: T,
        confirmationVideoPreview: P,
        ctaType: H,
        defaultFormatType: r("AdsMessengerJSONMediaFormatType").TEXT,
        destinationType: G,
        errorSpec: O,
        followUpMessage: m.followUpMessage,
        hostID: _,
        introMessage: I,
        introVideoPreview: $,
        isCTDOnFBFeedEnabled: z,
        isExistingPost: c,
        isGetStartedEnabled: B,
        isLoading: M,
        json: L,
        messageType: C,
        noIGPlacement: g,
        ordersData: y,
        pageID: E,
        phoneNumberSectionData: h,
        questionItems: m.questionItems,
        videoID: A,
        videoURL: F,
        objective: q,
        optimizationGoal: K,
      };
    }
    function u(e, t, n, a, i, l, s) {
      var u,
        c = (u = o("AdsBulkValueUtils")).getUniformValueOrDefault(t, null),
        d = r("AdsMessengerJSONMediaFormatType").TEXT,
        m = u.getUniformValueOrDefault(e, null),
        p = u.getUniformValue(a, r("AdsAPIObjectives").NONE),
        _ = u.getUniformValue(n),
        f;
      if (
        (_ != null
          ? (f = _)
          : o(
              "AdsCallToActionTypesUtils",
            ).isWhatsAppDestinationTypeForAwareness(null, p, i) &&
            (f = r("AdCampaignDestination").WHATSAPP),
        c == null || c === "")
      ) {
        var g = null;
        if (f != null)
          try {
            g = o(
              "AdsUEditorMessagingDestinationUtils",
            ).getPromotedObjectTypeForDestination(f);
          } catch (e) {
            g = null;
          }
        var h = o("AdsBulkValueUtils").getUniformValueOrDefault(s, null);
        return o("AdsWhatsAppFeatureGating").isAutofillEligible(
          f,
          p,
          o("ClickToMessageCTWAFeatureGating").shouldEnableCTWAAIGenIcebreakers(
            f,
            l,
            p,
          ),
          g,
          h,
        )
          ? r(
              "AdsGetStandardTemplateDefaultJSONHelperForWhatsAppAutofillMessage",
            )(m)
          : o("AdsMessengerVisualEditorUtils").getVisualEditorDefaultJSON(
              m,
              "visual_editor",
              d,
              f,
              _,
            );
      } else
        try {
          return JSON.parse(c);
        } catch (e) {
          return o("AdsMessengerVisualEditorUtils").getVisualEditorDefaultJSON(
            m,
            "visual_editor",
            d,
            f,
            _,
          );
        }
    }
    function c(e) {
      var t = o("AdsBulkValueUtils").getUniformValueOrDefault(e, null);
      return t != null && t.includes("feed");
    }
    function d(e) {
      var t = o("AdsBulkValueUtils").getUniformValueOrDefault(e, null);
      return t == null;
    }
    ((l.pageWelcomeMessageBulkSelector = e),
      (l.adsUEditorMessengerVisualEditor = s),
      (l.adsUEditorExistingPostPageWelcomeMessageMessage = u),
      (l.isFBFeedEnabled = c),
      (l.noIGPlacement = d));
  },
  98,
);
