__d(
  "WhatsAppBizxPlatformStepConfigUtils",
  ["GeoSpinner.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      throw new TypeError('"' + e + '" is read-only');
    }
    var u = e || (e = o("react")),
      c = (function () {
        function e(e) {
          var t = this,
            n = e.stepConfig;
          ((this.renderType = "renderer"),
            (this.render = function (e) {
              return t.stepConfig.render(e);
            }),
            (this.stepConfig = n));
        }
        var t = e.prototype;
        return (
          (t.getID = function () {
            return this.stepConfig.id;
          }),
          (t.getMetadata = function () {
            return null;
          }),
          (t.shouldShow = function (t) {
            return this.stepConfig.shouldShow != null
              ? this.stepConfig.shouldShow(t)
              : !0;
          }),
          (t.isDisabled = function (t) {
            return this.stepConfig.isDisabled != null
              ? this.stepConfig.isDisabled(t)
              : !1;
          }),
          (t.isBackDisabled = function () {
            return !1;
          }),
          (t.isIllustrationStep = function () {
            var e;
            return (e = this.stepConfig.isFullScreen) != null ? e : !1;
          }),
          (t.getDisabledHeading = function () {
            return null;
          }),
          (t.getDisabledMessage = function () {
            return null;
          }),
          (t.getLabel = function () {
            return this.stepConfig.label;
          }),
          (t.getTestID = function () {
            var e, t;
            return (e = (t = this.stepConfig) == null ? void 0 : t.testId) !=
              null
              ? e
              : String(this.stepConfig.id);
          }),
          (t.getGeoStepStatus = function () {
            return "pending";
          }),
          e
        );
      })(),
      d = function (t) {
        return new c({ stepConfig: t });
      },
      m = (function () {
        function e(e) {
          var t = e.stepConfig;
          ((this.renderType = "entrypoint"), (this.stepConfig = t));
        }
        var t = e.prototype;
        return (
          (t.getID = function () {
            return this.stepConfig.id;
          }),
          (t.getMetadata = function () {
            return null;
          }),
          (t.shouldShow = function (t) {
            return this.stepConfig.shouldShow != null
              ? this.stepConfig.shouldShow(t)
              : !0;
          }),
          (t.isDisabled = function (t) {
            return this.stepConfig.isDisabled != null
              ? this.stepConfig.isDisabled(t)
              : !1;
          }),
          (t.isBackDisabled = function () {
            return !1;
          }),
          (t.isIllustrationStep = function () {
            var e;
            return (e = this.stepConfig.isFullScreen) != null ? e : !1;
          }),
          (t.getDisabledHeading = function () {
            return null;
          }),
          (t.getDisabledMessage = function () {
            return null;
          }),
          (t.getLabel = function () {
            return this.stepConfig.label;
          }),
          (t.getTestID = function () {
            var e, t;
            return (e = (t = this.stepConfig) == null ? void 0 : t.testId) !=
              null
              ? e
              : String(this.stepConfig.id);
          }),
          (t.getGeoStepStatus = function () {
            return "pending";
          }),
          (t.getStepLoadingComponent = function (t) {
            var e,
              n = this.stepConfig.getStepLoadingComponent;
            return (e = n == null ? void 0 : n(t)) != null
              ? e
              : u.jsx(r("GeoSpinner.react"), { center: !0, loggingName: i.id });
          }),
          (t.getEntryPoint = function (t) {
            return this.stepConfig.getEntryPoint(t);
          }),
          (t.getEntryPointParams = function (t) {
            return this.stepConfig.getEntryPointParams(t);
          }),
          (t.getBizxPlatformStepComponentProps = function (t) {
            var e, n, r;
            return (e =
              (n = (r = this.stepConfig).getBizxPlatformStepComponentProps) ==
              null
                ? void 0
                : n.call(r, t)) != null
              ? e
              : t;
          }),
          e
        );
      })(),
      p = function (t) {
        return new m({ stepConfig: t });
      };
    ((l.convertConfigToController = d),
      (l.convertEntryPointConfigToController = p));
  },
  98,
);
