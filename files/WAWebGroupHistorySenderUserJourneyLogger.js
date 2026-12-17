__d(
  "WAWebGroupHistorySenderUserJourneyLogger",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebGroupHistoryAgentBundleFilter",
    "WAWebGroupHistoryDeflatedBytesBucket",
    "WAWebGroupHistorySenderUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumBundleRecipientType",
    "WAWebWamEnumGroupHistoryIneligibilityReason",
    "WAWebWamEnumGroupHistorySenderActionType",
    "WAWebWamEnumGroupHistorySystemMessageType",
    "WAWebWamEnumGroupHistoryToggleMode",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = {
        add: (u = o("WAWebWamEnumGroupHistorySystemMessageType"))
          .GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.MANUALLY_ADD,
        auto_add: u.GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.INVITE_AUTO_ADD,
        invite: u.GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.INVITE_ACCEPT,
        invite_auto_add: u.GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.INVITE_AUTO_ADD,
        linked_group_join: u.GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.COMMUNITY,
        v4_add_invite_join: u.GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.INVITE_LINK,
      };
    function d(e) {
      var t;
      return e == null
        ? o("WAWebWamEnumGroupHistorySystemMessageType")
            .GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.UNKNOWN
        : (t = c[e]) != null
          ? t
          : o("WAWebWamEnumGroupHistorySystemMessageType")
              .GROUP_HISTORY_SYSTEM_MESSAGE_TYPE.UNKNOWN;
    }
    function m(e) {
      return o("WAWebGroupHistoryAgentBundleFilter").isAgentHistoryBundle(e)
        ? o("WAWebWamEnumBundleRecipientType").BUNDLE_RECIPIENT_TYPE.MUSE_AGENT
        : o("WAWebWamEnumBundleRecipientType").BUNDLE_RECIPIENT_TYPE.PEOPLE;
    }
    function p(e) {
      return e == null
        ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
            .GROUP_HISTORY_INELIGIBILITY_REASON.UNKNOWN
        : e === "group_type_ineligible"
          ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
              .GROUP_HISTORY_INELIGIBILITY_REASON.GROUP_TYPE_NOT_ELIGIBLE
          : e === "sender_not_allowed"
            ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
                .GROUP_HISTORY_INELIGIBILITY_REASON.SENDER_NOT_ELIGIBLE
            : e === "bot" || e === "agent_in_announcement_group"
              ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
                  .GROUP_HISTORY_INELIGIBILITY_REASON.RECEIVER_NOT_ELIGIBLE
              : e === "no_join_time"
                ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
                    .GROUP_HISTORY_INELIGIBILITY_REASON.NOT_IN_GROUP
                : e === "already_received" || e === "window_expired"
                  ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
                      .GROUP_HISTORY_INELIGIBILITY_REASON
                      .NOT_NEW_OR_ALREADY_SENT
                  : e === "no_available_messages"
                    ? o("WAWebWamEnumGroupHistoryIneligibilityReason")
                        .GROUP_HISTORY_INELIGIBILITY_REASON
                        .NO_SHAREABLE_MESSAGES
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    var _ = (function () {
      function t() {}
      var n = t.prototype;
      return (
        (n.$1 = function (n) {
          try {
            f(n);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-history][M2] sender user journey row ",
                    " failed",
                  ])),
                String(n.groupHistorySenderActionType),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-history-sender-journey-log-failed");
          }
        }),
        (n.$2 = function (t, n) {
          var e = n.groupHistorySystemMessageType,
            r = n.recipientCount,
            o = n.uiSurface;
          this.$1({
            groupHistorySenderActionType: t,
            groupHistorySystemMessageType: e,
            recipientCount: r,
            uiSurface: o,
          });
        }),
        (n.sendMessageHistorySystemMessageClicked = function (t) {
          this.$2(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .SEND_MESSAGE_HISTORY_SYSTEM_MESSAGE_CLICKED,
            t,
          );
        }),
        (n.viewOptionsSystemMessageClicked = function (t) {
          this.$2(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .VIEW_OPTIONS_SYSTEM_MESSAGE_CLICKED,
            t,
          );
        }),
        (n.sendMessageHistoryCtaSystemMessageDisplayed = function (t) {
          var e = t.groupHistorySystemMessageType,
            n = t.recipientCount,
            r = t.uiSurface;
          this.$1({
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .SEND_MESSAGE_HISTORY_CTA_SYSTEM_MESSAGE_DISPLAY,
            groupHistorySystemMessageType: e,
            recipientCount: n,
            uiSurface: r,
          });
        }),
        (n.ctaSystemMessageNotDisplayed = function (t) {
          var e = t.groupHistorySystemMessageType,
            n = t.ineligibleReason,
            r = t.uiSurface;
          this.$1({
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .SEND_MESSAGE_HISTORY_CTA_SYSTEM_MESSAGE_NOT_DISPLAYED,
            groupHistorySystemMessageType: e,
            ineligibleReason: n,
            uiSurface: r,
          });
        }),
        (n.dropdownMenuItemDisplayed = function (t) {
          var e = t.recipientCount,
            n = t.uiSurface;
          this.$1({
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_DROPDOWN_MENU_ITEM_DISPLAYED,
            recipientCount: e,
            uiSurface: n,
          });
        }),
        (n.dropdownMenuItemClicked = function (t) {
          var e = t.recipientCount,
            n = t.uiSurface;
          this.$1({
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_DROPDOWN_MENU_ITEM_CLICKED,
            recipientCount: e,
            uiSurface: n,
          });
        }),
        (n.$3 = function (t, n) {
          var e = n.bundleSendSource,
            r = n.recipientCount,
            o = n.uiSurface;
          this.$1({
            bundleSendSource: e,
            groupHistorySenderActionType: t,
            recipientCount: r,
            uiSurface: o,
          });
        }),
        (n.bottomsheetDisplayed = function (t) {
          this.$3(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BOTTOMSHEET_DISPLAYED,
            t,
          );
        }),
        (n.bottomsheetConfirmButtonClicked = function (t) {
          this.$3(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BOTTOMSHEET_CONFIRM_BUTTON_CLICKED,
            t,
          );
        }),
        (n.bottomsheetCancelButtonClicked = function (t) {
          this.$3(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BOTTOMSHEET_CANCEL_BUTTON_CLICKED,
            t,
          );
        }),
        (n.bottomsheetDismissed = function (t) {
          this.$3(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BOTTOMSHEET_DISMISSED,
            t,
          );
        }),
        (n.bundleMessageSent = function (t, n) {
          var e = t.bundleRecipientType,
            r = t.bundleSendSource,
            a = t.groupAddMemberEntryPoint,
            i = t.groupHistorySystemMessageType,
            l = t.recipientCount,
            s = t.uiSurface,
            u = n.buildDurationMs,
            c = n.deflatedBytes,
            d = n.oowPinsCount,
            m = n.packedCount,
            p = n.uncountedCount;
          this.$1({
            bundleRecipientType: e != null ? e : void 0,
            bundleSendSource: r,
            groupAddMemberEntryPoint: a != null ? a : void 0,
            groupHistoryBundleBuildDurationMs: u,
            groupHistoryBundleDeflatedBytes: o(
              "WAWebGroupHistoryDeflatedBytesBucket",
            ).bucketGroupHistoryDeflatedBytes(c),
            groupHistoryMessagesCount: m,
            groupHistoryOutWindowPinsCount: d,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BUNDLE_MESSAGE_SENT,
            groupHistorySystemMessageType: i != null ? i : void 0,
            groupHistoryUncountedMessagesCount: p,
            recipientCount: l,
            uiSurface: s,
          });
        }),
        (n.noticeMessageSent = function (t) {
          var e = t.bundleSendSource,
            n = t.groupAddMemberEntryPoint,
            r = t.groupHistorySystemMessageType,
            a = t.recipientCount,
            i = t.uiSurface;
          this.$1({
            bundleSendSource: e,
            groupAddMemberEntryPoint: n != null ? n : void 0,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_NOTICE_MESSAGE_SENT,
            groupHistorySystemMessageType: r != null ? r : void 0,
            recipientCount: a,
            uiSurface: i,
          });
        }),
        (n.$4 = function (t, n, r) {
          var e = n.bundleSendSource,
            o = n.groupAddMemberEntryPoint,
            a = n.groupHistorySystemMessageType,
            i = n.recipientCount,
            l = n.uiSurface;
          this.$1({
            bundleRecipientType: r != null ? r : void 0,
            bundleSendSource: e,
            groupAddMemberEntryPoint: o != null ? o : void 0,
            groupHistorySenderActionType: t,
            groupHistorySystemMessageType: a != null ? a : void 0,
            recipientCount: i,
            uiSurface: l,
          });
        }),
        (n.bundleMessageAcked = function (t) {
          this.$4(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BUNDLE_MESSAGE_ACKED,
            t,
            t.bundleRecipientType,
          );
        }),
        (n.bundleMessageResendAcked = function (t) {
          this.$1({
            bundleRecipientType: m(t),
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_BUNDLE_MESSAGE_ACKED,
            recipientCount: t.length,
          });
        }),
        (n.noticeMessageAcked = function (t) {
          this.$4(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_NOTICE_MESSAGE_ACKED,
            t,
          );
        }),
        (n.sendAcked = function (t, n) {
          var e = n.bundleAcked,
            r = n.noticeAcked;
          e && r && this.noticeMessageAcked(t);
        }),
        (n.$5 = function (t, n) {
          var e = n.ineligibleReason,
            r = n.uiSurface;
          this.$1({
            groupHistorySenderActionType: t,
            ineligibleReason: e,
            uiSurface: r,
          });
        }),
        (n.sendIneligibleAtCtaClick = function (t) {
          this.$5(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SEND_INELIGIBLE_AT_CTA_CLICK,
            t,
          );
        }),
        (n.sendIneligibleAtSendClick = function (t) {
          this.$5(
            o("WAWebWamEnumGroupHistorySenderActionType")
              .GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SEND_INELIGIBLE_AT_SEND_CLICK,
            t,
          );
        }),
        (n.selectableMessagesLoaded = function (t) {
          var e = t.groupHistoryMessagesCount,
            n = t.uiSurface;
          this.$1({
            groupHistoryMessagesCount: e,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SELECTABLE_MESSAGES_LOADED,
            uiSurface: n,
          });
        }),
        (n.countChangeEntryPointClicked = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.groupHistoryMessagesCount,
            r = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistoryMessagesCount: n,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_COUNT_CHANGE_ENTRY_POINT_CLICKED,
            uiSurface: r,
          });
        }),
        (n.countChanged = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.groupHistoryMessagesCount,
            r = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistoryMessagesCount: n,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE.GROUP_HISTORY_COUNT_CHANGED,
            uiSurface: r,
          });
        }),
        (n.footerDisplayed = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.groupHistoryMessagesCount,
            r = t.isGroupHistoryToggledOn,
            a = t.storedTogglePreference,
            i = t.toggleActivation,
            l = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistoryMessagesCount: n,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE.GROUP_HISTORY_FOOTER_DISPLAYED,
            groupHistoryToggleMode: g(a),
            isGroupHistoryToggledOn: r,
            toggleDefaultOn: i.toggleDefaultOn,
            togglePerGroupUsageActivated: i.togglePerGroupUsageActivated,
            toggleUserActivated: i.toggleUserActivated,
            uiSurface: l,
          });
        }),
        (n.groupHistoryToggleOn = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.groupHistoryMessagesCount,
            r = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistoryMessagesCount: n,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE.GROUP_HISTORY_TOGGLE_ON,
            uiSurface: r,
          });
        }),
        (n.groupHistoryToggleOff = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.groupHistoryMessagesCount,
            r = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistoryMessagesCount: n,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE.GROUP_HISTORY_TOGGLE_OFF,
            uiSurface: r,
          });
        }),
        (n.speedBumpDialogDisplayed = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SPEED_BUMP_DIALOG_DISPLAYED,
            uiSurface: n,
          });
        }),
        (n.speedBumpDialogContinued = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SPEED_BUMP_DIALOG_CONTINUED,
            uiSurface: n,
          });
        }),
        (n.speedBumpDialogCanceled = function (t) {
          var e = t.groupAddMemberEntryPoint,
            n = t.uiSurface;
          this.$1({
            groupAddMemberEntryPoint: e != null ? e : void 0,
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_SPEED_BUMP_DIALOG_CANCELED,
            uiSurface: n,
          });
        }),
        (n.groupHistoryToggleModeMdSyncReceived = function (t) {
          var e = t.isToggleOn;
          this.$1({
            groupHistorySenderActionType: o(
              "WAWebWamEnumGroupHistorySenderActionType",
            ).GROUP_HISTORY_SENDER_ACTION_TYPE
              .GROUP_HISTORY_TOGGLE_MODE_MD_SYNC_RECEIVED,
            groupHistoryToggleMode: e
              ? o("WAWebWamEnumGroupHistoryToggleMode")
                  .GROUP_HISTORY_TOGGLE_MODE.ON
              : o("WAWebWamEnumGroupHistoryToggleMode")
                  .GROUP_HISTORY_TOGGLE_MODE.OFF,
          });
        }),
        t
      );
    })();
    function f(e) {
      var t = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      if (t == null) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-history][M2] Unified session ID is null",
            ])),
        );
        return;
      }
      new (o(
        "WAWebGroupHistorySenderUserJourneyWamEvent",
      ).GroupHistorySenderUserJourneyWamEvent)(
        babelHelpers.extends({}, e, {
          userJourneyTs: o("WATimeUtils").unixTimeMs(),
          unifiedSessionId: t,
        }),
      ).commit();
    }
    function g(e) {
      return e === !0
        ? o("WAWebWamEnumGroupHistoryToggleMode").GROUP_HISTORY_TOGGLE_MODE.ON
        : e === !1
          ? o("WAWebWamEnumGroupHistoryToggleMode").GROUP_HISTORY_TOGGLE_MODE
              .OFF
          : o("WAWebWamEnumGroupHistoryToggleMode").GROUP_HISTORY_TOGGLE_MODE
              .DEFAULT;
    }
    var h = new _();
    ((l.getGroupHistorySystemMessageType = d),
      (l.getBundleRecipientType = m),
      (l.mapEligibilityResultToIneligibleReason = p),
      (l.GroupHistorySenderUserJourneyLogger = h));
  },
  98,
);
