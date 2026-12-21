__d(
  "WAWebWindowsHybridBridge.v2651",
  [
    "WAWebBuildConstants",
    "WAWebWindowsHybridAppActivationBridge.v2651",
    "WAWebWindowsHybridBridgeAbProps.v2651",
    "WAWebWindowsHybridBridgeBrowserExtensions.v2651",
    "WAWebWindowsHybridBridgeConnection.v2651",
    "WAWebWindowsHybridBridgeContacts.v2651",
    "WAWebWindowsHybridBridgeDebugFeatures.v2651",
    "WAWebWindowsHybridBridgeLinksPreview.v2651",
    "WAWebWindowsHybridBridgeMediaFiles.v2651",
    "WAWebWindowsHybridBridgeMediaTranscoder.v2651",
    "WAWebWindowsHybridBridgeMetaConfig.v2651",
    "WAWebWindowsHybridBridgeNativeAppState.v2651",
    "WAWebWindowsHybridBridgeOds.v2651",
    "WAWebWindowsHybridBridgePictures.v2651",
    "WAWebWindowsHybridBridgePreferences.v2651",
    "WAWebWindowsHybridBridgeRateTheApp.v2651",
    "WAWebWindowsHybridBridgeRingtone.v2651",
    "WAWebWindowsHybridBridgeScalingControl.v2651",
    "WAWebWindowsHybridBridgeSharesheet.v2651",
    "WAWebWindowsHybridBridgeSystemIntegrations.v2651",
    "WAWebWindowsHybridBridgeTouchpadFix.v2651",
    "WAWebWindowsHybridBridgeVoip.v2651",
    "WAWebWindowsHybridBridgeWam.v2651",
    "WAWebWindowsStartupWebTimings",
    "cr:17220",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e) {
        var t = this,
          r;
        ((e.hostObjects.options.defaultSyncProxy = !0),
          (e.hostObjects.options.forceAsyncMethodMatches = [
            /Async$/,
            /AsyncWithSpeller$/,
          ]),
          (e.hostObjects.options.ignoreMemberNotFoundError = !0));
        var a = e.hostObjects.AbPropsBridge;
        a != null &&
          (this.abProps = new (o(
            "WAWebWindowsHybridBridgeAbProps.v2651",
          ).WindowsHybridBridgeAbProps_v2651)(a));
        var i = e.hostObjects.WamBridge;
        i != null &&
          (this.wam = new (o(
            "WAWebWindowsHybridBridgeWam.v2651",
          ).WindowsHybridBridgeWam_v2651)(i));
        var l = e.hostObjects.PreferencesBridge;
        l &&
          (this.$1 = new (o(
            "WAWebWindowsHybridBridgePreferences.v2651",
          ).WindowsHybridBridgePreferences_v2651)(l));
        var s = e.hostObjects.ScalingControlBridge;
        s &&
          (this.scalingControl = new (o(
            "WAWebWindowsHybridBridgeScalingControl.v2651",
          ).WindowsHybridBridgeScalingControl_v2651)(s));
        var u = e.hostObjects.OdsBridge;
        u != null &&
          ((this.ods = new (o(
            "WAWebWindowsHybridBridgeOds.v2651",
          ).WindowsHybridBridgeOds_v2651)(u)),
          this.ods.initialize());
        var c = e.hostObjects.PicturesBridge;
        c &&
          (this.pictures = new (o(
            "WAWebWindowsHybridBridgePictures.v2651",
          ).WindowsHybridBridgePictures_v2651)(c));
        var d = e.hostObjects.DebugFeaturesBridge,
          m = n("cr:17220") == null ? void 0 : n("cr:17220").debugFeaturesMock;
        d != null
          ? (this.$4 = new (o(
              "WAWebWindowsHybridBridgeDebugFeatures.v2651",
            ).WindowsHybridBridgeDebugFeatures_v2651)(d))
          : m != null;
        var p = e.hostObjects.VoipBridge,
          _ = e.hostObjects.VoipSignalingBridge;
        (p &&
          _ &&
          (this.voip = new (o(
            "WAWebWindowsHybridBridgeVoip.v2651",
          ).VoipWinRTBridge_v2651)(p, _)),
          (this.$5 = new (o(
            "WAWebWindowsHybridBridgeRateTheApp.v2651",
          ).WAWebWindowsHybridBridgeRateTheApp_v2651)(
            e.hostObjects.RateAppBridge,
          )),
          (this.$3 = new (o(
            "WAWebWindowsHybridBridgeConnection.v2651",
          ).WindowsHybridBridgeConnection_v2651)(
            e.hostObjects.ConnectionBridge,
            function (e) {
              var n;
              return (n = t.abProps) == null
                ? void 0
                : n.acknowledgeExposureLoggedInUserSession(e);
            },
          )),
          (this.$2 = e.hostObjects.ClientKeyBridge),
          (this.serverEncKeySaltBridge = e.hostObjects.ServerEncKeySaltBridge),
          (this.touchpadFix = new (o(
            "WAWebWindowsHybridBridgeTouchpadFix.v2651",
          ).WindowsHybridBridgeTouchpadFix_v2651)(e.hostObjects.TouchpadFix)),
          (this.linksPreview = new (o(
            "WAWebWindowsHybridBridgeLinksPreview.v2651",
          ).WindowsHybridBridgeLinksPreview_v2651)(
            e.hostObjects.LinksPreviewBridge,
          )));
        try {
          var f = e.hostObjects.sync.PopulatedContactsBridge,
            g = e.hostObjects.PopulatedContactsBridge;
          g != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2651",
            ).WindowsHybridBridgeContacts_v2651)(g, f, !0));
        } catch (t) {
          var h = e.hostObjects.ContactsBridge;
          h != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2651",
            ).WindowsHybridBridgeContacts_v2651)(
              h,
              e.hostObjects.sync.ContactsBridge,
              !1,
            ));
        }
        this.sqlite = e.hostObjects.SQLiteBridge;
        var y = e.hostObjects.MediaFilesBridge;
        y != null &&
          (this.mediaFiles = new (o(
            "WAWebWindowsHybridBridgeMediaFiles.v2651",
          ).WAWebWindowsHybridBridgeMediaFiles_v2651)(y, e));
        var C = e.hostObjects.SharesheetBridge;
        C != null &&
          (this.sharesheetBridge = new (o(
            "WAWebWindowsHybridBridgeSharesheet.v2651",
          ).WAWebWindowsHybridBridgeSharesheet_v2651)(C));
        var b = e.hostObjects.AppActivationBridge;
        b != null &&
          (this.appActivationBridge = new (o(
            "WAWebWindowsHybridAppActivationBridge.v2651",
          ).WindowsHybridAppActivationBridge_v2651)(b));
        var v = e.hostObjects.NativeAppStateBridge,
          S = e.hostObjects.sync.NativeAppStateBridge;
        v != null &&
          (this.nativeAppStateBridge = new (o(
            "WAWebWindowsHybridBridgeNativeAppState.v2651",
          ).WindowsHybridBridgeNativeAppState_v2651)(v, S));
        var R = e.hostObjects.SystemIntegrationsBridge;
        R &&
          (this.systemIntegrationsBridge = new (o(
            "WAWebWindowsHybridBridgeSystemIntegrations.v2651",
          ).WindowsHybridBridgeSystemIntegrations_v2651)(R));
        var L = e.hostObjects.BrowserExtensionsBridge;
        L &&
          (this.browserExtensionsBridge = new (o(
            "WAWebWindowsHybridBridgeBrowserExtensions.v2651",
          ).WindowsHybridBridgeBrowserExtensions_v2651)(L));
        var E = e.hostObjects.MediaTranscodingBridge;
        E &&
          (this.mediaTranscodeBridge = new (o(
            "WAWebWindowsHybridBridgeMediaTranscoder.v2651",
          ).WindowsHybridBridgeMediaTranscoder_v2651)(e, E));
        var k = e.hostObjects.RingtoneBridge;
        k != null &&
          (this.ringtoneBridge = new (o(
            "WAWebWindowsHybridBridgeRingtone.v2651",
          ).WindowsHybridBridgeRingtone_v2651)(k));
        var I = e.hostObjects.MetaConfigBridge;
        (I != null &&
          ((this.metaConfig = new (o(
            "WAWebWindowsHybridBridgeMetaConfig.v2651",
          ).WindowsHybridBridgeMetaConfig_v2651)(I)),
          this.metaConfig.initialize()),
          (r = e.hostObjects.WebUpdateBridge) == null ||
            r.updateWebRevision(o("WAWebBuildConstants").VERSION_TERTIARY),
          o("WAWebWindowsStartupWebTimings").markWindowsBridgeReady());
      }
      var t = e.prototype;
      return (
        (t.getPreferences = function () {
          var e;
          return ((e = this.$1) == null || e.initialize(), this.$1);
        }),
        (t.getScalingControl = function () {
          var e;
          return (
            (e = this.scalingControl) == null || e.initialize(),
            this.scalingControl
          );
        }),
        (t.getRateTheApp = function () {
          return this.$5;
        }),
        (t.getClientKeyBridge = function () {
          return this.$2;
        }),
        (t.getDebugFeatures = function () {
          return this.$4;
        }),
        e
      );
    })();
    l.WindowsHybridBridge_v2651 = e;
  },
  98,
);
