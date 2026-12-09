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
    function u() {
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
    function c() {
      r("promiseDone")(
        r("JSResource")("MAIBAWarmCacheImpl")
          .__setRef("MAIBAChatAppUIActions")
          .load()
          .then(function (e) {
            return e.fireBusinessContext();
          }),
      );
    }
    function d(e) {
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
    function m(e) {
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
    function p(e) {
      (m(e) && y(),
        o("MAIBAChatAppStore").shouldUseLaminarForMAIBA()
          ? (r("MAIBAChatAppAction").dispatch(e, {
              line: "101",
              module: "MAIBAChatAppUIActions.js",
              moduleID: i.id,
            }),
            o("MAIBAChatAppStore").dispatch(e))
          : (o("MAIBAChatAppStore").dispatch(e), E()));
    }
    function _(e) {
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
    function f(e, t, n) {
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
      (c(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (u(), d(e)),
        _(function () {
          p({
            windowAction: { actionType: "toggle" },
            chatAction: {
              actionType: "open",
              selectedChatState: babelHelpers.extends({}, e != null ? e : {}),
              entrypoint: t,
            },
          });
        }));
    }
    function g() {
      _(function () {
        p({ windowAction: { actionType: "close" } });
      });
    }
    function h(e, t, n, r, a, i) {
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
      (c(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (u(), d(e)));
      var s = function () {
          (a == null || a(),
            p({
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
        m =
          e.externalConversationId !==
          ((l = o("MAIBAChatAppStore").getState().selectedChatState) == null
            ? void 0
            : l.externalConversationId);
      return (m ? _(s) : s(), !0);
    }
    function y() {
      e.onReadyImmediately(function (e) {
        return e.noteBSHCaseChatOpened();
      });
    }
    function C(e) {
      var t = r("CurrentUser").getPossiblyNonFacebookUserID();
      s.onReadyImmediately(function (n) {
        n.invalidateBSHCaseConversation(t, e);
      });
    }
    function b(e) {
      p({
        windowAction: {
          actionType: "resize",
          chatWindowWidth:
            e != null ? e : o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
        },
      });
    }
    function v(e) {
      var t = function () {
        p({
          windowAction: {
            actionType: "resize",
            chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
            isFullScreen: e,
            surfaceMode: "none",
          },
        });
      };
      e ? t() : _(t);
    }
    function S() {
      p({
        windowAction: {
          actionType: "resize",
          chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
          isFullScreen: !1,
          shouldAutoExpandThreadList: !0,
          surfaceMode: "none",
        },
      });
    }
    function R() {
      p({
        windowAction: {
          actionType: "resize",
          isFullScreen: !1,
          shouldAutoExpandThreadList: !1,
          surfaceMode: "workspace",
        },
      });
    }
    function L(e, t) {
      (t === void 0 && (t = !1),
        p({
          windowAction: babelHelpers.extends(
            { actionType: "resize", surfaceMode: e ? "canvas" : "none" },
            e
              ? { isFullScreen: !0, shouldAutoExpandThreadList: !1 }
              : { isFullScreen: t },
          ),
        }));
    }
    function E() {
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
        { line: "343", module: "MAIBAChatAppUIActions.js", moduleID: i.id },
      );
    }
    function k() {
      r("JSResource")("MAIBAThreadsInbox.react")
        .__setRef("MAIBAChatAppUIActions")
        .preload();
    }
    ((l.toggleMAIBAChatAppOpen = f),
      (l.closeMAIBAChatApp = g),
      (l.openMAIBAChatThread = h),
      (l.noteMAIBABSHCaseChoice = y),
      (l.reportMAIBAConversationUnavailable = C),
      (l.updateMAIBAChatWindowWidth = b),
      (l.toggleMAIBAChatAppFullScreen = v),
      (l.resetMAIBAChatWindowStateOnClose = S),
      (l.enterMAIBAWorkspaceMode = R),
      (l.toggleMAIBAChatCanvasMode = L),
      (l.noopUpdater = E),
      (l.preloadMAIBAChatApp = k));
  },
  98,
);
