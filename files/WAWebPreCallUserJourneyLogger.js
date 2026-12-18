__d(
  "WAWebPreCallUserJourneyLogger",
  [
    "WARandomHex",
    "WAWebCallRandomIdStore",
    "WAWebCallUserJourneyAppSessionId",
    "WAWebCallUserJourneyGating",
    "WAWebGuestCallingDiscoverabilityGating",
    "WAWebPreCallUserJourneyCallsTabWamEvent",
    "WAWebPreCallUserJourneyChatThreadWamEvent",
    "WAWebUserJourneyEventMs",
    "WAWebWamEnumCallSizeType",
    "WAWebWamEnumPreCallActionType",
    "WAWebWamEnumSubSurface",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      if (!o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled())
        return {};
      var e = o("WAWebUserJourneyEventMs").userJourneyEventMs();
      return e == null ? {} : { userJourneyEventMs: e };
    }
    function s(e) {
      return o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled()
        ? { isVideoCall: e }
        : {};
    }
    function u(e) {
      if (!o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled())
        return {};
      var t = o("WAWebCallRandomIdStore").getOrCreateCallRandomId(e);
      return t == null ? {} : { callRandomId: t };
    }
    function c(e, t) {
      return {
        callSizeType: e.isUser()
          ? o("WAWebWamEnumCallSizeType").CALL_SIZE_TYPE.ONE_TO_ONE
          : o("WAWebWamEnumCallSizeType").CALL_SIZE_TYPE.LGC,
        itemPosition: t,
      };
    }
    var d = null,
      m = null;
    function p() {
      return !o(
        "WAWebCallUserJourneyGating",
      ).isCallUserJourneyLoggingEnabled() || d == null
        ? {}
        : { surfaceSessionId: d };
    }
    function _() {
      var e = m;
      if (
        !o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() ||
        e == null
      )
        return {};
      var t = { surfaceSessionId: e.surfaceSessionId };
      return (
        e.groupSize != null && (t.groupSize = e.groupSize),
        e.isCommunityGroup != null && (t.isCommunityGroup = e.isCommunityGroup),
        t
      );
    }
    function f(e) {
      var t = {};
      return (
        (e == null ? void 0 : e.callSizeType) != null &&
          (t.callSizeType = e.callSizeType),
        (e == null ? void 0 : e.itemPosition) != null &&
          (t.itemPosition = e.itemPosition),
        t
      );
    }
    function g(e) {
      return e == null ? {} : { subSurface: e };
    }
    function h() {
      return o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled();
    }
    var y = (function () {
      function t() {
        this.$1 = o("WARandomHex").randomHex(16);
      }
      ((t.startCallsTabSession = function () {
        d = o("WARandomHex").randomHex(16);
      }),
        (t.endCallsTabSession = function () {
          d = null;
        }),
        (t.startChatThreadSession = function (t) {
          m = {
            surfaceSessionId: o("WARandomHex").randomHex(16),
            groupSize: t.groupSize,
            isCommunityGroup: t.isCommunityGroup,
          };
        }),
        (t.endChatThreadSession = function () {
          m = null;
        }));
      var n = t.prototype;
      return (
        (n.clickCreateVideoCallLink = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_CREATE_VIDEO_CALL_LINK,
            subSurface: t,
          });
        }),
        (n.clickVideoCallLinkShare = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_VIDEO_CALL_LINK_SHARE,
            subSurface: t,
          });
        }),
        (n.clickVoiceCallLinkShare = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_VOICE_CALL_LINK_SHARE,
            subSurface: t,
          });
        }),
        (n.dismiss = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.DISMISS,
            subSurface: t,
          });
        }),
        (n.clickCreateEvent = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_CREATE_EVENT,
            subSurface: t,
          });
        }),
        (n.clickEventMore = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_EVENT_MORE,
            subSurface: t,
          });
        }),
        (n.clickEventMoreDetail = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_EVENT_MORE_DETAIL,
            subSurface: t,
          });
        }),
        (n.clickEventDetail = function (t) {
          this.commitEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_EVENT_DETAIL,
            subSurface: t,
          });
        }),
        (n.openCallsTab = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .OPEN_CALLS_TAB,
            { subSurface: t },
          );
        }),
        (n.clickCallInfo = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_INFO,
            babelHelpers.extends({ subSurface: t }, f(n)),
          );
        }),
        (n.longPress = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE.LONG_PRESS,
            babelHelpers.extends({ subSurface: t }, f(n)),
          );
        }),
        (n.deleteCallLog = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DELETE_CALL_LOG,
            babelHelpers.extends({ subSurface: t }, f(n)),
          );
        }),
        (n.clearCallLog = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DELETE_CALL_LOG,
            {
              subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE
                .CALL_LOG_CLEAR_ALL,
              selectedItemCount: t,
            },
          );
        }),
        (n.deleteSelectedCallLogs = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DELETE_CALL_LOG,
            {
              subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE
                .CALL_LOG_MULTI_SELECT_TOOLBAR,
              selectedItemCount: t,
            },
          );
        }),
        (n.sendMessage = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .SEND_MESSAGE,
            babelHelpers.extends({ subSurface: t }, f(n)),
          );
        }),
        (n.selectParticipantFromCallsTab = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .SELECT_PARTICIPANT,
            babelHelpers.extends({ subSurface: t }, f(n)),
          );
        }),
        (n.clickAudioCallFromCallsTab = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_AUDIO_CALL,
            babelHelpers.extends({}, g(t), f(n)),
          );
        }),
        (n.clickVideoCallFromCallsTab = function (t, n) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_VIDEO_CALL,
            babelHelpers.extends({}, g(t), f(n)),
          );
        }),
        (n.clickPlusButton = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_PLUS_BUTTON,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.enterCallLogMultiSelect = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CALL_LOG_MULTI_SELECT_ENTER,
            { subSurface: t },
          );
        }),
        (n.exitCallLogMultiSelect = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE.DISMISS,
            {
              subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE
                .CALL_LOG_MULTI_SELECT_TOOLBAR,
            },
          );
        }),
        (n.clickRejoinFromCallsTab = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_REJOIN,
            {},
          );
        }),
        (n.clickCallTransferJoinFromCallsTab = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_TRANSFER_JOIN,
            babelHelpers.extends(
              {
                subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE
                  .CALL_LOG_ONGOING_ROW,
              },
              u(t),
            ),
          );
        }),
        (n.clickDialPadButton = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_DIAL_PAD_BUTTON,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.dialerInputStarted = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DIALER_INPUT_STARTED,
            { subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE.DIALER },
          );
        }),
        (n.dialerInputPasted = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DIALER_INPUT_PASTED,
            { subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE.DIALER },
          );
        }),
        (n.dialerInputCursorEngaged = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DIALER_INPUT_CURSOR_ENGAGED,
            { subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE.DIALER },
          );
        }),
        (n.dialerInputCopied = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DIALER_INPUT_COPIED,
            { subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE.DIALER },
          );
        }),
        (n.dialerInputCut = function () {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .DIALER_INPUT_CUT,
            { subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE.DIALER },
          );
        }),
        (n.tapFavoritesAdd = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .TAP_FAVORITES_ADD,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.tapFavoritesSeeAll = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .TAP_FAVORITES_SEE_ALL,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.clickCallLink = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_LINK,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.clickCreateAudioCallLink = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CREATE_AUDIO_CALL_LINK,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.clickAudioCallLinkShare = function (t) {
          this.$2(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_AUDIO_CALL_LINK_SHARE,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.presentCallsTabAwarenessPromo = function () {
          this.$3(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CALLING_AWARENESS_BANNER_PRESENTED,
            o("WAWebWamEnumSubSurface").SUB_SURFACE.BANNER,
          );
        }),
        (n.clickCreateCallLinkFromCallsTabAwarenessPromo = function () {
          this.$3(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CREATE_VIDEO_CALL_LINK,
            o("WAWebWamEnumSubSurface").SUB_SURFACE.BANNER,
          );
        }),
        (n.dismissCallsTabAwarenessPromo = function () {
          this.$3(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CALLING_AWARENESS_BANNER_DISMISSED_USER_TAP,
            o("WAWebWamEnumSubSurface").SUB_SURFACE.BANNER,
          );
        }),
        (n.clickNewCallLinkFromNewCallDrawer = function () {
          this.$3(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CREATE_VIDEO_CALL_LINK,
            o("WAWebWamEnumSubSurface").SUB_SURFACE.ADD_PARTICIPANT_PICKER,
          );
        }),
        (n.$2 = function (t, n) {
          h() &&
            this.commitEvent(
              babelHelpers.extends({}, n, { preCallActionType: t }),
            );
        }),
        (n.$3 = function (t, n) {
          !o(
            "WAWebGuestCallingDiscoverabilityGating",
          ).isGuestCallingDiscoverabilityLoggingEnabled() ||
            !o(
              "WAWebCallUserJourneyGating",
            ).isCallUserJourneyLoggingEnabled() ||
            this.commitEvent({ preCallActionType: t, subSurface: n });
        }),
        (n.commitEvent = function (r) {
          new (o(
            "WAWebPreCallUserJourneyCallsTabWamEvent",
          ).PreCallUserJourneyCallsTabWamEvent)(
            babelHelpers.extends(
              {
                appSessionId: o(
                  "WAWebCallUserJourneyAppSessionId",
                ).callUserJourneyAppSessionId(t.appSessionId),
                userJourneyFunnelId: this.$1,
              },
              e(),
              p(),
              r,
            ),
          ).commit();
        }),
        (n.clickCallDropdown = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_CALL_DROPDOWN,
            subSurface: t,
          });
        }),
        (n.clickAddContact = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_ADD_CONTACT,
            subSurface: t,
          });
        }),
        (n.selectParticipant = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.SELECT_PARTICIPANT,
            subSurface: t,
          });
        }),
        (n.deselectParticipant = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.DESELECT_PARTICIPANT,
            subSurface: t,
          });
        }),
        (n.clickAudioCall = function (t, n) {
          this.commitChatThreadEvent(
            babelHelpers.extends(
              {
                preCallActionType: o("WAWebWamEnumPreCallActionType")
                  .PRE_CALL_ACTION_TYPE.CLICK_AUDIO_CALL,
                subSurface: t,
              },
              s(!1),
              u(n),
            ),
          );
        }),
        (n.clickVideoCall = function (t, n) {
          this.commitChatThreadEvent(
            babelHelpers.extends(
              {
                preCallActionType: o("WAWebWamEnumPreCallActionType")
                  .PRE_CALL_ACTION_TYPE.CLICK_VIDEO_CALL,
                subSurface: t,
              },
              s(!0),
              u(n),
            ),
          );
        }),
        (n.clickCreateEventChatThread = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_CREATE_EVENT,
            subSurface: t,
          });
        }),
        (n.clickCreateVideoCallLinkChatThread = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.CLICK_CREATE_VIDEO_CALL_LINK,
            subSurface: t,
          });
        }),
        (n.dismissChatThread = function (t) {
          this.commitChatThreadEvent({
            preCallActionType: o("WAWebWamEnumPreCallActionType")
              .PRE_CALL_ACTION_TYPE.DISMISS,
            subSurface: t,
          });
        }),
        (n.openAttachmentTray = function (t) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .OPEN_ATTACHMENT_TRAY,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.clickICCE = function (t) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE.CLICK_ICCE,
            { subSurface: t },
          );
        }),
        (n.clickCallConfirmButton = function (t, n, r) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_CONFIRM_BUTTON,
            babelHelpers.extends({ subSurface: t }, s(n), u(r)),
          );
        }),
        (n.clickRejoin = function (t) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_REJOIN,
            { subSurface: t },
          );
        }),
        (n.clickCallTransferJoin = function (t, n) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_TRANSFER_JOIN,
            babelHelpers.extends({ subSurface: t }, u(n)),
          );
        }),
        (n.clickCallTransferJoinOutsideChat = function (t, n) {
          this.$5(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_TRANSFER_JOIN,
            babelHelpers.extends({ subSurface: t }, u(n)),
          );
        }),
        (n.dismissCallTransferLobby = function (t) {
          this.$5(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE.DISMISS,
            babelHelpers.extends(
              {
                subSurface: o("WAWebWamEnumSubSurface").SUB_SURFACE
                  .CALL_TRANSFER_LOBBY,
              },
              u(t),
            ),
          );
        }),
        (n.clickCallLinkFromChat = function (t) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_CALL_LINK,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.clickVideoCallLinkShareFromChat = function (t) {
          this.$4(
            o("WAWebWamEnumPreCallActionType").PRE_CALL_ACTION_TYPE
              .CLICK_VIDEO_CALL_LINK_SHARE,
            babelHelpers.extends({}, g(t)),
          );
        }),
        (n.$4 = function (t, n) {
          h() &&
            this.commitChatThreadEvent(
              babelHelpers.extends({}, n, { preCallActionType: t }),
            );
        }),
        (n.$5 = function (r, a) {
          h() &&
            new (o(
              "WAWebPreCallUserJourneyChatThreadWamEvent",
            ).PreCallUserJourneyChatThreadWamEvent)(
              babelHelpers.extends(
                {
                  appSessionId: o(
                    "WAWebCallUserJourneyAppSessionId",
                  ).callUserJourneyAppSessionId(t.appSessionId),
                  userJourneyFunnelId: this.$1,
                },
                e(),
                a,
                { preCallActionType: r },
              ),
            ).commit();
        }),
        (n.commitChatThreadEvent = function (r) {
          new (o(
            "WAWebPreCallUserJourneyChatThreadWamEvent",
          ).PreCallUserJourneyChatThreadWamEvent)(
            babelHelpers.extends(
              {
                appSessionId: o(
                  "WAWebCallUserJourneyAppSessionId",
                ).callUserJourneyAppSessionId(t.appSessionId),
                userJourneyFunnelId: this.$1,
              },
              e(),
              _(),
              r,
            ),
          ).commit();
        }),
        t
      );
    })();
    ((y.appSessionId = o("WARandomHex").randomHex(16)),
      (l.getFavoriteRowContext = c),
      (l.PreCallUserJourneyLogger = y));
  },
  98,
);
