__d(
  "CTXChatBuilderWAFlowsUtils",
  [
    "fbt",
    "AdsAdvantageAudienceUtils",
    "AdsGetStandardTemplateDefaultJSONForWhatsAppFlows",
    "AdsInterfacesLogger",
    "AdsMessengerPageWelcomeMessageDataManager",
    "AdsMessengerVisualEditorLandingScreenType",
    "AdsMessengerVisualEditorUtils",
    "AdsUEditorHostIDs",
    "AdsUniformValue",
    "CTWAAdsOptimizationStoreUtils",
    "CTWAFlowsDiagnostics",
    "CTXChatBuilderWAFlowsUtilsWAMFlowsCTWAEditorModalMutation.graphql",
    "ClickToWhatsAppFeatureGating",
    "GeoToast.react",
    "MessageTemplateWithClickToWhatsAppFlowsMessageSectionUtil",
    "WAMFlowsHSMEditorUtils",
    "XFBWAFlowsTemplateUtils.facebook",
    "adsMessengerDataModelGetWelcomeMessage",
    "adsMessengerDataModelSetInThreadCarouselIsEnabled",
    "adsMessengerDataModelSetInThreadCarouselProducts",
    "adsMessengerDataModelSetLandingScreenType",
    "adsMessengerDataModelSetWelcomeMessage",
    "nullthrows",
    "react",
    "setByPath",
    "tryParseJSONMixed",
    "useGeoToaster",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = u.useCallback;
    function m(
      e,
      t,
      n,
      a,
      i,
      l,
      u,
      m,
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
    ) {
      var D = r("useGeoToaster")(),
        x = D.add,
        $ = d(
          function (e) {
            (I == null || I(),
              x(
                c.jsx(r("GeoToast.react"), {
                  description: e != null ? e : s._(/*BTDS*/ ""),
                  heading: s._(/*BTDS*/ ""),
                  status: "error",
                }),
              ));
          },
          [x, I],
        );
      return d(
        function (s, c, d, D, x, P, N, M, w) {
          var A, F, O;
          if ((T == null ? void 0 : T()) === !1) {
            I == null || I();
            return;
          }
          var B = p(),
            W;
          ((A = e.text_format) == null ||
          (A = A.message) == null ||
          (A = A.automated_greeting_message_cta) == null ||
          (A = A.wa_flow) == null
            ? void 0
            : A.flow_data) != null
            ? (W = e)
            : (W = r("adsMessengerDataModelSetLandingScreenType")(
                r("AdsGetStandardTemplateDefaultJSONForWhatsAppFlows")(
                  t,
                  n,
                  a,
                  i,
                  l,
                  u,
                  L,
                  E,
                ),
                r("AdsMessengerVisualEditorLandingScreenType").CTWA_FLOWS,
              ));
          var q =
            (F = W.text_format) == null ||
            (F = F.message) == null ||
            (F = F.automated_greeting_message_cta) == null ||
            (F = F.wa_flow) == null ||
            (F = F.flow_data) == null
              ? void 0
              : F.flow_id;
          k == null && m(q);
          var U = s !== f;
          if (t == null && E == null) {
            I == null || I();
            return;
          }
          if (n == null) {
            I == null || I();
            return;
          }
          if ((U || g === !0) && s != null && c != null) {
            var V = babelHelpers.extends({}, W);
            if (h) {
              var H = o(
                  "CTWAAdsOptimizationStoreUtils",
                ).getIsWhatsAppNumberCloudAPI(a, t),
                G = o(
                  "ClickToWhatsAppFeatureGating",
                ).enableCTWAFlowsAutomatedResponse(H);
              V = _(V, D, B(d), s, C, G ? N : null, G ? M : null);
            }
            (k == null && y(V),
              r(
                "AdsMessengerPageWelcomeMessageDataManager",
              ).createCustomTemplate(
                b,
                String(a),
                JSON.stringify(V),
                B(d != null ? d : R),
                r("AdsUEditorHostIDs").EDITING,
                v,
                !1,
                S,
                void 0,
                void 0,
                void 0,
                void 0,
                k == null
                  ? void 0
                  : function (e) {
                      var t,
                        n = o(
                          "AdsMessengerVisualEditorUtils",
                        ).parseWelcomeMessage(a, e, i, l);
                      return ((t = n.text_format) == null ||
                      (t = t.message) == null ||
                      (t = t.automated_greeting_message_cta) == null ||
                      (t = t.wa_flow) == null ||
                      (t = t.flow_data) == null
                        ? void 0
                        : t.flow_id) === s
                        ? k(e, w)
                        : ($(), !1);
                    },
                k == null ? void 0 : $,
              ));
            return;
          } else if (
            ((O = W.text_format.message.automated_greeting_message_cta) ==
              null || (O = O.wa_flow) == null
              ? void 0
              : O.flow_data) != null
          ) {
            var z = babelHelpers.extends({}, W);
            if (h && f != null) {
              var j = o(
                  "CTWAAdsOptimizationStoreUtils",
                ).getIsWhatsAppNumberCloudAPI(a, t),
                K = o(
                  "ClickToWhatsAppFeatureGating",
                ).enableCTWAFlowsAutomatedResponse(j);
              z = _(
                z,
                D,
                B(d != null ? d : R),
                f,
                C,
                K ? N : null,
                K ? M : null,
              );
            }
            if ((k == null ? void 0 : k(JSON.stringify(z), w)) === !1) {
              I == null || I();
              return;
            }
            y(z);
            return;
          }
          I == null || I();
        },
        [v, b, i, h, g, S, l, f, y, I, k, u, n, a, t, m, T, $, R, C, e, L, E],
      );
    }
    function p() {
      var e = null;
      function t(t) {
        return !o(
          "ClickToWhatsAppFeatureGating",
        ).enableCTWAFlowsDefaultNameForBlankTemplate() ||
          (t != null && t.trim() !== "")
          ? t
          : (e == null &&
              (e = o(
                "MessageTemplateWithClickToWhatsAppFlowsMessageSectionUtil",
              ).getDefaultCTWAFlowsTemplateName()),
            e);
      }
      return t;
    }
    function _(e, t, n, o, a, i, l) {
      var s,
        u =
          e == null ||
          (s = e.text_format) == null ||
          (s = s.message) == null ||
          (s = s.automated_greeting_message_cta) == null ||
          (s = s.wa_flow) == null
            ? void 0
            : s.automated_response_data,
        c = u === null;
      return (
        r("setByPath")(
          e,
          [
            "text_format",
            "message",
            "automated_greeting_message_cta",
            "wa_flow",
          ],
          babelHelpers.extends(
            {
              cta: t,
              flow_data: {
                flow_id: o,
                last_update_time: Date.now(),
                waba_id: a,
              },
              title: n,
            },
            c
              ? { automated_response_data: null }
              : i != null
                ? {
                    automated_response_data: {
                      text: i,
                      cta_info: l != null ? l : null,
                    },
                  }
                : {},
          ),
        ),
        r("setByPath")(
          e,
          ["text_format", "message", "automated_greeting_message_cta", "type"],
          "flow",
        ),
        e
      );
    }
    function f(e) {
      var t, n;
      return (t =
        (n = e.text_format) == null ||
        (n = n.message.automated_greeting_message_cta) == null ||
        (n = n.wa_flow) == null ||
        (n = n.flow_data) == null
          ? void 0
          : n.last_update_time) != null
        ? t
        : 0;
    }
    function g(e, t, n) {
      return d(
        function (a) {
          var i = o("AdsMessengerVisualEditorUtils").parseWelcomeMessage(e, t),
            l = r("adsMessengerDataModelGetWelcomeMessage")(i);
          l !== a &&
            (r("setByPath")(i, ["user_edit"], !0),
            r("setByPath")(i, ["welcome_message_edited"], !0),
            r("setByPath")(i, ["has_ai_generated_welcome_message"], !1),
            n(
              r("adsMessengerDataModelSetWelcomeMessage")(
                i,
                new (r("AdsUniformValue"))(a),
              ),
            ));
        },
        [n, e, t],
      );
    }
    function h(e, t, n) {
      return d(
        function (a) {
          var i,
            l,
            s = o("AdsMessengerVisualEditorUtils").parseWelcomeMessage(e, t),
            u =
              (i = s.text_format) == null ||
              (i = i.message) == null ||
              (i = i.automated_greeting_message_cta) == null ||
              (i = i.wa_flow) == null
                ? void 0
                : i.automated_response_data;
          (u == null ? void 0 : u.text) !== a &&
            (r("setByPath")(
              s,
              [
                "text_format",
                "message",
                "automated_greeting_message_cta",
                "wa_flow",
                "automated_response_data",
              ],
              {
                text: a,
                cta_info:
                  (l = u == null ? void 0 : u.cta_info) != null ? l : null,
              },
            ),
            n(s));
        },
        [n, e, t],
      );
    }
    function y(e, t, n) {
      return d(
        function (a) {
          var i,
            l,
            s = o("AdsMessengerVisualEditorUtils").parseWelcomeMessage(e, t),
            u =
              (i = s.text_format) == null ||
              (i = i.message) == null ||
              (i = i.automated_greeting_message_cta) == null ||
              (i = i.wa_flow) == null
                ? void 0
                : i.automated_response_data;
          (r("setByPath")(
            s,
            [
              "text_format",
              "message",
              "automated_greeting_message_cta",
              "wa_flow",
              "automated_response_data",
            ],
            {
              text: (l = u == null ? void 0 : u.text) != null ? l : null,
              cta_info: a != null ? a : null,
            },
          ),
            n(s));
        },
        [n, e, t],
      );
    }
    function C(e, t, n, a, i) {
      return d(
        function (l) {
          var s = o("AdsMessengerVisualEditorUtils").parseWelcomeMessage(e, t);
          (r("setByPath")(
            s,
            [
              "text_format",
              "message",
              "automated_greeting_message_cta",
              "wa_flow",
              "automated_response_data",
            ],
            l ? { text: a, cta_info: i != null ? i : null } : null,
          ),
            n(s));
        },
        [n, e, t, a, i],
      );
    }
    function b(e) {
      return d(
        function (t, n) {
          var o = t,
            a = r("adsMessengerDataModelSetInThreadCarouselIsEnabled")(o, n);
          (n ||
            (a = r("adsMessengerDataModelSetInThreadCarouselProducts")(a, [])),
            e(a));
        },
        [e],
      );
    }
    function v(e, t) {
      return d(
        function () {
          var n = o("AdsMessengerVisualEditorUtils").parseWelcomeMessage(
            e,
            t != null ? t : "",
          );
          return r("adsMessengerDataModelGetWelcomeMessage")(n);
        },
        [e, t],
      );
    }
    function S(e) {
      if (e == null) return !1;
      var t = r("tryParseJSONMixed")(e);
      if (t == null || typeof t != "object") return !1;
      var n = t.screens;
      if (!Array.isArray(n)) return !1;
      for (var o of n)
        if (!(o == null || typeof o != "object")) {
          var a = o.layout;
          if (!(a == null || typeof a != "object")) {
            var i = a.children;
            if (Array.isArray(i)) {
              var l = i[0];
              if (!(l == null || typeof l != "object")) {
                var s = l.children;
                if (Array.isArray(s)) {
                  for (var u of s)
                    if (u != null && typeof u == "object" && u.required === !0)
                      return !0;
                }
              }
            }
          }
        }
      return !1;
    }
    function R() {
      return e !== void 0
        ? e
        : (e = n(
            "CTXChatBuilderWAFlowsUtilsWAMFlowsCTWAEditorModalMutation.graphql",
          ));
    }
    function L(e, t, n, a, l, u, m, p, _, f, g, h, y, C, b, v, R, L, E) {
      v === void 0 && (v = !1);
      var k = r("useGeoToaster")(),
        I = k.add;
      return d(
        function () {
          var d,
            k = function (n) {
              o("CTWAFlowsDiagnostics").logCTWAFlowsSaveStage(
                n,
                g,
                e != null,
                v,
                E,
              );
            };
          if ((k("attempt"), a == null || t == null)) {
            k(a == null ? "missing_flow_json" : "missing_waba");
            return;
          }
          if (
            (r("AdsInterfacesLogger").log({
              data: y,
              eventName: "ctwa_flows_am_save_flow_click",
            }),
            !S(a))
          ) {
            (k("validation_failed"),
              I(
                c.jsx(r("GeoToast.react"), {
                  description: s._(/*BTDS*/ ""),
                  heading: s._(/*BTDS*/ ""),
                  status: "error",
                }),
              ),
              r("AdsInterfacesLogger").log({
                data: y,
                eventName: "ctwa_flows_am_save_flow_validation_error",
              }));
            return;
          }
          if ((R == null ? void 0 : R()) === !1) {
            k("save_rejected");
            return;
          }
          var T =
            (d = u == null ? void 0 : u.title) != null
              ? d
              : s._(/*BTDS*/ "").toString();
          (k("mutation_started"),
            m({
              onCompleted: function (t, n) {
                if (n != null && n.length > 0) {
                  k("mutation_failed");
                  for (var e of n)
                    I(
                      c.jsx(r("GeoToast.react"), {
                        description: e.message,
                        heading: s._(/*BTDS*/ ""),
                        status: "error",
                      }),
                    );
                  (r("AdsInterfacesLogger").log({
                    data: babelHelpers.extends({}, y, {
                      message: n
                        .map(function (e) {
                          return e.message;
                        })
                        .join("; "),
                    }),
                    eventName: "ctwa_flows_am_save_flow_error",
                  }),
                    L == null || L());
                  return;
                }
                k("mutation_completed");
                var o = function () {
                  r("AdsInterfacesLogger").log({
                    data: y,
                    eventName: "ctwa_flows_am_save_flow_success",
                  });
                };
                (p == null && k("no_attachment_callback"),
                  v
                    ? p == null ||
                      p(
                        t.xfb_wa_flows_hsm_save_flow.id,
                        a,
                        l,
                        T,
                        "NAVIGATE",
                        _,
                        C,
                        b,
                        function () {
                          (k("attachment_acknowledged"), o());
                        },
                      )
                    : (p == null ||
                        p(
                          t.xfb_wa_flows_hsm_save_flow.id,
                          a,
                          l,
                          T,
                          "NAVIGATE",
                          _,
                          C,
                          b,
                        ),
                      p != null && k("local_callback_returned"),
                      o(),
                      f("transition")));
              },
              onError: function (t) {
                var e, n, o;
                (k("mutation_failed"),
                  L == null || L(),
                  r("AdsInterfacesLogger").log({
                    data: babelHelpers.extends({}, y, {
                      message:
                        ((e = t.name) != null ? e : "Error") +
                        ": " +
                        t.message +
                        " | description: " +
                        ((n = t.description) != null ? n : "") +
                        " | stack: " +
                        ((o = t.stack) != null ? o : ""),
                    }),
                    eventName: "ctwa_flows_am_save_flow_error",
                  }),
                  I(
                    c.jsx(r("GeoToast.react"), {
                      description: t.description,
                      heading: s._(/*BTDS*/ ""),
                      status: "error",
                    }),
                  ));
              },
              variables: {
                input: {
                  ad_account_id: n,
                  ad_objective: o(
                    "AdsAdvantageAudienceUtils",
                  ).convertObjectiveForGraphQL(h),
                  creation_source: "ADS_MANAGER_CTWA",
                  flow_id: g ? null : e,
                  flow_json: o("WAMFlowsHSMEditorUtils").formatFlowjForDisplay(
                    a,
                  ),
                  flow_template_name: r("nullthrows")(
                    o("XFBWAFlowsTemplateUtils.facebook").fromJSEnum(
                      "Custom form",
                    ),
                    "Unexpected null value [" + i.id + "][#1]",
                  ),
                  template_category: "MARKETING",
                  template_name: l,
                  waba_id: t,
                },
              },
            }));
        },
        [
          a,
          y,
          u == null ? void 0 : u.title,
          m,
          h,
          g,
          e,
          l,
          t,
          p,
          _,
          f,
          I,
          C,
          b,
          n,
          v,
          E,
          L,
          R,
        ],
      );
    }
    ((l.useOnSaveSuccessCallback = m),
      (l.getFetchKeyFlowData = f),
      (l.useOnGreetingTextChangeCallback = g),
      (l.useOnAutomatedResponseTextChangeCallback = h),
      (l.useOnAutomatedResponseCTAChangeCallback = y),
      (l.useOnCompletionMessageToggleCallback = C),
      (l.useGetOnAdsMessagingDestinationInThreadCarouselChangeCallback = b),
      (l.useGetGreetingTextCallback = v),
      (l.flowHasRequiredField = S),
      (l.getSaveFlowMutation = R),
      (l.useGetCommitFlowMutationCallback = L));
  },
  226,
);
