__d(
  "WAWebCallUserJourneyLogger",
  [
    "WARandomHex",
    "WAWebCallUserJourneyAppSessionId",
    "WAWebCallUserJourneyGating",
    "WAWebCallUserJourneyWamEvent",
    "WAWebUserJourneyEventMs",
    "WAWebWamEnumCallActionType",
    "WAWebWamEnumSubSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = Object.freeze({
        TAP_DIALER_ENTRY: (e = o("WAWebWamEnumCallActionType")).CALL_ACTION_TYPE
          .TAP_DIALER_ENTRY,
        TAP_DIALER_CALL_BUTTON: e.CALL_ACTION_TYPE.TAP_DIALER_CALL_BUTTON,
        TAP_DIALER_CANCEL: e.CALL_ACTION_TYPE.TAP_DIALER_CANCEL,
        TAP_DIALER_MESSAGE_BUTTON: e.CALL_ACTION_TYPE.TAP_DIALER_MESSAGE_BUTTON,
        TAP_DIALER_ADD_CONTACT: e.CALL_ACTION_TYPE.TAP_DIALER_ADD_CONTACT,
        TAP_FAVORITES_ADD: e.CALL_ACTION_TYPE.TAP_FAVORITES_ADD,
        TAP_FAVORITES_SEE_ALL: e.CALL_ACTION_TYPE.TAP_FAVORITES_SEE_ALL,
        TAP_FAVORITES_EDIT_BUTTON: e.CALL_ACTION_TYPE.TAP_FAVORITES_EDIT_BUTTON,
        TAP_FAVORITES_DONE_BUTTON: e.CALL_ACTION_TYPE.TAP_FAVORITES_DONE_BUTTON,
        TAP_FAVORITES_CANCEL_BUTTON:
          e.CALL_ACTION_TYPE.TAP_FAVORITES_CANCEL_BUTTON,
        TAP_FAVORITES_DELETE_BUTTON:
          e.CALL_ACTION_TYPE.TAP_FAVORITES_DELETE_BUTTON,
        REORDER_FAVORITES: e.CALL_ACTION_TYPE.REORDER_FAVORITES,
      }),
      c = Object.freeze(
        babelHelpers.extends({}, u, {
          TAP_MUTE: e.CALL_ACTION_TYPE.TAP_MUTE,
          TAP_UNMUTE: e.CALL_ACTION_TYPE.TAP_UNMUTE,
          TURN_ON_CAMERA: e.CALL_ACTION_TYPE.TURN_ON_CAMERA,
          TURN_OFF_CAMERA: e.CALL_ACTION_TYPE.TURN_OFF_CAMERA,
          TYPE_CHARACTER: e.CALL_ACTION_TYPE.TYPE_CHARACTER,
          OPEN_AUDIO_DEVICE_OPTIONS:
            e.CALL_ACTION_TYPE.OPEN_AUDIO_DEVICE_OPTIONS,
          OPEN_VIDEO_DEVICE_OPTIONS:
            e.CALL_ACTION_TYPE.OPEN_VIDEO_DEVICE_OPTIONS,
          TAP_ADD_PARTICIPANT: e.CALL_ACTION_TYPE.TAP_ADD_PARTICIPANT,
          OPEN_PARTICIPANT_LIST: e.CALL_ACTION_TYPE.OPEN_PARTICIPANT_LIST,
          OPEN_SEARCH_BAR: e.CALL_ACTION_TYPE.OPEN_SEARCH_BAR,
          CANCEL: e.CALL_ACTION_TYPE.CANCEL,
          CLICK_VIEW_UNKNOWN_PEER_VIDEO:
            e.CALL_ACTION_TYPE.CLICK_VIEW_UNKNOWN_PEER_VIDEO,
          MESSAGE_OTHER_FOCUS_VIEW: e.CALL_ACTION_TYPE.MESSAGE_OTHER_FOCUS_VIEW,
          MUTE_OTHER: e.CALL_ACTION_TYPE.MUTE_OTHER,
          REMOVE_USER: e.CALL_ACTION_TYPE.REMOVE_USER,
          RING_PARTICIPANT: e.CALL_ACTION_TYPE.RING_PARTICIPANT,
          TAP_WAVE_ONE: e.CALL_ACTION_TYPE.TAP_WAVE_ONE,
          PAGINATE: e.CALL_ACTION_TYPE.PAGINATE,
          PIN: e.CALL_ACTION_TYPE.PIN,
          UNPIN: e.CALL_ACTION_TYPE.UNPIN,
          SWITCH_TO_GALLERY_VIEW: e.CALL_ACTION_TYPE.SWITCH_TO_GALLERY_VIEW,
          SWITCH_TO_SPEAKER_VIEW: e.CALL_ACTION_TYPE.SWITCH_TO_SPEAKER_VIEW,
          SCREEN_SHARE_VIDEO_CALL_ACCEPT:
            e.CALL_ACTION_TYPE.SCREEN_SHARE_VIDEO_CALL_ACCEPT,
          SCREEN_SHARE_VIDEO_CALL_DECLINE:
            e.CALL_ACTION_TYPE.SCREEN_SHARE_VIDEO_CALL_DECLINE,
          START_SCREEN_SHARE: e.CALL_ACTION_TYPE.START_SCREEN_SHARE,
          TAP_SCREEN_SHARE: e.CALL_ACTION_TYPE.TAP_SCREEN_SHARE,
          ADJUST_ZOOM_LEVEL: e.CALL_ACTION_TYPE.ADJUST_ZOOM_LEVEL,
          TAP_MORE: e.CALL_ACTION_TYPE.TAP_MORE,
          TAP_REACTION: e.CALL_ACTION_TYPE.TAP_REACTION,
          TAP_RAISE_HAND: e.CALL_ACTION_TYPE.TAP_RAISE_HAND,
          TAP_CONFIRM_ADD_PARTICIPANT:
            e.CALL_ACTION_TYPE.TAP_CONFIRM_ADD_PARTICIPANT,
          TAP_CONFIRM_ADD_PARTICIPANT_FROM_CHAT:
            e.CALL_ACTION_TYPE.TAP_CONFIRM_ADD_PARTICIPANT_FROM_CHAT,
          TAP_DISMISS_BUTTON: e.CALL_ACTION_TYPE.TAP_DISMISS_BUTTON,
          TAP_E2EE: e.CALL_ACTION_TYPE.TAP_E2EE,
          TAP_LOWER_HAND: e.CALL_ACTION_TYPE.TAP_LOWER_HAND,
          END_CALL: e.CALL_ACTION_TYPE.END_CALL,
          OPEN_CHAT: e.CALL_ACTION_TYPE.OPEN_CHAT,
          MESSAGE_BUTTON_CALL_HEADER:
            e.CALL_ACTION_TYPE.MESSAGE_BUTTON_CALL_HEADER,
          TAP_CHAT_HEADER_AUDIO_BUTTON:
            e.CALL_ACTION_TYPE.TAP_CHAT_HEADER_AUDIO_BUTTON,
          TAP_CHAT_HEADER_VIDEO_BUTTON:
            e.CALL_ACTION_TYPE.TAP_CHAT_HEADER_VIDEO_BUTTON,
          CLICK_CALL_LINK_SHARE: e.CALL_ACTION_TYPE.CLICK_CALL_LINK_SHARE,
          MESSAGE_SEND_IN_LINKED_CHAT:
            e.CALL_ACTION_TYPE.MESSAGE_SEND_IN_LINKED_CHAT,
        }),
      ),
      d = Object.freeze({
        OPEN_POPOUT_WINDOW: e.CALL_ACTION_TYPE.OPEN_POPOUT_WINDOW,
        RETURN_TO_MAIN_WINDOW: e.CALL_ACTION_TYPE.RETURN_TO_MAIN_WINDOW,
        SELF_VIEW_ENLARGE: e.CALL_ACTION_TYPE.SELF_VIEW_ENLARGE,
        SELF_VIEW_NORMAL_SIZE: e.CALL_ACTION_TYPE.SELF_VIEW_NORMAL_SIZE,
        MAXIMIZE_CALL: e.CALL_ACTION_TYPE.MAXIMIZE_CALL,
        MINIMIZE_CALL: e.CALL_ACTION_TYPE.MINIMIZE_CALL,
        MINI_PLAYER_RESIZE_WIDER: e.CALL_ACTION_TYPE.MINI_PLAYER_RESIZE_WIDER,
        MINI_PLAYER_RESIZE_NARROWER:
          e.CALL_ACTION_TYPE.MINI_PLAYER_RESIZE_NARROWER,
        MINI_PLAYER_INLINE_CONTROLS_SHOWN:
          e.CALL_ACTION_TYPE.MINI_PLAYER_INLINE_CONTROLS_SHOWN,
      }),
      m = Object.freeze({
        CALL_START_BLOCKED_BY_MIC_PERMISSION:
          e.CALL_ACTION_TYPE.CALL_START_BLOCKED_BY_MIC_PERMISSION,
        CALL_START_BLOCKED_BY_CAMERA_PERMISSION:
          e.CALL_ACTION_TYPE.CALL_START_BLOCKED_BY_CAMERA_PERMISSION,
      }),
      p = new Set([
        d.OPEN_POPOUT_WINDOW,
        d.RETURN_TO_MAIN_WINDOW,
        d.SELF_VIEW_ENLARGE,
        d.SELF_VIEW_NORMAL_SIZE,
        d.MAXIMIZE_CALL,
        d.MINIMIZE_CALL,
        d.MINI_PLAYER_RESIZE_WIDER,
        d.MINI_PLAYER_RESIZE_NARROWER,
        d.MINI_PLAYER_INLINE_CONTROLS_SHOWN,
        m.CALL_START_BLOCKED_BY_MIC_PERMISSION,
        m.CALL_START_BLOCKED_BY_CAMERA_PERMISSION,
      ]),
      _ = new Set([
        (s = o("WAWebWamEnumSubSurface")).SUB_SURFACE.KEYBOARD_SHORTCUT,
        s.SUB_SURFACE.POPOUT_WINDOW,
        s.SUB_SURFACE.DOC_PIP_WINDOW,
        s.SUB_SURFACE.MINI_PLAYER,
      ]),
      f = (function () {
        function e() {
          ((this.$1 = null),
            (this.$2 = !1),
            (this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = null));
        }
        var t = e.prototype;
        return (
          (t.startCall = function (t) {
            ((this.$1 = t),
              (this.$2 = !1),
              (this.$3 = !1),
              (this.$4 = !1),
              (this.$5 = null));
          }),
          (t.setCallConnected = function (t) {
            this.$2 = t;
          }),
          (t.setGroupCall = function (t) {
            this.$3 = this.$3 || t;
          }),
          (t.setVideoCall = function (t) {
            this.$4 = t;
          }),
          (t.setConnectedParticipants = function (t) {
            this.$5 = t;
          }),
          (t.logAction = function (n) {
            var t = this.$1;
            if (!(t == null || !h(n.callActionType))) {
              var r = {
                appSessionId: o(
                  "WAWebCallUserJourneyAppSessionId",
                ).callUserJourneyAppSessionId(e.appSessionId),
                callActionType: n.callActionType,
                callRandomId: t,
                isCallConnected: this.$2,
                uiSurface: n.uiSurface,
              };
              if (
                o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
              ) {
                ((r.isGroupCall = this.$3), (r.isVideoCall = this.$4));
                var a = this.$5;
                a != null && (r.numConnectedParticipants = a);
              }
              var i = y(n.subSurface);
              i != null && (r.subSurface = i);
              var l = o("WAWebUserJourneyEventMs").userJourneyEventMs();
              (l != null && (r.userJourneyEventMs = l),
                new (o("WAWebCallUserJourneyWamEvent").CallUserJourneyWamEvent)(
                  r,
                ).commit());
            }
          }),
          (t.logOutOfCallAction = function (n) {
            if (h(n.callActionType)) {
              var t = this.$1,
                r = {
                  appSessionId: o(
                    "WAWebCallUserJourneyAppSessionId",
                  ).callUserJourneyAppSessionId(e.appSessionId),
                  callActionType: n.callActionType,
                  isCallConnected: t != null && this.$2,
                  uiSurface: n.uiSurface,
                };
              (t != null && (r.callRandomId = t),
                n.subSurface != null && (r.subSurface = n.subSurface));
              var a = o("WAWebUserJourneyEventMs").userJourneyEventMs();
              (a != null && (r.userJourneyEventMs = a),
                new (o("WAWebCallUserJourneyWamEvent").CallUserJourneyWamEvent)(
                  r,
                ).commit());
            }
          }),
          (t.clearCall = function () {
            ((this.$1 = null),
              (this.$2 = !1),
              (this.$3 = !1),
              (this.$4 = !1),
              (this.$5 = null));
          }),
          e
        );
      })();
    f.appSessionId = o("WARandomHex").randomHex(16);
    var g = new f();
    function h(e) {
      return p.has(e)
        ? o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
        : o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled();
    }
    function y(e) {
      return e == null
        ? null
        : !_.has(e) ||
            o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
          ? e
          : null;
    }
    ((l.OUT_OF_CALL_ACTION_TYPE = u),
      (l.PARITY_CALL_ACTION_TYPE = c),
      (l.M2_CALL_ACTION_TYPE = d),
      (l.M2_OUT_OF_CALL_ACTION_TYPE = m),
      (l.WAWebCallUserJourneyLogger = f),
      (l.CallUserJourneyLogger = g));
  },
  98,
);
