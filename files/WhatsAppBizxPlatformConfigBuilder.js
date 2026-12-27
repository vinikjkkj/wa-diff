__d(
  "WhatsAppBizxPlatformConfigBuilder",
  [
    "errorCode",
    "BizMsgPlatformLogger",
    "BizMsgPlatformLoggerFactory",
    "OnePPaidMessagingUtils",
    "WhatsAppBizxPlatformConsoleLogger",
    "WhatsAppBizxPlatformSharedState.flow",
    "WhatsAppBizxPlatformStepConfigUtils",
    "XPlatReactRelayErrorHandling",
    "formatJson",
    "isEmptyObject",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new Set([1357001, 1357057, 1357053, 1357032]);
    function u(t) {
      var n,
        r,
        a = t.source,
        i =
          (n =
            (r = a == null ? void 0 : a.errorCode) != null
              ? r
              : a == null
                ? void 0
                : a.code) != null
            ? n
            : a == null
              ? void 0
              : a.error;
      (i == null || !e.has(i)) &&
        o("XPlatReactRelayErrorHandling").markErrorAsHandled(t);
    }
    var c = function (t) {
        var e = t.direction,
          n = t.nextStep,
          o = t.prevStep;
        return r("WhatsAppBizxPlatformConsoleLogger").info(
          [
            "==========[STEP-NAVIGATION]==========",
            r("formatJson")({ direction: e, nextStep: n, prevStep: o }),
          ].join("\n"),
        );
      },
      d = (function () {
        function e(e) {
          var t = e.appID,
            n = e.deviceType,
            r = e.featureID,
            o = e.loggerID,
            a = e.platformType,
            i = e.qplEvent,
            l = e.relayConfig,
            s = e.renderForMobile,
            u = s === void 0 ? !1 : s,
            d = e.solutionID,
            m = e.useLoggerFactory,
            p = m === void 0 ? !1 : m;
          ((this.stepNavigationCallback = c),
            (this.appID = t),
            (this.featureID = r),
            (this.steps = []),
            (this.loggerID = o),
            (this.stateData = Object.freeze({})),
            (this.staticAppContext = {
              appID: String(this.appID),
              logger: null,
              loggingID: String(this.loggerID),
              platformType: a,
              deviceType: n,
              solutionID: d,
              renderForMobile: u,
            }),
            (this.qplEvent = i),
            (this.useLoggerFactory = p),
            (this.relayConfig = l));
        }
        var t = e.prototype;
        return (
          (t.withInitialState = function (t) {
            return (
              r("isEmptyObject")(this.stateData)
                ? (this.stateData = babelHelpers.extends(
                    { appID: this.appID, featureID: this.featureID },
                    t,
                  ))
                : (this.stateData = babelHelpers.extends(
                    { appID: this.appID, featureID: this.featureID },
                    this.stateData,
                    t,
                  )),
              this
            );
          }),
          (t.withPrefillData = function (t) {
            var e;
            return (
              (this.stateData = babelHelpers.extends(
                {},
                this.stateData,
                ((e = {}),
                (e[o("WhatsAppBizxPlatformSharedState.flow").PREFILL_DATA_KEY] =
                  t),
                e),
              )),
              this
            );
          }),
          (t.stepConfigs = function (t) {
            return (
              (this.steps = t
                .filter(Boolean)
                .map(
                  o("WhatsAppBizxPlatformStepConfigUtils")
                    .convertConfigToController,
                )),
              this
            );
          }),
          (t.stepConfigsWithEntrypoints = function (t) {
            return (
              (this.steps = t.filter(Boolean).map(function (e) {
                return e.getEntryPoint
                  ? o(
                      "WhatsAppBizxPlatformStepConfigUtils",
                    ).convertEntryPointConfigToController(e)
                  : o(
                      "WhatsAppBizxPlatformStepConfigUtils",
                    ).convertConfigToController(e);
              })),
              this
            );
          }),
          (t.addStepConfig = function (t) {
            return (
              t != null &&
                this.steps.push(
                  o(
                    "WhatsAppBizxPlatformStepConfigUtils",
                  ).convertConfigToController(t),
                ),
              this
            );
          }),
          (t.addEntrypointConfig = function (t) {
            return (
              this.steps.push(
                o(
                  "WhatsAppBizxPlatformStepConfigUtils",
                ).convertEntryPointConfigToController(t),
              ),
              this
            );
          }),
          (t.withLoggerMetadata = function (t) {
            return ((this.loggerMetadata = t), this);
          }),
          (t.withStepNavigationCallback = function (t) {
            return (
              (this.stepNavigationCallback = function (e) {
                (c(e), t(e));
              }),
              this
            );
          }),
          (t.withForceOnNextSync = function (t) {
            return ((this.forceOnNextSync = t), this);
          }),
          (t.build = function () {
            var e,
              t,
              n,
              a,
              i,
              l,
              s = this.useLoggerFactory
                ? r("BizMsgPlatformLoggerFactory").getInstance({
                    loggingID: (e = this.loggerID) != null ? e : void 0,
                    event:
                      (t = this.qplEvent) != null
                        ? t
                        : r("qpl")._(806238920, "8728"),
                  })
                : new (r("BizMsgPlatformLogger"))({
                    loggingID: (n = this.loggerID) != null ? n : void 0,
                    event:
                      (a = this.qplEvent) != null
                        ? a
                        : r("qpl")._(806238920, "8728"),
                  });
            return (
              s.addMetadata(
                babelHelpers.extends({}, this.loggerMetadata, {
                  featureID: String(this.featureID),
                }),
              ),
              (this.staticAppContext = babelHelpers.extends(
                {},
                this.staticAppContext,
                { logger: s },
              )),
              {
                featureID: this.featureID,
                steps: this.steps,
                state: this.stateData,
                staticAppContext: this.staticAppContext,
                logger: s,
                stepNavigationCallback: this.stepNavigationCallback,
                relayConfig: (i = this.relayConfig) != null ? i : void 0,
                forceOnNextSync:
                  (l = this.forceOnNextSync) != null ? l : void 0,
                markRelayErrorAsHandled: o(
                  "OnePPaidMessagingUtils",
                ).isOnePPaidMessagingApp(String(this.appID))
                  ? u
                  : void 0,
              }
            );
          }),
          e
        );
      })();
    l.default = d;
  },
  98,
);
