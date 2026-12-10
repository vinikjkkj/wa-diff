__d(
  "CTXChatBuilderDialogContainerUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsError",
    "AdsInterfacesLogger",
    "AdsMessengerConstants",
    "AdsMessengerContentEditorTabs",
    "AdsMessengerPageWelcomeMessageDataManager",
    "AdsMessengerProductInfoDataManager",
    "AdsMessengerVideoUploadResetDataAction",
    "AdsMessengerVisualEditorCustomerActionType",
    "AdsMessengerVisualEditorLoggerEvents",
    "AdsMessengerVisualEditorQRResponseType",
    "AdsMessengerVisualEditorUtils",
    "AdsUEditorAdgroupRemovePartnerAppWelcomeMessageFlowIdAction",
    "AdsUEditorAdgroupSetCallToActionTypeDataAction",
    "AdsUEditorAdgroupSetPartnerAppWelcomeMessageFlowIdAction",
    "AdsUEditorAdgroupSetPerformanceBoosterDataAction",
    "AdsUEditorHostIDs",
    "AdsUEditorMessagingDestinationUtils",
    "AdsWhatsAppFeatureGating",
    "CTXChatBuilderDialogContainerUtilsQuery.graphql",
    "CTXChatBuilderEntSyncUtils",
    "CTXChatBuilderExistingTemplateIdUtils",
    "ClickToMessageCTMPerformanceFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "ClickToMessageCTXMDOptimizationExpansionFeatureGating",
    "NudgeMessageUtils",
    "PartnerFlowMessagingConstants",
    "RelayHooks",
    "SMCReconsiderationUtils",
    "adsMessengerDataModelGetAutofillMessage",
    "adsMessengerDataModelGetCallPromptMessage",
    "adsMessengerDataModelGetIceBreakers",
    "adsMessengerDataModelGetIsCallPromptEnabled",
    "adsMessengerDataModelGetPhoneNumber",
    "adsMessengerDataModelGetQRResponse",
    "adsMessengerDataModelGetQuickReplies",
    "adsMessengerDataModelGetReengagementDisabled",
    "emptyFunction",
    "first",
    "getByPath",
    "isStringNotNullAndNotWhitespaceOnly",
    "isTruthy",
    "react",
    "setByPath",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    var e,
      d,
      m = d || (d = o("react")),
      p = m.useCallback,
      _ = m.useState;
    function f(e) {
      var t,
        n = e.adgroupIDs,
        o = e.adType,
        a = e.destinationType,
        i = e.messageExtensionType,
        l = e.objective,
        s = e.optimizationGoal,
        u = e.pageID,
        c = e.whatsAppBusinessAccountID;
      return (
        (t = {}),
        (t.adgroup_id = r("first")(n)),
        (t.ad_type = o),
        (t.campaign_destination_type = a),
        (t.message_extension_type = i),
        (t.objective = l),
        (t.optimization_goal = s),
        (t.page_id = u),
        (t.whatsapp_business_account_id = c != null ? c : null),
        t
      );
    }
    var g = 0,
      h = 1;
    function y(e) {
      return !e.templateName || e.templateName.length === 0
        ? new (r("AdsError"))(
            1815895,
            u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {}),
            { level: r("AdsError").Level.WARN },
          )
        : null;
    }
    function C(t) {
      var r,
        a,
        i =
          e !== void 0
            ? e
            : (e = n("CTXChatBuilderDialogContainerUtilsQuery.graphql")),
        l = { input: { page_id: String(t.pageID) } },
        s = o("RelayHooks").useLazyLoadQuery(i, l);
      return (r =
        (a = s.welcome_message_flows) == null
          ? void 0
          : a.has_welcome_message_flows) != null
        ? r
        : !1;
    }
    function b(e, t, n) {
      var o,
        a = y(e);
      return (
        a !== null ||
        (t &&
          (e.errorSpec !== null ||
            (e.phoneNumberData.isPhoneNumberSwitchEnabled &&
              ((o = e.phoneNumberData.phoneNumberView) == null
                ? void 0
                : o.hasError()) === !0) ||
            (e.ordersData.isOrdersSwitchEnabled &&
              r(
                "AdsMessengerProductInfoDataManager",
              ).validateProductInfoHasError(e.welcomeMessageJSON)))) ||
        n ||
        e.isEditDisabled === !0
      );
    }
    function v(e, t) {
      return (
        !t &&
        !o("AdsUEditorMessagingDestinationUtils").destinationIncludesWhatsApp(
          e.destinationType,
        )
      );
    }
    function S(e) {
      var t = _(
          e === !0
            ? o("PartnerFlowMessagingConstants").SelectedJsonEditorTab.JsonCode
            : o("PartnerFlowMessagingConstants").SelectedJsonEditorTab.Flows,
        ),
        n = t[0],
        r = t[1];
      return [n, r];
    }
    function R(e, t, n) {
      if (
        n ===
          r("AdsMessengerVisualEditorCustomerActionType").AUTOFILL_MESSAGE &&
        t === r("AdCampaignDestination").WHATSAPP
      ) {
        var a,
          i = String(o("AdsMessengerConstants").DEFAULT_AUTOFILL_MESSAGE),
          l =
            e == null ||
            (a = e.text_format) == null ||
            (a = a.message) == null ||
            (a = a.autofill_message) == null
              ? void 0
              : a.content;
        return i !== l;
      }
      return !1;
    }
    function L(e, t, n, o) {
      o !== r("AdsMessengerVisualEditorCustomerActionType").ICE_BREAKERS &&
        r("isTruthy")(e.ai_generated_icebreaker_toggle_enabled) &&
        (R(e, t, o) ||
          (r("setByPath")(e, ["ai_generated_icebreaker_toggle_enabled"], !1),
          n(e)));
    }
    function E(e, t, n, a, i) {
      if (!(e == null || e.length === 0)) {
        var l = e.some(function (e) {
          return e != null && e.response === "";
        });
        if (l) {
          var s = e.some(function (e) {
            return e != null && e.response != null && e.response.trim() !== "";
          });
          if (!s) {
            var u = o(
              "ClickToMessageCTMPerformanceFeatureGating",
            ).shouldEnableCTMAIGenAutomatedResponses(t, n, a);
            if (u) {
              var c;
              r("AdsInterfacesLogger").log({
                eventName: r("AdsMessengerVisualEditorLoggerEvents")
                  .CTM_AI_GEN_AR_REMOVE,
                data:
                  ((c = {}),
                  (c.adgroup_id = r("first")(i != null ? i : [])),
                  c),
              });
            }
          }
        }
      }
    }
    function k(e, t, n, a, l, s, u, c, d, m) {
      var _ = e.accountID,
        f = e.adgroupIDs,
        g = e.callPromptUpdateCTAEligible,
        h = e.destinationType,
        y = e.errorSpec,
        C = e.isEditTemplate,
        b = e.isExistingPost,
        v = e.onHide,
        S = e.onJSONChange,
        R = e.ordersData,
        E = e.pageID,
        k = e.phoneNumberData,
        I = e.selectedApp,
        T = e.selectedFlow,
        D = e.welcomeMessageJSON;
      return p(
        function () {
          var e, c;
          if (m === !0) {
            d == null || d();
            return;
          }
          if (
            (L(D, h, S, n),
            t(!0),
            r("AdsMessengerVideoUploadResetDataAction").dispatch(
              {},
              {
                line: "472",
                module: "CTXChatBuilderDialogContainerUtils.js",
                moduleID: i.id,
              },
            ),
            y == null)
          ) {
            if (
              k.isPhoneNumberSwitchEnabled &&
              ((e = k.phoneNumberView) == null ? void 0 : e.hasError()) === !0
            ) {
              r("AdsInterfacesLogger").log({
                eventName: r("AdsMessengerVisualEditorLoggerEvents")
                  .CTM_CALL_ERROR_SHOWN,
              });
              return;
            }
            var p = o(
              "ClickToMessageCTMPerformanceFeatureGating",
            ).enablePerformanceBoosterForDestination(h);
            if (
              (p &&
                r("AdsUEditorAdgroupSetPerformanceBoosterDataAction").dispatch(
                  {
                    adgroupIDs: f,
                    hostID: r("AdsUEditorHostIDs").EDITING,
                    isPerformanceBoosterEnabled: p,
                  },
                  {
                    line: "492",
                    module: "CTXChatBuilderDialogContainerUtils.js",
                    moduleID: i.id,
                  },
                ),
              !(
                R.isOrdersSwitchEnabled &&
                r(
                  "AdsMessengerProductInfoDataManager",
                ).validateProductInfoHasError(D)
              ))
            ) {
              var x = r("adsMessengerDataModelGetCallPromptMessage")(D);
              if (
                x !== void 0 &&
                x !==
                  String(
                    o("AdsMessengerConstants")
                      .DEFAULT_START_CONVERSATIONS_CALL_PROMPT_MESSAGE,
                  )
              ) {
                var $;
                r("AdsInterfacesLogger").log({
                  eventName: "ctm_call_prompt_edit_call_invitation",
                  data:
                    (($ = {}),
                    ($.adgroup_id = r("first")(f)),
                    ($.page_id = E),
                    $),
                });
              }
              if (
                (r("adsMessengerDataModelGetIsCallPromptEnabled")(D) &&
                  g === !0 &&
                  r("AdsUEditorAdgroupSetCallToActionTypeDataAction").dispatch(
                    {
                      callToActionType: "CONTACT_US",
                      hostID: r("AdsUEditorHostIDs").EDITING,
                      adgroupIDs: f,
                    },
                    {
                      line: "531",
                      module: "CTXChatBuilderDialogContainerUtils.js",
                      moduleID: i.id,
                    },
                  ),
                r("AdsInterfacesLogger").log({
                  eventName: b
                    ? r("AdsMessengerVisualEditorLoggerEvents")
                        .CTM_EP_FINISH_WITHOUT_SAVING
                    : r("AdsMessengerVisualEditorLoggerEvents")
                        .CTM_FINISH_WITHOUT_SAVING,
                  data:
                    ((c = {}),
                    (c.campaign_destination_type = h),
                    (c.media_format = l),
                    c),
                }),
                (a === !1 || s === !1) &&
                  r(
                    "AdsUEditorAdgroupRemovePartnerAppWelcomeMessageFlowIdAction",
                  ).dispatch(
                    { adgroupIDs: f, hostID: r("AdsUEditorHostIDs").EDITING },
                    {
                      line: "550",
                      module: "CTXChatBuilderDialogContainerUtils.js",
                      moduleID: i.id,
                    },
                  ),
                s &&
                  I != null &&
                  T != null &&
                  (r(
                    "AdsUEditorAdgroupSetPartnerAppWelcomeMessageFlowIdAction",
                  ).dispatch(
                    {
                      adgroupIDs: f,
                      destinationType: h,
                      flowID: T != null ? T.id : "",
                      hostID: r("AdsUEditorHostIDs").EDITING,
                    },
                    {
                      line: "556",
                      module: "CTXChatBuilderDialogContainerUtils.js",
                      moduleID: i.id,
                    },
                  ),
                  r("AdsInterfacesLogger").log({
                    eventName: "ctx_partner_app_flow_selected",
                  })),
                v(),
                u != null &&
                  !r("adsMessengerDataModelGetReengagementDisabled")(D))
              ) {
                var P;
                (o("SMCReconsiderationUtils").logSMCReconsiderationAMEvents(
                  "finish_with_reconsideration_on",
                  E,
                  _,
                  r("first")(f),
                ),
                  ((P = D.reengagement) == null
                    ? void 0
                    : P.include_products) === !0 &&
                    o("SMCReconsiderationUtils").logSMCReconsiderationAMEvents(
                      "finish_with_reconsideration_xma_on",
                      E,
                      _,
                      r("first")(f),
                    ));
              }
              o("NudgeMessageUtils").logSavingEventForNudge(h, E, C);
            }
          }
        },
        [_, f, g, n, h, a, u, y, C, b, m, s, l, d, v, S, R, E, k, I, T, t, D],
      );
    }
    function I(e, t, n, r, a, i) {
      return p(
        function () {
          (t(!0),
            n(!0),
            !(e.errorSpec || e.pageID == null) &&
              o("AdsMessengerVisualEditorUtils").getJSONSend(
                e.welcomeMessageJSON,
                e.pageID,
                function () {},
                i,
                a,
                e.objectStoryID,
                e.adgroupIDs[0],
                r != null ? r : e.destinationType,
              ));
        },
        [
          a,
          i,
          e.adgroupIDs,
          e.destinationType,
          e.errorSpec,
          e.objectStoryID,
          e.pageID,
          e.welcomeMessageJSON,
          r,
          t,
          n,
        ],
      );
    }
    function T(e, t) {
      return p(
        function () {
          (e(!1), t(!0));
        },
        [e, t],
      );
    }
    function D(e, t) {
      return p(
        function () {
          var n = c._(/*BTDS*/ "");
          (e(n), t(!1));
        },
        [t, e],
      );
    }
    function x(e, t, n) {
      var a = e.onJSONChange,
        i = e.welcomeMessageJSON;
      return p(
        function (e) {
          var l = e;
          if (
            o("AdsMessengerVisualEditorUtils").getWelcomeMessageDataType(i) ===
            "JSON_SETUP"
          ) {
            var s = i;
            (r("setByPath")(s, ["message_data"], e), (l = s));
          }
          (a(l), t && n(!1));
        },
        [t, a, n, i],
      );
    }
    function $(e, t) {
      return p(
        function () {
          if (!e.errorSpec) {
            var n = e.pageID;
            if (n == null) return;
            o("AdsMessengerVisualEditorUtils").getJSONSend(
              e.welcomeMessageJSON,
              n,
              function () {},
              t,
              function () {},
              e.objectStoryID,
            );
          }
        },
        [t, e.errorSpec, e.objectStoryID, e.pageID, e.welcomeMessageJSON],
      );
    }
    function P(e, t) {
      return p(
        function () {
          e(!t);
        },
        [t, e],
      );
    }
    function N(e) {
      (r("getByPath")(e, ["is_visible"]) === !1 &&
        r("setByPath")(e, ["is_visible"], !0),
        r("getByPath")(e, ["is_user_editing"]) === !0 &&
          r("setByPath")(e, ["is_user_editing"], !1),
        r("getByPath")(e, ["show_none_action_guidance_card"]) === !0 &&
          r("setByPath")(e, ["show_none_action_guidance_card"], !1));
    }
    function M(e, t, n, a, i) {
      if (e != null)
        if (r("adsMessengerDataModelGetReengagementDisabled")(t))
          o("SMCReconsiderationUtils").logSMCReconsiderationAMEvents(
            "save_with_reconsideration_off",
            n,
            a,
            r("first")(i),
          );
        else {
          var l;
          (o("SMCReconsiderationUtils").logSMCReconsiderationAMEvents(
            "save_with_reconsideration_on",
            n,
            a,
            r("first")(i),
          ),
            ((l = t.reengagement) == null ? void 0 : l.include_products) ===
              !0 &&
              o("SMCReconsiderationUtils").logSMCReconsiderationAMEvents(
                "save_with_reconsideration_xma_on",
                n,
                a,
                r("first")(i),
              ));
        }
    }
    function w(e, t, n, a) {
      var l = r("adsMessengerDataModelGetCallPromptMessage")(e);
      if (
        l !== void 0 &&
        l !==
          String(
            o("AdsMessengerConstants")
              .DEFAULT_START_CONVERSATIONS_CALL_PROMPT_MESSAGE,
          )
      ) {
        var s;
        r("AdsInterfacesLogger").log({
          eventName: "ctm_call_prompt_edit_call_invitation",
          data: ((s = {}), (s.adgroup_id = r("first")(n)), (s.page_id = a), s),
        });
      }
      r("adsMessengerDataModelGetIsCallPromptEnabled")(e) &&
        t === !0 &&
        r("AdsUEditorAdgroupSetCallToActionTypeDataAction").dispatch(
          {
            callToActionType: "CONTACT_US",
            hostID: r("AdsUEditorHostIDs").EDITING,
            adgroupIDs: n,
          },
          {
            line: "834",
            module: "CTXChatBuilderDialogContainerUtils.js",
            moduleID: i.id,
          },
        );
      var u = r("adsMessengerDataModelGetPhoneNumber")(e);
      u != null &&
        r("AdsInterfacesLogger").log({
          eventName: r("AdsMessengerVisualEditorLoggerEvents")
            .CTM_CALL_TEMPLATE_CREATED_WITH_PHONE_NUMBER,
          message: u,
        });
    }
    function A(e, t, n, a, i, l) {
      if (e === r("AdCampaignDestination").WHATSAPP) {
        var s = o("AdsWhatsAppFeatureGating").isAutofillEligible(
          e,
          t,
          o("ClickToMessageCTWAFeatureGating").shouldEnableCTWAAIGenIcebreakers(
            e,
            a,
            t,
          ),
          o(
            "AdsUEditorMessagingDestinationUtils",
          ).getPromotedObjectTypeForDestination(e),
          n,
        );
        if (s) {
          if (
            l === r("AdsMessengerVisualEditorCustomerActionType").ICE_BREAKERS
          ) {
            r("AdsInterfacesLogger").log({
              eventName: "ctwa_template_created_with_icebreaker",
            });
            return;
          }
          if (
            l ===
            r("AdsMessengerVisualEditorCustomerActionType").AUTOFILL_MESSAGE
          ) {
            var u =
              t === r("AdsAPIObjectives").OUTCOME_AWARENESS ||
              t === r("AdsAPIObjectives").OUTCOME_SALES;
            if (i) {
              (u &&
                r("AdsInterfacesLogger").log({
                  eventName:
                    "ctwa_template_created_with_customized_autofill_message_sales_awareness",
                }),
                r("AdsInterfacesLogger").log({
                  eventName:
                    "ctwa_template_created_with_customized_autofill_message",
                }));
              return;
            }
            (u &&
              r("AdsInterfacesLogger").log({
                eventName:
                  "ctwa_template_created_with_default_autofill_message_sales_awareness",
              }),
              r("AdsInterfacesLogger").log({
                eventName:
                  "ctwa_template_created_with_default_autofill_message",
              }));
          }
        }
      }
    }
    function F(e, t, n) {
      var o = "";
      switch (n) {
        case r("AdsMessengerVisualEditorQRResponseType").TEXT:
          o =
            r("adsMessengerDataModelGetQRResponse")(e, t) === ""
              ? r("AdsMessengerVisualEditorLoggerEvents")
                  .CTM_SAVE_QR_NULL_TEXT_RESPONSE
              : r("AdsMessengerVisualEditorLoggerEvents")
                  .CTM_SAVE_QR_TEXT_RESPONSE;
          break;
        case r("AdsMessengerVisualEditorQRResponseType").BOT:
          o = r(
            "AdsMessengerVisualEditorLoggerEvents",
          ).CTM_SAVE_QR_BOT_RESPONSE;
          break;
        case r("AdsMessengerVisualEditorQRResponseType").NONE:
          o = r(
            "AdsMessengerVisualEditorLoggerEvents",
          ).CTM_SAVE_QR_NONE_RESPONSE;
      }
      return o;
    }
    function O(e, t, n, a, l, s, u, c, d, m, _) {
      var f = e.accountID,
        g = e.adCaption,
        h = e.adgroupIDs,
        y = e.callPromptUpdateCTAEligible,
        C = e.destinationType,
        b = e.editorTab,
        v = e.errorSpec,
        S = e.existingTemplateId,
        R = e.isEditTemplate,
        k = e.isExistingPost,
        I = e.loggingData,
        T = e.objective,
        D = e.onCreateNewTemplate,
        x = e.onHide,
        $ = e.onJSONChange,
        P = e.onTabChange,
        O = e.ordersData,
        B = e.pageID,
        W = e.phoneNumberData,
        q = e.postID,
        U = e.templateName,
        V = e.welcomeMessageJSON;
      return p(
        function () {
          var e, c, p;
          if (m === !0) {
            d == null || d();
            return;
          }
          if (
            (L(V, C, $, t),
            n(!0),
            r("AdsMessengerVideoUploadResetDataAction").dispatch(
              {},
              {
                line: "990",
                module: "CTXChatBuilderDialogContainerUtils.js",
                moduleID: i.id,
              },
            ),
            !v)
          ) {
            if (
              W.isPhoneNumberSwitchEnabled &&
              ((e = W.phoneNumberView) == null ? void 0 : e.hasError()) === !0
            ) {
              r("AdsInterfacesLogger").log({
                eventName: r("AdsMessengerVisualEditorLoggerEvents")
                  .CTM_CALL_ERROR_SHOWN,
              });
              return;
            }
            if (
              !(
                O.isOrdersSwitchEnabled &&
                r(
                  "AdsMessengerProductInfoDataManager",
                ).validateProductInfoHasError(V)
              )
            ) {
              var H = V;
              N(H);
              var G = r("adsMessengerDataModelGetIceBreakers")(H);
              (r("setByPath")(
                H,
                ["performance_booster_enabled"],
                o(
                  "ClickToMessageCTMPerformanceFeatureGating",
                ).enablePerformanceBoosterForDestination(C),
              ),
                o("AdsUEditorMessagingDestinationUtils").isCTM(C) &&
                  r("setByPath")(
                    H,
                    ["ctm_deprecate_quick_replies_enabled"],
                    o(
                      "ClickToMessageCTMPerformanceFeatureGating",
                    ).deprecateQuickReplies(),
                  ));
              var z = JSON.stringify(H);
              _ === !0
                ? x()
                : (x(),
                  r(
                    "AdsMessengerPageWelcomeMessageDataManager",
                  ).createCustomTemplate(
                    h,
                    String(B),
                    z,
                    U,
                    r("AdsUEditorHostIDs").EDITING,
                    f,
                    R,
                    k,
                    void 0,
                    r("emptyFunction"),
                    C,
                    I,
                  ),
                  o("CTXChatBuilderEntSyncUtils").fireEntSyncMutation(
                    H,
                    B,
                    f,
                    U,
                    R != null ? R : !1,
                    [].concat(h),
                    C,
                    t,
                    S != null ? S : null,
                    r("AdsUEditorHostIDs").EDITING,
                    "CTXChatBuilderDialogContainerUtils.useGetOnClickFinishAndSaveCallback",
                    "AM_SECTION_TEMPLATE_SWITCH",
                  ));
              var j = r("adsMessengerDataModelGetQuickReplies")(H),
                K = r("adsMessengerDataModelGetAutofillMessage")(H);
              !o("AdsMessengerVisualEditorUtils").isVisualEditorData(H) ||
                (j == null && G == null && K == null) ||
                (j == null ||
                  j.map(function (e, t) {
                    if (e) {
                      var n = F(H, t, e.response_type);
                      r("AdsInterfacesLogger").log({ eventName: n });
                    }
                  }),
                r("AdsInterfacesLogger").log({
                  eventName: r("AdsMessengerVisualEditorLoggerEvents")
                    .CTM_NUMBER_OF_QUICK_REPLIES,
                  metadata: {
                    number_of_quickreplies:
                      (c = j == null ? void 0 : j.length) != null ? c : 0,
                  },
                }),
                G == null ||
                  G.map(function (e) {
                    if (
                      r("isStringNotNullAndNotWhitespaceOnly")(
                        e == null ? void 0 : e.title,
                      )
                    ) {
                      var t = !r("isStringNotNullAndNotWhitespaceOnly")(
                        e.response,
                      );
                      r("AdsInterfacesLogger").log({
                        eventName: r("AdsMessengerVisualEditorLoggerEvents")
                          .CTM_SAVE_IB_RESPONSE,
                        data: { is_response_empty: t },
                      });
                    }
                  }),
                E(G, C, g, q, h),
                w(V, y, h, B),
                b !== r("AdsMessengerContentEditorTabs").USE_EXISTING &&
                  _ !== !0 &&
                  (P(r("AdsMessengerContentEditorTabs").USE_EXISTING),
                  D && D()),
                r("AdsInterfacesLogger").log({
                  eventName: r("AdsMessengerVisualEditorLoggerEvents")
                    .CTM_EP_SAVE_TEMPLATE,
                  data:
                    ((p = {}),
                    (p.campaign_destination_type = C),
                    (p.page_id = B),
                    (p.media_format = a),
                    (p.source = k ? "existing_post" : "new_template"),
                    p),
                }),
                A(
                  C,
                  T,
                  I == null ? void 0 : I.optimization_goal,
                  g,
                  !!r("getByPath")(V, ["user_edit"]),
                  t,
                ),
                (l === !1 || s === !1) &&
                  r(
                    "AdsUEditorAdgroupRemovePartnerAppWelcomeMessageFlowIdAction",
                  ).dispatch(
                    { adgroupIDs: h, hostID: r("AdsUEditorHostIDs").EDITING },
                    {
                      line: "1173",
                      module: "CTXChatBuilderDialogContainerUtils.js",
                      moduleID: i.id,
                    },
                  ),
                M(u, V, B, f, h),
                o("NudgeMessageUtils").logSavingEventForNudge(C, B, R));
            }
          }
        },
        [
          f,
          g,
          h,
          y,
          t,
          C,
          l,
          b,
          u,
          v,
          S,
          R,
          k,
          m,
          s,
          I,
          a,
          T,
          D,
          d,
          x,
          $,
          P,
          O,
          B,
          W,
          q,
          n,
          _,
          U,
          V,
        ],
      );
    }
    function B(e) {
      return p(
        function (t) {
          e(t);
        },
        [e],
      );
    }
    function W(e) {
      var t = e.onJSONChange,
        n = e.setSelectedFlow;
      return p(
        function (e) {
          if (n) {
            n(e);
            var r = e == null ? void 0 : e.welcome_message_flow;
            if (r != null) {
              var o = JSON.parse(r),
                a = {};
              ((a.message_data = o), (a.type = "JSON_SETUP"));
              var i = a;
              t(i);
            }
          }
        },
        [t, n],
      );
    }
    function q(e, t, n) {
      return (
        e.isUnifiedCreation ||
        ((e.objective === r("AdsAPIObjectives").LINK_CLICKS ||
          e.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS) &&
          o("AdsUEditorMessagingDestinationUtils").isSingleDestination(
            e.destinationType,
          )) ||
        (o(
          "ClickToMessageCTXMDOptimizationExpansionFeatureGating",
        ).enableUnifiedCreationCTXMDL1(e.objective, t, e.isExistingPost) &&
          o("AdsUEditorMessagingDestinationUtils").isMultiDestination(n))
      );
    }
    function U(e, t) {
      try {
        var n = JSON.parse(t);
        r("setByPath")(
          n,
          ["performance_booster_enabled"],
          o(
            "ClickToMessageCTMPerformanceFeatureGating",
          ).enablePerformanceBoosterForDestination(e),
        );
        var a = JSON.stringify(n);
        return a;
      } catch (e) {
        return t;
      }
    }
    ((l.getChatBuilderLoggingData = f),
      (l.CHAT_BUILDER_DIALOG_SELECT_TEMPLATE_START_PAGE = g),
      (l.CHAT_BUILDER_DIALOG_EDIT_TEMPLATE_END_PAGE = h),
      (l.getChatBuilderSaveExistingTemplateId = o(
        "CTXChatBuilderExistingTemplateIdUtils",
      ).getChatBuilderSaveExistingTemplateId),
      (l.getDialogContainerTemplateError = y),
      (l.useGetHasWelcomeMessageFlows = C),
      (l.getDialogContainerFooterButtonDisabled = b),
      (l.getShouldSimplifyJsonAdCreation = v),
      (l.useGetSelectedJSONEditorTabState = S),
      (l.useGetOnClickFinishCallback = k),
      (l.useGetOnClickPreviewCallback = I),
      (l.useGetOnJSONSendSuccessCallback = T),
      (l.useGetOnJSONError = D),
      (l.useGetOnJSONChangeCallback = x),
      (l.useGetOnPreviewButtonClickedCallback = $),
      (l.useGetOnToggleSaveCheckboxCallback = P),
      (l.useGetOnClickFinishAndSaveCallback = O),
      (l.useGetOnSelectedTabChangeCallback = B),
      (l.useGetSetSelectedFlowCallback = W),
      (l.getIsUnifiedCreationStyleEnabled = q),
      (l.setPerformanceBoosterEligibility = U));
  },
  226,
);
