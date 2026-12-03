__d(
  "WAWebPrefetchHatchDetailsOnLogin",
  [
    "WAWebCmd",
    "WAWebHatchChannelBootstrap",
    "WAWebHatchCvmReadOnlyCanSend",
    "WAWebHatchCvmSecretPref",
    "WAWebHatchFirstFeatureListWait",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebPrimaryFeaturesModel",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 3e4,
      s = !1,
      u = !1,
      c = !1,
      d = !1;
    function m() {
      (o("WAWebHatchFirstFeatureListWait").initHatchFirstFeatureListWait({
        waitMs: e,
      }),
        !s &&
          ((s = !0),
          (u = o("WAWebCmd").Cmd.isMainStreamReadyMd === !0),
          u
            ? p()
            : o("WAWebCmd").Cmd.on(
                "main_stream_mode_ready_from_bridge",
                function () {
                  ((u = !0), p(), f());
                },
              ),
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.on(
            "change:aiHatchIntegrationEnabled",
            function () {
              f();
            },
          ),
          o("WAWebCmd").Cmd.on("on_ab_props_update_from_bridge", function () {
            f();
          }),
          f()));
    }
    function p() {
      d ||
        ((d = !0),
        r(
          "WAWebHatchLinkedStatusManager",
        ).getKnownConfirmedLinkedStatusState() === "unlinked" &&
          o("WAWebHatchCvmSecretPref").clearHatchCvmState(),
        o("WAWebHatchCvmReadOnlyCanSend").watchHatchCvmReadOnlyCanSend(),
        _());
    }
    function _() {
      var e =
        r(
          "WAWebHatchLinkedStatusManager",
        ).getLastConfirmedLinkedStatusState() !== "unlinked";
      r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(function () {
        var t = r(
          "WAWebHatchLinkedStatusManager",
        ).getLastConfirmedLinkedStatusState();
        if (t != null) {
          var n = e;
          ((e = t === "linked"),
            n && !e && o("WAWebHatchCvmSecretPref").clearHatchCvmState());
        }
      });
    }
    function f() {
      c ||
        !u ||
        !o("WAWebHatchFrontendGating").isHatchIntegrationEnabled() ||
        ((c = !0), o("WAWebHatchChannelBootstrap").bootstrapHatchWhenLinked());
    }
    l.initHatchDetailsPrefetchOnLogin = m;
  },
  98,
);
