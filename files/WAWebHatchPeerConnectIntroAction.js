__d(
  "WAWebHatchPeerConnectIntroAction",
  [
    "WALogger",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchFrontendGating",
    "WAWebHatchM2MConsentStatus",
    "WAWebHatchPeerConnectIntroDialog.react",
    "WAWebHatchPeerInviteLocalState",
    "WAWebHatchVmConnection",
    "WAWebNoop",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = { dismissOnWindowResize: !1 };
    function d(t, n, a, i, l, s, d) {
      if (
        (l === void 0 &&
          (l = o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled),
        !l())
      ) {
        s == null || s("other");
        return;
      }
      var m = p(),
        f = m.identity;
      if (f == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[hatch-peer-invite] connect step skipped: linked Muse unknown",
            ])),
        );
        return;
      }
      var g = function () {
          return l() && _(m, p());
        },
        h = function () {
          var e = o(
            "WAWebHatchM2MConsentStatus",
          ).isHatchM2MConsentReadRunning();
          (o("WAWebHatchM2MConsentStatus").continueAfterHatchM2MConsent(
            function () {
              g() && i(g);
            },
            function () {
              return s == null ? void 0 : s("other");
            },
          ),
            !e &&
              o("WAWebHatchM2MConsentStatus").isHatchM2MConsentReadRunning() &&
              (d == null || d()));
        };
      if (o("WAWebHatchPeerInviteLocalState").hasSeenHatchPeerConnectIntro(f)) {
        h();
        return;
      }
      (o("WDSDialogBridge").openWDSDialogWithLifetime(
        u.jsx(r("WAWebHatchPeerConnectIntroDialog.react"), {
          museName: t,
          onClose: function () {
            g() &&
              o("WAWebHatchPeerInviteLocalState").markHatchPeerConnectIntroSeen(
                f,
              );
          },
          onGetStarted: function () {
            if (!l()) {
              s == null || s("cancelled");
              return;
            }
            g() &&
              (o(
                "WAWebHatchPeerInviteLocalState",
              ).markHatchPeerConnectIntroSeen(f),
              h());
          },
        }),
        r("WAWebNoop"),
        null,
        c,
      ),
        o("WAWebHatchConnectionsLogging").logHatchConnectionIntro(n, a));
    }
    function m(e) {
      return (
        o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled() &&
        e === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function p() {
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
    function _(e, t) {
      return (
        e.epoch === t.epoch &&
        e.generation === t.generation &&
        e.identity === t.identity
      );
    }
    ((l.continueAfterHatchPeerConnectIntro = d),
      (l.isHatchPeerConnectStillCurrent = m));
  },
  98,
);
