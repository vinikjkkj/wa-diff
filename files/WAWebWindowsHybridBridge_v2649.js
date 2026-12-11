__d(
  "WAWebWindowsHybridBridge.v2649",
  [
    "WAWebBuildConstants",
    "WAWebWindowsHybridAppActivationBridge.v2649",
    "WAWebWindowsHybridBridgeAbProps.v2649",
    "WAWebWindowsHybridBridgeBrowserExtensions.v2649",
    "WAWebWindowsHybridBridgeConnection.v2649",
    "WAWebWindowsHybridBridgeContacts.v2649",
    "WAWebWindowsHybridBridgeDebugFeatures.v2649",
    "WAWebWindowsHybridBridgeLinksPreview.v2649",
    "WAWebWindowsHybridBridgeMediaFiles.v2649",
    "WAWebWindowsHybridBridgeMediaTranscoder.v2649",
    "WAWebWindowsHybridBridgeMetaConfig.v2649",
    "WAWebWindowsHybridBridgeNativeAppState.v2649",
    "WAWebWindowsHybridBridgeOds.v2649",
    "WAWebWindowsHybridBridgePictures.v2649",
    "WAWebWindowsHybridBridgePreferences.v2649",
    "WAWebWindowsHybridBridgeRateTheApp.v2649",
    "WAWebWindowsHybridBridgeRingtone.v2649",
    "WAWebWindowsHybridBridgeScalingControl.v2649",
    "WAWebWindowsHybridBridgeSharesheet.v2649",
    "WAWebWindowsHybridBridgeSystemIntegrations.v2649",
    "WAWebWindowsHybridBridgeTouchpadFix.v2649",
    "WAWebWindowsHybridBridgeVoip.v2649",
    "WAWebWindowsHybridBridgeWam.v2649",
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
            "WAWebWindowsHybridBridgeAbProps.v2649",
          ).WindowsHybridBridgeAbProps_v2649)(a));
        var i = e.hostObjects.WamBridge;
        i != null &&
          (this.wam = new (o(
            "WAWebWindowsHybridBridgeWam.v2649",
          ).WindowsHybridBridgeWam_v2649)(i));
        var l = e.hostObjects.PreferencesBridge;
        l &&
          (this.$1 = new (o(
            "WAWebWindowsHybridBridgePreferences.v2649",
          ).WindowsHybridBridgePreferences_v2649)(l));
        var s = e.hostObjects.ScalingControlBridge;
        s &&
          (this.scalingControl = new (o(
            "WAWebWindowsHybridBridgeScalingControl.v2649",
          ).WindowsHybridBridgeScalingControl_v2649)(s));
        var u = e.hostObjects.OdsBridge;
        u != null &&
          ((this.ods = new (o(
            "WAWebWindowsHybridBridgeOds.v2649",
          ).WindowsHybridBridgeOds_v2649)(u)),
          this.ods.initialize());
        var c = e.hostObjects.PicturesBridge;
        c &&
          (this.pictures = new (o(
            "WAWebWindowsHybridBridgePictures.v2649",
          ).WindowsHybridBridgePictures_v2649)(c));
        var d = e.hostObjects.DebugFeaturesBridge,
          m = n("cr:17220") == null ? void 0 : n("cr:17220").debugFeaturesMock;
        d != null
          ? (this.$4 = new (o(
              "WAWebWindowsHybridBridgeDebugFeatures.v2649",
            ).WindowsHybridBridgeDebugFeatures_v2649)(d))
          : m != null;
        var p = e.hostObjects.VoipBridge,
          _ = e.hostObjects.VoipSignalingBridge;
        (p &&
          _ &&
          (this.voip = new (o(
            "WAWebWindowsHybridBridgeVoip.v2649",
          ).VoipWinRTBridge_v2649)(p, _)),
          (this.$5 = new (o(
            "WAWebWindowsHybridBridgeRateTheApp.v2649",
          ).WAWebWindowsHybridBridgeRateTheApp_v2649)(
            e.hostObjects.RateAppBridge,
          )),
          (this.$3 = new (o(
            "WAWebWindowsHybridBridgeConnection.v2649",
          ).WindowsHybridBridgeConnection_v2649)(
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
            "WAWebWindowsHybridBridgeTouchpadFix.v2649",
          ).WindowsHybridBridgeTouchpadFix_v2649)(e.hostObjects.TouchpadFix)),
          (this.linksPreview = new (o(
            "WAWebWindowsHybridBridgeLinksPreview.v2649",
          ).WindowsHybridBridgeLinksPreview_v2649)(
            e.hostObjects.LinksPreviewBridge,
          )));
        try {
          var f = e.hostObjects.sync.PopulatedContactsBridge,
            g = e.hostObjects.PopulatedContactsBridge;
          g != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2649",
            ).WindowsHybridBridgeContacts_v2649)(g, f, !0));
        } catch (t) {
          var h = e.hostObjects.ContactsBridge;
          h != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2649",
            ).WindowsHybridBridgeContacts_v2649)(
              h,
              e.hostObjects.sync.ContactsBridge,
              !1,
            ));
        }
        this.sqlite = e.hostObjects.SQLiteBridge;
        var y = e.hostObjects.MediaFilesBridge;
        y != null &&
          (this.mediaFiles = new (o(
            "WAWebWindowsHybridBridgeMediaFiles.v2649",
          ).WAWebWindowsHybridBridgeMediaFiles_v2649)(y, e));
        var C = e.hostObjects.SharesheetBridge;
        C != null &&
          (this.sharesheetBridge = new (o(
            "WAWebWindowsHybridBridgeSharesheet.v2649",
          ).WAWebWindowsHybridBridgeSharesheet_v2649)(C));
        var b = e.hostObjects.AppActivationBridge;
        b != null &&
          (this.appActivationBridge = new (o(
            "WAWebWindowsHybridAppActivationBridge.v2649",
          ).WindowsHybridAppActivationBridge_v2649)(b));
        var v = e.hostObjects.NativeAppStateBridge,
          S = e.hostObjects.sync.NativeAppStateBridge;
        v != null &&
          (this.nativeAppStateBridge = new (o(
            "WAWebWindowsHybridBridgeNativeAppState.v2649",
          ).WindowsHybridBridgeNativeAppState_v2649)(v, S));
        var R = e.hostObjects.SystemIntegrationsBridge;
        R &&
          (this.systemIntegrationsBridge = new (o(
            "WAWebWindowsHybridBridgeSystemIntegrations.v2649",
          ).WindowsHybridBridgeSystemIntegrations_v2649)(R));
        var L = e.hostObjects.BrowserExtensionsBridge;
        L &&
          (this.browserExtensionsBridge = new (o(
            "WAWebWindowsHybridBridgeBrowserExtensions.v2649",
          ).WindowsHybridBridgeBrowserExtensions_v2649)(L));
        var E = e.hostObjects.MediaTranscodingBridge;
        E &&
          (this.mediaTranscodeBridge = new (o(
            "WAWebWindowsHybridBridgeMediaTranscoder.v2649",
          ).WindowsHybridBridgeMediaTranscoder_v2649)(e, E));
        var k = e.hostObjects.RingtoneBridge;
        k != null &&
          (this.ringtoneBridge = new (o(
            "WAWebWindowsHybridBridgeRingtone.v2649",
          ).WindowsHybridBridgeRingtone_v2649)(k));
        var I = e.hostObjects.MetaConfigBridge;
        (I != null &&
          ((this.metaConfig = new (o(
            "WAWebWindowsHybridBridgeMetaConfig.v2649",
          ).WindowsHybridBridgeMetaConfig_v2649)(I)),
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
    l.WindowsHybridBridge_v2649 = e;
  },
  98,
);
