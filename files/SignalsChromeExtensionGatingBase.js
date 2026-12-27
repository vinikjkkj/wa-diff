__d(
  "SignalsChromeExtensionGatingBase",
  [
    "MSHMinimumVersionSupport",
    "SignalsChromeExtensionDataProvider",
    "UserAgent",
    "gkx",
    "shouldShowTestTreatmentWithoutExperiment",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 4,
      s = 0,
      u = 8,
      c = { major: 5, minor: 7, patch: 0 },
      d = { major: 5, minor: 15, patch: 1 };
    function m(t) {
      return t.major !== e
        ? t.major > e
        : t.minor !== s
          ? t.minor > s
          : t.patch >= u;
    }
    function p(e) {
      var t =
        e === void 0
          ? r("SignalsChromeExtensionDataProvider")().extensionVersion
          : e;
      if (t == null) return !1;
      var n = o("MSHMinimumVersionSupport").parseMSHExtensionVersion(t);
      return n != null && m(n);
    }
    function _(e) {
      return o(
        "MSHMinimumVersionSupport",
      ).getIsExtensionVersionAtFeatureMinimum(
        e,
        r("SignalsChromeExtensionDataProvider")().extensionVersion,
      );
    }
    function f(e) {
      var t = r("SignalsChromeExtensionDataProvider")(),
        n = t.extensionVersion;
      if (n == null) return !0;
      var a = o("MSHMinimumVersionSupport").parseMSHExtensionVersion(n);
      return (
        a != null &&
        o("MSHMinimumVersionSupport").isExtensionVersionAtLeast(a, e)
      );
    }
    function g() {
      return f(c);
    }
    function h() {
      return f(d);
    }
    function y() {
      return (
        o(
          "shouldShowTestTreatmentWithoutExperiment",
        ).shouldShowTestTreatmentWithoutExperiment() || r("gkx")("11873")
      );
    }
    function C() {
      return (
        r("UserAgent").isBrowser("Edge (Chromium Based)") ||
        r("UserAgent").isBrowser("Edge PWA (Chromium Based)")
      );
    }
    function b() {
      return (
        r("UserAgent").isBrowser("Opera") ||
        r("UserAgent").isBrowser("Yandex Browser")
      );
    }
    function v() {
      return !!(r("UserAgent").isBrowser("Chrome") || C() || b());
    }
    ((l.getIsSignalsChromeExtensionVersionSupported = p),
      (l.getIsSupportedSignalsChromeExtensionVersion = _),
      (l.getIsSignalsChromeExtensionVersionSupportedForAdCreation = g),
      (l.getIsSignalsChromeExtensionVersionSupportedForAMAdCreation = h),
      (l.getIsBusinessEligibleForMSHAutomation = y),
      (l.getIsUsingEdgeBrowser = C),
      (l.getIsUsingSupportedBrowser = v));
  },
  98,
);
