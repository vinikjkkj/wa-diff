__d(
  "PartnerIntegrationFBConvServiceAWSReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            endpointOrigin: n.endpointOrigin,
            isAWSConnected: !1,
          });
        },
      },
      l = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isEnabledAdvancedMatching: n.isAdvancedMatchingEnabled,
          });
        },
      },
      s = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isEnabledHealthMonitoring: n.isHealthMonitoringEnabled,
          });
        },
      },
      u = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            hostingRegion: n.hostingRegion,
          });
        },
      },
      c = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            installationStart: n.installationStart,
          });
        },
      },
      d = {
        reduce: function (t) {
          return babelHelpers.extends({}, t, { isAWSConnected: !0 });
        },
      },
      m = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isConfigUpdateInProgress: n.isConfigUpdateInProgress,
          });
        },
      },
      p = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            endpointPrefix: n.endpointPrefix,
          });
        },
      },
      _ = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, { instanceType: n.instanceType });
        },
      },
      f = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isMigratingInstance: n.isMigratingInstance,
          });
        },
      },
      g = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isSGWTermsAccepted: n.isSGWTermsAccepted,
          });
        },
      },
      h = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isNewInstanceOnboarding: n.isNewInstanceOnboarding,
          });
        },
      },
      y = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            autoConfigDatasetIds: n.autoConfigDatasetIds,
          });
        },
      },
      C = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            skipInstanceTypeSelectionStep: n.skipInstanceTypeSelectionStep,
          });
        },
      },
      b = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            isOnboardingByBusiness: n.isOnboardingByBusiness,
          });
        },
      },
      v = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, {
            experimentSelectedPartnerOption: n.experimentSelectedPartnerOption,
          });
        },
      };
    ((i.onUpdateEndpointOriginAction = e),
      (i.onUpdateEnableAdvancedmatchingAction = l),
      (i.onUpdateEnableHealthMonitoringAction = s),
      (i.onUpdateHostingRegionAction = u),
      (i.onUpdateInstallationStartAction = c),
      (i.onConnectAWS = d),
      (i.onUpdateConfigUpdateInProgress = m),
      (i.onUpdateEndpointPrefix = p),
      (i.onUpdateInstanceType = _),
      (i.onUpdateIsMigratingInstance = f),
      (i.onUpdateIsSGWTermsAccepted = g),
      (i.onUpdateIsNewInstanceOnboarding = h),
      (i.onUpdateAutoConfigDatasetIds = y),
      (i.onUpdateSkipInstanceTypeSelectionStep = C),
      (i.onUpdateIsOnboardingByBusiness = b),
      (i.onUpdateExperimentSelectedPartnerOption = v));
  },
  66,
);
