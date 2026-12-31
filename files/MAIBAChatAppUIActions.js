__d(
  "MAIBAChatAppUIActions",
  [
    "AdsAIUtils",
    "AdsHelpTrayUILoggerStoreUtils",
    "CurrentUser",
    "JSResource",
    "MAIBACanvasExitGuard",
    "MAIBAChatAppAction",
    "MAIBAChatAppStore",
    "MAIBAChatConstants",
    "gkx",
    "ifRequireable",
    "isStringNullOrEmpty",
    "promiseDone",
    "requestIdleCallback",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("MAIBABSHCaseClickOrder").__setRef(
        "MAIBAChatAppUIActions",
      ),
      s = r("requireDeferred")("MAIBABSHCaseConversationCache").__setRef(
        "MAIBAChatAppUIActions",
      );
    function u(e) {
      r("ifRequireable")("MAIBAObservabilityUtils", function (t) {
        t.annotateMAIBAOpenChatExitBeforeReady(e);
      });
    }
    function c() {
      r("gkx")("18058") &&
        r("promiseDone")(
          r("JSResource")("MAIBAWarmCacheImpl")
            .__setRef("MAIBAChatAppUIActions")
            .load()
            .then(function (e) {
              return e.fire();
            }),
        );
    }
    function d() {
      r("promiseDone")(
        r("JSResource")("MAIBAWarmCacheImpl")
          .__setRef("MAIBAChatAppUIActions")
          .load()
          .then(function (e) {
            return e.fireBusinessContext();
          }),
      );
    }
    function m(e) {
      (e == null ? void 0 : e.pendingUserInput) != null ||
        !r("gkx")("27470") ||
        r("requestIdleCallback")(function () {
          r("promiseDone")(
            r("JSResource")("MAIBAAxonSessionWarmupImpl")
              .__setRef("MAIBAChatAppUIActions")
              .load()
              .then(function (e) {
                return e.startOnPanelOpen();
              }),
          );
        });
    }
    function p(e) {
      var t,
        n,
        r = (t = e.windowAction) == null ? void 0 : t.actionType,
        o = (n = e.chatAction) == null ? void 0 : n.entrypoint;
      return (
        r === "close" ||
        (o !== "BUSINESS_SUPPORT_HOME_VIEW_DETAILS" &&
          (r === "toggle" || o != null))
      );
    }
    function _(e) {
      (p(e) && v(),
        o("MAIBAChatAppStore").shouldUseLaminarForMAIBA()
          ? (r("MAIBAChatAppAction").dispatch(e, {
              line: "115",
              module: "MAIBAChatAppUIActions.js",
              moduleID: i.id,
            }),
            o("MAIBAChatAppStore").dispatch(e))
          : (o("MAIBAChatAppStore").dispatch(e), T()));
    }
    function f(e) {
      if (
        o("MAIBAChatAppStore").getState().surfaceMode !== "canvas" ||
        !o("MAIBACanvasExitGuard").hasCanvasExitGuard()
      ) {
        e();
        return;
      }
      r("promiseDone")(
        o("MAIBACanvasExitGuard")
          .runCanvasExitGuard()
          .then(function (t) {
            t && e();
          }),
      );
    }
    function g(e, t, n) {
      if (
        !o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "toggleMAIBAChatAppOpen:" + (t != null ? t : "unknown"),
          !1,
          n,
        )
      ) {
        o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents(
          "maiba_experiment_bad_toggle_chat_app_open",
          {
            entrypoint: t != null ? t : "unknown",
            surface: n != null ? n : "",
          },
        );
        return;
      }
      (d(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (c(), m(e)),
        f(function () {
          var n = o("MAIBAChatAppStore").getState(),
            a = n.isMAIBAChatAppOpen,
            i = n.selectedChatState;
          (a &&
            r("isStringNullOrEmpty")(
              i == null ? void 0 : i.externalConversationId,
            ) &&
            u("panel_closed_before_ready"),
            _({
              windowAction: { actionType: "toggle" },
              chatAction: {
                actionType: "open",
                selectedChatState: babelHelpers.extends({}, e != null ? e : {}),
                entrypoint: t,
              },
            }));
        }));
    }
    function h(e) {
      f(function () {
        (o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen && u(e),
          _({ windowAction: { actionType: "close" } }));
      });
    }
    function y() {
      h("panel_dismissed_before_ready");
    }
    function C() {
      h("navigation_before_ready");
    }
    function b(e, t, n, r, a, i) {
      var l;
      if (
        !o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "openMAIBAChatThread:" + (n != null ? n : "unknown"),
          !1,
          r,
        )
      )
        return (
          o("AdsHelpTrayUILoggerStoreUtils").logHelpTrayEvents(
            "maiba_experiment_bad_open_chat_thread",
            {
              entrypoint: n != null ? n : "unknown",
              surface: r != null ? r : "",
            },
          ),
          !1
        );
      (d(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (c(), m(e)));
      var s = function () {
          (a == null || a(),
            _({
              igBoostLoggingSource: i != null ? i : null,
              chatAction: {
                actionType: "open",
                entrypoint: n,
                selectedChatState: e,
              },
              windowAction: {
                actionType: "open",
                isFullScreen: t == null ? void 0 : t.isFullScreen,
                shouldAutoExpandThreadList:
                  t == null ? void 0 : t.shouldAutoExpandThreadList,
              },
            }));
        },
        u =
          e.externalConversationId !==
          ((l = o("MAIBAChatAppStore").getState().selectedChatState) == null
            ? void 0
            : l.externalConversationId);
      return (u ? f(s) : s(), !0);
    }
    function v() {
      e.onReadyImmediately(function (e) {
        return e.noteBSHCaseChatOpened();
      });
    }
    function S(e) {
      var t = r("CurrentUser").getPossiblyNonFacebookUserID();
      s.onReadyImmediately(function (n) {
        n.invalidateBSHCaseConversation(t, e);
      });
    }
    function R(e) {
      _({
        windowAction: {
          actionType: "resize",
          chatWindowWidth:
            e != null ? e : o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
        },
      });
    }
    function L(e) {
      var t = function () {
        _({
          windowAction: {
            actionType: "resize",
            chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
            isFullScreen: e,
            surfaceMode: "none",
          },
        });
      };
      e ? t() : f(t);
    }
    function E() {
      _({
        windowAction: {
          actionType: "resize",
          chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
          isFullScreen: !1,
          shouldAutoExpandThreadList: !0,
          surfaceMode: "none",
        },
      });
    }
    function k() {
      _({
        windowAction: {
          actionType: "resize",
          isFullScreen: !1,
          shouldAutoExpandThreadList: !1,
          surfaceMode: "workspace",
        },
      });
    }
    function I(e, t) {
      (t === void 0 && (t = !1),
        _({
          windowAction: babelHelpers.extends(
            { actionType: "resize", surfaceMode: e ? "canvas" : "none" },
            e
              ? { isFullScreen: !0, shouldAutoExpandThreadList: !1 }
              : { isFullScreen: t },
          ),
        }));
    }
    function T() {
      var e = o("MAIBAChatAppStore").getState();
      r("MAIBAChatAppAction").dispatch(
        {
          windowAction: {
            actionType: "noopUpdate",
            chatWindowWidth: e.chatWindowWidth,
            isFullScreen: e.isFullScreen,
            isMAIBAChatAppOpen: e.isMAIBAChatAppOpen,
            shouldAutoExpandThreadList: e.shouldAutoExpandThreadList,
            surfaceMode: e.surfaceMode,
          },
        },
        { line: "379", module: "MAIBAChatAppUIActions.js", moduleID: i.id },
      );
    }
    function D() {
      r("JSResource")("MAIBAThreadsInbox.react")
        .__setRef("MAIBAChatAppUIActions")
        .preload();
    }
    ((l.toggleMAIBAChatAppOpen = g),
      (l.closeMAIBAChatApp = y),
      (l.closeMAIBAChatAppOnNavigation = C),
      (l.openMAIBAChatThread = b),
      (l.noteMAIBABSHCaseChoice = v),
      (l.reportMAIBAConversationUnavailable = S),
      (l.updateMAIBAChatWindowWidth = R),
      (l.toggleMAIBAChatAppFullScreen = L),
      (l.resetMAIBAChatWindowStateOnClose = E),
      (l.enterMAIBAWorkspaceMode = k),
      (l.toggleMAIBAChatCanvasMode = I),
      (l.noopUpdater = T),
      (l.preloadMAIBAChatApp = D));
  },
  98,
);
