__d(
  "WAWebHatchReadOnlyNotice",
  [
    "fbt",
    "WALogger",
    "WAWebBotUtils",
    "WAWebFrontendContactGetters",
    "WAWebHatchCvmPinComposerNotice.react",
    "WAWebHatchCvmReadOnlyState",
    "WAWebHatchCvmSecretPref",
    "WAWebHatchCvmTransferringMsgBar.react",
    "WAWebHatchFirstFeatureListWait",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WDSText.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useLayoutEffect,
      p = d.useState;
    function _(e) {
      var t = e.blockedNotice,
        n = e.chat,
        r = e.getProtectedNotice;
      if (!C(n)) return null;
      var o = n.contact.isContactBlocked ? t : r(n.contact);
      return o != null ? o : g(n, !0);
    }
    function f(e) {
      if (!o("WAWebBotUtils").isHatchBot(e.id)) return null;
      var t = C(e);
      return t || o("WAWebHatchFrontendGating").isHatchIntegrationEnabled()
        ? g(e, t)
        : null;
    }
    function g(e, t) {
      var n,
        a = t
          ? r(
              "WAWebHatchLinkedStatusManager",
            ).getKnownConfirmedLinkedStatusState()
          : null,
        i = o("WAWebFrontendContactGetters").getFormattedName(e.contact);
      if (
        t ? a === "unlinked" : r("WAWebHatchLinkedStatusManager").isUnlinked()
      )
        return s._(/*BTDS*/ "", [s._param("bot_name", i)]);
      var l =
        (n = o("WAWebHatchCvmReadOnlyState").getHatchCvmReadOnlyReason()) !=
        null
          ? n
          : t && a === "linked"
            ? y()
            : null;
      return l === "transferring"
        ? c.jsx(r("WAWebHatchCvmTransferringMsgBar.react"), {})
        : l === "pin_required"
          ? h(t, i)
          : l == null
            ? t
              ? c.jsx(v, {})
              : null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    l,
                );
              })();
    }
    function h(e, t) {
      return e
        ? s._(/*BTDS*/ "")
        : c.jsx(r("WAWebHatchCvmPinComposerNotice.react"), { botName: t });
    }
    function y() {
      var e = o("WAWebHatchCvmSecretPref").peekHatchCvmReadOnlyInputs(),
        t = e.hasSecret,
        n = e.isConfidential,
        r = e.isTransferring;
      return r ? "transferring" : n && !t ? "pin_required" : null;
    }
    function C(e) {
      return (
        o("WAWebHatchFrontendGating").isConsumerHatchChat(e.id) &&
        o("WAWebHatchFirstFeatureListWait").getHatchFirstFeatureListPhase() ===
          "waiting"
      );
    }
    function b(e) {
      return o("WAWebHatchCvmReadOnlyState").subscribeToHatchCvmReadOnly(e);
    }
    function v() {
      var t = p(null),
        n = t[0],
        a = t[1];
      return (
        m(function () {
          return function () {
            o(
              "WAWebHatchFirstFeatureListWait",
            ).getHatchFirstFeatureListPhase() === "timed_out" &&
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch: Connecting timed out before the first feature list arrived",
                    ])),
                )
                .sendLogs("hatch-initial-feature-list-timeout");
          };
        }, []),
        c.jsx("div", {
          ref: a,
          role: "status",
          "aria-live": "polite",
          "data-testid": "hatch_initial_sync_connecting",
          children:
            n != null &&
            c.jsx(r("WDSText.react"), {
              type: "Body2",
              colorName: "contentDeemphasized",
              children: s._(/*BTDS*/ ""),
            }),
        })
      );
    }
    ((v.displayName = v.name + " [from " + i.id + "]"),
      (l.getHatchEarlyComposerBlockNotice = _),
      (l.getHatchReadOnlyNotice = f),
      (l.subscribeToHatchReadOnly = b));
  },
  226,
);
