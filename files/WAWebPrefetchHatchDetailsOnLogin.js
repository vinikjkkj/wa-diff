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
      u = !1;
    function c() {
      (o("WAWebHatchFirstFeatureListWait").initHatchFirstFeatureListWait({
        waitMs: e,
      }),
        !s &&
          ((s = !0),
          o("WAWebCmd").Cmd.isMainStreamReadyMd === !0
            ? p()
            : o("WAWebCmd").Cmd.on("main_stream_mode_ready_from_bridge", p),
          o("WAWebCmd").Cmd.hasReceivedInitialChatHistory
            ? d()
            : o("WAWebCmd").Cmd.once("on_initial_chat_synced_from_bridge", d)));
    }
    function d() {
      (o("WAWebPrimaryFeaturesModel").PrimaryFeatures.on(
        "change:aiHatchIntegrationEnabled",
        m,
      ),
        o("WAWebCmd").Cmd.on("ab_props_loaded_from_bridge", m),
        o("WAWebCmd").Cmd.on("on_ab_props_update_from_bridge", m),
        m());
    }
    function m() {
      o("WAWebHatchFrontendGating").isHatchIntegrationEnabled() &&
        (o("WAWebPrimaryFeaturesModel").PrimaryFeatures.off(
          "change:aiHatchIntegrationEnabled",
          m,
        ),
        o("WAWebCmd").Cmd.off("ab_props_loaded_from_bridge", m),
        o("WAWebCmd").Cmd.off("on_ab_props_update_from_bridge", m),
        o("WAWebHatchChannelBootstrap").bootstrapHatchWhenLinked());
    }
    function p() {
      u ||
        ((u = !0),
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
    l.initHatchDetailsPrefetchOnLogin = c;
  },
  98,
);
