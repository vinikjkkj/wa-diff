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
    function c(t, n, a, i) {
      if (
        (i === void 0 &&
          (i = o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled),
        !!i())
      ) {
        var l = m(),
          s = l.identity;
        if (s == null) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-peer-invite] connect step skipped: linked Muse unknown",
              ])),
          );
          return;
        }
        var c = function () {
          return i() && p(l, m());
        };
        if (
          o("WAWebHatchPeerInviteLocalState").hasSeenHatchPeerConnectIntro(s)
        ) {
          a(c);
          return;
        }
        (o("WDSDialogBridge").openWDSDialog(
          u.jsx(r("WAWebHatchPeerConnectIntroDialog.react"), {
            museName: t,
            onGetStarted: function () {
              c() &&
                (o(
                  "WAWebHatchPeerInviteLocalState",
                ).markHatchPeerConnectIntroSeen(s),
                a(c));
            },
          }),
        ),
          o("WAWebHatchConnectionsLogging").logHatchConnectionIntro(n));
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
