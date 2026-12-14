__d(
  "WAWebVoipReturnToActiveCall",
  [
    "WALogger",
    "WAWebPipController",
    "WAWebVoipCallStateUtils",
    "WAWebVoipMoveCallHere",
    "WAWebVoipUiDocPipPortalContainer.react",
    "WAWebVoipUiPopoutWindowPortalContainer.react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(t, n) {
      var a = o("WAWebVoipCallStateUtils").isCallIncomingForRole(
        t == null ? void 0 : t.getState(),
        t == null ? void 0 : t.outgoing,
      );
      return !a &&
        (o(
          "WAWebVoipUiPopoutWindowPortalContainer.react",
        ).getIsCallActiveInPopoutWindow() ||
          o("WAWebVoipUiDocPipPortalContainer.react").getIsDocPipWindowOpen())
        ? (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: returning to call from ICCE, reclaiming external surface",
              ])),
          ),
          o("WAWebVoipMoveCallHere").moveCallHere(),
          !0)
        : n == null
          ? (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ICCE call already active but no call log to reopen",
                ])),
            ),
            !1)
          : (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: opening call miniplayer from ICCE",
                ])),
            ),
            r("WAWebPipController").openVoipUiPiP(n),
            !0);
    }
    l.returnToActiveCall = c;
  },
  98,
);
