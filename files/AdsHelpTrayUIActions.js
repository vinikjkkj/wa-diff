__d(
  "AdsHelpTrayUIActions",
  [
    "invariant",
    "AdsHelpTrayGuidedFixViolationTypeEnum.facebook",
    "AdsHelpTrayOpenCaseDetailsAction",
    "AdsHelpTrayOpenChatInboxAction",
    "AdsHelpTrayOpenChatThreadAction",
    "AdsHelpTrayOpenContactFormAction",
    "AdsHelpTrayOpenGuidedFixPolicyDetailAction",
    "AdsHelpTrayOpenGuidedFixRestrictionInfoAction",
    "AdsHelpTrayOpenMarketingProScheduleCallFlowAction",
    "AdsHelpTrayOpenMetaProRequestChatConfirmationFlowAction",
    "AdsHelpTrayOpenMetaProRequestChatErrorFlowAction",
    "AdsHelpTrayOpenMetaProRequestChatFlowAction",
    "AdsHelpTrayOpenXfacAlrChatAction",
    "AdsHelpTrayPushCmsIdDataAction",
    "AdsHelpTrayPushToNavigationStackAction",
    "AdsOsmipChatTypeUtils",
    "QuickPerformanceLogger",
    "getBusinessCurrentToolType",
    "nullthrows",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(t, n) {
      n === void 0 && (n = null);
      var o = r("getBusinessCurrentToolType")();
      ((e || (e = r("QuickPerformanceLogger"))).markerStart(
        r("qpl")._(593303848, "618"),
      ),
        e.markerStart(r("qpl")._(228211838, "3320")),
        e.markerAnnotate(r("qpl")._(593303848, "618"), {
          string: { entry_point: o },
        }),
        e.markerAnnotate(r("qpl")._(228211838, "3320"), {
          string: { entry_point: o },
        }),
        r("AdsHelpTrayPushCmsIdDataAction").dispatch(
          { data: { cmsID: t, source: n } },
          { line: "91", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    function c(e, t) {
      e.onclick = function (e) {
        (u(t), e.preventDefault());
      };
    }
    function d(e, t) {
      var n;
      r("AdsHelpTrayOpenChatThreadAction").dispatch(
        {
          data: {
            callStatus: t == null ? void 0 : t.callStatus,
            chatType:
              (t == null ? void 0 : t.isAdsAIChat) === !0
                ? o("AdsOsmipChatTypeUtils").OSMIPChatType.AI_MESSENGER
                : o("AdsOsmipChatTypeUtils").OSMIPChatType
                    .HUMAN_AGENT_MESSENGER,
            existingThreadInfo: t == null ? void 0 : t.existingThreadInfo,
            isOsmipEntrypoint:
              (n = t == null ? void 0 : t.isOsmipEntrypoint) != null ? n : !1,
            maibaConversationId: t == null ? void 0 : t.maibaConversationId,
            setIsHelpTrayOpen: t == null ? void 0 : t.setIsHelpTrayOpen,
            threadID: e,
          },
        },
        { line: "121", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function m(e) {
      r("AdsHelpTrayOpenChatThreadAction").dispatch(
        {
          data: {
            callStatus: null,
            chatType: o("AdsOsmipChatTypeUtils").OSMIPChatType
              .HUMAN_AGENT_MESSENGER,
            isNewThread: !0,
            isOsmipEntrypoint: !1,
            threadGenerationID: e,
            threadID: "",
          },
        },
        { line: "141", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function p(e, t) {
      r("AdsHelpTrayOpenChatThreadAction").dispatch(
        {
          data: {
            callStatus: null,
            chatType: o("AdsOsmipChatTypeUtils").OSMIPChatType
              .HUMAN_AGENT_MESSENGER,
            isNewThread: !0,
            isOsmipEntrypoint: !1,
            isThreadUpdate: !0,
            threadGenerationID: t,
            threadID: e,
          },
        },
        { line: "160", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function _(e) {
      r("AdsHelpTrayOpenChatThreadAction").dispatch(
        {
          data: {
            callStatus: null,
            chatType: o("AdsOsmipChatTypeUtils").OSMIPChatType
              .HUMAN_AGENT_MESSENGER,
            isNewThread: !0,
            isOsmipEntrypoint: !1,
            threadGenerationID: e,
            threadID: "",
          },
        },
        { line: "177", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function f(e, t) {
      r("AdsHelpTrayOpenChatThreadAction").dispatch(
        {
          data: {
            callStatus: null,
            chatType: o("AdsOsmipChatTypeUtils").OSMIPChatType
              .HUMAN_AGENT_MESSENGER,
            isNewThread: !0,
            isOsmipEntrypoint: !1,
            isThreadUpdate: !0,
            threadGenerationID: t,
            threadID: e,
          },
        },
        { line: "196", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function g(e, t) {
      r("AdsHelpTrayOpenCaseDetailsAction").dispatch(
        { data: { callerID: t, caseID: e } },
        { line: "213", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function h(t, n, o, a, l, s, u, c, d) {
      (n === void 0 && (n = null),
        o === void 0 && (o = null),
        a === void 0 && (a = !0),
        l === void 0 && (l = !1),
        s === void 0 && (s = null),
        u === void 0 && (u = null),
        c === void 0 && (c = !1),
        d === void 0 && (d = !1),
        (e || (e = r("QuickPerformanceLogger"))).markerStart(
          r("qpl")._(593313520, "7738"),
        ),
        e.markerStart(r("qpl")._(228197768, "3323")),
        r("AdsHelpTrayOpenContactFormAction").dispatch(
          {
            assetID: n != null ? n : void 0,
            isReadOnly: c,
            issueDescription: u != null ? u : void 0,
            lbdCaller: s != null ? s : void 0,
            lbdIssueID: o != null ? o : void 0,
            shouldPreSelectAsset: l,
            shouldSkipGranularAssetSelection: d,
            showGuidanceCard: a,
            source: t,
          },
          { line: "235", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    function y(t) {
      switch (t.contentType) {
        case "ARTICLE":
          u(r("nullthrows")(t.id));
          break;
        case "SUPPORT_FORM":
          ((e || (e = r("QuickPerformanceLogger"))).markerStart(
            r("qpl")._(593313520, "7738"),
          ),
            (e || (e = r("QuickPerformanceLogger"))).markerStart(
              r("qpl")._(228197768, "3323"),
            ),
            r("AdsHelpTrayPushToNavigationStackAction").dispatch(t, {
              line: "260",
              module: "AdsHelpTrayUIActions.js",
              moduleID: i.id,
            }));
          break;
        default:
          r("AdsHelpTrayPushToNavigationStackAction").dispatch(t, {
            line: "263",
            module: "AdsHelpTrayUIActions.js",
            moduleID: i.id,
          });
          break;
      }
    }
    function C(e, t, n, o, a, l, s, u, c, d, m, p, _) {
      (n === void 0 && (n = !1),
        r("AdsHelpTrayOpenMarketingProScheduleCallFlowAction").dispatch(
          {
            data: {
              callBookingSelection: m,
              entryPoint: t,
              experimentData: s,
              experimentGroup: c,
              experimentID: u,
              firstClickRequest: _,
              firstClickResponse: p,
              isLiveCallFlow: l,
              isOsmipEntrypoint: n,
              leadSource: e,
              srtJobID: a,
              surface: o,
              treatmentID: d,
            },
          },
          { line: "290", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    function b(e, t, n, o) {
      (n === void 0 && (n = !1),
        r("AdsHelpTrayOpenMarketingProScheduleCallFlowAction").dispatch(
          {
            data: {
              entryPoint: t,
              isOsmipEntrypoint: n,
              isRescheduleCall: !0,
              leadSource: e,
              surface: o,
            },
          },
          { line: "315", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    function v(e, t, n, o, a, l, s) {
      r("AdsHelpTrayOpenMetaProRequestChatFlowAction").dispatch(
        {
          data: {
            advertiserContext: e,
            isOsmipEntrypoint: o,
            program: t,
            sbgProgramName: n,
            sourceTracking: l,
            subLeadSource: s,
            whatsappConsentData: a,
          },
        },
        { line: "335", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function S(e, t, n) {
      r("AdsHelpTrayOpenMetaProRequestChatConfirmationFlowAction").dispatch(
        { data: { redirectURI: e, sbgProgramName: t, sourceTracking: n } },
        { line: "353", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function R(e, t, n) {
      r("AdsHelpTrayOpenMetaProRequestChatErrorFlowAction").dispatch(
        {
          data: {
            isInvalidPhoneNumberError: e,
            sbgProgramName: t,
            sourceTracking: n,
          },
        },
        { line: "363", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
      );
    }
    function L(e) {
      r("AdsHelpTrayOpenChatInboxAction").dispatch(e != null ? e : {}, {
        line: "379",
        module: "AdsHelpTrayUIActions.js",
        moduleID: i.id,
      });
    }
    function E(e) {
      r("AdsHelpTrayOpenXfacAlrChatAction").dispatch(e, {
        line: "385",
        module: "AdsHelpTrayUIActions.js",
        moduleID: i.id,
      });
    }
    function k(e, t, n) {
      var o = r("AdsHelpTrayGuidedFixViolationTypeEnum.facebook").cast(t);
      (o || s(0, 79787, t),
        r("AdsHelpTrayOpenGuidedFixPolicyDetailAction").dispatch(
          {
            data: {
              adGroupID: e,
              showRestrictionInfo: !0,
              supportContactFormData: n,
              violationType: o,
            },
          },
          { line: "400", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    function I(e) {
      var t = r("AdsHelpTrayGuidedFixViolationTypeEnum.facebook").cast(e);
      (t || s(0, 79787, e),
        r("AdsHelpTrayOpenGuidedFixRestrictionInfoAction").dispatch(
          { data: { violationType: t } },
          { line: "418", module: "AdsHelpTrayUIActions.js", moduleID: i.id },
        ));
    }
    ((l.pushCMSIDToHistory = u),
      (l.attachPushCMSIDOnClick = c),
      (l.openChatThread = d),
      (l.openNewALRChatThread = m),
      (l.updateNewALRChatThread = p),
      (l.openNewLBDSupportChatThread = _),
      (l.updateNewLBDSupportChatThread = f),
      (l.openCaseDetails = g),
      (l.openContactSupportForm = h),
      (l.pushToNavigationStack = y),
      (l.openMarketingProEmbeddedCallFlow = C),
      (l.openMarketingProRescheduleCallFlow = b),
      (l.openMetaProRequestChatFlow = v),
      (l.openMetaProRequestChatConfirmationFlow = S),
      (l.openMetaProRequestChatErrorFlow = R),
      (l.openChatInbox = L),
      (l.openXfacAlr = E),
      (l.openPolicyDetail = k),
      (l.openRestrictionInfo = I));
  },
  98,
);
