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
    var e = r("requireDeferred")("MAIBABSHCaseConversationCache").__setRef(
      "MAIBAChatAppUIActions",
    );
    function s() {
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
    function u() {
      r("promiseDone")(
        r("JSResource")("MAIBAWarmCacheImpl")
          .__setRef("MAIBAChatAppUIActions")
          .load()
          .then(function (e) {
            return e.fireBusinessContext();
          }),
      );
    }
    function c(e) {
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
    function d(e) {
      o("MAIBAChatAppStore").shouldUseLaminarForMAIBA()
        ? (r("MAIBAChatAppAction").dispatch(e, {
            line: "85",
            module: "MAIBAChatAppUIActions.js",
            moduleID: i.id,
          }),
          o("MAIBAChatAppStore").dispatch(e))
        : (o("MAIBAChatAppStore").dispatch(e), S());
    }
    function m(e) {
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
    function p(e, t, n) {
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
      (u(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (s(), c(e)),
        m(function () {
          d({
            windowAction: { actionType: "toggle" },
            chatAction: {
              actionType: "open",
              selectedChatState: babelHelpers.extends({}, e != null ? e : {}),
              entrypoint: t,
            },
          });
        }));
    }
    function _() {
      m(function () {
        d({ windowAction: { actionType: "close" } });
      });
    }
    function f(e, t, n, r, a, i) {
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
      (u(),
        o("MAIBAChatAppStore").getState().isMAIBAChatAppOpen || (s(), c(e)));
      var p = function () {
          (a == null || a(),
            d({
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
        _ =
          e.externalConversationId !==
          ((l = o("MAIBAChatAppStore").getState().selectedChatState) == null
            ? void 0
            : l.externalConversationId);
      return (_ ? m(p) : p(), !0);
    }
    function g(t) {
      var n = r("CurrentUser").getPossiblyNonFacebookUserID();
      e.onReadyImmediately(function (e) {
        e.invalidateBSHCaseConversation(n, t);
      });
    }
    function h(e) {
      d({
        windowAction: {
          actionType: "resize",
          chatWindowWidth:
            e != null ? e : o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
        },
      });
    }
    function y(e) {
      var t = function () {
        d({
          windowAction: {
            actionType: "resize",
            chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
            isFullScreen: e,
            surfaceMode: "none",
          },
        });
      };
      e ? t() : m(t);
    }
    function C() {
      d({
        windowAction: {
          actionType: "resize",
          chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
          isFullScreen: !1,
          shouldAutoExpandThreadList: !0,
          surfaceMode: "none",
        },
      });
    }
    function b() {
      d({
        windowAction: {
          actionType: "resize",
          isFullScreen: !1,
          shouldAutoExpandThreadList: !1,
          surfaceMode: "workspace",
        },
      });
    }
    function v(e) {
      d({
        windowAction: babelHelpers.extends(
          { actionType: "resize", surfaceMode: e ? "canvas" : "none" },
          e
            ? { isFullScreen: !0, shouldAutoExpandThreadList: !1 }
            : { isFullScreen: !1 },
        ),
      });
    }
    function S() {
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
        { line: "318", module: "MAIBAChatAppUIActions.js", moduleID: i.id },
      );
    }
    function R() {
      r("JSResource")("MAIBAThreadsInbox.react")
        .__setRef("MAIBAChatAppUIActions")
        .preload();
    }
    ((l.toggleMAIBAChatAppOpen = p),
      (l.closeMAIBAChatApp = _),
      (l.openMAIBAChatThread = f),
      (l.reportMAIBAConversationUnavailable = g),
      (l.updateMAIBAChatWindowWidth = h),
      (l.toggleMAIBAChatAppFullScreen = y),
      (l.resetMAIBAChatWindowStateOnClose = C),
      (l.enterMAIBAWorkspaceMode = b),
      (l.toggleMAIBAChatCanvasMode = v),
      (l.noopUpdater = S),
      (l.preloadMAIBAChatApp = R));
  },
  98,
);
