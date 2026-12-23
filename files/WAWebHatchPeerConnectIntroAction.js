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
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = { dismissOnWindowResize: !1 };
    function d(t, n, a, i, l, s, d, m, f) {
      if (
        (l === void 0 &&
          (l = o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled),
        !l())
      ) {
        s == null || s("other");
        return;
      }
      var g = p(),
        h = g.identity;
      if (h == null) {
        (o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[hatch-peer-invite] connect step skipped: linked Muse unknown",
            ])),
        ),
          f == null || f("other"));
        return;
      }
      var y = function () {
          return l() && _(g, p());
        },
        C = function () {
          var e = o(
            "WAWebHatchM2MConsentStatus",
          ).isHatchM2MConsentReadRunning();
          (o("WAWebHatchM2MConsentStatus").continueAfterHatchM2MConsent(
            function () {
              y() ? i(y) : f == null || f("cancelled");
            },
            function () {
              return s == null ? void 0 : s("other");
            },
            function () {
              return f == null ? void 0 : f("cancelled");
            },
          ),
            !e &&
              o("WAWebHatchM2MConsentStatus").isHatchM2MConsentReadRunning() &&
              (d == null || d()));
        };
      if (o("WAWebHatchPeerInviteLocalState").hasSeenHatchPeerConnectIntro(h)) {
        C();
        return;
      }
      var b = !1,
        v = function () {
          var e = b;
          return ((b = !0), !e);
        };
      (o("WDSDialogBridge").openWDSDialogWithLifetime(
        u.jsx(r("WAWebHatchPeerConnectIntroDialog.react"), {
          museName: t,
          onClose: function () {
            (y() &&
              o("WAWebHatchPeerInviteLocalState").markHatchPeerConnectIntroSeen(
                h,
              ),
              v() && (f == null || f("cancelled")));
          },
          onGetStarted: function () {
            if (v()) {
              if (!l()) {
                s == null || s("cancelled");
                return;
              }
              if (!y()) {
                f == null || f("cancelled");
                return;
              }
              (o(
                "WAWebHatchPeerInviteLocalState",
              ).markHatchPeerConnectIntroSeen(h),
                C());
            }
          },
        }),
        function () {
          return queueMicrotask(function () {
            v() && (f == null || f("cancelled"));
          });
        },
        null,
        c,
      ),
        o("WAWebHatchConnectionsLogging").logHatchConnectionIntro(n, a, m));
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
