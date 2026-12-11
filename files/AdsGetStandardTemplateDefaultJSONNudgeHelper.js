__d(
  "AdsGetStandardTemplateDefaultJSONNudgeHelper",
  [
    "fbt",
    "AdsAIGenIcebreakersValidationUtils",
    "AdsGetDefaultGreetingText",
    "AdsGetDefaultIceBreakers",
    "AdsMessengerConstants",
    "AdsMessengerJSONMediaFormatType",
    "AdsMessengerJSONTemplateType",
    "AdsMessengerVisualEditorCustomerActionType",
    "AdsMessengerVisualEditorLandingScreenType",
    "ClickToMessageCTMPerformanceFeatureGating",
    "WTMNudgeConstants",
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
        x,
        $ = a == null ? void 0 : a.icebreakers,
        P =
          (m = a == null ? void 0 : a.welcomeMessage) != null
            ? m
            : o("AdsGetDefaultGreetingText").getDefaultGreetingText(e, t),
        N =
          (p = $ == null ? void 0 : $.icebreakers) != null
            ? p
            : o("AdsGetDefaultIceBreakers")
                .getDefaultIceBreakers(e, t, void 0, u, n, d)
                .map(function (e) {
                  return {
                    title: String(e.title),
                    response: e.response != null ? String(e.response) : null,
                  };
                }),
        M = r("isFalsey")($) && r("isTruthy")(l),
        w =
          r("isFalsey")($) &&
          o(
            "ClickToMessageCTMPerformanceFeatureGating",
          ).isEligibleForLeveragingInboxFAQsInAM(t, e, u, n, d),
        A = [
          {
            title: s._(/*BTDS*/ "").toString(),
            content_type: "text",
            response_type: "text",
          },
        ],
        F = [
          {
            title: s._(/*BTDS*/ "").toString(),
            content_type: "text",
            response_type: "text",
          },
          {
            title: s._(/*BTDS*/ "").toString(),
            content_type: "text",
            response_type: "text",
          },
          {
            title: s._(/*BTDS*/ "").toString(),
            content_type: "text",
            response_type: "text",
          },
        ],
        O =
          c === !0
            ? String(o("WTMNudgeConstants").DEFAULT_WTM_NUDGE_MESSAGE)
            : (_ = a == null ? void 0 : a.nudgeMessage) != null
              ? _
              : String(
                  o("AdsMessengerConstants").DEFAULT_INITIAL_NUDGE_MESSAGE,
                ),
        B = (f = a == null ? void 0 : a.nudgeModelVersion) != null ? f : null;
      return babelHelpers.extends(
        {},
        o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).enableCTMPersonalizedIcebreakers(t)
          ? { personalized_icebreakers_enabled: !0 }
          : {},
        ((x = {}),
        (x.auto_follow_up = ((g = {}), (g.text = O), g)),
        (x.auto_follow_up_disabled = !1),
        (x.reengagement = {
          text: String(
            o("AdsMessengerConstants").DEFAULT_INITIAL_NUDGE_MESSAGE,
          ),
          include_products: !1,
        }),
        (x.reengagement_disabled = !1),
        (x.type = "VISUAL_EDITOR"),
        (x.version = 2),
        (x.landing_screen_type = r(
          "AdsMessengerVisualEditorLandingScreenType",
        ).WELCOME_MESSAGE),
        (x.media_type = r("AdsMessengerJSONMediaFormatType").TEXT),
        (x.text_format =
          ((y = {}),
          (y.customer_action_type = r("isTruthy")(M)
            ? r("AdsMessengerVisualEditorCustomerActionType").INBOX_FAQS
            : r("AdsMessengerVisualEditorCustomerActionType").ICE_BREAKERS),
          (y.message =
            ((h = {}),
            (h.ice_breakers = N),
            (h.quick_replies = []),
            (h.text = P),
            h)),
          y)),
        (x.image_format =
          ((R = {}),
          (R.customer_action_type = r(
            "AdsMessengerVisualEditorCustomerActionType",
          ).QUICK_REPLIES),
          (R.message =
            ((S = {}),
            (S.attachment =
              ((v = {}),
              (v.type = "template"),
              (v.payload =
                ((b = {}),
                (b.template_type = r("AdsMessengerJSONTemplateType").GENERIC),
                (b.elements = [
                  ((C = {}),
                  (C.title = ""),
                  (C.buttons = []),
                  (C.image_hash = ""),
                  C),
                ]),
                b)),
              v)),
            (S.quick_replies = A),
            (S.text = P),
            S)),
          R)),
        (x.video_format =
          ((I = {}),
          (I.customer_action_type = r(
            "AdsMessengerVisualEditorCustomerActionType",
          ).QUICK_REPLIES),
          (I.message =
            ((k = {}),
            (k.attachment =
              ((E = {}),
              (E.type = r("AdsMessengerJSONMediaFormatType").VIDEO),
              (E.payload = ((L = {}), (L.attachment_id = ""), L)),
              E)),
            (k.quick_replies = A),
            (k.text = P),
            k)),
          I)),
        (x.user_edit = !1),
        (x.surface = "visual_editor_new"),
        (x.ai_generated_icebreaker_toggle_enabled = r("isTruthy")(i)
          ? !o(
              "AdsAIGenIcebreakersValidationUtils",
            ).didIcebreakersFetchFailOrNotEligible(
              $ == null ? void 0 : $.icebreakers,
            )
          : null),
        (x.ai_gen_conversation_model_version =
          $ == null || (T = $.modelVersion) == null ? void 0 : T.valueOf()),
        (x.ai_gen_welcome_message_model_version =
          (D = a == null ? void 0 : a.welcomeMessageModelVersion) != null
            ? D
            : null),
        (x.ai_gen_nudge_model_version = B),
        (x.nudge_was_ai_generated =
          B != null &&
          B !==
            o("AdsMessengerConstants").AI_GEN_NUDGE_MODEL_VERSION_UNDEFINED),
        (x.is_eligible_for_customized_greeting = !1),
        (x.is_user_editing = !1),
        (x.is_eligible_for_leveraging_inbox_faqs = w),
        x),
      );
    }
    l.default = e;
  },
  226,
);
