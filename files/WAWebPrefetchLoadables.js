__d(
  "WAWebPrefetchLoadables",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebAddContactToGroupFlowLoadable",
    "WAWebArchivedFlowLoadable",
    "WAWebAttachMediaFlowLoadable",
    "WAWebAttachProductModalLoadable",
    "WAWebAttachVcardsFlowLoadable",
    "WAWebBizAiSmartComposerWrapperLoadable",
    "WAWebBizCtwaPreviewFlowLoadable",
    "WAWebBloksEntryPointLoadable",
    "WAWebBroadcastMessageDropdownMenuLoadable",
    "WAWebCallCollection",
    "WAWebCallsNavBarItemLoadable.react",
    "WAWebCaptureMediaDrawerLoadable",
    "WAWebCartFlowLoadable",
    "WAWebCometComposedTextV2URParserLoadable",
    "WAWebCommunityAdminPromotionNotificationFlowLoadable",
    "WAWebCommunityFlowLoadable",
    "WAWebConnGetters",
    "WAWebConnModel",
    "WAWebContactMsgInfoFlowLoadable",
    "WAWebContactProximityPrefetchTrigger",
    "WAWebContextualBannerWrapperLoadable",
    "WAWebEditCaptureFlowLoadable",
    "WAWebEnvironment",
    "WAWebForwardMessageFlowLoadable",
    "WAWebForwardMessageModalLoadable",
    "WAWebGroupInviteLinkDrawerLoadable",
    "WAWebGroupMsgInfoFlowLoadable",
    "WAWebGroupsV4InviteFlowLoadable",
    "WAWebInfoFlowLoadable",
    "WAWebLabelFlowLoadable",
    "WAWebListSubmenuContentLoadable",
    "WAWebLottieAnimationLoadable",
    "WAWebManageCommunityGroupsFlowLoadable",
    "WAWebManageLabelFlowLoadable",
    "WAWebMeTabFlowLoadable",
    "WAWebMediaViewerFlowLoadable",
    "WAWebNewChatFlowLoadable",
    "WAWebNewGroupFlowLoadable",
    "WAWebNoop",
    "WAWebP2PPillsContactCardUIRequireBundle",
    "WAWebPhotoPickerLoadable.react",
    "WAWebProductDetailsFlowLoadable",
    "WAWebProfileDrawerLoadableRequireBundle",
    "WAWebSendGroupInviteFlowLoadable",
    "WAWebSendLogsPopupLoadable",
    "WAWebSendMsgMultiModalLoadable",
    "WAWebSendPaymentRequestFlowLoadable",
    "WAWebSendProductModalLoadable",
    "WAWebSettingGatingUtils",
    "WAWebSettingsFlowLoadable",
    "WAWebStarredDrawerLoadable",
    "WAWebStatusQuotedFlowLoadable",
    "WAWebVoipBackendLoadable",
    "WAWebVoipBundlePreloader",
    "WAWebVoipCallButtonsLoadable",
    "WAWebVoipDevicePermissionDialogLoader.react",
    "WAWebVoipGatingUtils",
    "WAWebVoipNoConnectionDialogLoader",
    "WAWebVoipUiDocPipLoadable",
    "WAWebVoipUiLoadable",
    "WAWebVoipUiPopoutWindowLoadable",
    "WAWebWrapperMessageDropdownMenuLoadable",
    "WAWebWrapperMessageDropdownMenuReactionsTrayLoadable",
    "cr:6003",
    "cr:6004",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s() {
      (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        o("WAWebVoipGatingUtils").isCallingEnabled() &&
          (await o(
            "WAWebCallsNavBarItemLoadable.react",
          ).preloadCallsNavBarItem()));
    }
    async function u() {
      if (
        (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        !!o("WAWebVoipGatingUtils").isVoipDownloadEnabled())
      ) {
        var e = await r("JSResourceForInteraction")(
            "WAWebVoipBootStackPrefetch",
          )
            .__setRef("WAWebPrefetchLoadables")
            .load(),
          t = e.prefetchVoipStackFromBootGate;
        await t();
      }
    }
    async function c() {
      r("gkx")("20365") && s();
      try {
        (o("WAWebVoipBundlePreloader").initVoipBundlePreloader(),
          o("WAWebVoipBundlePreloader").preloadForCall(
            r("WAWebCallCollection").activeCall,
          ));
        var t = [
          o("WAWebMediaViewerFlowLoadable").requireBundle(),
          o("WAWebInfoFlowLoadable").requireBundle(),
          o("WAWebConnGetters").getIsSMB(o("WAWebConnModel").Conn)
            ? o("WAWebBizAiSmartComposerWrapperLoadable")
                .requireBundle()
                .catch(r("WAWebNoop"))
            : null,
        ];
        await Promise.all(t);
        var a = [
          o("WAWebProfileDrawerLoadableRequireBundle").requireBundle(),
          o("WAWebPhotoPickerLoadable.react").requireBundle(),
          o("WAWebStarredDrawerLoadable").requireBundle(),
          o("WAWebAttachMediaFlowLoadable").requireBundle(),
          o("WAWebCaptureMediaDrawerLoadable").requireBundle(),
          o("WAWebEditCaptureFlowLoadable").requireBundle(),
          o("WAWebGroupMsgInfoFlowLoadable").requireBundle(),
          o("WAWebNewChatFlowLoadable").requireBundle(),
          o(
            "WAWebContactProximityPrefetchTrigger",
          ).triggerContactProximityBootPrefetch(),
          o("WAWebNewGroupFlowLoadable").requireBundle(),
          o("WAWebSendProductModalLoadable").requireBundle(),
          o("WAWebAttachProductModalLoadable").requireBundle(),
          o("WAWebSendGroupInviteFlowLoadable").requireBundle(),
          o("WAWebSendMsgMultiModalLoadable").requireBundle(),
          o("WAWebForwardMessageModalLoadable").requireBundle(),
          o("WAWebForwardMessageFlowLoadable").requireBundle(),
          o("WAWebAttachVcardsFlowLoadable").requireBundle(),
          o("WAWebProductDetailsFlowLoadable").requireBundle(),
          o("WAWebCartFlowLoadable").requireBundle(),
          o("WAWebLabelFlowLoadable").requireBundle(),
          o("WAWebManageLabelFlowLoadable").requireBundle(),
          o("WAWebListSubmenuContentLoadable").requireBundle(),
          o("WAWebWrapperMessageDropdownMenuLoadable").requireBundle(),
          o(
            "WAWebWrapperMessageDropdownMenuReactionsTrayLoadable",
          ).requireBundle(),
          o("WAWebBroadcastMessageDropdownMenuLoadable").requireBundle(),
          o("WAWebAddContactToGroupFlowLoadable").requireBundle(),
          o("WAWebSendPaymentRequestFlowLoadable").requireBundle(),
          o("WAWebSettingsFlowLoadable").requireBundle(),
          o("WAWebSettingGatingUtils").isMeTabEnabled()
            ? o("WAWebMeTabFlowLoadable").requireBundle()
            : null,
          o("WAWebGroupInviteLinkDrawerLoadable").requireBundle(),
          o("WAWebStatusQuotedFlowLoadable").requireBundle(),
          o("WAWebContactMsgInfoFlowLoadable").requireBundle(),
          o("WAWebABProps").getABPropConfigValue("p2p_pills_enabled")
            ? o("WAWebP2PPillsContactCardUIRequireBundle").requireBundle()
            : null,
          o("WAWebSendLogsPopupLoadable").requireBundle(),
          o("WAWebGroupsV4InviteFlowLoadable").requireBundle(),
          o("WAWebArchivedFlowLoadable").requireBundle(),
          o("WAWebLottieAnimationLoadable").requireBundle(),
          o("WAWebContextualBannerWrapperLoadable").requireBundle(),
          o("WAWebBizCtwaPreviewFlowLoadable").requireBundle(),
        ].concat(
          r("WAWebEnvironment").isWindows
            ? [
                o("WAWebVoipCallButtonsLoadable").requireBundle(),
                o("WAWebVoipBackendLoadable").requireVoipJsBackend(),
                o(
                  "WAWebVoipNoConnectionDialogLoader",
                ).preloadNoConnectionDialog(),
              ]
            : [],
          r("WAWebEnvironment").isWeb
            ? [o("WAWebVoipBackendLoadable").prefetchVoipJsBackendAtBoot()]
            : [],
          r("WAWebEnvironment").isWeb ? [u()] : [],
          r("WAWebEnvironment").isWeb &&
            o("WAWebVoipGatingUtils").isCallingEnabled()
            ? [
                o("WAWebVoipCallButtonsLoadable").requireBundle(),
                o("WAWebVoipUiLoadable").requireBundle(),
                o("WAWebVoipUiDocPipLoadable").requireBundle(),
                o("WAWebVoipUiPopoutWindowLoadable").requireBundle(),
                o(
                  "WAWebVoipDevicePermissionDialogLoader.react",
                ).prefetchDevicePermissionDialogAtBoot(),
                o(
                  "WAWebVoipNoConnectionDialogLoader",
                ).preloadNoConnectionDialog(),
              ]
            : [],
        );
        (r("gkx")("26258") ||
          a.push(
            n("cr:6004") == null ? void 0 : n("cr:6004").requireBundle(),
            n("cr:6003") == null ? void 0 : n("cr:6003").requireBundle(),
          ),
          a.push(
            o("WAWebManageCommunityGroupsFlowLoadable").requireBundle(),
            o("WAWebCommunityFlowLoadable").requireBundle(),
          ),
          a.push(
            o(
              "WAWebCommunityAdminPromotionNotificationFlowLoadable",
            ).requireBundle(),
          ),
          a.push(
            o("WAWebCometComposedTextV2URParserLoadable").requireBundle(),
            o("WAWebBloksEntryPointLoadable").requireBundle(),
          ),
          await Promise.all(a));
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "Error prefetching loadables: ",
              "",
            ])),
          r("getErrorSafe")(t).stack,
        );
      }
    }
    l.default = c;
  },
  98,
);
