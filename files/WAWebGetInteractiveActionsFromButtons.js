__d(
  "WAWebGetInteractiveActionsFromButtons",
  [
    "fbt",
    "WALogger",
    "WAWebApiVerifiedBusinessName",
    "WAWebBizAiAgentGating",
    "WAWebBizAiHubDeeplinkScheme",
    "WAWebBizAiHubReplyButtonUtils",
    "WAWebBizAiKnowledgeReviewDrawerLoadable.react",
    "WAWebBizAiMetaOneSubscriptionDeeplink",
    "WAWebBizAiPaymentRequestWamLogger",
    "WAWebBizInteractiveMessageQuickReplyAction",
    "WAWebBizMessageOpenCallModal",
    "WAWebBizOpenBookingConfirmationDrawer.react",
    "WAWebBizOpenOrderStatusDrawer.react",
    "WAWebBizTemplateAndInteractiveMessagesUtils",
    "WAWebBookingConfirmationLoggingConstants",
    "WAWebBookingConfirmationLoggingLazy",
    "WAWebBrLastUsedPaymentMethodCache",
    "WAWebBrPaymentMethodKey",
    "WAWebBrPaymentMethodSurface",
    "WAWebBrPaymentRequest",
    "WAWebCarouselMsgUtils",
    "WAWebChatGetters",
    "WAWebCloudApiSignalLogger",
    "WAWebConfirmPopup.react",
    "WAWebContactGetters",
    "WAWebCopyTextWithToast",
    "WAWebCouponCodeHelper",
    "WAWebDrawerManager",
    "WAWebEnvironment",
    "WAWebExternalLink.react",
    "WAWebExternalLinkPopup.react",
    "WAWebFbtCommon",
    "WAWebFrontendMsgGetters",
    "WAWebGetGalaxyFlowsActionFromButton",
    "WAWebHatchJoinCtaOpen",
    "WAWebHsmGatingUtils",
    "WAWebInAppSignupConfirmation",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebLimitedTimeOffer",
    "WAWebMAIBAPrimaryRedirectPopupLoadable",
    "WAWebMmSignalSharingGatingUtils",
    "WAWebMmSignalSharingLoggingEvents",
    "WAWebMmSignalSharingModelUtils",
    "WAWebMmSignalSharingShowDisclosureModal",
    "WAWebMmSignalSharingTos",
    "WAWebMmSignalSharingUIUtils",
    "WAWebModalManager",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebMuseCtaLinkOverride",
    "WAWebOpenBizAiHubDeeplink",
    "WAWebOrderStatus",
    "WAWebPaymentReminderLoggerLazy",
    "WAWebPaymentRequestWamLogger",
    "WAWebPremiumMessagesGatingUtils",
    "WAWebQbmMessageClickLogEvent",
    "WAWebQbmMessageLevelActionEvent",
    "WAWebRichOrderStatusLogger",
    "WAWebSendNativeFlowMenuOptionsResponse",
    "WAWebSendSignupResponseAction",
    "WAWebSendTextMsgChatAction",
    "WAWebShowMessageActionFallbackErrorAction",
    "WAWebSignupFlowLoggerLazy",
    "WAWebSmbPaidMessagesButtonLoggerWamEvent",
    "WAWebTeamLinkOpenInvite",
    "WAWebWamEnumCloudApiSignalCtaAction",
    "WAWebWamEnumCloudApiSignalTemplateType",
    "WAWebWamEnumDisclosureEventType",
    "WAWebWamEnumMessageActionEntryPoint",
    "WAWebWamEnumMessageLevelAction",
    "WAWebWamEnumPmButtonEventType",
    "WAWebWamEnumPmButtonType",
    "WAWebWamEnumQbmMessageClickButtonClickedType",
    "WDSDialogBridge",
    "WDSIconIcCall.react",
    "WDSIconIcContentCopy.react",
    "WDSIconIcOpenInNew.react",
    "WDSIconIcReply.react",
    "err",
    "getErrorSafe",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f = _ || (_ = o("react"));
    function g(e, t, n, a, i) {
      a === void 0 &&
        (a = o("WAWebBrPaymentMethodSurface").BrPaymentMethodSurface
          .INLINE_CTA);
      var l = [];
      for (var s of e) {
        var u = void 0,
          c = o(
            "WAWebBizTemplateAndInteractiveMessagesUtils",
          ).getNativeFlowNameByButtonName(s.name);
        if (c != null) {
          switch (c) {
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_URL:
              u = C(s, t, n);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_CALL:
              u = I(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").QUICK_REPLY:
              u = k(s, t, n);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_CATALOG:
              u = T(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CATALOG_MESSAGE:
              u = T(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_COPY_CODE:
              u = D(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_APP:
              u = v(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").CTA_FLOW:
              u = o(
                "WAWebGetGalaxyFlowsActionFromButton",
              ).getCtaFlowInteractiveActionFor(s, t, {
                chat: n.chat,
                galaxyFlowDisabled: n.galaxyFlowDisabled,
                isFlowDisabledForSender: n.isSentByMe,
              });
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").ORDER_STATUS:
              u = $(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_REMINDER:
              u = A(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName")
              .BOOKING_CONFIRMATION:
              u = F(s, t);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_REQUEST:
              u = O(s, t, n, a, i);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName").API_SIGNUP:
              u = E(s, t, n);
              break;
            case r("WAWebInteractiveMessagesNativeFlowName")
              .OFFER_PAYMENT_ACCOUNT:
            case r("WAWebInteractiveMessagesNativeFlowName").FORM_MESSAGE:
            case r("WAWebInteractiveMessagesNativeFlowName").ORDER_DETAILS:
            case r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_STATUS:
            case r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_METHOD:
            case r("WAWebInteractiveMessagesNativeFlowName").MESSAGE_WITH_LINK:
            case r("WAWebInteractiveMessagesNativeFlowName")
              .MESSAGE_WITH_LINK_STATUS:
            case r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO:
            case r("WAWebInteractiveMessagesNativeFlowName").BR_PAYMENT_STATE:
            case r("WAWebInteractiveMessagesNativeFlowName").MIXED:
            case r("WAWebInteractiveMessagesNativeFlowName")
              .CALL_PERMISSION_REQUEST:
            case r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP:
            case r("WAWebInteractiveMessagesNativeFlowName").MENU_OPTIONS:
            case r("WAWebInteractiveMessagesNativeFlowName").A2UI_REPLY_ACTION:
              break;
          }
          u != null && l.push(u);
        }
      }
      return l;
    }
    function h(t) {
      var n,
        r =
          (n = o("WAWebMsgCollection").MsgCollection.get(t)) == null
            ? void 0
            : n.safe();
      return r != null && r.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
        ? r
        : (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[interactive-actions] button click skipped, message left the collection",
              ])),
          ),
          null);
    }
    var y = /^whatsapp:\/\/caravan(?:[/?#]|$)/i;
    function C(e, t, n) {
      var a = n.chat,
        i = e.data.url;
      if (i != null) {
        if (y.test(i))
          return {
            label: e.data.label,
            onClick: function () {
              r("WAWebShowMessageActionFallbackErrorAction")({
                title: r("WAWebEnvironment").isWindows
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ ""),
                body: s._(/*BTDS*/ ""),
              });
            },
            Icon: r("WDSIconIcOpenInNew.react"),
            testid: "cta-url-button",
          };
        var l = i.startsWith(
            o("WAWebBizAiHubDeeplinkScheme").BIZ_AI_HUB_DEEPLINK_SCHEME,
          ),
          u =
            i.startsWith("whatsapp-smb://") &&
            o("WAWebContactGetters").getIsAiHub(a.contact);
        if (u) {
          var c = o(
            "WAWebBizAiMetaOneSubscriptionDeeplink",
          ).getBizAiMetaOneSubscriptionActions(t, e.index, i, function () {
            return o("WDSDialogBridge").openWDSDialog(
              f.jsx(r("WAWebMAIBAPrimaryRedirectPopupLoadable"), {}),
            );
          });
          if (c != null)
            return babelHelpers.extends({ label: e.data.label }, c, {
              Icon: r("WDSIconIcOpenInNew.react"),
              testid: "cta-url-button",
            });
        }
        var d = i.startsWith(
          o("WAWebBizAiHubDeeplinkScheme").BIZ_AI_HUB_REVIEW_KNOWLEDGE_DEEPLINK,
        );
        return d && o("WAWebBizAiAgentGating").isAiAgentAutoSaveEnabled()
          ? {
              label: e.data.label,
              onClick: function () {
                o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                  f.jsx(r("WAWebBizAiKnowledgeReviewDrawerLoadable.react"), {
                    url: i,
                  }),
                );
              },
              testid: "biz-ai-review-knowledge-cta",
            }
          : l || u
            ? {
                label: e.data.label,
                onClick: function () {
                  if (
                    !(
                      l &&
                      o("WAWebOpenBizAiHubDeeplink").openBizAiHubDeeplink(i)
                    )
                  ) {
                    if (u) {
                      o("WDSDialogBridge").openWDSDialog(
                        f.jsx(r("WAWebMAIBAPrimaryRedirectPopupLoadable"), {}),
                      );
                      return;
                    }
                    var n = h(t);
                    n != null &&
                      S({
                        btn: e,
                        msg: n,
                        eventType: o("WAWebWamEnumDisclosureEventType")
                          .DISCLOSURE_EVENT_TYPE.CTA_URL_CLICK,
                        defaultUrl: i,
                        onLinkReady: function (r, o, a) {
                          R({
                            btn: e,
                            chat: r,
                            ctaLink: o,
                            hasShownDisclosure: a,
                            msg: n,
                          });
                        },
                      });
                  }
                },
                Icon: r("WDSIconIcOpenInNew.react"),
                testid: "cta-url-button",
              }
            : {
                label: e.data.label,
                onClick: function () {
                  if (
                    !o("WAWebTeamLinkOpenInvite").maybeOpenTeamLinkInviteLink(i)
                  ) {
                    var n = h(t);
                    n != null &&
                      (b(n),
                      S({
                        btn: e,
                        msg: n,
                        eventType: o("WAWebWamEnumDisclosureEventType")
                          .DISCLOSURE_EVENT_TYPE.CTA_URL_CLICK,
                        defaultUrl: e.data.url,
                        onLinkReady: function (r, o, a) {
                          R({
                            btn: e,
                            chat: r,
                            ctaLink: o,
                            hasShownDisclosure: a,
                            msg: n,
                          });
                        },
                      }));
                  }
                },
                Icon: r("WDSIconIcOpenInNew.react"),
                testid: "cta-url-button",
              };
      }
    }
    function b(e) {
      if (
        e.nativeFlowName ===
        r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP
      ) {
        var t = o(
          "WAWebInAppSignupConfirmation",
        ).getInAppSignupConfirmationInfo(e);
        if (t != null) {
          var n = o("WAWebFrontendMsgGetters").getChat(e.unsafe());
          o("WAWebSignupFlowLoggerLazy").logWebsiteCtaClicked({
            signupId: t.signupId,
            businessWid: n.id,
            chatTimestamp: n.t,
          });
        }
      }
    }
    function v(e, t) {
      if (
        o("WAWebMmSignalSharingGatingUtils").isMmSignalSharingAppCtaEnabled()
      ) {
        var n;
        try {
          var a,
            i,
            l = JSON.parse((a = e.data.buttonParamsJson) != null ? a : "{}");
          n = (i = l.url) != null ? i : e.data.url;
        } catch (t) {
          (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "getCtaAppInteractiveAction: buttonParamsJson parse failed",
              ])),
          ),
            (n = e.data.url));
        }
        if (n != null)
          return {
            label: e.data.label,
            onClick: function () {
              var r = h(t);
              r != null &&
                S({
                  btn: e,
                  msg: r,
                  eventType: o("WAWebWamEnumDisclosureEventType")
                    .DISCLOSURE_EVENT_TYPE.CTA_APP_CLICK,
                  defaultUrl: n,
                  skipUrlRewrite: !0,
                  onLinkReady: function (n, a, i) {
                    (o("WAWebExternalLink.react").openExternalLink(a),
                      P(e, r),
                      o(
                        "WAWebMmSignalSharingLoggingEvents",
                      ).logMmSignalSharingLinkClickEvent({
                        eventType: o("WAWebWamEnumDisclosureEventType")
                          .DISCLOSURE_EVENT_TYPE.CTA_APP_CLICK,
                        linkTypeIndex: e.index,
                        msg: r.unsafe(),
                        chat: n,
                        hasShownDisclosure: i,
                        isCloudApiNativeClick: o(
                          "WAWebMmSignalSharingUIUtils",
                        ).isCloudApiNativeClickTap(r.unsafe(), n),
                        mmCarouselCardIndex: M(r.unsafe()),
                      }));
                  },
                });
            },
            Icon: r("WDSIconIcOpenInNew.react"),
            testid: "cta-app-button",
          };
      }
    }
    function S(e) {
      var t = e.btn,
        n = e.defaultUrl,
        r = e.eventType,
        a = e.msg,
        i = e.onLinkReady,
        l = e.skipUrlRewrite,
        s = l === void 0 ? !1 : l,
        u = o("WAWebFrontendMsgGetters").getChat(a.unsafe());
      o("WAWebMmSignalSharingShowDisclosureModal")
        .showDisclosureModalForMm(u, a.unsafe(), r)
        .then(function (e) {
          var l = function () {
              return s
                ? n
                : o(
                    "WAWebMmSignalSharingModelUtils",
                  ).getCTALinkForMmSignalSharing({
                    chat: u,
                    msg: a.unsafe(),
                    btnIndex: t.index,
                    isMmSignalSharingDisclosureTosAccepted: o(
                      "WAWebMmSignalSharingTos",
                    ).isMmSignalSharingDisclosureTosAccepted(),
                    defaultUrl: n,
                  });
            },
            c = l();
          c != null &&
            (e
              ? o(
                  "WAWebMmSignalSharingUIUtils",
                ).openMmSignalSharingDisclosureModal({
                  eventType: r,
                  chat: u,
                  msg: a.unsafe(),
                  onOk: function () {
                    var e = l();
                    e != null && i(u, e, !0);
                  },
                  onCancel: function (t) {
                    return o(
                      "WAWebMmSignalSharingLoggingEvents",
                    ).logMmSignalSharingDisclosureCancelEvent({
                      eventType: r,
                      chat: u,
                      msg: a.unsafe(),
                      isExplicitCancel: t,
                    });
                  },
                  onDismissed: function () {
                    var e = l();
                    e != null && i(u, e, !1);
                  },
                })
              : i(u, c, !1));
        });
    }
    function R(e) {
      var t = e.btn,
        n = e.chat,
        r = e.ctaLink,
        a = e.hasShownDisclosure,
        i = a === void 0 ? !1 : a,
        l = e.msg;
      if (
        o(
          "WAWebPremiumMessagesGatingUtils",
        ).isPremiumMessagesUrlCtaDialogEnabled() &&
        !i
      )
        L({ btn: t, chat: n, ctaLink: r, hasShownDisclosure: i, msg: l });
      else {
        var s;
        if (r == null) return;
        var u = o("WAWebHatchJoinCtaOpen").getHatchJoinCtaOpen(r);
        (o("WAWebExternalLink.react").openExternalLink(
          (s = u == null ? void 0 : u.url) != null ? s : r,
        ),
          u == null || u.logSignupStarted(),
          P(t, l));
        var c = l.unsafe();
        (U(t, c, n),
          o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
            msg: c,
            chat: n,
            buttonClickedType: o("WAWebWamEnumQbmMessageClickButtonClickedType")
              .QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.URL,
            nativeFlowName: t.name,
          }),
          o(
            "WAWebMmSignalSharingLoggingEvents",
          ).logMmSignalSharingLinkClickEvent({
            eventType: o("WAWebWamEnumDisclosureEventType")
              .DISCLOSURE_EVENT_TYPE.CTA_URL_CLICK,
            linkTypeIndex: t.index,
            msg: c,
            chat: n,
            hasShownDisclosure: i,
            isCloudApiNativeClick: o(
              "WAWebMmSignalSharingUIUtils",
            ).isCloudApiNativeClickTap(c, n),
            mmCarouselCardIndex: M(c),
          }),
          o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
            msg: c,
            chat: n,
            messageLevelAction: o("WAWebWamEnumMessageLevelAction")
              .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
            messageActionEntryPoint: o("WAWebWamEnumMessageActionEntryPoint")
              .MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
          }));
      }
    }
    function L(e) {
      var t,
        n,
        a,
        i = e.btn,
        l = e.chat,
        s = e.ctaLink,
        u = e.hasShownDisclosure,
        c = e.msg,
        d = o("WAWebHatchJoinCtaOpen").getHatchJoinCtaOpen(s);
      o("WAWebModalManager").ModalManager.open(
        f.jsx(r("WAWebExternalLinkPopup.react"), {
          url:
            (t = d == null ? void 0 : d.url) != null
              ? t
              : o("WAWebMuseCtaLinkOverride").overrideCtaUrlIfNeeded(s),
          merchantUrl:
            d != null
              ? o("WAWebMuseCtaLinkOverride").overrideCtaUrlIfNeeded(s)
              : (n = (a = i.data.merchantUrl) != null ? a : i.data.url) != null
                ? n
                : "",
          verifyTrackableLink:
            d == null &&
            o("WAWebMsgGetters").isBizSourceFromMarketingMessage(c.bizSource),
          onOkClick: function () {
            (d == null || d.logSignupStarted(), P(i, c));
            var e = c.unsafe();
            (U(i, e, l),
              o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
                msg: e,
                chat: l,
                buttonClickedType: o(
                  "WAWebWamEnumQbmMessageClickButtonClickedType",
                ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.URL,
                nativeFlowName: i.name,
              }),
              o(
                "WAWebMmSignalSharingLoggingEvents",
              ).logMmSignalSharingLinkClickEvent({
                eventType: o("WAWebWamEnumDisclosureEventType")
                  .DISCLOSURE_EVENT_TYPE.CTA_URL_CLICK,
                linkTypeIndex: i.index,
                msg: e,
                chat: l,
                hasShownDisclosure: u,
                isCloudApiNativeClick: o(
                  "WAWebMmSignalSharingUIUtils",
                ).isCloudApiNativeClickTap(e, l),
                mmCarouselCardIndex: M(e),
              }),
              o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
                msg: e,
                chat: l,
                messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                  .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
                messageActionEntryPoint: o(
                  "WAWebWamEnumMessageActionEntryPoint",
                ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
              }));
          },
        }),
        { transition: "modal-flow" },
      );
    }
    function E(e, t, n) {
      var a = n.chat,
        i = n.signupCtaTapped,
        l = e.data.signupId;
      return l == null
        ? null
        : {
            label: e.data.label,
            Icon: r("WDSIconIcReply.react"),
            disabled: i === !0,
            onClick: function () {
              var e = h(t);
              e != null &&
                o("WAWebSendSignupResponseAction").sendSignupResponse(a, e, l);
            },
            testid: "signup-prompt-cta",
          };
    }
    function k(e, t, n) {
      var a = n.chat,
        i = n.isOutgoingBizBot,
        l = n.nativeFlowName,
        u = e.data.disabled === !0 || i,
        d = o(
          "WAWebSendNativeFlowMenuOptionsResponse",
        ).shouldUseNativeFlowMenuOptionsResponse(a.id, l),
        m =
          e.data.selectionId != null &&
          o("WAWebBizAiHubReplyButtonUtils").isPrimaryOnlyBizAiHubReplyButton(
            e.data.selectionId,
          );
      return {
        label: e.data.label,
        Icon: d ? void 0 : r("WDSIconIcReply.react"),
        disabled: u,
        onClick: function () {
          var n = h(t);
          if (n != null) {
            var i = n.unsafe();
            if (i.id.fromMe && o("WAWebChatGetters").getIsBroadcast(a)) {
              o("WAWebModalManager").ModalManager.openAlert(
                f.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
                  okText: r("WAWebFbtCommon")("OK"),
                  onOK: function () {
                    return o("WAWebModalManager").ModalManager.closeAlert();
                  },
                  testid: "broadcast_quick_reply_info_alert",
                  children: s._(/*BTDS*/ ""),
                }),
              );
              return;
            }
            if (m && o("WAWebContactGetters").getIsAiHub(a.contact)) {
              o("WDSDialogBridge").openWDSDialog(
                f.jsx(r("WAWebMAIBAPrimaryRedirectPopupLoadable"), {}),
              );
              return;
            }
            if (n.isCarouselCard) w(e, i);
            else if (d) {
              var l, u;
              o(
                "WAWebSendNativeFlowMenuOptionsResponse",
              ).sendNativeFlowMenuOptionsResponse(a, i, {
                label: (l = e.data) == null ? void 0 : l.label,
                selectionId: (u = e.data) == null ? void 0 : u.selectionId,
              });
            } else {
              var p, _;
              (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "getQuickReplyInteractiveAction called",
                  ])),
              ),
                o("WAWebSendTextMsgChatAction").sendTextMsgToChat(
                  a,
                  (p = e.data) == null ? void 0 : p.label,
                  {
                    quotedMsg: i,
                    selectedIndex: e.index,
                    selectedId: (_ = e.data) == null ? void 0 : _.selectionId,
                  },
                ));
            }
            (P(e, n),
              o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
                msg: i,
                chat: a,
                buttonClickedType: o(
                  "WAWebWamEnumQbmMessageClickButtonClickedType",
                ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.QUICK_REPLY,
                nativeFlowName: e.name,
              }),
              o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
                msg: i,
                chat: a,
                messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                  .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
                messageActionEntryPoint: o(
                  "WAWebWamEnumMessageActionEntryPoint",
                ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
              }),
              o(
                "WAWebBizInteractiveMessageQuickReplyAction",
              ).markInteractiveButtonClicked(i, e.index));
          }
        },
      };
    }
    function I(e, t) {
      var n;
      return {
        label: (n = e.data) == null ? void 0 : n.label,
        onClick: function () {
          r("WAWebBizMessageOpenCallModal")();
          var n = h(t);
          if (n != null) {
            P(e, n);
            var a = n.unsafe(),
              i = o("WAWebFrontendMsgGetters").getChat(a);
            (o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
              msg: a,
              chat: i,
              buttonClickedType: o(
                "WAWebWamEnumQbmMessageClickButtonClickedType",
              ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.PHONE_NUMBER,
              nativeFlowName: e.name,
            }),
              o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
                msg: a,
                chat: i,
                messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                  .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
                messageActionEntryPoint: o(
                  "WAWebWamEnumMessageActionEntryPoint",
                ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
              }));
          }
        },
        Icon: r("WDSIconIcCall.react"),
      };
    }
    function T(e, t) {
      return {
        label: e.data.label,
        onClick: function () {
          if (e.data.catalogUrl != null) {
            o("WAWebExternalLink.react").openExternalLink(e.data.catalogUrl);
            var n = h(t);
            if (n != null) {
              var r = n.unsafe(),
                a = o("WAWebFrontendMsgGetters").getChat(r);
              (o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
                msg: r,
                chat: a,
                buttonClickedType: o(
                  "WAWebWamEnumQbmMessageClickButtonClickedType",
                ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.CATALOG,
                nativeFlowName: e.name,
              }),
                o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
                  msg: r,
                  chat: a,
                  messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                    .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
                  messageActionEntryPoint: o(
                    "WAWebWamEnumMessageActionEntryPoint",
                  ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
                }));
            }
          }
        },
      };
    }
    function D(e, t) {
      return {
        label: e.data.label,
        onClick: function () {
          var n = x(t, e.data.copyCode);
          if (n != null) {
            var r = n.unsafe(),
              a = o("WAWebFrontendMsgGetters").getChat(r);
            (o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
              msg: r,
              chat: a,
              buttonClickedType: o(
                "WAWebWamEnumQbmMessageClickButtonClickedType",
              ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.COPY_CODE,
              nativeFlowName: e.name,
            }),
              o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction({
                msg: r,
                chat: a,
                messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                  .MESSAGE_LEVEL_ACTION.COPY,
                messageActionEntryPoint: o(
                  "WAWebWamEnumMessageActionEntryPoint",
                ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
              }));
          }
        },
        Icon: r("WDSIconIcContentCopy.react"),
      };
    }
    function x(e, t) {
      var n = h(e);
      return o("WAWebHsmGatingUtils").isLimitedTimeOfferCopyExpiryEnabled() &&
        (n == null ||
          o("WAWebLimitedTimeOffer").hasLimitedTimeOfferEnded(
            n.interactivePayload,
          ))
        ? null
        : (o("WAWebCouponCodeHelper").copyCouponCodeGivenCode(t), n);
    }
    function $(e, t) {
      var n = e.data,
        a = n.label,
        i = n.orderStatusButton;
      if (i != null) {
        var l = i.order.tracking;
        return l == null || !o("WAWebOrderStatus").shouldShowTrackingInfo(i)
          ? {
              label: a,
              onClick: function () {
                var e = h(t);
                if (e != null) {
                  var n = e.unsafe(),
                    r = o("WAWebFrontendMsgGetters").getChat(n);
                  (o(
                    "WAWebRichOrderStatusLogger",
                  ).logRichOrderStatusInteraction(
                    n,
                    o("WAWebRichOrderStatusLogger").RichOrderStatusActionType
                      .MESSAGE_CTA_VIEW_ORDER_CLICK,
                  ),
                    o(
                      "WAWebBizOpenOrderStatusDrawer.react",
                    ).openOrderStatusDrawer(i, r, e));
                }
              },
            }
          : {
              label: a,
              Icon: function (t) {
                return f.jsx(
                  r("WDSIconIcOpenInNew.react"),
                  babelHelpers.extends({}, t, { height: 18 }),
                );
              },
              onClick: function () {
                var e = h(t);
                (e != null &&
                  o("WAWebRichOrderStatusLogger").logRichOrderStatusInteraction(
                    e.unsafe(),
                    o("WAWebRichOrderStatusLogger").RichOrderStatusActionType
                      .MESSAGE_CTA_TRACK_ORDER_CLICK,
                  ),
                  o("WAWebExternalLink.react").openExternalLink(
                    l.tracking_url,
                  ));
              },
            };
      }
    }
    function P(e, t) {
      var n;
      o("WAWebMsgGetters").isBizSourceFromMarketingMessage(t.bizSource) &&
        new (o(
          "WAWebSmbPaidMessagesButtonLoggerWamEvent",
        ).SmbPaidMessagesButtonLoggerWamEvent)({
          businessPhoneNumber: Number(t.from.user),
          pmButtonCount: (n = t.buttons) == null ? void 0 : n.length,
          pmButtonEventType: o("WAWebWamEnumPmButtonEventType")
            .PM_BUTTON_EVENT_TYPE.CLICK,
          pmButtonIndex: e.index,
          pmButtonType: N(e),
          pmServerCampaignId: t.pmCampaignId,
        }).commit();
    }
    function N(e) {
      switch (e.name) {
        case "cta_url":
          return o("WAWebWamEnumPmButtonType").PM_BUTTON_TYPE.CTA_URL;
        case "cta_call":
          return o("WAWebWamEnumPmButtonType").PM_BUTTON_TYPE.CTA_CALL;
        case "quick_reply":
          return o("WAWebWamEnumPmButtonType").PM_BUTTON_TYPE.QUICK_REPLY;
        case "cta_catalog":
          return o("WAWebWamEnumPmButtonType").PM_BUTTON_TYPE.CTA_CATALOG;
        case "cta_app":
          return o("WAWebWamEnumPmButtonType").PM_BUTTON_TYPE.CTA_URL;
        case "cta_copy":
          throw r("err")(
            "CTA_COPY is not supported for Paid Messaging logging yet",
          );
        case "galaxy_message":
          throw r("err")(
            "GALAXY_MESSAGE is not supported for WA Web logging yet",
          );
        case "order_status":
          throw r("err")(
            "ORDER_STATUS is not supported for WA Web logging yet",
          );
        case "payment_reminder":
          throw r("err")(
            "PAYMENT_REMINDER is not supported for WA Web logging yet",
          );
        case "booking_confirmation":
          throw r("err")(
            "BOOKING_CONFIRMATION is not supported for WA Web logging yet",
          );
        case "payment_request":
          throw r("err")(
            "PAYMENT_REQUEST is not supported for WA Web logging yet",
          );
        case "api_signup":
          throw r("err")("API_SIGNUP is not supported for WA Web logging yet");
      }
    }
    function M(e) {
      if (e.isCarouselCard) {
        var t = o("WAWebCarouselMsgUtils").getParentMsgFromCarouselCard(e);
        if (t != null) {
          var n = t.carouselCards;
          if (n != null) {
            var r = n.indexOf(e);
            return r === -1 ? void 0 : r;
          }
        }
      }
    }
    async function w(e, t) {
      var n,
        a,
        i = r("nullthrows")(
          o("WAWebCarouselMsgUtils").getParentMsgFromCarouselCard(t),
        ),
        l = o("WAWebFrontendMsgGetters").getChat(i),
        s = r("nullthrows")(
          i.carouselCards,
          "Parent of carousel card does not have carouselCards field.",
        ).slice(),
        u = s.indexOf(t);
      if (u === -1) {
        o("WALogger").WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "sendTextMsgToChatForReplyToCarouselCard: card not found",
            ])),
        );
        return;
      }
      var c = new (o("WAWebMsgModel").Msg)(t);
      return (
        (c.id = i.id),
        o("WAWebSendTextMsgChatAction").sendTextMsgToChat(
          l,
          (n = e.data) == null ? void 0 : n.label,
          {
            quotedMsg: c,
            selectedIndex: e.index,
            selectedId: (a = e.data) == null ? void 0 : a.selectionId,
            selectedCarouselCardIndex: u,
          },
        )
      );
    }
    function A(e, t) {
      var n = e.data,
        a = n.label,
        i = n.paymentReminderInfo,
        l = i == null ? void 0 : i.url;
      return l == null
        ? null
        : {
            label: a,
            Icon: function (t) {
              return f.jsx(
                r("WDSIconIcOpenInNew.react"),
                babelHelpers.extends({}, t, { height: 18 }),
              );
            },
            onClick: function () {
              var e = h(t);
              if (
                (e != null &&
                  o(
                    "WAWebPaymentReminderLoggerLazy",
                  ).logPaymentReminderInteraction(
                    e.unsafe(),
                    o("WAWebPaymentReminderLoggerLazy")
                      .PaymentReminderActionType.MESSAGE_CTA_PAY_NOW_CLICK,
                  ),
                o("WAWebExternalLink.react").openExternalLink(l),
                e != null)
              ) {
                var n = e.unsafe(),
                  r = o("WAWebFrontendMsgGetters").getChat(n);
                (o("WAWebQbmMessageClickLogEvent").logQbmMessageClick({
                  msg: n,
                  chat: r,
                  buttonClickedType: o(
                    "WAWebWamEnumQbmMessageClickButtonClickedType",
                  ).QBM_MESSAGE_CLICK_BUTTON_CLICKED_TYPE.URL,
                }),
                  o("WAWebQbmMessageLevelActionEvent").logQbmMessageLevelAction(
                    {
                      msg: n,
                      chat: r,
                      messageLevelAction: o("WAWebWamEnumMessageLevelAction")
                        .MESSAGE_LEVEL_ACTION.BUTTON_CLICK,
                      messageActionEntryPoint: o(
                        "WAWebWamEnumMessageActionEntryPoint",
                      ).MESSAGE_ACTION_ENTRY_POINT.CHATLIST,
                    },
                  ));
              }
            },
          };
    }
    function F(e, t) {
      var n = e.data,
        r = n.bookingInfo,
        a = n.label;
      return r == null
        ? null
        : {
            label: a,
            onClick: function () {
              var e = o("WAWebMsgCollection").MsgCollection.get(t),
                n = h(t);
              e != null &&
                n != null &&
                (o(
                  "WAWebBookingConfirmationLoggingLazy",
                ).logBookingStatusInteraction(
                  o("WAWebBookingConfirmationLoggingConstants")
                    .BOOKING_STATUS_ACTION.MESSAGE_CTA_VIEW_DETAILS_CLICK,
                  e,
                ),
                o(
                  "WAWebBizOpenBookingConfirmationDrawer.react",
                ).openBookingConfirmationDrawer(r, n));
            },
            testid: "booking-confirmation-view-details-button",
          };
    }
    function O(e, t, n, a, i) {
      var l = n.isFromTemplate;
      if (!o("WAWebBrPaymentRequest").isPaymentRequestFeatureEnabled(l === !0))
        return null;
      var u = e.data.paymentRequestInfo;
      if (u == null) return null;
      switch (u.paymentType) {
        case o("WAWebBrPaymentRequest").PaymentRequestCtaType.BOLETO: {
          var c = u.digitableLine;
          return c == null
            ? null
            : {
                label: s._(/*BTDS*/ ""),
                onClick: function () {
                  var n = h(t);
                  n != null &&
                    o("WAWebCopyTextWithToast").copyTextWithToast({
                      failureMsg: s._(/*BTDS*/ ""),
                      onSuccess: function () {
                        (B(
                          n,
                          o("WAWebBrPaymentRequest").PaymentRequestCtaType
                            .BOLETO,
                          a,
                          i,
                        ),
                          o(
                            "WAWebBrLastUsedPaymentMethodCache",
                          ).recordLastUsedBrPaymentMethodLazy(
                            n,
                            o("WAWebBrPaymentMethodKey").BrPaymentMethodKey
                              .BOLETO,
                          ),
                          q(
                            e,
                            n,
                            o("WAWebWamEnumCloudApiSignalCtaAction")
                              .CLOUD_API_SIGNAL_CTA_ACTION.COPY_BOLETO_CODE,
                          ));
                      },
                      successMsg: s._(/*BTDS*/ ""),
                      text: c,
                    });
                },
                Icon: r("WDSIconIcContentCopy.react"),
              };
        }
        case o("WAWebBrPaymentRequest").PaymentRequestCtaType
          .PIX_DYNAMIC_CODE: {
          var d = u.code,
            m = u.pixFlowType;
          return d == null
            ? null
            : {
                label: s._(/*BTDS*/ ""),
                onClick: function () {
                  var n = h(t);
                  n != null &&
                    o("WAWebCopyTextWithToast").copyTextWithToast({
                      failureMsg: s._(/*BTDS*/ ""),
                      onSuccess: function () {
                        (B(
                          n,
                          o("WAWebBrPaymentRequest").PaymentRequestCtaType
                            .PIX_DYNAMIC_CODE,
                          a,
                          i,
                        ),
                          o(
                            "WAWebBrLastUsedPaymentMethodCache",
                          ).recordLastUsedBrPaymentMethodLazy(
                            n,
                            o(
                              "WAWebBrPaymentMethodKey",
                            ).getPixMethodKeyForServerOrdering(m),
                          ),
                          q(
                            e,
                            n,
                            o("WAWebWamEnumCloudApiSignalCtaAction")
                              .CLOUD_API_SIGNAL_CTA_ACTION.COPY_PIX_CODE,
                          ));
                      },
                      successMsg: s._(/*BTDS*/ ""),
                      text: d,
                    });
                },
                Icon: r("WDSIconIcContentCopy.react"),
              };
        }
        case o("WAWebBrPaymentRequest").PaymentRequestCtaType.PAYMENT_LINK: {
          var p = u.psp,
            _ = u.uri;
          return _ == null
            ? null
            : {
                label:
                  p === "mercadopago" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
                onClick: function () {
                  o("WAWebExternalLink.react").openExternalLink(_);
                  var n = h(t);
                  n != null &&
                    (B(
                      n,
                      o("WAWebBrPaymentRequest").PaymentRequestCtaType
                        .PAYMENT_LINK,
                      a,
                      i,
                    ),
                    o(
                      "WAWebBrLastUsedPaymentMethodCache",
                    ).recordLastUsedBrPaymentMethodLazy(
                      n,
                      o("WAWebBrPaymentMethodKey").BrPaymentMethodKey
                        .PAYMENT_LINK,
                    ),
                    q(
                      e,
                      n,
                      o("WAWebWamEnumCloudApiSignalCtaAction")
                        .CLOUD_API_SIGNAL_CTA_ACTION.OPEN_PAYMENT_LINK,
                    ));
                },
                Icon: r("WDSIconIcOpenInNew.react"),
              };
        }
        case o("WAWebBrPaymentRequest").PaymentRequestCtaType.OFFSITE_CARD_PAY:
          return null;
      }
    }
    function B(e, t, n, a) {
      W(e)
        .then(function (r) {
          r
            ? t ===
                o("WAWebBrPaymentRequest").PaymentRequestCtaType
                  .PIX_DYNAMIC_CODE &&
              o(
                "WAWebBizAiPaymentRequestWamLogger",
              ).logBizAiPaymentRequestPixCopyWAMEvent(e)
            : o(
                "WAWebPaymentRequestWamLogger",
              ).logPaymentRequestInteractionWAMEvent(e, t, n, a);
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[WAM:PAYMENT_REQUEST] tap log err",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("payment-request-tap-log-failed");
        });
    }
    async function W(e) {
      if (
        !o(
          "WAWebBizAiPaymentRequestWamLogger",
        ).hasBizAiPixPaymentRequestMarkers(e)
      )
        return !1;
      var t = o("WAWebMsgGetters").getSender(e.unsafe());
      if (t == null) return !1;
      try {
        var n = await o(
          "WAWebApiVerifiedBusinessName",
        ).getVerifiedBusinessNameRecordLidAware(t);
        return o(
          "WAWebBizAiPaymentRequestWamLogger",
        ).isBizAiPixPaymentRequestMsg(e, n);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[WAM:BIZ_AI_PAYMENT_REQUEST] sender lookup err",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("biz-ai-payment-request-sender-lookup-failed"),
          !1
        );
      }
    }
    function q(e, t, n) {
      var r = t.unsafe(),
        a = H(r);
      a != null &&
        o("WAWebCloudApiSignalLogger").logCloudApiPaymentTemplateClick({
          chat: o("WAWebFrontendMsgGetters").getChat(r),
          ctaAction: n,
          ctaButtonIndex: e.index,
          msg: a,
          templateType: o("WAWebWamEnumCloudApiSignalTemplateType")
            .CLOUD_API_SIGNAL_TEMPLATE_TYPE.PAYMENT_REQUEST,
        });
    }
    function U(e, t, n) {
      var r = V(t);
      r != null &&
        o("WAWebCloudApiSignalLogger").logCloudApiUrlCtaClick({
          carouselCardIndex: r.carouselCardIndex,
          chat: n,
          ctaButtonIndex: e.index,
          msg: r.signalMsg,
        });
    }
    function V(e) {
      if (
        e.nativeFlowName ===
        r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP
      )
        return null;
      var t = H(e);
      if (t == null) return null;
      var n = M(e);
      return e.isCarouselCard && n == null
        ? null
        : { carouselCardIndex: n, signalMsg: t };
    }
    function H(e) {
      return e.isCarouselCard
        ? o("WAWebCarouselMsgUtils").getParentMsgFromCarouselCard(e)
        : e;
    }
    l.default = g;
  },
  226,
);
