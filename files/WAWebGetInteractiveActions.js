__d(
  "WAWebGetInteractiveActions",
  [
    "fbt",
    "WALogger",
    "WAWebAddPromotionToPaymentsActionLoader",
    "WAWebBizAiAgentGating",
    "WAWebBizAiAgentStatusUtils",
    "WAWebBizEntryPoint",
    "WAWebBizFrontendGatingUtils",
    "WAWebBizOrderDetailAction",
    "WAWebBizTemplateAndInteractiveMessagesUtils",
    "WAWebBrAddPixKeyDeepLinkGating",
    "WAWebBrAddPixKeyMessageGating",
    "WAWebBrAddPixKeyMessageOffer",
    "WAWebBrAddPixKeyOfferDialogsLoadable",
    "WAWebBrAddPixKeyOfferLoggerLoadable",
    "WAWebBrAddPixKeyPartnerDirectory",
    "WAWebBrAddPixKeySavedMarker",
    "WAWebBrOptionsToPayActions",
    "WAWebBrPaymentSettingsUtils",
    "WAWebBrSavePartnerPixKeyFeature",
    "WAWebBrSenderPixKeyAttribution",
    "WAWebBrazilPaymentsGeoGating",
    "WAWebChatGroupUtils",
    "WAWebFbtAppName",
    "WAWebGetBrazilnteractiveActions",
    "WAWebGetInteractiveActionsFromButtons",
    "WAWebGetInteractiveCtaActions",
    "WAWebGetMessageWithLinkAction",
    "WAWebGetMultiStepFormAction",
    "WAWebGetQuickPayAction",
    "WAWebGetShopStorefrontInteractiveAction",
    "WAWebInteractiveMessageType",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebLimitSharingGatingUtils",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebOrderDetails",
    "WAWebOrderExpansionAction",
    "WAWebOrderStatus",
    "WAWebOrdersExpansionCountries",
    "WAWebPaymentDetailsBubbleActions",
    "WAWebPaymentDetailsGating",
    "WAWebPaymentsGatingUtils",
    "WAWebShowMessageActionFallbackErrorAction",
    "WAWebUserPrefsMeUser",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = [
        "hasLimitedTimeOfferEnded",
        "interactivePayload",
        "interactiveType",
        "isCarouselCard",
        "sender",
        "t",
        "type",
      ],
      d,
      m = d || (d = o("react")),
      p = new Set([
        r("WAWebInteractiveMessagesNativeFlowName").BOOKING_CONFIRMATION,
        r("WAWebInteractiveMessagesNativeFlowName").CTA_FLOW,
        r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_REQUEST,
      ]);
    function _(e) {
      var t = e.canCompose,
        n = e.msgKey,
        a = e.orderPaymentStatus,
        i = a === void 0 ? null : a,
        l = e.uimContext,
        s = e.values,
        u = s.hasLimitedTimeOfferEnded,
        d = s.interactivePayload,
        m = s.interactiveType,
        p = s.isCarouselCard,
        _ = s.sender,
        g = s.t,
        v = s.type,
        S = babelHelpers.objectWithoutPropertiesLoose(s, c),
        E = S.chat,
        D = S.isSentByMe,
        x = S.nativeFlowName;
      if (!d) return null;
      if (m == null) return [];
      var $ = {
          interactivePayload: d,
          interactiveType: m,
          nativeFlowName: x,
          type: v,
        },
        P = babelHelpers.extends({}, $, { nativeFlowButtons: null }),
        N = [];
      switch (m) {
        case r("WAWebInteractiveMessageType").SHOPS_STOREFRONT: {
          N.push(r("WAWebGetShopStorefrontInteractiveAction")(d));
          break;
        }
        case r("WAWebInteractiveMessageType").NATIVE_FLOW:
          if (f(n, s, t)) {
            if (
              x === r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO
            ) {
              var M = o("WAWebOrderDetails").getOrderInfoFor(P);
              if (!M) return null;
              N.push.apply(N, T(n, s, M));
            } else if (
              x === r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS
            ) {
              var w = o("WAWebOrderDetails").getOrderInfoFor(P);
              if (!w) return null;
              var A = o("WAWebOrderStatus").findOrderStatus(E, w.referenceId),
                F = o("WAWebOrderExpansionAction").getOrderUpdateStatusAction({
                  chat: E,
                  msgKey: n,
                  orderInfo: w,
                  orderStatus: A,
                  uimContext: l,
                  values: {
                    interactivePayload: d,
                    interactiveType: m,
                    isSentByMe: D,
                    nativeFlowName: x,
                    type: v,
                  },
                });
              F && N.push(F);
              var O = A === o("WAWebOrderStatus").OrderStatus.Pending,
                B = i == null;
              if (k(E)) {
                var W = B ? b(w, n, E) : [R(n, s, l, !0)];
                W.length === 0 ? N.push(R(n, s, l, !O)) : N.push.apply(N, W);
              } else if (o("WAWebOrderStatus").isPaymentRequest(E, w))
                N.push.apply(N, I(n, s, w));
              else {
                var q = null;
                (o("WAWebPaymentsGatingUtils").isBrazilToBrazilOrder(E) &&
                  o("WAWebBrPaymentSettingsUtils").hasValidStaticPix(w) &&
                  (q = o(
                    "WAWebGetBrazilnteractiveActions",
                  ).getCopyPixStaticCodeInteractiveAction(n, w)),
                  N.push(q != null ? q : R(n, s, l, !O)));
              }
              var U = L(n, s, w, O);
              U && N.push(U);
            } else if (
              x ===
              r("WAWebInteractiveMessagesNativeFlowName").MESSAGE_WITH_LINK
            ) {
              var V = o(
                "WAWebGetMessageWithLinkAction",
              ).getOpenMessageWithLinkActionFor($);
              V && N.push(V);
            } else if (
              x ===
              r("WAWebInteractiveMessagesNativeFlowName").OFFER_PAYMENT_ACCOUNT
            ) {
              var H = h(n, {
                interactivePayload: d,
                interactiveType: m,
                type: v,
              });
              H && N.push(H);
            } else if (
              x === r("WAWebInteractiveMessagesNativeFlowName").FORM_MESSAGE
            ) {
              var G = o(
                "WAWebGetMultiStepFormAction",
              ).getOpenMultiStepFormAction(n, s, l);
              G && N.push(G);
            }
            if (
              x != null &&
              o(
                "WAWebBizTemplateAndInteractiveMessagesUtils",
              ).supportedNativeFlowButtonNamesForInteractiveMsg.includes(x)
            ) {
              var z = o("WAWebGetInteractiveCtaActions").getNativeFlowCtasFor({
                interactivePayload: d,
                interactiveType: m,
                nativeFlowName: x,
                t: g,
                type: v,
              });
              z != null && N.push.apply(N, y(C(z, u), n, S));
            }
            var j = o(
              "WAWebAddPromotionToPaymentsActionLoader",
            ).getAddPromotionToPaymentsActionIfLoaded(
              n,
              {
                caption: null,
                fromMe: n.fromMe,
                interactivePayload: d,
                interactiveType: m,
                isCarouselCard: p,
                isFromTemplate: S.isFromTemplate,
                nativeFlowName: x,
                type: v,
              },
              g,
              N.length,
            );
            j && N.push(j);
          }
          break;
        case r("WAWebInteractiveMessageType").CAROUSEL:
          break;
      }
      return N;
    }
    function f(e, t, n) {
      return typeof n != "boolean"
        ? !1
        : n ||
            t.nativeFlowName ===
              r("WAWebInteractiveMessagesNativeFlowName").CTA_URL ||
            o("WAWebGetMultiStepFormAction").isOutgoingBizBotForm(t)
          ? !0
          : g(e, t);
    }
    function g(e, t) {
      var n = t.chat,
        r = t.nativeFlowName;
      return !e.fromMe || r == null || !p.has(r)
        ? !1
        : n != null &&
            o("WAWebBizAiAgentGating").isAiAgentAutoReplyEnabled() &&
            o("WAWebBizAiAgentStatusUtils").shouldShowAiAgentBlockBar(n) &&
            !n.isSuspendedOrTerminated() &&
            !o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(n) &&
            o("WAWebChatGroupUtils").canSendIgnoringAiAgentBlock(n);
    }
    function h(t, n) {
      if (t.fromMe || !o("WAWebBizFrontendGatingUtils").isPixOnWebEnabled())
        return null;
      var r = o("WAWebBrAddPixKeyMessageOffer").getAddPixKeyMessageOfferFor(n);
      return r == null
        ? null
        : o("WAWebBrAddPixKeyMessageOffer").isAddPixKeyMessageOfferSavedFor({
              interactivePayload: n.interactivePayload,
              type: n.type,
            })
          ? {
              label: s._(/*BTDS*/ ""),
              onClick: function () {
                o(
                  "WAWebBrAddPixKeyMessageGating",
                ).isAddPixKeyMessageEnabled() &&
                  o(
                    "WAWebBrSavePartnerPixKeyFeature",
                  ).openSavedPixKeyFromMessage();
              },
              testid: "br_view_pix_key_message_action",
            }
          : {
              label: s._(/*BTDS*/ ""),
              onClick: function () {
                var n = o("WAWebMsgCollection").MsgCollection.get(t);
                if (
                  !o(
                    "WAWebBrAddPixKeyMessageGating",
                  ).isAddPixKeyMessageEnabled()
                ) {
                  o(
                    "WAWebBrAddPixKeyOfferLoggerLoadable",
                  ).logAddPixKeyMessageDiscarded(
                    "killswitch_off",
                    "tap",
                    n == null
                      ? null
                      : o(
                          "WAWebBrAddPixKeyPartnerDirectory",
                        ).addPixKeyPartnerCatalogIdForSender([
                          o("WAWebMsgGetters").getSender(n),
                        ]),
                  );
                  return;
                }
                if (n == null) {
                  o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[add-pix-key] offer click skipped, message left the collection",
                      ])),
                  );
                  return;
                }
                var a = o(
                  "WAWebBrAddPixKeyPartnerDirectory",
                ).addPixKeyPartnerCatalogIdForSender([
                  o("WAWebMsgGetters").getSender(n),
                ]);
                if (
                  !o("WAWebBizFrontendGatingUtils").isPixOnWebEnabled() ||
                  !o("WAWebBrAddPixKeyDeepLinkGating").isSelfInBrazil()
                ) {
                  (o(
                    "WAWebBrAddPixKeyOfferLoggerLoadable",
                  ).logAddPixKeyMessageDiscarded(
                    "payments_unavailable",
                    "tap",
                    a,
                  ),
                    o(
                      "WAWebBrAddPixKeyOfferDialogsLoadable",
                    ).openAddPixKeyBlockedDialogLazily());
                  return;
                }
                o("WAWebBrSavePartnerPixKeyFeature").openAddPixKeyMessageScreen(
                  r,
                  o(
                    "WAWebBrSenderPixKeyAttribution",
                  ).resolveSenderPixKeyAttribution(n.senderObj),
                  a,
                  function (e) {
                    o("WAWebBrAddPixKeySavedMarker").markAddPixKeyMessageSaved(
                      t,
                      e,
                    );
                  },
                );
              },
              testid: "br_add_pix_key_message_action",
            };
    }
    function y(e, t, n) {
      var a;
      return (a = o(
        "WAWebBrOptionsToPayActions",
      ).getPaymentRequestOptionsToPayActions(e, t, n)) != null
        ? a
        : r("WAWebGetInteractiveActionsFromButtons")(e, t, n);
    }
    function C(e, t) {
      return t !== !0
        ? e
        : e.filter(function (e) {
            return (
              o(
                "WAWebBizTemplateAndInteractiveMessagesUtils",
              ).getNativeFlowNameByButtonName(e.name) !==
              r("WAWebInteractiveMessagesNativeFlowName").CTA_COPY_CODE
            );
          });
    }
    function b(e, t, n) {
      var r;
      return (r = o(
        "WAWebBrOptionsToPayActions",
      ).getOrderDetailsOptionsToPayActions(e, t, n)) != null
        ? r
        : v(e, t, n);
    }
    function v(e, t, n) {
      var r = [],
        a = 2;
      return (
        o("WAWebBrPaymentSettingsUtils").hasValidDynamicPix(e) &&
          r.push(
            o(
              "WAWebGetBrazilnteractiveActions",
            ).getCopyPixCodeInteractiveAction({ msgKey: t, orderInfo: e }),
          ),
        o("WAWebBrazilPaymentsGeoGating").isPaymentLinkEnabled(n) &&
          o("WAWebBrPaymentSettingsUtils").hasValidPaymentLink(e) &&
          r.push(
            o(
              "WAWebGetBrazilnteractiveActions",
            ).getOpenPaymentLinkInteractiveAction({ msgKey: t, orderInfo: e }),
          ),
        r.length < a &&
          o("WAWebBrazilPaymentsGeoGating").isBoletoEnabled(n) &&
          o("WAWebBrPaymentSettingsUtils").hasValidBoletoCode(e) &&
          r.push(
            o(
              "WAWebGetBrazilnteractiveActions",
            ).getCopyBoletoCodeInteractiveAction({ msgKey: t, orderInfo: e }),
          ),
        r.length < a &&
          o("WAWebBrPaymentSettingsUtils").hasValidCard(e) &&
          r.push(S()),
        r
      );
    }
    function S() {
      return {
        label: s._(/*BTDS*/ ""),
        onClick: function () {
          r("WAWebShowMessageActionFallbackErrorAction")({
            title: s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m1",
                m.jsx(o("WAWebFbtAppName").WAWebAppShortName, {
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ]),
            body: s._(/*BTDS*/ ""),
          });
        },
      };
    }
    function R(e, t, n, a) {
      var i = t.isSentByMe,
        l = t.sender,
        c = function () {
          return i || a
            ? s._(/*BTDS*/ "")
            : o("WAWebPaymentsGatingUtils").isWidInPaymentsCountry(l) &&
                o("WAWebPaymentsGatingUtils").isWidInPaymentsCountry(
                  o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
                )
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
        };
      return {
        label: c(),
        onClick: function () {
          if (
            i ||
            o(
              "WAWebOrdersExpansionCountries",
            ).getConsumerOrdersExpansionAllowedCountries()
          ) {
            var t,
              a =
                (t = o("WAWebMsgCollection").MsgCollection.get(e)) == null
                  ? void 0
                  : t.safe();
            if (
              a == null ||
              a.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE
            ) {
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[interactive-actions] order details skipped, message left the collection",
                  ])),
              );
              return;
            }
            o("WAWebBizOrderDetailAction").openOrderDetailDrawer(
              a,
              n,
              r("WAWebBizEntryPoint").FROM_CHAT,
            );
          } else
            r("WAWebShowMessageActionFallbackErrorAction")({
              title: s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m1",
                  m.jsx(o("WAWebFbtAppName").WAWebAppShortName, {
                    children: s._(/*BTDS*/ ""),
                  }),
                ),
              ]),
              body: s._(/*BTDS*/ ""),
            });
        },
      };
    }
    function L(e, t, n, r) {
      return t.isSentByMe || E(e, t, n)
        ? null
        : o("WAWebGetQuickPayAction").getQuickPayAction(n.type, !r);
    }
    function E(e, t, n) {
      return (
        !k(t.chat) &&
        o("WAWebOrderStatus").isPaymentRequest(t.chat, n) &&
        D(e, t)
      );
    }
    function k(e) {
      var t;
      return (
        (e.contact.isEnterprise ||
          ((t = e.contact) == null ? void 0 : t.isHosted) === !0) &&
        o("WAWebPaymentsGatingUtils").isBrazilToBrazilOrder(e)
      );
    }
    function I(e, t, n) {
      var r = o(
        "WAWebGetBrazilnteractiveActions",
      ).getCopyPixStaticCodeInteractiveAction(e, n);
      return D(e, t)
        ? o("WAWebPaymentDetailsBubbleActions").getPaymentDetailsBubbleActions(
            { interactivePayload: t.interactivePayload, msgKey: e },
            r,
          )
        : t.isSentByMe || r == null
          ? []
          : [r];
    }
    function T(e, t, n) {
      var r = o(
        "WAWebGetBrazilnteractiveActions",
      ).getPaymentInfoOrderDetailsInteractiveAction(n, e);
      return D(e, t)
        ? o("WAWebPaymentDetailsBubbleActions").getPaymentDetailsBubbleActions(
            { interactivePayload: t.interactivePayload, msgKey: e },
            r,
          )
        : [r];
    }
    function D(e, t) {
      var n = t.interactivePayload,
        r = t.interactiveType,
        a = t.nativeFlowName,
        i = t.type;
      return o("WAWebPaymentDetailsGating").isPaymentDetailsEnabledFor({
        interactivePayload: n,
        interactiveType: r,
        msgKey: e,
        nativeFlowName: a,
        type: i,
      });
    }
    l.default = _;
  },
  226,
);
