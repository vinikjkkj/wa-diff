__d(
  "WAWebForwardActionUserJourneyLogger",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebForwardActionUserJourneyActionUtils",
    "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
    "WAWebForwardActionUserJourneyWamEvent",
    "WAWebForwardJourneyChannelContext",
    "WAWebGetSharedSessionId",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebShareContentUserJourneyLogger",
    "WAWebUnifiedSession",
    "WAWebWamEnumForwardActionUserJourneyAction",
    "WAWebWamEnumShareContentUserJourneyEntryPoint",
    "WAWebWamEnumTsSurface",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (function () {
        function t(e) {
          (e === void 0 &&
            (e = o("WAWebGetSharedSessionId").getSharedSessionId()),
            (this.loggingEnabled = !1),
            (this.$1 = !1),
            (this.loggingEnabled = o("WAWebABProps").getABPropConfigValue(
              "forwarded_message_user_journey_logging_enabled",
            )),
            (this.$4 = e));
        }
        var n = t.prototype;
        return (
          (n.contextMenuShownWithForward = function (t, n) {
            this.$12({
              chatId: t,
              message: n,
              uiSurface: o(
                "WAWebForwardActionUserJourneyActionUtils",
              ).getUiSurface(t),
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION
                .CONTEXT_MENU_SHOWN_WITH_FORWARD,
            });
          }),
          (n.contextMenuShownWithoutForward = function (t, n) {
            this.$12({
              chatId: t,
              message: n,
              uiSurface: o(
                "WAWebForwardActionUserJourneyActionUtils",
              ).getUiSurface(t),
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION
                .CONTEXT_MENU_SHOWN_WITHOUT_FORWARD,
            });
          }),
          (n.forwardTappedInContextMenu = function () {
            this.$12({
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION
                .FORWARD_TAPPED_IN_CONTEXT_MENU,
            });
          }),
          (n.fastForwardButtonTapped = function (t, n, r) {
            (r === void 0 && (r = !1), this.$13(t, n, r, !1));
          }),
          (n.channelPostFastForwardTapped = function (t, n) {
            this.$13(t.id.remote, t, n, !0);
          }),
          (n.$13 = function (t, n, r, a) {
            if (
              o(
                "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
              ).isForwardJourneyEligible(this.loggingEnabled)
            ) {
              var e = o(
                "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
              ).getForwardJourneyNativeSink();
              (a && !e) ||
                ((this.$1 || e) && this.$14(),
                this.$12({
                  nativeSink: e,
                  chatId: t,
                  message: n,
                  selectedMessages: [n],
                  pickerOpened: r,
                  uiSurface: o(
                    "WAWebForwardActionUserJourneyActionUtils",
                  ).getUiSurface(t),
                  action: o("WAWebWamEnumForwardActionUserJourneyAction")
                    .FORWARD_ACTION_USER_JOURNEY_ACTION
                    .FAST_FORWARD_BUTTON_TAPPED,
                }));
            }
          }),
          (n.messageForwardSelect = function (t) {
            this.$12({
              action: t
                ? o("WAWebWamEnumForwardActionUserJourneyAction")
                    .FORWARD_ACTION_USER_JOURNEY_ACTION.MESSAGE_FORWARD_SELECT
                : o("WAWebWamEnumForwardActionUserJourneyAction")
                    .FORWARD_ACTION_USER_JOURNEY_ACTION
                    .MESSAGE_FORWARD_UNSELECT,
            });
          }),
          (n.cancelInForwardToolbar = function () {
            this.$12({
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION.CANCEL_IN_FORWARD_TOOLBAR,
            });
          }),
          (n.contextMenuDismissed = function () {
            this.$12({
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION.CONTEXT_MENU_DISMISSED,
            });
          }),
          (n.forwardButtonTappedInForwardToolbar = function (t, n) {
            (n === void 0 && (n = !1),
              this.$12({
                action: o("WAWebWamEnumForwardActionUserJourneyAction")
                  .FORWARD_ACTION_USER_JOURNEY_ACTION
                  .FORWARD_BUTTON_TAPPED_IN_FORWARD_TOOLBAR,
                selectedMessages: t,
                pickerOpened: n,
              }));
          }),
          (n.selectTappedInContextMenu = function (t) {
            this.$12({
              sourceChatId: t,
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION
                .SELECT_TAPPED_IN_CONTEXT_MENU,
              uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            });
          }),
          (n.selectTappedInMoreMenu = function (t) {
            this.$12({
              sourceChatId: t,
              action: o("WAWebWamEnumForwardActionUserJourneyAction")
                .FORWARD_ACTION_USER_JOURNEY_ACTION.SELECT_TAPPED_IN_MORE_MENU,
              uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
            });
          }),
          (n.$12 = function (n) {
            if (this.loggingEnabled) {
              var t = o(
                "WAWebUnifiedSession",
              ).UnifiedSessionManager.getSessionId();
              if (t == null) {
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[uj] [forward] Unified session ID is null",
                    ])),
                );
                return;
              }
              o("WAWebForwardActionUserJourneyActionUtils").isStartAction(
                n.action,
              ) && this.$15(n);
              var r = this.$5;
              r != null &&
                (this.$16(
                  n.action,
                  t,
                  r,
                  n.pickerOpened === !0 ? n.selectedMessages : null,
                ),
                this.$17(n.action, n.selectedMessages),
                o("WAWebForwardActionUserJourneyActionUtils").isEndAction(
                  n.action,
                ) && this.$14());
            }
          }),
          (n.$15 = function (t) {
            var e,
              n = (e = t.sourceChatId) != null ? e : t.chatId;
            (this.$1 && n != null && !n.equals(this.$3) && this.$14(),
              this.$5 == null && this.$18(t));
          }),
          (n.$18 = function (t) {
            var e;
            ((this.$1 =
              t.nativeSink === void 0
                ? o(
                    "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
                  ).getForwardJourneyNativeSink()
                : t.nativeSink),
              (this.$5 = r("WAWebPonyfillsCryptoRandomUUID")()),
              (this.$3 = this.$1
                ? (e = t.sourceChatId) != null
                  ? e
                  : t.chatId
                : null),
              (this.$2 = o(
                "WAWebForwardJourneyChannelContext",
              ).getForwardJourneyChannelContext(this.$3, t.message)),
              (this.$8 = r("WAWebPonyfillsCryptoRandomUUID")()),
              t.chatId != null &&
                (this.$6 = o(
                  "WAWebForwardActionUserJourneyActionUtils",
                ).getChatType(t.chatId)),
              (this.$7 = t.uiSurface));
            var n = t.message;
            n != null &&
              n.id != null &&
              ((this.$9 = n.id.fromMe),
              (this.$10 = o("WAWebWamMsgUtils").getWamMediaType(n)),
              (this.$11 = o("WAWebWamMsgUtils").getWamMessageType(n)));
          }),
          (n.$16 = function (t, n, r, a) {
            if (this.$1) {
              o(
                "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
              ).logForwardActionUserJourneyFalcoEvent(
                Object.freeze({
                  appSessionId: this.$4,
                  unifiedSessionId: n,
                  funnelId: r,
                  sharedFunnelId: this.$8,
                  action: t,
                  uiSurface: this.$7,
                  chatType: this.$6,
                  messageIsFromMe: this.$9,
                  messageMediaType: this.$10,
                  messageType: this.$11,
                  channelContext: this.$2,
                  selectedPostIds: o(
                    "WAWebForwardJourneyChannelContext",
                  ).getForwardJourneySelectedPostIds(this.$2, a),
                }),
              );
              return;
            }
            var e = new (o(
              "WAWebForwardActionUserJourneyWamEvent",
            ).ForwardActionUserJourneyWamEvent)();
            ((e.appSessionId = this.$4),
              (e.unifiedSessionId = n),
              (e.userJourneyFunnelId = r),
              this.$7 != null && (e.uiSurface = this.$7),
              this.$6 != null && (e.userJourneyChatType = this.$6),
              (e.forwardActionUserJourneyAction = t),
              this.$8 != null && (e.forwardUserJourneyFunnelId = this.$8),
              this.$9 != null && (e.messageIsFromMe = this.$9),
              this.$10 != null && (e.messageMediaType = this.$10),
              this.$11 != null && (e.messageType = this.$11),
              e.commit());
          }),
          (n.$14 = function () {
            ((this.$1 = !1),
              (this.$2 = null),
              (this.$3 = null),
              (this.$5 = null),
              (this.$6 = null),
              (this.$7 = null),
              (this.$8 = null),
              (this.$9 = null),
              (this.$10 = null),
              (this.$11 = null));
          }),
          (n.$17 = function (t, n) {
            var e =
                t ===
                o("WAWebWamEnumForwardActionUserJourneyAction")
                  .FORWARD_ACTION_USER_JOURNEY_ACTION
                  .FAST_FORWARD_BUTTON_TAPPED,
              r =
                t ===
                o("WAWebWamEnumForwardActionUserJourneyAction")
                  .FORWARD_ACTION_USER_JOURNEY_ACTION
                  .FORWARD_BUTTON_TAPPED_IN_FORWARD_TOOLBAR;
            if (!(n == null || n.length === 0) && (e || r)) {
              this.$8 == null &&
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[uj] [forward] Shared forward user journey funnel ID is null",
                    ])),
                );
              var a;
              (r
                ? (a = o("WAWebWamEnumShareContentUserJourneyEntryPoint")
                    .SHARE_CONTENT_USER_JOURNEY_ENTRY_POINT.TOOLBAR)
                : (a = o("WAWebWamEnumShareContentUserJourneyEntryPoint")
                    .SHARE_CONTENT_USER_JOURNEY_ENTRY_POINT.FASTFORWARD),
                o(
                  "WAWebShareContentUserJourneyLogger",
                ).ShareContentUserJourneyLogger.funnelStart({
                  entryPoint: a,
                  forwardUserJourneyFunnelId: this.$8,
                  selectedMessages: n,
                  uiSurface: this.$7,
                }));
            }
          }),
          t
        );
      })(),
      c = new u();
    ((l.WAWebForwardActionUserJourneyLogger = u),
      (l.ForwardActionUserJourneyLogger = c));
  },
  98,
);
