__d(
  "WAWebHatchPeerConnectIntroAction",
  [
    "WALogger",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConnectIntroDialog.react",
    "WAWebHatchPeerInviteLocalState",
    "WAWebHatchVmConnection",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t, n, a, i, l) {
      if (
        (l === void 0 &&
          (l = o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled),
        !!l())
      ) {
        var s = m(),
          c = s.identity;
        if (c == null) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] connect step skipped: linked Muse unknown",
              ])),
          );
          return;
        }
        var d = function () {
          return l() && p(s, m());
        };
        if (
          o("WAWebHatchPeerInviteLocalState").hasSeenHatchPeerConnectIntro(c)
        ) {
          i(d);
          return;
        }
        (o("WDSDialogBridge").openWDSDialog(
          u.jsx(r("WAWebHatchPeerConnectIntroDialog.react"), {
            museName: t,
            onGetStarted: function () {
              d() &&
                (o(
                  "WAWebHatchPeerInviteLocalState",
                ).markHatchPeerConnectIntroSeen(c),
                i(d));
            },
          }),
        ),
          o("WAWebHatchConnectionsLogging").logHatchConnectionIntro(n, a));
      }
    }
    function d(e) {
      return (
        o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled() &&
        e === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function m() {
      return {
        epoch: o(
          "WAWebHatchPeerInviteLocalState",
        ).getHatchPeerInviteLocalStateEpoch(),
        generation: o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        identity: o(
          "WAWebHatchPeerInviteLocalState",
        ).readHatchPeerConnectIntroIdentity(),
      };
    }
    function p(e, t) {
      return (
        e.epoch === t.epoch &&
        e.generation === t.generation &&
        e.identity === t.identity
      );
    }
    ((l.continueAfterHatchPeerConnectIntro = c),
      (l.isHatchPeerConnectStillCurrent = d));
  },
  98,
);
