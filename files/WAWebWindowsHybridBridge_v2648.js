__d(
  "WAWebWindowsHybridBridge.v2648",
  [
    "WAWebBuildConstants",
    "WAWebWindowsHybridAppActivationBridge.v2648",
    "WAWebWindowsHybridBridgeAbProps.v2648",
    "WAWebWindowsHybridBridgeBrowserExtensions.v2648",
    "WAWebWindowsHybridBridgeConnection.v2648",
    "WAWebWindowsHybridBridgeContacts.v2648",
    "WAWebWindowsHybridBridgeDebugFeatures.v2648",
    "WAWebWindowsHybridBridgeLinksPreview.v2648",
    "WAWebWindowsHybridBridgeMediaFiles.v2648",
    "WAWebWindowsHybridBridgeMediaTranscoder.v2648",
    "WAWebWindowsHybridBridgeMetaConfig.v2648",
    "WAWebWindowsHybridBridgeNativeAppState.v2648",
    "WAWebWindowsHybridBridgeOds.v2648",
    "WAWebWindowsHybridBridgePictures.v2648",
    "WAWebWindowsHybridBridgePreferences.v2648",
    "WAWebWindowsHybridBridgeRateTheApp.v2648",
    "WAWebWindowsHybridBridgeRingtone.v2648",
    "WAWebWindowsHybridBridgeScalingControl.v2648",
    "WAWebWindowsHybridBridgeSharesheet.v2648",
    "WAWebWindowsHybridBridgeSystemIntegrations.v2648",
    "WAWebWindowsHybridBridgeTouchpadFix.v2648",
    "WAWebWindowsHybridBridgeVoip.v2648",
    "WAWebWindowsHybridBridgeWam.v2648",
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
            "WAWebWindowsHybridBridgeAbProps.v2648",
          ).WindowsHybridBridgeAbProps_v2648)(a));
        var i = e.hostObjects.WamBridge;
        i != null &&
          (this.wam = new (o(
            "WAWebWindowsHybridBridgeWam.v2648",
          ).WindowsHybridBridgeWam_v2648)(i));
        var l = e.hostObjects.PreferencesBridge;
        l &&
          (this.$1 = new (o(
            "WAWebWindowsHybridBridgePreferences.v2648",
          ).WindowsHybridBridgePreferences_v2648)(l));
        var s = e.hostObjects.ScalingControlBridge;
        s &&
          (this.scalingControl = new (o(
            "WAWebWindowsHybridBridgeScalingControl.v2648",
          ).WindowsHybridBridgeScalingControl_v2648)(s));
        var u = e.hostObjects.OdsBridge;
        u != null &&
          ((this.ods = new (o(
            "WAWebWindowsHybridBridgeOds.v2648",
          ).WindowsHybridBridgeOds_v2648)(u)),
          this.ods.initialize());
        var c = e.hostObjects.PicturesBridge;
        c &&
          (this.pictures = new (o(
            "WAWebWindowsHybridBridgePictures.v2648",
          ).WindowsHybridBridgePictures_v2648)(c));
        var d = e.hostObjects.DebugFeaturesBridge,
          m = n("cr:17220") == null ? void 0 : n("cr:17220").debugFeaturesMock;
        d != null
          ? (this.$4 = new (o(
              "WAWebWindowsHybridBridgeDebugFeatures.v2648",
            ).WindowsHybridBridgeDebugFeatures_v2648)(d))
          : m != null;
        var p = e.hostObjects.VoipBridge,
          _ = e.hostObjects.VoipSignalingBridge;
        (p &&
          _ &&
          (this.voip = new (o(
            "WAWebWindowsHybridBridgeVoip.v2648",
          ).VoipWinRTBridge_v2648)(p, _)),
          (this.$5 = new (o(
            "WAWebWindowsHybridBridgeRateTheApp.v2648",
          ).WAWebWindowsHybridBridgeRateTheApp_v2648)(
            e.hostObjects.RateAppBridge,
          )),
          (this.$3 = new (o(
            "WAWebWindowsHybridBridgeConnection.v2648",
          ).WindowsHybridBridgeConnection_v2648)(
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
            "WAWebWindowsHybridBridgeTouchpadFix.v2648",
          ).WindowsHybridBridgeTouchpadFix_v2648)(e.hostObjects.TouchpadFix)),
          (this.linksPreview = new (o(
            "WAWebWindowsHybridBridgeLinksPreview.v2648",
          ).WindowsHybridBridgeLinksPreview_v2648)(
            e.hostObjects.LinksPreviewBridge,
          )));
        try {
          var f = e.hostObjects.sync.PopulatedContactsBridge,
            g = e.hostObjects.PopulatedContactsBridge;
          g != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2648",
            ).WindowsHybridBridgeContacts_v2648)(g, f, !0));
        } catch (t) {
          var h = e.hostObjects.ContactsBridge;
          h != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2648",
            ).WindowsHybridBridgeContacts_v2648)(
              h,
              e.hostObjects.sync.ContactsBridge,
              !1,
            ));
        }
        this.sqlite = e.hostObjects.SQLiteBridge;
        var y = e.hostObjects.MediaFilesBridge;
        y != null &&
          (this.mediaFiles = new (o(
            "WAWebWindowsHybridBridgeMediaFiles.v2648",
          ).WAWebWindowsHybridBridgeMediaFiles_v2648)(y, e));
        var C = e.hostObjects.SharesheetBridge;
        C != null &&
          (this.sharesheetBridge = new (o(
            "WAWebWindowsHybridBridgeSharesheet.v2648",
          ).WAWebWindowsHybridBridgeSharesheet_v2648)(C));
        var b = e.hostObjects.AppActivationBridge;
        b != null &&
          (this.appActivationBridge = new (o(
            "WAWebWindowsHybridAppActivationBridge.v2648",
          ).WindowsHybridAppActivationBridge_v2648)(b));
        var v = e.hostObjects.NativeAppStateBridge,
          S = e.hostObjects.sync.NativeAppStateBridge;
        v != null &&
          (this.nativeAppStateBridge = new (o(
            "WAWebWindowsHybridBridgeNativeAppState.v2648",
          ).WindowsHybridBridgeNativeAppState_v2648)(v, S));
        var R = e.hostObjects.SystemIntegrationsBridge;
        R &&
          (this.systemIntegrationsBridge = new (o(
            "WAWebWindowsHybridBridgeSystemIntegrations.v2648",
          ).WindowsHybridBridgeSystemIntegrations_v2648)(R));
        var L = e.hostObjects.BrowserExtensionsBridge;
        L &&
          (this.browserExtensionsBridge = new (o(
            "WAWebWindowsHybridBridgeBrowserExtensions.v2648",
          ).WindowsHybridBridgeBrowserExtensions_v2648)(L));
        var E = e.hostObjects.MediaTranscodingBridge;
        E &&
          (this.mediaTranscodeBridge = new (o(
            "WAWebWindowsHybridBridgeMediaTranscoder.v2648",
          ).WindowsHybridBridgeMediaTranscoder_v2648)(e, E));
        var k = e.hostObjects.RingtoneBridge;
        k != null &&
          (this.ringtoneBridge = new (o(
            "WAWebWindowsHybridBridgeRingtone.v2648",
          ).WindowsHybridBridgeRingtone_v2648)(k));
        var I = e.hostObjects.MetaConfigBridge;
        (I != null &&
          ((this.metaConfig = new (o(
            "WAWebWindowsHybridBridgeMetaConfig.v2648",
          ).WindowsHybridBridgeMetaConfig_v2648)(I)),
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
    l.WindowsHybridBridge_v2648 = e;
  },
  98,
);
