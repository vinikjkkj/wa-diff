__d(
  "WAWebCustomerManagerWamLogging",
  [
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["attribution"];
    function s(t) {
      var n = t.attribution,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log(
        babelHelpers.extends({}, r, n != null ? c(n) : {}, {
          featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .CUSTOMER_MANAGER,
        }),
      );
    }
    function u() {
      return {
        entryPoint: o(
          "WAWebSMBUserJourneyLogger",
        ).SMBUserJourneyLogger.getEntryPoint(
          o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .CUSTOMER_MANAGER,
        ),
        entryPointDetails: o(
          "WAWebSMBUserJourneyLogger",
        ).SMBUserJourneyLogger.getEntryPointDetails(
          o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .CUSTOMER_MANAGER,
        ),
      };
    }
    function c(e) {
      var t = e.entryPoint,
        n = e.entryPointDetails;
      return {
        entryPoint: t != null ? t : void 0,
        entryPointDetails: n != null ? n : void 0,
        stickyEntryPoint: !1,
      };
    }
    function d(e) {
      return e === "pipeline"
        ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE.CUSTOMER_MANAGER_PIPELINE
        : o("WAWebWamEnumSurfaceType").SURFACE_TYPE.CUSTOMER_MANAGER_LIST;
    }
    ((l.logCustomerManagerJourney = s),
      (l.captureCustomerManagerJourneyAttribution = u),
      (l.viewSurface = d));
  },
  98,
);
