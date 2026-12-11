__d(
  "AdsGetStandardTemplateDefaultJSONHelper",
  [
    "fbt",
    "AdsAIGenIcebreakersValidationUtils",
    "AdsGetDefaultGreetingText",
    "AdsGetDefaultIceBreakers",
    "AdsMessengerJSONMediaFormatType",
    "AdsMessengerJSONTemplateType",
    "AdsMessengerVisualEditorCustomerActionType",
    "AdsMessengerVisualEditorLandingScreenType",
    "ClickToMessageCTMPerformanceFeatureGating",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n, a, i, l, u, c, d) {
      var m,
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
        L,
        E,
        k,
        I,
        T,
        D,
        x = a == null ? void 0 : a.icebreakers,
        $ =
          (m = a == null ? void 0 : a.welcomeMessage) != null
            ? m
            : o("AdsGetDefaultGreetingText").getDefaultGreetingText(e, t),
        P =
          (p = x == null ? void 0 : x.icebreakers) != null
            ? p
            : o("AdsGetDefaultIceBreakers").getDefaultIceBreakers(
                e,
                t,
                void 0,
                c,
                n,
                d,
              ),
        N = [
          ((_ = {}),
          (_.title = s._(/*BTDS*/ "").toString()),
          (_.content_type = "text"),
          (_.response_type = null),
          _),
        ],
        M = r("isFalsey")(x) && r("isTruthy")(l),
        w =
          r("isFalsey")(x) &&
          o(
            "ClickToMessageCTMPerformanceFeatureGating",
          ).isEligibleForLeveragingInboxFAQsInAM(t, e, c, n, d);
      if (u === !0) {
        var A, F, O, B, W, q, U, V, H, G, z, j;
        return (
          (j = {}),
          (j.type = "VISUAL_EDITOR"),
          (j.version = 2),
          (j.landing_screen_type = r(
            "AdsMessengerVisualEditorLandingScreenType",
          ).WELCOME_MESSAGE),
          (j.media_type = r("AdsMessengerJSONMediaFormatType").TEXT),
          (j.text_format =
            ((F = {}),
            (F.customer_action_type = r(
              "AdsMessengerVisualEditorCustomerActionType",
            ).WHATSAPP_FLOW),
            (F.message = ((A = {}), (A.text = $), A)),
            F)),
          (j.image_format =
            ((U = {}),
            (U.customer_action_type = r(
              "AdsMessengerVisualEditorCustomerActionType",
            ).NONE),
            (U.message =
              ((q = {}),
              (q.attachment =
                ((W = {}),
                (W.type = "template"),
                (W.payload =
                  ((B = {}),
                  (B.template_type = r("AdsMessengerJSONTemplateType").GENERIC),
                  (B.elements = [
                    ((O = {}),
                    (O.title = ""),
                    (O.buttons = []),
                    (O.image_hash = ""),
                    O),
                  ]),
                  B)),
                W)),
              (q.text = ""),
              q)),
            U)),
          (j.video_format =
            ((z = {}),
            (z.customer_action_type = r(
              "AdsMessengerVisualEditorCustomerActionType",
            ).NONE),
            (z.message =
              ((G = {}),
              (G.attachment =
                ((H = {}),
                (H.type = r("AdsMessengerJSONMediaFormatType").VIDEO),
                (H.payload = ((V = {}), (V.attachment_id = ""), V)),
                H)),
              (G.text = ""),
              G)),
            z)),
          (j.user_edit = !1),
          (j.surface = "visual_editor_new"),
          (j.is_eligible_for_customized_greeting = !1),
          (j.is_user_editing = !1),
          (j.is_eligible_for_leveraging_inbox_faqs = w),
          j
        );
      }
      return babelHelpers.extends(
        {},
        o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).enableCTMPersonalizedIcebreakers(t)
          ? { personalized_icebreakers_enabled: !0 }
          : {},
        ((D = {}),
        (D.type = "VISUAL_EDITOR"),
        (D.version = 2),
        (D.landing_screen_type = r(
          "AdsMessengerVisualEditorLandingScreenType",
        ).WELCOME_MESSAGE),
        (D.media_type = r("AdsMessengerJSONMediaFormatType").TEXT),
        (D.text_format =
          ((g = {}),
          (g.customer_action_type = r("isTruthy")(M)
            ? r("AdsMessengerVisualEditorCustomerActionType").INBOX_FAQS
            : r("AdsMessengerVisualEditorCustomerActionType").ICE_BREAKERS),
          (g.message =
            ((f = {}),
            (f.ice_breakers = P.map(function (e) {
              var t, n;
              return {
                title: (t = e.title) == null ? void 0 : t.toString(),
                response: (n = e.response) == null ? void 0 : n.toString(),
              };
            })),
            (f.quick_replies = []),
            (f.text = $),
            f)),
          g)),
        (D.image_format =
          ((v = {}),
          (v.customer_action_type = r(
            "AdsMessengerVisualEditorCustomerActionType",
          ).QUICK_REPLIES),
          (v.message =
            ((b = {}),
            (b.attachment =
              ((C = {}),
              (C.type = "template"),
              (C.payload =
                ((y = {}),
                (y.template_type = r("AdsMessengerJSONTemplateType").GENERIC),
                (y.elements = [
                  ((h = {}),
                  (h.title = ""),
                  (h.buttons = []),
                  (h.image_hash = ""),
                  h),
                ]),
                y)),
              C)),
            (b.quick_replies = N),
            (b.text = $),
            b)),
          v)),
        (D.video_format =
          ((E = {}),
          (E.customer_action_type = r(
            "AdsMessengerVisualEditorCustomerActionType",
          ).QUICK_REPLIES),
          (E.message =
            ((L = {}),
            (L.attachment =
              ((R = {}),
              (R.type = r("AdsMessengerJSONMediaFormatType").VIDEO),
              (R.payload = ((S = {}), (S.attachment_id = ""), S)),
              R)),
            (L.quick_replies = N),
            (L.text = $),
            L)),
          E)),
        (D.user_edit = !1),
        (D.surface = "visual_editor_new"),
        (D.ai_generated_icebreaker_toggle_enabled = r("isTruthy")(i)
          ? !o(
              "AdsAIGenIcebreakersValidationUtils",
            ).didIcebreakersFetchFailOrNotEligible(
              x == null ? void 0 : x.icebreakers,
            )
          : null),
        (D.ai_gen_conversation_model_version =
          x == null || (k = x.modelVersion) == null ? void 0 : k.valueOf()),
        (D.ai_gen_welcome_message_model_version =
          (I = a == null ? void 0 : a.welcomeMessageModelVersion) != null
            ? I
            : null),
        (D.ai_gen_nudge_model_version =
          (T = a == null ? void 0 : a.nudgeModelVersion) != null ? T : null),
        (D.is_eligible_for_customized_greeting = !1),
        (D.is_user_editing = !1),
        (D.is_eligible_for_leveraging_inbox_faqs = w),
        D),
      );
    }
    l.default = e;
  },
  226,
);
