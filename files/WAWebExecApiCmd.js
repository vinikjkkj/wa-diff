__d(
  "WAWebExecApiCmd",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebActiveAccountInfoContext.react",
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebAddEditPixFeature",
    "WAWebApi",
    "WAWebBizAIOAuthCallbackEventBus",
    "WAWebBizBotLogging",
    "WAWebBizBotProfileUtils",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebBizFrontendGatingUtils",
    "WAWebBizNativeAdsEntryPointUtils",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotUtils",
    "WAWebBrAddPixKeyCodeLinkLoadable",
    "WAWebBrAddPixKeyDeepLinkGating",
    "WAWebBrAddPixKeyLinkErrorDialogLoadable",
    "WAWebBrAddPixKeyLinkPixOnWebGate",
    "WAWebBrAddPixKeyOfferLoggerLoadable",
    "WAWebBrPixPaymentsHomeDeepLink",
    "WAWebBroadcastApiParse",
    "WAWebBusinessAdCreationUtils",
    "WAWebBusinessBroadcastHomeFlowLoadable",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebCTWATrackingPayloadUtils",
    "WAWebCallUserJourneyGating",
    "WAWebCallingDeepLinkNoticeLoadable",
    "WAWebCatalogManagementFlowLoadable",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebChatSearchFilters",
    "WAWebChatlistUtils",
    "WAWebCmd",
    "WAWebCommunityCreationFlowMetricUtils",
    "WAWebCommunityGatingUtils",
    "WAWebComposeBoxActions",
    "WAWebConfirmPopup.react",
    "WAWebConnModel",
    "WAWebContactCollection",
    "WAWebCreateTextStatusFlowLoadable",
    "WAWebCustomUrlLogEvents",
    "WAWebDeepLinkMsgSentWamEvent",
    "WAWebDrawerManager",
    "WAWebExecApiCmdHelpers",
    "WAWebExecApiCmdNewCall",
    "WAWebExecApiCmdNewGroup",
    "WAWebExternalLink.react",
    "WAWebFaqUrl",
    "WAWebFindChatAction",
    "WAWebGetCTWAEligibilityFromConversion",
    "WAWebGroupInviteLinkModalLoadable.react",
    "WAWebHatchFrontendGating",
    "WAWebHatchPairingUnavailableDialogLoadable",
    "WAWebInboxFiltersGatingUtils",
    "WAWebInfoFlowLoadable",
    "WAWebInjectSignupGreetingMessage",
    "WAWebKeyboardTabUtils",
    "WAWebMdLinkedDevicesWindowsXdrWamEvent",
    "WAWebMobilePlatforms",
    "WAWebModalManager",
    "WAWebNavBarTypes",
    "WAWebNewChatFlowLoadable",
    "WAWebNewCommunityInfoDrawerLoadable",
    "WAWebNewsletterExecApiCmd",
    "WAWebNoop",
    "WAWebOIDCCallbackEventBus",
    "WAWebOpenChatFlow.react",
    "WAWebOpenChatWithContactAction",
    "WAWebOpenNewsletterTab",
    "WAWebOrgGatingUtils",
    "WAWebPrimaryFeaturesModel",
    "WAWebProfilePicThumbCollection",
    "WAWebReleaseToEventLoop",
    "WAWebSMBDataSharingDrawer.react",
    "WAWebSendBotRequestWelcomeAction",
    "WAWebSendMsgModalImplLoadable",
    "WAWebSendMsgMultiModalLoadable",
    "WAWebSendStickerToActiveChatStickersAction",
    "WAWebSharableEventGatingUtils",
    "WAWebSignupGating",
    "WAWebSignupLoadingState",
    "WAWebStatusApiParse",
    "WAWebStatusAttachMediaFlowLoadable",
    "WAWebStatusNavigateTo",
    "WAWebStickerStoreFlowLoadable",
    "WAWebTPExecReceiveFileCmd",
    "WAWebTextStatusEditModalLoadable",
    "WAWebUpdateUtmAction",
    "WAWebUserUtils",
    "WAWebUsernameManagementFlowLoadable",
    "WAWebUsernameTypes",
    "WAWebUsernameWorkerCompatibleGatingUtils",
    "WAWebVoipGatingUtils",
    "WAWebVoipOutgoingCallConsent",
    "WAWebVoipStartCall",
    "WAWebWamEnumAboutEntrypointType",
    "WAWebWamEnumCallFromUi",
    "WAWebWamEnumCatalogEntryPoint",
    "WAWebWamEnumCommunityCreationCurrentScreenType",
    "WAWebWamEnumDeepLinkAction",
    "WAWebWamEnumDeepLinkType",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumLobbyEntryPointType",
    "WAWebWamEnumLwiEntryPoint",
    "WAWebWamEnumMdLinkedDevicesWindowsXdrStage",
    "WAWebWamEnumProfileEntryPoint",
    "WAWebWamEnumSmbDataSharingConsentSettingEntryPoint",
    "WAWebWidFactory",
    "WDSDialogBridge",
    "cr:17104",
    "cr:1923",
    "cr:19328",
    "cr:2679",
    "cr:9382",
    "getErrorSafe",
    "gkx",
    "isStringNullOrEmpty",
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
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q = W || (W = o("react")),
      U = (e = n("cr:19328")) != null ? e : {},
      V = U.handleCallActiveDeeplink,
      H = (u = n("cr:17104")) != null ? u : {},
      G = H.handleClickCallLink;
    function z(e, t) {
      return t === !0 &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled()
        ? o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
            .CALL_LINK_CREATE
        : e
          ? o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
              .CALL_LINK_EXTERNAL
          : o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
              .CALL_LINK_INTERNAL;
    }
    function j(e) {
      return e !== "phone" && o("WAWebSignupGating").isSignupAGMEnabled();
    }
    function K(e, t) {
      var n =
        e != null ||
        t ===
          o("WAWebGetCTWAEligibilityFromConversion")
            .SMB_DATA_SHARING_ALLOWED_SOURCE;
      return n ? null : "WA_ME_LINK";
    }
    async function Q(e, t) {
      var n;
      try {
        n = o("WAWebWidFactory").createUserWidOrThrow(e + "@c.us");
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "CALL_USER deep-link: unusable phone number",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("calling-deep-link-bad-phone");
        return;
      }
      if (o("WAWebUserUtils").isMeAccount(n)) {
        (o("WALogger")
          .LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "CALL_USER deep-link: redirecting self-call to self chat",
              ])),
          )
          .sendLogs("calling-deep-links-self-call"),
          await X(n));
        return;
      }
      if (
        o("WAWebVoipOutgoingCallConsent").canStartDeepLinkCall(
          n,
          "before_ask",
        ) &&
        (await o("WAWebVoipOutgoingCallConsent").confirmDeepLinkCall(n, t)) &&
        o("WAWebVoipOutgoingCallConsent").canStartDeepLinkCall(
          n,
          "after_ask",
        ) &&
        (await X(n)) &&
        o("WAWebVoipOutgoingCallConsent").canStartDeepLinkCall(n, "after_ask")
      )
        try {
          await o("WAWebVoipStartCall").startWAWebVoipCall(
            n,
            t,
            o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled()
              ? o("WAWebWamEnumCallFromUi").CALL_FROM_UI
                  .CALL_PHONE_NUMBER_DEEPLINK
              : 0,
            0,
            null,
            { entryTrust: "user_gesture" },
          );
        } catch (e) {
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "CALL_USER deep-link: startWAWebVoipCall failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("calling-deep-link-start-call-failed");
        }
    }
    async function X(e) {
      try {
        var t = await o("WAWebFindChatAction").findOrCreateLatestChat(
            e,
            "callUserDeeplink",
          ),
          n = t.chat;
        return (
          await o("WAWebCmd").Cmd.openChatAt({
            chat: n,
            msgContext: null,
            chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Deeplink,
          }),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "CALL_USER deep-link: failed to open chat",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("calling-deep-link-open-chat-failed"),
          !1
        );
      }
    }
    function Y(e) {
      try {
        return J(e);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "execApiCmd: ",
                  " failed, isExternal=",
                  "",
                ])),
              e.cmdData.resultType,
              String(e.isExternal),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("exec-api-cmd-failed"),
          !1
        );
      }
    }
    function J(e) {
      var t,
        a = e.cmdData,
        i = e.isCallLinkCreationJoin,
        l = e.isExternal,
        u = e.isFromConversation,
        c = e.preserveAttribution,
        d = e.sessionId;
      switch (
        (a.resultType !== "BRAZIL_PIX_HOME" &&
          o(
            "WAWebBrPixPaymentsHomeDeepLink",
          ).cancelPendingBrPixPaymentsHomeDeepLink(),
        a.resultType)
      ) {
        case "GROUP_INVITE": {
          var m;
          o("WAWebCmd").Cmd.closeStatusViewer();
          var p = a.data;
          return (
            o("WAWebModalManager").ModalManager.open(
              q.jsx(
                o("WAWebGroupInviteLinkModalLoadable.react")
                  .WAWebGroupInviteLinkModalLoadable,
                { groupCode: p.code, source: "invite_link" },
              ),
            ),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_GROUP_INVITE,
              isExternal: l,
              campaign: (m = p.utm) == null ? void 0 : m.campaign,
            }),
            !0
          );
        }
        case "CATALOG": {
          o("WAWebCmd").Cmd.closeStatusViewer();
          var _ = a.data,
            B = _.catalogOwnerJid,
            W = _.partnertoken,
            U = _.utm;
          return (
            o("WAWebExecApiCmdHelpers").externalCtxAuthoriseWAChatIfEnabled({
              chatId: o("WAWebWidFactory").createWid(B),
              deepLinkType: a.resultType,
              isExternal: l,
              partnerToken: W,
            }),
            o("WAWebExecApiCmdHelpers").openChatAndCatalog(B, U),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_CATALOG,
              isExternal: l,
            }),
            !0
          );
        }
        case "PRODUCT": {
          o("WAWebCmd").Cmd.closeStatusViewer();
          var H = a.data,
            X = H.businessOwnerJid,
            Y = H.partnertoken,
            J = H.productId,
            ee = H.utm;
          return (
            o("WAWebExecApiCmdHelpers").externalCtxAuthoriseWAChatIfEnabled({
              chatId: o("WAWebWidFactory").createWid(X),
              deepLinkType: a.resultType,
              isExternal: l,
              partnerToken: Y,
            }),
            o("WAWebExecApiCmdHelpers").openChatAndProduct(X, J, ee),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_PRODUCT,
              isExternal: l,
            }),
            !0
          );
        }
        case "MSG_SEND": {
          o("WAWebCmd").Cmd.closeStatusViewer();
          var te = a.data,
            ne = te.attachmentUris,
            re = te.conversionTuple,
            oe = te.ctwaContextLinkData,
            ae = te.customUrl,
            ie = te.fromDefaultProtocol,
            le = te.lid,
            se = te.phone,
            ue = te.text,
            ce = te.type,
            de = te.username,
            me = te.utm,
            pe = null;
          (re == null ? void 0 : re.conversionSource) === "sharesheet" &&
            (pe = le);
          var _e = ae != null || ce === "business_profile",
            fe = de != null;
          if (!r("isStringNullOrEmpty")(se) || _e || fe) {
            var ge = function (t) {
                var e = t.chat,
                  n = t.widLookupMethod;
                re &&
                  o(
                    "WAWebCTWATrackingPayloadUtils",
                  ).handleChatConversationOpenedWithNewMessage(e, re);
                var r = n === "customUrl";
                (r &&
                  (o("WAWebCustomUrlLogEvents").logClickOnCustomUrl(e),
                  o("WAWebCustomUrlLogEvents").logMessageSentByCustomUrl(e)),
                  me && o("WAWebUpdateUtmAction").addUtmToChat(e.id, me),
                  o("WAWebBizBotProfileUtils").isBizBot3pBusinessProfile(
                    e.contact.businessProfile,
                  ) && o("WAWebBizBotLogging").logBizBot3pDeepLinkClickEvent(),
                  o(
                    "WAWebExecApiCmdHelpers",
                  ).externalCtxAuthoriseWAChatIfEnabled({
                    chatId: e.id,
                    deepLinkType: a.resultType,
                    isExternal: l,
                    partnerToken: a.data.partnertoken,
                  }),
                  ue && (e.urlText = !0),
                  (e.urlNumber = !0),
                  r &&
                    o("WAWebDrawerManager").DrawerManager.openDrawerRight(
                      o(
                        "WAWebAdaptiveLayoutGatingUtils",
                      ).shouldUseDrawerDescriptor()
                        ? {
                            descriptorType: "info_flow",
                            chat: e,
                            profileEntryPoint: o(
                              "WAWebWamEnumProfileEntryPoint",
                            ).PROFILE_ENTRY_POINT.CUSTOM_URL_LINK,
                          }
                        : q.jsx(
                            o("WAWebInfoFlowLoadable").InfoFlowLoadable,
                            {
                              chat: e,
                              profileEntryPoint: o(
                                "WAWebWamEnumProfileEntryPoint",
                              ).PROFILE_ENTRY_POINT.CUSTOM_URL_LINK,
                            },
                            "info-" + e.id.toString(),
                          ),
                      {
                        transition: "slide-left",
                        focusType: o("WAWebKeyboardTabUtils").FocusType
                          .TABBABLE,
                      },
                    ));
                var i = te.signupId;
                if (i != null && se != null && j(n)) {
                  var s;
                  (o("WAWebSignupLoadingState").setSignupLoading(
                    e.id.toString(),
                    !0,
                  ),
                    o(
                      "WAWebInjectSignupGreetingMessage",
                    ).injectSignupGreetingMessage(
                      se,
                      i,
                      (s = te.conversionTuple) == null
                        ? void 0
                        : s.conversionSource,
                    ));
                }
                o("WAWebExecApiCmdHelpers").logDefaultProtocolNavigation(
                  ie,
                  !0,
                );
              },
              he =
                d != null
                  ? {
                      handleOnce: function () {
                        new (o(
                          "WAWebDeepLinkMsgSentWamEvent",
                        ).DeepLinkMsgSentWamEvent)({
                          deepLinkAction: o("WAWebWamEnumDeepLinkAction")
                            .DEEP_LINK_ACTION.MSG_SENT,
                          deepLinkSessionId: d,
                        }).commit();
                      },
                    }
                  : void 0,
              ye = fe
                ? {
                    deepLinkHasPhoneNumber: !r("isStringNullOrEmpty")(se),
                    deepLinkHasText: !r("isStringNullOrEmpty")(ue),
                    deepLinkHasUsername: !0,
                    deepLinkHasUsernamePin:
                      !r("isStringNullOrEmpty")(te.usernameKey) ||
                      te.invalidUsernameKey === !0,
                    deepLinkSessionId: d,
                  }
                : void 0;
            (o("WAWebModalManager").ModalManager.open(
              q.jsx(o("WAWebOpenChatFlow.react").OpenChatFlow, {
                target: o("WAWebExecApiCmdHelpers").getOpenChatFlowProps(te),
                msgText: ue,
                onSuccess: ge,
                onError: function () {
                  return o(
                    "WAWebExecApiCmdHelpers",
                  ).logDefaultProtocolNavigation(ie, !1);
                },
                ctwaContextLinkData: oe,
                sendLogAttributes: he,
                deepLinkLoggingData: ye,
                startChatContextEntryPoint: K(
                  oe,
                  re == null ? void 0 : re.conversionSource,
                ),
              }),
              { transition: "modal-flow" },
            ),
              o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
                deepLinkType: oe
                  ? o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE.DEEP_LINK_CTWA
                  : o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE.DEEP_LINK_CHAT,
                isExternal: l,
                deepLinkSessionId: d,
                campaign: me == null ? void 0 : me.campaign,
              }));
          } else {
            var Ce = function (t) {
              if (
                (re == null ? void 0 : re.conversionSource) === "sharesheet"
              ) {
                var e = { msgText: ue, urlText: !0 };
                (t && (e.attachments = t),
                  pe != null && pe.length > 0 && (e.preSelectedContactLid = pe),
                  o("WAWebModalManager").ModalManager.open(
                    q.jsx(
                      o("WAWebSendMsgModalImplLoadable")
                        .SendMsgModalImplLoadable,
                      babelHelpers.extends({}, e),
                    ),
                    { transition: "modal-flow" },
                  ));
              } else {
                var n = { msgText: ue, urlText: !0 };
                (t && (n.attachments = t),
                  o("WAWebModalManager").ModalManager.open(
                    q.jsx(
                      o("WAWebSendMsgMultiModalLoadable")
                        .SendMsgMultiModalLoadable,
                      babelHelpers.extends({}, n),
                    ),
                    { transition: "modal-flow" },
                  ));
              }
            };
            ne != null && ne.length > 0
              ? o("WAWebExecApiCmdHelpers")
                  .downloadAttachments(ne)
                  .then(function (e) {
                    Ce(e);
                  })
                  .finally(r("WAWebNoop"))
              : Ce();
            var be =
              (re == null ? void 0 : re.conversionSource) === "sharesheet"
                ? o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                    .DEEP_LINK_SHARESHEET
                : o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                    .DEEP_LINK_MSG_FORWARD;
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: be,
              isExternal: l,
              deepLinkSessionId: void 0,
              campaign: me == null ? void 0 : me.campaign,
            });
          }
          return !0;
        }
        case "PUSH_NOTIFICATION":
          return !0;
        case "CREATE_COMMUNITY": {
          if (!o("WAWebCommunityGatingUtils").communitiesCreationEnabled())
            return !1;
          (o("WAWebCmd").Cmd.closeStatusViewer(),
            o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
              q.jsx(r("WAWebNewCommunityInfoDrawerLoadable"), {}),
              { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
            ));
          var ve = a.data.entrypointType;
          return (
            o(
              "WAWebCommunityCreationFlowMetricUtils",
            ).UiCommunityCreationAction.startSession(
              o(
                "WAWebCommunityCreationFlowMetricUtils",
              ).getDeeplinkEntrypointType(ve),
            ),
            o(
              "WAWebCommunityCreationFlowMetricUtils",
            ).UiCommunityCreationAction.enter(
              o("WAWebWamEnumCommunityCreationCurrentScreenType")
                .COMMUNITY_CREATION_CURRENT_SCREEN_TYPE.DEEP_LINK,
            ),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_CREATE_COMMUNITY,
              isExternal: l,
            }),
            !0
          );
        }
        case "NEWSLETTER":
          return (
            o("WAWebCmd").Cmd.closeStatusViewer(),
            o("WAWebNewsletterExecApiCmd").execNewsletterApiCmd(a.data),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_CHANNEL,
              isExternal: l,
            }),
            !0
          );
        case "AVATAR_STICKERPACK": {
          var Se = o("WAWebFaqUrl").getAvatarFaqUrl();
          return (window.location.replace(Se), !0);
        }
        case "ADVERTISE": {
          if (!o("WAWebMobilePlatforms").isSMB())
            return (
              o("WALogger")
                .WARN(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "[API] ",
                      " command rejected: not SMB",
                    ])),
                  a.resultType,
                )
                .sendLogs("ads-api-command-rejected"),
              !1
            );
          var Re = o(
            "WAWebActiveAccountInfoContext.react",
          ).getActiveAccountInfo();
          if (Re == null || Re === "not-linked")
            return (
              o("WALogger")
                .WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[API] ",
                      " command rejected: active account state=",
                      "",
                    ])),
                  a.resultType,
                  Re,
                )
                .sendLogs("ads-api-command-rejected"),
              !1
            );
          var Le = a.data,
            Ee = Le.campaignId,
            ke = Le.campaignType;
          return (
            o("WAWebChatlistUtils").handleAdCreation({
              adCreationUrlInput: {
                activeAccountInfo: Re,
                sourceAdCreation: o(
                  "WAWebBusinessAdCreationUtils",
                ).getAdCreationTypeFromCampaignType(ke),
              },
              lwiEntryPoint: o(
                "WAWebBizNativeAdsEntryPointUtils",
              ).getLwiEntryPointFromCampaignType(ke),
              waCampaignId: Ee,
            }),
            !0
          );
        }
        case "MANAGE_ADS": {
          if (!o("WAWebMobilePlatforms").isSMB())
            return (
              o("WALogger")
                .WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "[API] ",
                      " command rejected: not SMB",
                    ])),
                  a.resultType,
                )
                .sendLogs("ads-api-command-rejected"),
              !1
            );
          var Ie = o(
            "WAWebActiveAccountInfoContext.react",
          ).getActiveAccountInfo();
          if (Ie == null || Ie === "not-linked")
            return (
              o("WALogger")
                .WARN(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[API] ",
                      " command rejected: active account state=",
                      "",
                    ])),
                  a.resultType,
                  Ie,
                )
                .sendLogs("ads-api-command-rejected"),
              !1
            );
          switch (a.trigger) {
            case "chatListBanner":
              o("WAWebChatlistUtils").handleManageAds({
                activeAccountInfo: Ie,
                entryPoint: o("WAWebWamEnumLwiEntryPoint").LWI_ENTRY_POINT
                  .SMB_CHAT_LIST_BANNER_MANAGE_AD,
                sourceManageAdsType:
                  "whatsapp_smb_web_manage_ads_chat_list_banner",
              });
              break;
            default:
              (a.trigger,
                o("WAWebChatlistUtils").handleManageAds({
                  activeAccountInfo: Ie,
                  entryPoint: o("WAWebWamEnumLwiEntryPoint").LWI_ENTRY_POINT
                    .SMB_BUSINESS_HOME_MANAGE_AD,
                  sourceManageAdsType: "whatsapp_smb_web_manage_ads_native",
                }));
              break;
          }
          return !0;
        }
        case "MESSAGE_YOURSELF": {
          try {
            var Te = o("WAWebUserUtils").getMeUserOrThrow();
            o("WAWebOpenChatWithContactAction").openChatWithContact({
              chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Deeplink,
              findChatOrigin: "newChatFlow",
              targetId: Te,
            });
          } catch (e) {
            o("WALogger").ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "Opening self chat failed with exceptions",
                ])),
            );
          }
          return !0;
        }
        case "BRAZIL_PAYMENTS": {
          if (
            a.data.subType !==
            o("WAWebApi").BrazilPaymentResultSubtype.PIX_ONBOARDING
          )
            return !1;
          var De =
            a.data.campaignType === "chatlist_banner"
              ? "chatlist_banner"
              : a.data.campaignType === "aymt_email"
                ? "aymt_email"
                : a.data.campaignType === "aymt_ads_manager_notification"
                  ? "aymt_ads_manager_notification"
                  : "chatlist_banner";
          return o("WAWebBizFrontendGatingUtils").isPixOnWebEnabled()
            ? (o("WAWebAddEditPixFeature").openPixCredentialManagementModal(
                De,
                De,
              ),
              !0)
            : (o("WAWebPrimaryFeaturesModel").PrimaryFeatures.on(
                "change:customPaymentMethodsSyncSupport",
                function () {
                  if (o("WAWebBizFrontendGatingUtils").isPixOnWebEnabled())
                    return (
                      o(
                        "WAWebAddEditPixFeature",
                      ).openPixCredentialManagementModal(De, De),
                      !0
                    );
                },
              ),
              !1);
        }
        case "BRAZIL_PIX_HOME":
          return (
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_PAYMENT,
              isExternal: l,
            }),
            o("WAWebBrPixPaymentsHomeDeepLink").openBrPixPaymentsHomeDeepLink(),
            !0
          );
        case "BRAZIL_ADD_PIX_KEY": {
          var xe = a.data.code;
          o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
            deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
              .DEEP_LINK_PAYMENT_BR_ADD_PIX_KEY,
            isExternal: l,
          });
          var $e = function () {
            return o("WAWebBrAddPixKeyDeepLinkGating").isSelfInBrazil()
              ? o("WAWebBrAddPixKeyDeepLinkGating").isAddPixKeyDeepLinkEnabled()
                ? xe != null
                  ? (o(
                      "WAWebBrAddPixKeyCodeLinkLoadable",
                    ).openAddPixKeyCodeLinkLazily(xe),
                    !0)
                  : (o(
                      "WAWebBrAddPixKeyOfferLoggerLoadable",
                    ).logAddPixKeyLinkDiscarded("link_unusable", null),
                    o(
                      "WAWebBrAddPixKeyLinkErrorDialogLoadable",
                    ).openPaymentsHomeWithUnusableLinkDialogLazily(),
                    !0)
                : (o(
                    "WAWebBrAddPixKeyOfferLoggerLoadable",
                  ).logAddPixKeyLinkDiscarded("killswitch_off", null),
                  !1)
              : (o(
                  "WAWebBrAddPixKeyOfferLoggerLoadable",
                ).logAddPixKeyLinkDiscarded("payments_unavailable", null),
                !1);
          };
          return o(
            "WAWebBrAddPixKeyLinkPixOnWebGate",
          ).openWhenPixOnWebAvailable($e);
        }
        case "EDIT_PROFILE_PICTURE": {
          try {
            o("WAWebCmd").Cmd.closeStatusViewer();
            var Pe = o("WAWebUserUtils").getMeUserOrThrow(),
              Ne = o(
                "WAWebProfilePicThumbCollection",
              ).ProfilePicThumbCollection.assertGet(Pe);
            return (
              o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
                q.jsx(n("cr:1923"), {
                  profilePicThumb: Ne,
                  contactId: Pe,
                  conn: o("WAWebConnModel").Conn,
                  onClose: o("WAWebDrawerManager").closeDrawerLeft,
                  isInitialStep: !0,
                }),
                { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
              ),
              o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
                deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                  .DEEP_LINK_EDIT_PROFILE_PIC,
                isExternal: l,
              }),
              !0
            );
          } catch (e) {
            o("WALogger").ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "Opening profile drawer with exceptions",
                ])),
            );
          }
          return !0;
        }
        case "PROFILE_USERNAME": {
          if (
            !o(
              "WAWebUsernameWorkerCompatibleGatingUtils",
            ).usernameCreationOrReservationEnabled()
          )
            return (
              o("WALogger").LOG(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "PROFILE_USERNAME deep link - username feature disabled",
                  ])),
              ),
              !1
            );
          try {
            o("WAWebCmd").Cmd.closeStatusViewer();
            var Me = o("WAWebUserUtils").getMeLidUserOrThrow(),
              we = o("WAWebContactCollection").ContactCollection.assertGet(Me),
              Ae = o("WAWebUsernameTypes").serializeMaybeUsername(we.username);
            return (
              r("isStringNullOrEmpty")(Ae)
                ? (o("WAWebModalManager").ModalManager.open(
                    q.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
                      onOK: o("WAWebModalManager").closeModalManager,
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                  o("WALogger").LOG(
                    R ||
                      (R = babelHelpers.taggedTemplateLiteralLoose([
                        "PROFILE_USERNAME deep link - use primary device alert",
                      ])),
                  ))
                : (o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
                    q.jsx(r("WAWebUsernameManagementFlowLoadable"), {
                      contactId: we.id,
                      username: Ae,
                    }),
                    {
                      focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                    },
                  ),
                  o("WALogger").LOG(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "PROFILE_USERNAME deep link - opened username drawer",
                      ])),
                  )),
              !0
            );
          } catch (e) {
            return (
              o("WALogger").ERROR(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "PROFILE_USERNAME deep link failed with exception",
                  ])),
              ),
              !1
            );
          }
        }
        case "BROADCAST": {
          var Fe = a.data.feature;
          switch (Fe) {
            case o("WAWebBroadcastApiParse").BroadcastFeatureType.Newsletter:
              o("WAWebOpenNewsletterTab").openNewsletterTab();
              break;
            case o("WAWebBroadcastApiParse").BroadcastFeatureType.Status:
              (o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.Status,
              ),
                o("WAWebStatusNavigateTo").navigateToStatus());
          }
          return !0;
        }
        case "STATUS_POST": {
          var Oe = a.data.postType;
          switch (Oe) {
            case o("WAWebStatusApiParse").StatusPostType.Text:
              o("WAWebModalManager").ModalManager.openMedia(
                q.jsx(
                  o("WAWebCreateTextStatusFlowLoadable")
                    .CreateTextStatusFlowLoadable,
                  {},
                ),
                { transition: "status-modal" },
              );
              break;
            case o("WAWebStatusApiParse").StatusPostType.Media:
              o("WAWebModalManager").ModalManager.open(
                q.jsx(
                  o("WAWebStatusAttachMediaFlowLoadable")
                    .StatusAttachMediaFlowLoadable,
                  {},
                ),
              );
              break;
          }
          return !0;
        }
        case "CALL_USER": {
          var Be = a.data.phone,
            We = a.data.video === !0;
          return (
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_CALL,
              isExternal: l,
            }),
            o("WAWebVoipGatingUtils").isCallingEnabled()
              ? Be == null
                ? (o("WALogger")
                    .LOG(
                      k ||
                        (k = babelHelpers.taggedTemplateLiteralLoose([
                          "CALL_USER deep-link missing phone",
                        ])),
                    )
                    .sendLogs("calling-deep-link-missing-phone"),
                  o("WAWebModalManager").ModalManager.close(),
                  o("WDSDialogBridge").openWDSDialog(
                    q.jsx(r("WAWebCallingDeepLinkNoticeLoadable"), {
                      description: s._(/*BTDS*/ ""),
                      title: s._(/*BTDS*/ ""),
                    }),
                  ),
                  !0)
                : (Q(Be, We), !0)
              : (o("WAWebModalManager").ModalManager.close(),
                o("WDSDialogBridge").openWDSDialog(
                  q.jsx(r("WAWebCallingDeepLinkNoticeLoadable"), {
                    description: s._(/*BTDS*/ ""),
                    title: s._(/*BTDS*/ ""),
                  }),
                ),
                o("WALogger")
                  .LOG(
                    E ||
                      (E = babelHelpers.taggedTemplateLiteralLoose([
                        "Calling deep-links are not supported on WA Web Client",
                      ])),
                  )
                  .sendLogs("calling-deep-links-not-supported"),
                !0)
          );
        }
        case "PAYMENT_LINK":
          return !0;
        case "FAVORITES":
          return o("WAWebInboxFiltersGatingUtils").inboxFavoritesEnabled()
            ? (o("WAWebCmd").Cmd.closeStatusViewer(),
              o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
              o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.Chats,
              ),
              o("WAWebCmd").Cmd.setActiveFilter(
                o("WAWebChatSearchFilters").SearchFilters.FAVORITES,
              ),
              o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
                deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                  .DEEP_LINK_FAVORITE_CHAT_FILTER,
                isExternal: l,
              }),
              !0)
            : !1;
        case "OPEN_CATALOG": {
          if (l || !o("WAWebMobilePlatforms").isSMB()) return !1;
          var qe = {
            entryPoint: o("WAWebWamEnumCatalogEntryPoint").CATALOG_ENTRY_POINT
              .CATALOG_ENTRY_POINT_DEEPLINK,
            isInitialStep: !0,
          };
          return (
            (a.data.campaignType === "chat_psa" ||
              a.data.campaignType === "banner") &&
              (qe.promotionCampaign = "video-upload"),
            o("WAWebCatalogManagementFlowLoadable").openCatalogManagementFlow(
              qe,
            ),
            !0
          );
        }
        case "CATALOG_LINKING_CHAT_PSA": {
          var Ue = a.data.deepLinkType;
          return (
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: Ue,
              isExternal: l,
            }),
            o("WAWebExternalLink.react").openExternalLink(
              o("WAWebFaqUrl").getWhatsappUsePhoneFallbackUrl(),
            ),
            !0
          );
        }
        case "HATCH_LINK": {
          if (!o("WAWebHatchFrontendGating").isHatchIntegrationEnabled())
            return !1;
          if (
            !o("WAWebABProps").getABPropConfigValue(
              "hatch_pairing_from_companion_enabled",
            )
          )
            return (
              o("WAWebModalManager").ModalManager.close(),
              o("WDSDialogBridge").openWDSDialog(
                q.jsx(r("WAWebHatchPairingUnavailableDialogLoadable"), {}),
              ),
              o("WALogger")
                .LOG(
                  I ||
                    (I = babelHelpers.taggedTemplateLiteralLoose([
                      "Hatch pairing deep-link not supported on companion device",
                    ])),
                )
                .sendLogs("hatch-pairing-not-supported-on-companion"),
              !0
            );
          o("WAWebCmd").Cmd.closeStatusViewer();
          var Ve = async function (t) {
            var e = await o("WAWebFindChatAction").findOrCreateLatestChat(
                o("WAWebBotUtils").HATCH_BOT_FBID_WID,
                "hatchDeeplink",
              ),
              n = e.chat;
            (await o("WAWebCmd").Cmd.openChatAt({
              chat: n,
              msgContext: null,
              chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Deeplink,
            }),
              t != null &&
                (o("WAWebSendBotRequestWelcomeAction").sendBotRequestWelcome(
                  n,
                  t,
                ),
                o("WAWebBotGenTypingIndicatorMsg").showBotTypingIndicator(n)));
          };
          return (Ve(a.data.token), !0);
        }
        case "UGC_BOT": {
          var He = async function (t) {
              var e = o("WAWebWidFactory").createUserWidOrThrow(t + "@bot"),
                n = await o("WAWebFindChatAction").findOrCreateLatestChat(
                  e,
                  "ugcBotDeeplink",
                ),
                r = n.chat;
              await o("WAWebCmd").Cmd.openChatAt({
                chat: r,
                msgContext: null,
                chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                  .Deeplink,
              });
            },
            Ge = function (t) {
              (t === o("WAWebBotUtils").HATCH_BOT_FBID_WID.user &&
                !o("WAWebHatchFrontendGating").isHatchIntegrationEnabled()) ||
                (o("WAWebCmd").Cmd.closeStatusViewer(), He(t));
            };
          return (Ge(a.data.fbid), !0);
        }
        case "STICKER_PACK": {
          var ze = a.data.url;
          return (
            o("WAWebDrawerManager").DrawerManager.openDrawerRight(
              q.jsx(
                r("WAWebStickerStoreFlowLoadable").StickerStoreFlowLoadable,
                {
                  stickerPackId: ze,
                  onSticker: r("WAWebSendStickerToActiveChatStickersAction"),
                },
              ),
              { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
            ),
            !0
          );
        }
        case "CALL_LINK": {
          !l &&
            i !== !0 &&
            r("JSResourceForInteraction")("WAWebPreCallUserJourneyLogger")
              .__setRef("WAWebExecApiCmd")
              .load()
              .then(function (e) {
                return new e.PreCallUserJourneyLogger().clickCallLinkFromChat();
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    T ||
                      (T = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: failed to log click_call_link for an in-app call link",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("voip-click-call-link-log-failed");
              });
          var je = G;
          return (
            je == null &&
              n("cr:9382") != null &&
              (je = n("cr:9382").handleClickCallLink),
            je == null || je(a, z(l, i)),
            !0
          );
        }
        case "CTWA_ADS_DATA_SHARING": {
          if (!o("WAWebMobilePlatforms").isSMB()) return !1;
          var Ke = a.source,
            Qe;
          switch (Ke) {
            case "ads_manager_3pd_guidance_card":
              Qe = o("WAWebWamEnumSmbDataSharingConsentSettingEntryPoint")
                .SMB_DATA_SHARING_CONSENT_SETTING_ENTRY_POINT
                .ENTRY_POINT_DEEP_LINK_ADS_MANAGER_3PD_GUIDANCE_CARD;
              break;
            default:
              Qe = o("WAWebWamEnumSmbDataSharingConsentSettingEntryPoint")
                .SMB_DATA_SHARING_CONSENT_SETTING_ENTRY_POINT
                .ENTRY_POINT_UNKNOWN;
              break;
          }
          return (
            o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
              q.jsx(r("WAWebSMBDataSharingDrawer.react"), {
                onClose: o("WAWebDrawerManager").closeDrawerLeft,
                entrypoint: Qe,
              }),
            ),
            !0
          );
        }
        case "BIZ_AGENTS_ONBOARDING":
          return o("WAWebMobilePlatforms").isSMB()
            ? (o("WAWebExternalLink.react").openExternalLink(
                "https://wa.me/biz-agents-onboarding",
              ),
              !0)
            : !1;
        case "BIZ_BROADCAST_AUDIENCE_MODAL":
          return o("WAWebMobilePlatforms").isSMB()
            ? (r("JSResourceForInteraction")(
                "openWAWebBizBroadcastChatBannerAudienceImport",
              )
                .__setRef("WAWebExecApiCmd")
                .load()
                .then(function (e) {
                  return e();
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      D ||
                        (D = babelHelpers.taggedTemplateLiteralLoose([
                          "Failed to load or open the chat banner audience import",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("bb-chat-banner-audience-import-load-failed");
                }),
              !0)
            : !1;
        case "BIZ_BROADCAST_HOME": {
          var Xe;
          if (
            (o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_MARKETING_MESSAGE,
              isExternal: l,
            }),
            !o("WAWebMobilePlatforms").isSMB() ||
              (!o(
                "WAWebBizBroadcastDeviceCapabilityCommon",
              ).isBizBroadcastProEntrypointEnabledForStatus(
                o(
                  "WAWebBizBroadcastProOnboardingStatus",
                ).getBizBroadcastProNuxOnboardingStatus(),
              ) &&
                !o(
                  "WAWebBizBroadcastDeviceCapabilityCommon",
                ).isBizBroadcastEnabledAndDeviceSupported(!1)))
          )
            return !1;
          var Ye = a.data.source,
            Je;
          switch (Ye) {
            case "qp_chat_list_banner":
              Je = o("WAWebWamEnumEntryPoint").ENTRY_POINT.CHAT_BANNER;
              break;
            default:
              Je = o("WAWebWamEnumEntryPoint").ENTRY_POINT.DEEP_LINK;
              break;
          }
          var Ze = c !== !0;
          Ze &&
            o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.setDeeplinkAttribution(
              Je,
              a.data.moment,
            );
          var et = Ze
              ? Je
              : (Xe = o(
                    "WAWebBusinessBroadcastUserJourneyLogger",
                  ).BusinessBroadcastUserJourneyLogger.getEntryPoint()) != null
                ? Xe
                : Je,
            tt = function () {
              o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
                q.jsx(
                  o("WAWebBusinessBroadcastHomeFlowLoadable")
                    .WAWebBusinessBroadcastHomeFlowLoadable,
                  {
                    entryPoint: et,
                    onClose: function () {
                      return o(
                        "WAWebDrawerManager",
                      ).DrawerManager.closeDrawerFullscreen();
                    },
                  },
                ),
                { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
              );
            };
          return (
            l
              ? o("WAWebReleaseToEventLoop")
                  .releaseToEventLoop()
                  .then(tt)
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        x ||
                          (x = babelHelpers.taggedTemplateLiteralLoose([
                            "BizBroadcastHome external deeplink drawer open failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("bb-home-deeplink-drawer-fail");
                  })
              : tt(),
            !0
          );
        }
        case "WEB_REGISTRATION":
        case "WEB_REGISTRATION_CAMPAIGN":
          return !1;
        case "CALL_ACTIVE":
          return (t = V == null ? void 0 : V()) != null ? t : !1;
        case "CHAT_OPEN": {
          var nt = a.data,
            rt = nt.fromDefaultProtocol,
            ot = nt.lid,
            at = nt.session;
          try {
            (o("WAWebCmd").Cmd.closeStatusViewer(),
              o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
              o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
              o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.Chats,
              ));
            var it = o("WAWebWidFactory").createWid(ot);
            o("WAWebFindChatAction")
              .findOrCreateLatestChat(it, "newChatFlow")
              .then(function (e) {
                var t = e.chat;
                o("WAWebCmd")
                  .Cmd.openChatFromUnread({
                    chat: t,
                    chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                      .Deeplink,
                    skipSurfaceInterceptor: !0,
                  })
                  .then(function (e) {
                    (e &&
                      (o("WAWebComposeBoxActions").ComposeBoxActions.focus(t),
                      o("WAWebCmd").Cmd.trigger("scroll_to_active_chat")),
                      at != null &&
                        new (o(
                          "WAWebMdLinkedDevicesWindowsXdrWamEvent",
                        ).MdLinkedDevicesWindowsXdrWamEvent)({
                          mdLinkedDevicesWindowsXdrStage: e
                            ? o("WAWebWamEnumMdLinkedDevicesWindowsXdrStage")
                                .MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                                .DEEPLINK_NAVIGATION_SUCCESS
                            : o("WAWebWamEnumMdLinkedDevicesWindowsXdrStage")
                                .MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                                .DEEPLINK_NAVIGATION_FAILURE,
                          mdXdrSessionUuid: at,
                        }).commit(),
                      o("WAWebExecApiCmdHelpers").logDefaultProtocolNavigation(
                        rt,
                        e,
                      ));
                  });
              })
              .catch(function (e) {
                (o("WALogger").ERROR(
                  $ ||
                    ($ = babelHelpers.taggedTemplateLiteralLoose([
                      "Opening chat via chatOpen failed with async exception",
                    ])),
                ),
                  at != null &&
                    new (o(
                      "WAWebMdLinkedDevicesWindowsXdrWamEvent",
                    ).MdLinkedDevicesWindowsXdrWamEvent)({
                      mdLinkedDevicesWindowsXdrStage: o(
                        "WAWebWamEnumMdLinkedDevicesWindowsXdrStage",
                      ).MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                        .DEEPLINK_NAVIGATION_FAILURE,
                      mdXdrSessionUuid: at,
                    }).commit(),
                  o("WAWebExecApiCmdHelpers").logDefaultProtocolNavigation(
                    rt,
                    !1,
                  ));
              });
          } catch (e) {
            (o("WALogger").ERROR(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "Opening chat via chatOpen failed with exceptions",
                ])),
            ),
              at != null &&
                new (o(
                  "WAWebMdLinkedDevicesWindowsXdrWamEvent",
                ).MdLinkedDevicesWindowsXdrWamEvent)({
                  mdLinkedDevicesWindowsXdrStage: o(
                    "WAWebWamEnumMdLinkedDevicesWindowsXdrStage",
                  ).MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                    .DEEPLINK_NAVIGATION_FAILURE,
                  mdXdrSessionUuid: at,
                }).commit(),
              o("WAWebExecApiCmdHelpers").logDefaultProtocolNavigation(rt, !1));
          }
          return !0;
        }
        case "APP_OPEN": {
          var lt,
            st = (lt = a.data) == null ? void 0 : lt.session;
          try {
            var ut;
            (o("WAWebCmd").Cmd.closeStatusViewer(),
              o("WAWebCmd").Cmd.closeActiveChat(),
              (ut = o("WAWebDrawerManager")).DrawerManager.closeDrawerLeft(),
              ut.DrawerManager.closeDrawerMid(),
              ut.DrawerManager.closeDrawerRight(),
              ut.DrawerManager.closeDrawerFullscreen(),
              o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.Chats,
              ),
              st != null &&
                new (o(
                  "WAWebMdLinkedDevicesWindowsXdrWamEvent",
                ).MdLinkedDevicesWindowsXdrWamEvent)({
                  mdLinkedDevicesWindowsXdrStage: o(
                    "WAWebWamEnumMdLinkedDevicesWindowsXdrStage",
                  ).MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                    .DEEPLINK_NAVIGATION_SUCCESS,
                  mdXdrSessionUuid: st,
                }).commit());
          } catch (e) {
            (o("WALogger").ERROR(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "Handling appOpen failed with exceptions",
                ])),
            ),
              st != null &&
                new (o(
                  "WAWebMdLinkedDevicesWindowsXdrWamEvent",
                ).MdLinkedDevicesWindowsXdrWamEvent)({
                  mdLinkedDevicesWindowsXdrStage: o(
                    "WAWebWamEnumMdLinkedDevicesWindowsXdrStage",
                  ).MD_LINKED_DEVICES_WINDOWS_XDR_STAGE
                    .DEEPLINK_NAVIGATION_FAILURE,
                  mdXdrSessionUuid: st,
                }).commit());
          }
          return !0;
        }
        case "NEW_CHAT": {
          try {
            (o("WAWebCmd").Cmd.closeStatusViewer(),
              o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
              o("WAWebDrawerManager").DrawerManager.closeDrawerMid(),
              o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.Chats,
              ),
              o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
                o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
                  ? { descriptorType: "new_chat" }
                  : q.jsx(
                      o("WAWebNewChatFlowLoadable").NewChatFlowLoadable,
                      {},
                    ),
                { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
              ));
          } catch (e) {
            o("WALogger").ERROR(
              M ||
                (M = babelHelpers.taggedTemplateLiteralLoose([
                  "Opening new chat flow failed with exceptions",
                ])),
            );
          }
          return !0;
        }
        case "NEW_GROUP": {
          try {
            o("WAWebExecApiCmdNewGroup").handleNewGroupDeeplink();
          } catch (e) {
            o("WALogger")
              .ERROR(
                w ||
                  (w = babelHelpers.taggedTemplateLiteralLoose([
                    "Opening new group flow failed with exceptions",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("new-group-deeplink-open-failed");
          }
          return !0;
        }
        case "NEW_CALL": {
          try {
            (o("WAWebCmd").Cmd.closeStatusViewer(),
              o("WAWebExecApiCmdNewCall").handleNewCallDeeplink(a.data));
          } catch (e) {
            o("WALogger").ERROR(
              A ||
                (A = babelHelpers.taggedTemplateLiteralLoose([
                  "Opening new call flow failed with exceptions",
                ])),
            );
          }
          return !0;
        }
        case "WORK_CONTACT_SYNC": {
          var ct;
          return r("gkx")("26258") ||
            !((ct = a.data) != null && ct.compressedData)
            ? !1
            : (n("cr:2679") == null ||
                n("cr:2679").handleWorkContactSync(a.data.compressedData),
              !0);
        }
        case "SEND_FILE":
          return r("WAWebTPExecReceiveFileCmd")(a.data);
        case "NEWSLETTER_STATUS_DEEPLINK":
          return (
            r("JSResourceForInteraction")("WAWebNewsletterStatusExecApiCmd")
              .__setRef("WAWebExecApiCmd")
              .load()
              .then(function (e) {
                return e.execNewsletterStatusDeeplinkCmd(a.data);
              })
              .catch(function () {
                o("WALogger").ERROR(
                  F ||
                    (F = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to load or execute newsletter status deeplink handler",
                    ])),
                );
              }),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_CHANNEL_STATUS,
              isExternal: l,
            }),
            !0
          );
        case "SHARABLE_EVENT_LINK":
          return Z(a.data.token, l, u);
        case "ORG_INVITE":
          return o("WAWebOrgGatingUtils").isOrgsEnabled()
            ? (o("WAWebCmd").Cmd.closeStatusViewer(),
              r("JSResourceForInteraction")("WAWebOpenOrgJoinFlowAction")
                .__setRef("WAWebExecApiCmd")
                .load()
                .then(function (e) {
                  return e.openOrgJoinFlow(a.data.token);
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      O ||
                        (O = babelHelpers.taggedTemplateLiteralLoose([
                          "[org-join] failed to load the network invite handler",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("org-join-link-load-failed");
                }),
              !0)
            : !1;
        case "OIDC_CALLBACK":
          return (
            o("WAWebOIDCCallbackEventBus").WAWebOIDCCallbackEventBus.trigger(
              o("WAWebOIDCCallbackEventBus").OIDCCallbackEvent.OIDC_CALLBACK,
              a.data,
            ),
            !0
          );
        case "BIZ_AI_OAUTH_CALLBACK":
          return (
            o(
              "WAWebBizAIOAuthCallbackEventBus",
            ).WAWebBizAIOAuthCallbackEventBus.trigger(
              o("WAWebBizAIOAuthCallbackEventBus").BizAIOAuthCallbackEvent
                .BIZ_AI_OAUTH_CALLBACK,
              a.data,
            ),
            !0
          );
        case "SET_ABOUT":
          return (
            o("WAWebCmd").Cmd.closeStatusViewer(),
            o("WAWebModalManager").ModalManager.open(
              q.jsx(
                o("WAWebTextStatusEditModalLoadable")
                  .TextStatusEditModalLoadable,
                {
                  entrypoint: o("WAWebWamEnumAboutEntrypointType")
                    .ABOUT_ENTRYPOINT_TYPE.DEEP_LINK,
                },
              ),
            ),
            o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
              deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
                .DEEP_LINK_SET_ABOUT,
              isExternal: l,
            }),
            !0
          );
        default:
          return (a.resultType, !1);
      }
    }
    function Z(e, t, n) {
      if (
        !t &&
        !o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled()
      )
        return !1;
      var a =
        !t && n === !0
          ? o("WAWebChatCollection").ChatCollection.getActive()
          : void 0;
      return (
        o("WAWebCmd").Cmd.closeStatusViewer(),
        r("JSResourceForInteraction")("WAWebOpenSharableEventFromLinkAction")
          .__setRef("WAWebExecApiCmd")
          .load()
          .then(function (t) {
            return t.openSharableEventFromLink(e, a);
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                B ||
                  (B = babelHelpers.taggedTemplateLiteralLoose([
                    "[sharable_event] failed to load the event link handler",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("sharable-event-link-load-failed");
          }),
        o("WAWebExecApiCmdHelpers").submitDeepLinkOpenWamEvent({
          deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
            .DEEP_LINK_EVENT,
          isExternal: t,
        }),
        !0
      );
    }
    l.default = Y;
  },
  226,
);
