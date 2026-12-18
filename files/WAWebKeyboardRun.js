__d(
  "WAWebKeyboardRun",
  [
    "fbt",
    "WALogger",
    "WAWebActions",
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebCallCollection",
    "WAWebCallScreeningJourneyLogger",
    "WAWebCallUserJourneyInCallAction",
    "WAWebCallUserJourneyLogger",
    "WAWebChatCollection",
    "WAWebChatPinBridge",
    "WAWebCmd",
    "WAWebCommandPaletteUtils",
    "WAWebComposeBoxActions",
    "WAWebComposeBoxPanelTypes",
    "WAWebConnModel",
    "WAWebContactProximityPrefetchTrigger",
    "WAWebDrawerManager",
    "WAWebDrawerManagerGlobalContext",
    "WAWebFbtCommon",
    "WAWebInsetPanesGatingUtils",
    "WAWebIsChatSearchAvailable",
    "WAWebKeyboardTabUtils",
    "WAWebLockScreenResolver",
    "WAWebLogoutReasonConstants",
    "WAWebManageLabelFlowLoadable",
    "WAWebMeTabFlowLoadable",
    "WAWebModalManager",
    "WAWebMsgCollection",
    "WAWebMuteGetters",
    "WAWebMuteUtils",
    "WAWebNavBarTypes",
    "WAWebNewChatFlowLoadable",
    "WAWebNewGroupFlowLoadable",
    "WAWebNewsletterCollection",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNoop",
    "WAWebProfilePicThumbCollection",
    "WAWebScreenLockDrawerLoadable",
    "WAWebSendLogsPopupLoadable",
    "WAWebSettingGatingUtils",
    "WAWebSettingsFlowLoadable",
    "WAWebSocketModel",
    "WAWebThemeContext",
    "WAWebTimeSpentLoggingNavigation",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsScreenLock",
    "WAWebUserUtils",
    "WAWebVoipCallStateUtils",
    "WAWebVoipCallsTabPanelManager",
    "WAWebVoipMicrophonePermissionDeniedGuideLoadable.react",
    "WAWebVoipMicrophoneToggle",
    "WAWebVoipPopoutModalManager",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipSignalingEnums",
    "WAWebVoipStackInterface",
    "WAWebVoipVideoStateUtils",
    "WAWebWamEnumInChatSearchUiSurface",
    "WAWebWamEnumMuteEntryPoint",
    "WAWebWamEnumSubSurface",
    "WDSConfirmDialog.react",
    "WDSDialogBridge",
    "cr:13920",
    "cr:1923",
    "getErrorSafe",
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
    function g(e, t) {
      switch (e) {
        case o("WAWebActions").Action.OPEN_NTH_CHAT:
          return r("WAWebNoop");
        case o("WAWebActions").Action.CONTACT_US:
          return M;
        case o("WAWebActions").Action.GO_TO_NEXT_CHAT:
          return P;
        case o("WAWebActions").Action.GO_TO_PREV_CHAT:
          return N;
        case o("WAWebActions").Action.CLOSE_CHAT:
          return S;
        case o("WAWebActions").Action.LOGOUT:
          return R;
        case o("WAWebActions").Action.OPEN_NEW_CHAT:
          return C;
        case o("WAWebActions").Action.OPEN_NEW_GROUP:
          return b;
        case o("WAWebActions").Action.OPEN_PROFILE:
          return v;
        case o("WAWebActions").Action.OPEN_SETTINGS:
          return y;
        case o("WAWebActions").Action.SEARCH:
          return E;
        case o("WAWebActions").Action.SEARCH_IN_CHAT:
          return function () {
            return $(
              (t == null ? void 0 : t.isFromKeyboardShortcut) === !0
                ? o("WAWebWamEnumInChatSearchUiSurface")
                    .IN_CHAT_SEARCH_UI_SURFACE.KEYBOARD_SHORTCUT
                : null,
            );
          };
        case o("WAWebActions").Action.TOGGLE_ARCHIVE:
          return k;
        case o("WAWebActions").Action.TOGGLE_MUTE:
          return I;
        case o("WAWebActions").Action.TOGGLE_PIN:
          return T;
        case o("WAWebActions").Action.TOGGLE_UNREAD:
          return D;
        case o("WAWebActions").Action.TOGGLE_THEME:
          return x;
        case o("WAWebActions").Action.OPEN_EMOJI_PANEL:
          return w;
        case o("WAWebActions").Action.OPEN_GIF_PANEL:
          return z;
        case o("WAWebActions").Action.OPEN_STICKER_PANEL:
          return j;
        case o("WAWebActions").Action.TOGGLE_STICKER_MAKER:
          return Q;
        case o("WAWebActions").Action.TOGGLE_COMMAND_PALETTE:
          return X;
        case o("WAWebActions").Action.LOCK_SCREEN:
          return Y;
        case o("WAWebActions").Action.LABEL_CHAT:
          return J;
        case o("WAWebActions").Action.ZOOM_IN:
          return Z();
        case o("WAWebActions").Action.ZOOM_OUT:
          return ee();
        case o("WAWebActions").Action.ZOOM_RESET:
          return te();
        case o("WAWebActions").Action.TOGGLE_PRIVACY_MODE:
          return r("WAWebNoop");
        case o("WAWebActions").Action.INCREASE_PTT_SPEED:
        case o("WAWebActions").Action.DECREASE_PTT_SPEED:
        case o("WAWebActions").Action.TOGGLE_BOLD:
        case o("WAWebActions").Action.TOGGLE_ITALIC:
        case o("WAWebActions").Action.TOGGLE_STRIKETHROUGH:
        case o("WAWebActions").Action.TOGGLE_CODE:
        case o("WAWebActions").Action.TOGGLE_INLINE_CODE:
        case o("WAWebActions").Action.TOGGLE_NUMBERED_LIST:
        case o("WAWebActions").Action.TOGGLE_BULLETED_LIST:
        case o("WAWebActions").Action.TOGGLE_QUOTE:
          return null;
        case o("WAWebActions").Action.OPEN_CHAT_INFO:
          return A();
        case o("WAWebActions").Action.BLOCK_CHAT:
          return F();
        case o("WAWebActions").Action.REPLY:
          return O();
        case o("WAWebActions").Action.REPLY_PRIVATE:
          return B();
        case o("WAWebActions").Action.FORWARD:
          return W();
        case o("WAWebActions").Action.STAR_MESSAGE:
          return q();
        case o("WAWebActions").Action.OPEN:
          return r("WAWebNoop")();
        case o("WAWebActions").Action.OPEN_ATTACHMENT_DROPDOWN:
          return K();
        case o("WAWebActions").Action.START_PTT_RECORDING:
          return V();
        case o("WAWebActions").Action.PAUSE_PTT_RECORDING:
          return H();
        case o("WAWebActions").Action.SEND_PTT:
          return G();
        case o("WAWebActions").Action.EDIT_LAST_MESSAGE:
          return void 0;
        case o("WAWebActions").Action.TOGGLE_CALL_CAMERA:
          return ne();
        case o("WAWebActions").Action.TOGGLE_CALL_MUTE:
          return re(t);
        case o("WAWebActions").Action.SHOW_CALL_REACTIONS:
          return ae();
        case o("WAWebActions").Action.TOGGLE_RAISE_HAND:
          return ie();
        case o("WAWebActions").Action.START_SCREEN_SHARE:
          return le();
        case o("WAWebActions").Action.END_CALL:
          return se();
      }
    }
    function h(t, n) {
      var r = g(t, n);
      if (r)
        try {
          (r(),
            t !== o("WAWebActions").Action.TOGGLE_COMMAND_PALETTE &&
              o("WAWebCmd").Cmd.closeCommandPalette());
        } catch (n) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "keyboard:error occurred running action ",
                ".",
              ])),
            t,
          );
        }
    }
    function y() {
      var e,
        t,
        n =
          (e =
            (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null
              ? void 0
              : t.existsDrawer()) != null
            ? e
            : !1;
      (n && o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebSettingGatingUtils").isMeTabEnabled()
          ? o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
              o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
                ? { descriptorType: "profile" }
                : f.jsx(o("WAWebMeTabFlowLoadable").MeTabFlowLoadable, {
                    onEnd: o("WAWebDrawerManager").closeDrawerLeft,
                  }),
              babelHelpers.extends(
                { disableRotateFocus: !0 },
                o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
              ),
            )
          : o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
              o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
                ? { descriptorType: "settings" }
                : f.jsx(o("WAWebSettingsFlowLoadable").SettingsFlowLoadable, {
                    onEnd: o("WAWebDrawerManager").closeDrawerLeft,
                  }),
              o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
            ));
    }
    function C() {
      var e, t;
      o(
        "WAWebContactProximityPrefetchTrigger",
      ).triggerContactProximityPrefetch();
      var n =
        (e =
          (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "left",
          )) == null
            ? void 0
            : t.existsDrawer()) != null
          ? e
          : !1;
      (n && o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? { descriptorType: "new_chat" }
            : f.jsx(o("WAWebNewChatFlowLoadable").NewChatFlowLoadable, {
                onEnd: o("WAWebDrawerManager").closeDrawerLeft,
              }),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ));
    }
    function b() {
      var e,
        t,
        n =
          (e =
            (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null
              ? void 0
              : t.existsDrawer()) != null
            ? e
            : !1;
      if (
        (n && o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor())
      ) {
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft({
          descriptorType: "new_group",
          isSubFlow: !1,
        });
        return;
      }
      var r = o("WAWebDrawerManager").createOwnedLeftDrawerClose(),
        a = r.close,
        i = r.onDrawerIdAssigned;
      o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
        f.jsx(o("WAWebNewGroupFlowLoadable").NewGroupFlowLoadable, {
          onEnd: function () {
            return void a();
          },
          onCreateGroup: async function (t) {
            try {
              var e = await t;
              e != null && a();
            } catch (e) {}
          },
        }),
        { onDrawerIdAssigned: i },
      );
    }
    function v() {
      var e,
        t,
        r =
          (e =
            (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null
              ? void 0
              : t.existsDrawer()) != null
            ? e
            : !1;
      r && o("WAWebDrawerManager").DrawerManager.closeDrawerLeft();
      var a = o("WAWebUserUtils").getMeUserOrThrow(),
        i = o(
          "WAWebProfilePicThumbCollection",
        ).ProfilePicThumbCollection.assertGet(a);
      (o("WAWebCmd").Cmd.closeActiveChat(),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          f.jsx(n("cr:1923"), {
            profilePicThumb: i,
            contactId: a,
            conn: o("WAWebConnModel").Conn,
            onClose: o("WAWebDrawerManager").closeDrawerLeft,
            isInitialStep: !0,
          }),
          babelHelpers.extends(
            {
              focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
              transition: "pop-drawer-fast",
              focusOnUnMount: !0,
            },
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        ),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Profile,
        ));
    }
    function S() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (e) {
        o("WAWebCmd").Cmd.closeChat(e);
        return;
      }
      if (o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()) {
        var t =
          r("WAWebNewsletterCollection") == null
            ? void 0
            : r("WAWebNewsletterCollection").getActive();
        if (t) {
          o("WAWebCmd").Cmd.closeChat(t);
          return;
        }
      }
      r("WAWebVoipCallsTabPanelManager").trigger("closeCallLogInfoPanel");
    }
    function R() {
      if (!o("WAWebMsgCollection").MsgCollection.hasUnsentMessages())
        return o("WAWebSocketModel").Socket.logout(
          o("WAWebLogoutReasonConstants").LogoutReason.UserInitiated,
          o("WAWebLogoutReasonConstants").LogoutTrigger.LogoutSearch,
        );
      o("WDSDialogBridge").openWDSDialog(f.jsx(L, {}));
    }
    function L() {
      o("WAWebTimeSpentLoggingNavigation").useTsNavigation({
        surface: "unknown",
        viewName: "keyboard-run",
      });
      var e = function () {
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "Keyboard: user inputs logout",
            ])),
        ),
          o("WDSDialogBridge").closeWDSDialog(),
          o("WAWebSocketModel").Socket.logout(
            o("WAWebLogoutReasonConstants").LogoutReason.UserInitiated,
            o("WAWebLogoutReasonConstants").LogoutTrigger.LogoutSearch,
          ));
      };
      return f.jsx(r("WDSConfirmDialog.react"), {
        title: s._(/*BTDS*/ ""),
        description: s._(/*BTDS*/ ""),
        confirmLabel: s._(/*BTDS*/ ""),
        cancelLabel: r("WAWebFbtCommon")("Cancel"),
        destructive: !0,
        onConfirm: e,
        onDismiss: o("WDSDialogBridge").closeWDSDialog,
        open: !0,
        testid: "keyboard-logout-confirm-dialog",
      });
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E() {
      o("WAWebCmd").Cmd.focusChatSearch();
    }
    function k() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (e) {
        var t = e.archive;
        o("WAWebCmd").Cmd.archiveChat(e, !t);
      }
    }
    function I() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (e && o("WAWebMuteUtils").canMute(e.mute)) {
        var t = o("WAWebMuteGetters").getIsMuted(e.mute);
        o("WAWebCmd").Cmd.muteChatFromEntryPoint(
          e,
          !t,
          o("WAWebWamEnumMuteEntryPoint").MUTE_ENTRY_POINT.CONVERSATION_SCREEN,
        );
      }
    }
    function T() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (
        e &&
        (e.pin != null ||
          o("WAWebChatCollection").ChatCollection.countWhere(function (e) {
            return !!e.pin;
          }) < o("WAWebChatPinBridge").getPinLimit(e.id))
      ) {
        var t = !!e.pin;
        o("WAWebCmd").Cmd.pinChat(e, !t);
      }
    }
    function D() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      if (e) {
        var t = e.markedUnread;
        o("WAWebCmd").Cmd.markChatUnread(e, !t);
      }
    }
    function x() {}
    function $(e) {
      var t = o("WAWebChatCollection").ChatCollection.getActive();
      if (t) {
        o("WAWebIsChatSearchAvailable").isChatSearchAvailable(t) &&
          o("WAWebCmd").Cmd.chatSearch(t);
        return;
      }
      var n = o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
        ? r("WAWebNewsletterCollection") == null
          ? void 0
          : r("WAWebNewsletterCollection").getActive()
        : null;
      n &&
        o("WAWebIsChatSearchAvailable").isChatSearchAvailable(n) &&
        o("WAWebCmd").Cmd.chatSearch(n, { uiSurface: e });
    }
    function P() {
      o("WAWebCmd").Cmd.focusNextChat(!0);
    }
    function N() {
      o("WAWebCmd").Cmd.focusPrevChat(!0);
    }
    function M() {
      o("WAWebModalManager").ModalManager.open(
        f.jsx(o("WAWebSendLogsPopupLoadable").SendLogsPopupLoadable, {}),
      );
    }
    function w() {
      o("WAWebCmd").Cmd.openComposeBoxExpressionPanel(
        o("WAWebComposeBoxPanelTypes").ComposeBoxExpressionPanel.EMOJI,
      );
    }
    function A() {
      o("WAWebCmd").Cmd.openCurrentChatInfo();
    }
    function F() {
      o("WAWebCmd").Cmd.blockCurrentChat();
    }
    function O() {
      o("WAWebCmd").Cmd.replyCurrentMessageKeyboardShortcut();
    }
    function B() {
      o("WAWebCmd").Cmd.replyCurrentMessagePrivate();
    }
    function W() {
      o("WAWebCmd").Cmd.forwardCurrentMessage();
    }
    function q() {
      o("WAWebCmd").Cmd.starCurrentMessage();
    }
    function U() {}
    function V() {
      o("WAWebCmd").Cmd.startPttRecording();
    }
    function H() {
      o("WAWebCmd").Cmd.pausePttRecording();
    }
    function G() {
      o("WAWebCmd").Cmd.sendPttRecording();
    }
    function z() {
      o("WAWebCmd").Cmd.openComposeBoxExpressionPanel(
        o("WAWebComposeBoxPanelTypes").ComposeBoxExpressionPanel.GIF,
      );
    }
    function j() {
      o("WAWebCmd").Cmd.openComposeBoxExpressionPanel(
        o("WAWebComposeBoxPanelTypes").ComposeBoxExpressionPanel.STICKER,
      );
    }
    function K() {
      o("WAWebComposeBoxActions").ComposeBoxActions.hasText() ||
        o("WAWebCmd").Cmd.openAttachmentDropdown();
    }
    function Q() {
      o("WAWebCmd").Cmd.toggleStickerMaker();
    }
    function X() {
      o("WAWebCommandPaletteUtils").isCommandPaletteOpen()
        ? o("WAWebCmd").Cmd.closeCommandPalette()
        : o("WAWebCmd").Cmd.openCommandPalette();
    }
    function Y() {
      o("WAWebUserPrefsScreenLock").getScreenLockEnabled()
        ? o("WAWebLockScreenResolver").lockScreenAndTriggerUnlockFlow()
        : o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
            f.jsx(o("WAWebScreenLockDrawerLoadable").ScreenLockDrawerLoadable, {
              onCancel: o("WAWebDrawerManager").closeDrawerLeft,
            }),
          );
    }
    function J() {
      var e = o("WAWebChatCollection").ChatCollection.getActive();
      e &&
        o("WAWebModalManager").ModalManager.open(
          f.jsx(o("WAWebManageLabelFlowLoadable").ManageLabelFlowLoadable, {
            modelsToUpdate: [e],
            onClose: o("WAWebModalManager").closeModalManager,
            entryPoint: null,
          }),
        );
    }
    function Z() {
      n("cr:13920") != null &&
        n("cr:13920").isHybridAppZoomingEnabled &&
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[scaling control] Requesting zoom in from keyboard shortcut",
            ])),
        ),
        n("cr:13920") == null || n("cr:13920").trigger("requestZoomIn"));
    }
    function ee() {
      n("cr:13920") != null &&
        n("cr:13920").isHybridAppZoomingEnabled &&
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[scaling control] Requesting zoom out from keyboard shortcut",
            ])),
        ),
        n("cr:13920") == null || n("cr:13920").trigger("requestZoomOut"));
    }
    function te() {
      n("cr:13920") != null &&
        n("cr:13920").isHybridAppZoomingEnabled &&
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[scaling control] Requesting zoom reset from keyboard shortcut",
            ])),
        ),
        n("cr:13920") == null || n("cr:13920").trigger("requestZoomReset"));
    }
    function ne() {
      var e = r("WAWebCallCollection").activeCall;
      e != null &&
        (o("WAWebCallUserJourneyInCallAction").logInCallAction(
          o("WAWebVoipVideoStateUtils").isVideoEnabled(e.selfVideoState)
            ? o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                .TURN_OFF_CAMERA
            : o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                .TURN_ON_CAMERA,
          o("WAWebWamEnumSubSurface").SUB_SURFACE.KEYBOARD_SHORTCUT,
        ),
        (async function () {
          var t = await o("WAWebVoipStackInterface").getVoipStackInterface();
          if ((t == null ? void 0 : t.type) === "web") {
            var n = !o("WAWebVoipVideoStateUtils").isVideoEnabled(
              e.selfVideoState,
            );
            await t.setCallVideoMute(!n);
          }
        })());
    }
    function re(e) {
      var t = r("WAWebCallCollection").activeCall;
      if (t != null) {
        var n = t.selfMicMuted;
        (async function () {
          var t = (e == null ? void 0 : e.isDocPip) === !0,
            r = e == null ? void 0 : e.targetWindow,
            a = !1,
            i = await o("WAWebVoipMicrophoneToggle").toggleActiveCallMicrophone(
              {
                onPermissionPrompt:
                  t && r != null
                    ? function () {
                        a = o(
                          "WAWebVoipPopoutWindowState",
                        ).focusMainWindowForMediaPrompt(
                          r,
                          "keyboard mute toggle",
                          "microphone",
                        );
                      }
                    : void 0,
                onToggleStarted: function () {
                  return o("WAWebCallUserJourneyInCallAction").logInCallAction(
                    n
                      ? o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                          .TAP_UNMUTE
                      : o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                          .TAP_MUTE,
                    o("WAWebWamEnumSubSurface").SUB_SURFACE.KEYBOARD_SHORTCUT,
                  );
                },
                targetWindow: t ? null : r,
              },
            );
          i === "permission_denied" && oe(r, a);
        })().catch(function (e) {
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "keyboard: microphone toggle failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-keyboard-microphone-toggle-failed");
        });
      }
    }
    function oe(e, t) {
      var n =
        e == null || t
          ? o("WAWebModalManager").ModalManager
          : o("WAWebVoipPopoutModalManager").VoipPopoutModalManager;
      n.open(
        f.jsx(
          o("WAWebVoipMicrophonePermissionDeniedGuideLoadable.react")
            .WAWebVoipMicrophonePermissionDeniedGuideLoadable,
          {
            onConfirm: function () {
              return n.close();
            },
          },
        ),
      );
    }
    function ae() {
      var e = r("WAWebCallCollection").activeCall;
      e != null && o("WAWebCmd").Cmd.trigger("voip_show_reactions");
    }
    function ie() {
      var e = r("WAWebCallCollection").activeCall;
      e != null &&
        (async function () {
          var t = await o("WAWebVoipStackInterface").getVoipStackInterface();
          if ((t == null ? void 0 : t.type) === "web") {
            var n = o("WAWebUserUtils").getMeLidUserOrThrow(),
              r = e.isHandRaisedForParticipant(n);
            (o("WAWebCallUserJourneyInCallAction").logInCallAction(
              r
                ? o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                    .TAP_LOWER_HAND
                : o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
                    .TAP_RAISE_HAND,
              o("WAWebWamEnumSubSurface").SUB_SURFACE.KEYBOARD_SHORTCUT,
            ),
              await t.raiseHand(!r));
          }
        })();
    }
    function le() {
      var e = r("WAWebCallCollection").activeCall;
      if (e != null) {
        var t = e.isSelfScreenSharing();
        (!t &&
          e.isVideo === !0 &&
          o("WAWebVoipCallStateUtils").isCallActive(e.getState()) &&
          o("WAWebCallUserJourneyInCallAction").logInCallAction(
            o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
              .START_SCREEN_SHARE,
            o("WAWebWamEnumSubSurface").SUB_SURFACE.KEYBOARD_SHORTCUT,
          ),
          (async function () {
            var e = await o("WAWebVoipStackInterface").getVoipStackInterface();
            (e == null ? void 0 : e.type) === "web" &&
              (t ? await e.stopScreenShare() : await e.startScreenShare());
          })());
      }
    }
    function se() {
      var e = r("WAWebCallCollection").activeCall;
      e != null &&
        (o("WAWebCallUserJourneyInCallAction").logInCallAction(
          o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE.END_CALL,
          o("WAWebWamEnumSubSurface").SUB_SURFACE.KEYBOARD_SHORTCUT,
        ),
        o(
          "WAWebCallScreeningJourneyLogger",
        ).CallScreeningJourneyLogger.onSelfEnded(),
        (async function () {
          var e = await o("WAWebVoipStackInterface").getVoipStackInterface();
          await (e == null
            ? void 0
            : e.endCall(o("WAWebVoipSignalingEnums").EndCallReason.Self, !0));
        })());
    }
    l.default = h;
  },
  226,
);
