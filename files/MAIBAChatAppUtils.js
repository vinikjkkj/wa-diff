__d(
  "MAIBAChatAppUtils",
  [
    "fbt",
    "ALToolTab",
    "AdsAIUtils",
    "AdsPERouterHelper",
    "CurrentUser",
    "ExecutionEnvironment",
    "MAIBABoostCanvasDraftRegistry",
    "MAIBAChatAppAutoOpenUtils",
    "MAIBAChatAppStorageKey",
    "MAIBAChatConstants",
    "MAIBAEntrypointConstants",
    "MAIBAScreenSizeUtils",
    "URI",
    "WebStorage",
    "getMAIBAPageAdAccountID",
    "isMAIBACreatorMarketplaceEntrypoint",
    "useIsMobileForBHC",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d;
    function m(e) {
      return e === "MBS"
        ? s._(/*BTDS*/ "")
        : e === "Ads Manager (Campaigns)"
          ? s._(/*BTDS*/ "")
          : e === "Business Help Center"
            ? s._(/*BTDS*/ "")
            : e === "Organization Manager"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
    }
    function p(e) {
      return e === "MBS"
        ? s._(/*BTDS*/ "")
        : e === "Ads Manager (Campaigns)"
          ? s._(/*BTDS*/ "")
          : e === "Business Help Center"
            ? s._(/*BTDS*/ "")
            : e === "Organization Manager"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
    }
    function _() {
      return o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
        "MAIBAOnAlrBSH",
      );
    }
    function f(e) {
      if ((u || (u = r("ExecutionEnvironment"))).canUseDOM) {
        var t = (c || (c = r("WebStorage"))).getSessionStorage();
        c.setItemGuarded(
          t,
          o("MAIBAChatAppStorageKey").MAIBA_CHAT_APP_STATE_LOCAL_STORAGE_KEY,
          JSON.stringify({
            pathname: window.location.pathname,
            state: g()
              ? babelHelpers.extends({}, e, {
                  viewerID: r("CurrentUser").getPossiblyNonFacebookUserID(),
                })
              : e,
          }),
        );
      }
    }
    function g() {
      return o("ALToolTab").getCurrentToolTab().tool === "Organization Manager";
    }
    function h(e) {
      return (
        g() &&
        e.viewerID != null &&
        e.viewerID !== r("CurrentUser").getPossiblyNonFacebookUserID()
      );
    }
    function y(e) {
      return (
        e.isMAIBAChatAppOpen && !e.isFullScreen && e.surfaceMode !== "workspace"
      );
    }
    function C(e) {
      return y(e)
        ? o("MAIBAScreenSizeUtils").getCurrentMAIBAResponsiveChatWidth()
        : e.chatWindowWidth;
    }
    function b(e, t, n) {
      return e != null
        ? e
        : n === !0 && !r("isMAIBACreatorMarketplaceEntrypoint")(t)
          ? o("ALToolTab").getCurrentToolTab().tool === "Organization Manager"
            ? "MAIBA_FAB"
            : "ASK_META_AI"
          : t;
    }
    function v() {
      var e = r("AdsPERouterHelper").getConfig().RouteBuilder;
      return e != null && typeof e == "function";
    }
    function S(e, t) {
      return t !== "MAIBA_FAB_IG_LWI" && t !== "MAIBA_IG_LWI_SESSION_RESTORE"
        ? null
        : e === "/ad_tools/"
          ? "ad_tools"
          : /^\/b\/(?:[^/]+\/)?$/.test(e)
            ? "boost_creation_page"
            : null;
    }
    function R(e, t) {
      var n,
        a = k(e),
        i = null,
        l = !1;
      if ((u || (u = r("ExecutionEnvironment"))).canUseDOM) {
        var s = new URLSearchParams(new URL(window.location.href).search);
        ((i = s.get("thread_key")),
          (l = s.get("maiba_chat_autoopen") === "false"));
      }
      var c = babelHelpers.extends({}, t);
      if (i != null) {
        var d = !(
          o("ALToolTab").getCurrentToolTab().tool === "Business Help Center" &&
          o("useIsMobileForBHC").isMobileForBHC()
        );
        ((c = {
          chatWindowWidth: o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
          entrypoint: t.entrypoint,
          isFullScreen: !1,
          isMAIBAChatAppOpen: d,
          selectedChatState: {
            linkedAdAccountId: r("getMAIBAPageAdAccountID")(),
            externalConversationId: i,
          },
          shouldAutoExpandThreadList: !0,
          surfaceMode: "none",
        }),
          L("thread_key"));
      } else
        ((c = {
          chatWindowWidth:
            a === "unchanged"
              ? t.chatWindowWidth
              : o("MAIBAChatConstants").DEFAULT_CHAT_WINDOW_WIDTH,
          entrypoint: t.entrypoint,
          isFullScreen: a === "unchanged" ? t.isFullScreen : !1,
          isMAIBAChatAppOpen: l || a === "close" ? !1 : t.isMAIBAChatAppOpen,
          selectedChatState: E(t),
          shouldAutoExpandThreadList: t.shouldAutoExpandThreadList,
          surfaceMode: "none",
        }),
          l && L("maiba_chat_autoopen"),
          (c = o(
            "MAIBAChatAppAutoOpenUtils",
          ).applyMAIBAChatAppAutoOpenURLOverride(c)));
      return (
        (c = babelHelpers.extends({}, c, {
          igBoostLoggingSource:
            i == null &&
            o("ALToolTab").getCurrentToolTab().tool === "Instagram" &&
            t.isMAIBAChatAppOpen &&
            c.isMAIBAChatAppOpen &&
            c.entrypoint === t.entrypoint
              ? (n = t.igBoostLoggingSource) != null
                ? n
                : a === "unchanged"
                  ? S(e, t.entrypoint)
                  : null
              : null,
        })),
        f(c),
        c
      );
    }
    function L(e) {
      if ((u || (u = r("ExecutionEnvironment"))).canUseDOM) {
        var t = new URL(window.location.href),
          n = new URLSearchParams(t.search);
        n.delete(e);
        var o = new (d || (d = r("URI")))(t.pathname + "?" + n.toString());
        window.history.replaceState(null, null, o.toString());
      }
    }
    var E = function (t) {
        var e,
          n,
          a,
          i = r("getMAIBAPageAdAccountID")(),
          l = (e = t.selectedChatState) == null ? void 0 : e.linkedAdAccountId;
        if (h(t)) return { linkedAdAccountId: i };
        var s = i != null && i !== l;
        if (s) {
          var c, d;
          return {
            showConsentDisclaimer:
              ((c = t.selectedChatState) == null
                ? void 0
                : c.externalConversationId) == null
                ? (d = t.selectedChatState) == null
                  ? void 0
                  : d.showConsentDisclaimer
                : void 0,
            linkedAdAccountId: i,
          };
        }
        return (u || (u = r("ExecutionEnvironment"))).canUseDOM &&
          o("ALToolTab").getCurrentToolTab().tool === "Instagram" &&
          window.location.pathname === "/ad_tools/" &&
          o(
            "MAIBABoostCanvasDraftRegistry",
          ).hasMAIBABoostCanvasDraftForConversation(
            (n = t.selectedChatState) == null
              ? void 0
              : n.externalConversationId,
          )
          ? { linkedAdAccountId: l }
          : (a = t.selectedChatState) != null
            ? a
            : {};
      },
      k = function (t) {
        if ((u || (u = r("ExecutionEnvironment"))).canUseDOM) {
          var e = window.location.pathname;
          return t === e ? "unchanged" : "default_size";
        }
        return "unchanged";
      };
    ((l.getMAIBANUXHeading = m),
      (l.getMAIBANUXModalDescription = p),
      (l.MAIBA_CHAT_APP_STATE_LOCAL_STORAGE_KEY = o(
        "MAIBAChatAppStorageKey",
      ).MAIBA_CHAT_APP_STATE_LOCAL_STORAGE_KEY),
      (l.getIsMAIBAOnAlrBSHEnabled = _),
      (l.storeMAIBAChatAppStateToSessionStorage = f),
      (l.isMAIBANormalSidePanelState = y),
      (l.getMAIBAChatWindowWidthForState = C),
      (l.getMAIBAEntrypointForOpenAction = b),
      (l.DORA_ADMIN_TEXT = (e = o("MAIBAEntrypointConstants")).DORA_ADMIN_TEXT),
      (l.DORA_INPUT_TEXT = e.DORA_INPUT_TEXT),
      (l.DSL_ADMIN_TEXT = e.DSL_ADMIN_TEXT),
      (l.DSL_INPUT_TEXT = e.DSL_INPUT_TEXT),
      (l.canRenderMAIBACTAWithRouting = v),
      (l.processInitialStateForMAIBA = R));
  },
  226,
);
