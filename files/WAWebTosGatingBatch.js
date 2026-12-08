__d(
  "WAWebTosGatingBatch",
  [
    "WALogger",
    "WAWebABPropsInternalNumber",
    "WAWebBotGating",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebBotUtils",
    "WAWebHandleMsgTypes",
    "WAWebPDFNCommonUtils",
    "WAWebTos",
    "WAWebTosGatingUtils",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null,
      c = 0.001;
    function d(e) {
      if (u != null) return e();
      var t = { hasAcceptedAnyBotTos: null, isTos3NotAccepted: null };
      u = t;
      try {
        return e();
      } finally {
        ((u = null), h(t));
      }
    }
    function m() {
      return u != null;
    }
    function p(e) {
      return function (t) {
        return u != null ? f(t) : e(t);
      };
    }
    function _(e) {
      return function (t) {
        return u != null ? g(t) : e(t);
      };
    }
    function f(e) {
      return (
        b() &&
        S(e) &&
        !o("WAWebABPropsInternalNumber").getFbBrandedNumber(e.id.user)
      );
    }
    function g(e) {
      return (!e.id.isBot() && r("gkx")("20365")) ||
        R(e) ||
        o("WAWebBotUtils").isBotChannelFBID(e.id)
        ? !1
        : e.id.isPnBot() &&
            !o("WAWebBotTos").hasSeenAgentTos() &&
            !o("WAWebBotTos").hasSeenShortcutTos() &&
            !o("WAWebBotTos").hasSeenInvokeTos();
    }
    function h(e) {
      try {
        C() && L(e);
      } catch (e) {
        y(e);
      }
    }
    function y(t) {
      try {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[tos-gating-batch] state check after a batch failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("tos-gating-batch-state-check-failed");
      } catch (e) {}
    }
    function C() {
      return Math.random() < c;
    }
    function b() {
      var e,
        t = u;
      return t == null
        ? v() === !0
        : ((e = t.isTos3NotAccepted) != null || (t.isTos3NotAccepted = v()),
          t.isTos3NotAccepted === !0);
    }
    function v() {
      if (!o("WAWebTosGatingUtils").tos3GatingEnabled()) return !1;
      var e = o("WAWebTos").TosManager.getState(o("WAWebTos").TOS_3_ID);
      return e === "UNKNOWN" ? null : e === "NOT_ACCEPTED";
    }
    function S(e) {
      var t;
      return (
        ((t = e.privacyMode) == null ? void 0 : t.hostStorage) ===
        o("WAWebHandleMsgTypes").HostStorageEnumType.Facebook
      );
    }
    function R(e) {
      var t = u;
      if (t == null) return E();
      var n = t.hasAcceptedAnyBotTos;
      if (n === !0 || (n === !1 && !e.id.isPnBot())) return n;
      var r = E();
      return ((t.hasAcceptedAnyBotTos = r), r);
    }
    function L(e) {
      var t = e.isTos3NotAccepted != null ? v() : null,
        n = t != null && e.isTos3NotAccepted !== t;
      (n || (e.hasAcceptedAnyBotTos === !0 && !E())) &&
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[tos-gating-batch] ToS state changed during a batch",
              ])),
          )
          .sendLogs("tos-gating-batch-state-changed");
    }
    function E() {
      if (
        o("WAWebBotTos").hasAcceptedNonBlockingBotTos() ||
        o("WAWebPDFNCommonUtils").hasAcceptedTos(
          String(o("WAWebBotGating").getMasterBotNoticeId()),
        )
      )
        return !0;
      var e = o("WAWebBotTosIds").getBusinessAssistantLegacyNoticeId();
      return e != null && o("WAWebPDFNCommonUtils").hasAcceptedTos(String(e));
    }
    ((l.runTosGatingBatch = d),
      (l.isTosGatingBatchActive = m),
      (l.shouldBlockByTosWhileBatching = p),
      (l.shouldBlockByBotTosWhileBatching = _),
      (l.shouldBlockByTos = f),
      (l.shouldBlockByBotTos = g));
  },
  98,
);
