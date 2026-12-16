__d(
  "WAWebWindowsHybridBridge.v2650",
  [
    "WAWebBuildConstants",
    "WAWebWindowsHybridAppActivationBridge.v2650",
    "WAWebWindowsHybridBridgeAbProps.v2650",
    "WAWebWindowsHybridBridgeBrowserExtensions.v2650",
    "WAWebWindowsHybridBridgeConnection.v2650",
    "WAWebWindowsHybridBridgeContacts.v2650",
    "WAWebWindowsHybridBridgeDebugFeatures.v2650",
    "WAWebWindowsHybridBridgeLinksPreview.v2650",
    "WAWebWindowsHybridBridgeMediaFiles.v2650",
    "WAWebWindowsHybridBridgeMediaTranscoder.v2650",
    "WAWebWindowsHybridBridgeMetaConfig.v2650",
    "WAWebWindowsHybridBridgeNativeAppState.v2650",
    "WAWebWindowsHybridBridgeOds.v2650",
    "WAWebWindowsHybridBridgePictures.v2650",
    "WAWebWindowsHybridBridgePreferences.v2650",
    "WAWebWindowsHybridBridgeRateTheApp.v2650",
    "WAWebWindowsHybridBridgeRingtone.v2650",
    "WAWebWindowsHybridBridgeScalingControl.v2650",
    "WAWebWindowsHybridBridgeSharesheet.v2650",
    "WAWebWindowsHybridBridgeSystemIntegrations.v2650",
    "WAWebWindowsHybridBridgeTouchpadFix.v2650",
    "WAWebWindowsHybridBridgeVoip.v2650",
    "WAWebWindowsHybridBridgeWam.v2650",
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
            "WAWebWindowsHybridBridgeAbProps.v2650",
          ).WindowsHybridBridgeAbProps_v2650)(a));
        var i = e.hostObjects.WamBridge;
        i != null &&
          (this.wam = new (o(
            "WAWebWindowsHybridBridgeWam.v2650",
          ).WindowsHybridBridgeWam_v2650)(i));
        var l = e.hostObjects.PreferencesBridge;
        l &&
          (this.$1 = new (o(
            "WAWebWindowsHybridBridgePreferences.v2650",
          ).WindowsHybridBridgePreferences_v2650)(l));
        var s = e.hostObjects.ScalingControlBridge;
        s &&
          (this.scalingControl = new (o(
            "WAWebWindowsHybridBridgeScalingControl.v2650",
          ).WindowsHybridBridgeScalingControl_v2650)(s));
        var u = e.hostObjects.OdsBridge;
        u != null &&
          ((this.ods = new (o(
            "WAWebWindowsHybridBridgeOds.v2650",
          ).WindowsHybridBridgeOds_v2650)(u)),
          this.ods.initialize());
        var c = e.hostObjects.PicturesBridge;
        c &&
          (this.pictures = new (o(
            "WAWebWindowsHybridBridgePictures.v2650",
          ).WindowsHybridBridgePictures_v2650)(c));
        var d = e.hostObjects.DebugFeaturesBridge,
          m = n("cr:17220") == null ? void 0 : n("cr:17220").debugFeaturesMock;
        d != null
          ? (this.$4 = new (o(
              "WAWebWindowsHybridBridgeDebugFeatures.v2650",
            ).WindowsHybridBridgeDebugFeatures_v2650)(d))
          : m != null;
        var p = e.hostObjects.VoipBridge,
          _ = e.hostObjects.VoipSignalingBridge;
        (p &&
          _ &&
          (this.voip = new (o(
            "WAWebWindowsHybridBridgeVoip.v2650",
          ).VoipWinRTBridge_v2650)(p, _)),
          (this.$5 = new (o(
            "WAWebWindowsHybridBridgeRateTheApp.v2650",
          ).WAWebWindowsHybridBridgeRateTheApp_v2650)(
            e.hostObjects.RateAppBridge,
          )),
          (this.$3 = new (o(
            "WAWebWindowsHybridBridgeConnection.v2650",
          ).WindowsHybridBridgeConnection_v2650)(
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
            "WAWebWindowsHybridBridgeTouchpadFix.v2650",
          ).WindowsHybridBridgeTouchpadFix_v2650)(e.hostObjects.TouchpadFix)),
          (this.linksPreview = new (o(
            "WAWebWindowsHybridBridgeLinksPreview.v2650",
          ).WindowsHybridBridgeLinksPreview_v2650)(
            e.hostObjects.LinksPreviewBridge,
          )));
        try {
          var f = e.hostObjects.sync.PopulatedContactsBridge,
            g = e.hostObjects.PopulatedContactsBridge;
          g != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2650",
            ).WindowsHybridBridgeContacts_v2650)(g, f, !0));
        } catch (t) {
          var h = e.hostObjects.ContactsBridge;
          h != null &&
            (this.contacts = new (o(
              "WAWebWindowsHybridBridgeContacts.v2650",
            ).WindowsHybridBridgeContacts_v2650)(
              h,
              e.hostObjects.sync.ContactsBridge,
              !1,
            ));
        }
        this.sqlite = e.hostObjects.SQLiteBridge;
        var y = e.hostObjects.MediaFilesBridge;
        y != null &&
          (this.mediaFiles = new (o(
            "WAWebWindowsHybridBridgeMediaFiles.v2650",
          ).WAWebWindowsHybridBridgeMediaFiles_v2650)(y, e));
        var C = e.hostObjects.SharesheetBridge;
        C != null &&
          (this.sharesheetBridge = new (o(
            "WAWebWindowsHybridBridgeSharesheet.v2650",
          ).WAWebWindowsHybridBridgeSharesheet_v2650)(C));
        var b = e.hostObjects.AppActivationBridge;
        b != null &&
          (this.appActivationBridge = new (o(
            "WAWebWindowsHybridAppActivationBridge.v2650",
          ).WindowsHybridAppActivationBridge_v2650)(b));
        var v = e.hostObjects.NativeAppStateBridge,
          S = e.hostObjects.sync.NativeAppStateBridge;
        v != null &&
          (this.nativeAppStateBridge = new (o(
            "WAWebWindowsHybridBridgeNativeAppState.v2650",
          ).WindowsHybridBridgeNativeAppState_v2650)(v, S));
        var R = e.hostObjects.SystemIntegrationsBridge;
        R &&
          (this.systemIntegrationsBridge = new (o(
            "WAWebWindowsHybridBridgeSystemIntegrations.v2650",
          ).WindowsHybridBridgeSystemIntegrations_v2650)(R));
        var L = e.hostObjects.BrowserExtensionsBridge;
        L &&
          (this.browserExtensionsBridge = new (o(
            "WAWebWindowsHybridBridgeBrowserExtensions.v2650",
          ).WindowsHybridBridgeBrowserExtensions_v2650)(L));
        var E = e.hostObjects.MediaTranscodingBridge;
        E &&
          (this.mediaTranscodeBridge = new (o(
            "WAWebWindowsHybridBridgeMediaTranscoder.v2650",
          ).WindowsHybridBridgeMediaTranscoder_v2650)(e, E));
        var k = e.hostObjects.RingtoneBridge;
        k != null &&
          (this.ringtoneBridge = new (o(
            "WAWebWindowsHybridBridgeRingtone.v2650",
          ).WindowsHybridBridgeRingtone_v2650)(k));
        var I = e.hostObjects.MetaConfigBridge;
        (I != null &&
          ((this.metaConfig = new (o(
            "WAWebWindowsHybridBridgeMetaConfig.v2650",
          ).WindowsHybridBridgeMetaConfig_v2650)(I)),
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
    l.WindowsHybridBridge_v2650 = e;
  },
  98,
);
