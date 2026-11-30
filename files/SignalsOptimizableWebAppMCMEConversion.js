__d(
  "SignalsOptimizableWebAppMCMEConversion",
  [
    "AdsPixelStatusEnum",
    "DateTime",
    "SignalsWebsiteOptimizableConversionBase",
    "SignalsWebsiteOptimizableConversionBaseTypeEnum",
    "SignalsWebsiteOptimizableConversionEventBase",
    "SignalsWebsiteOptimizableCustomConversionBase",
    "SignalsWebsiteOptimizableSourceStatus",
    "immutable",
    "signalsNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 100,
      s = r("immutable").Record(
        babelHelpers.extends(
          {},
          r("SignalsWebsiteOptimizableConversionBase"),
          o("SignalsWebsiteOptimizableConversionEventBase")
            .SignalsWebsiteOptimizableConversionEventBase,
          o("SignalsWebsiteOptimizableCustomConversionBase")
            .SignalsWebsiteOptimizableCustomConversionBase,
          {
            applicationData: {
              customEventType: "OTHER",
              eventName: "",
              id: "",
              name: "",
              notice_message: null,
              objectStoreUrls: {},
              tooltip_message: null,
            },
            conversionType: r("SignalsWebsiteOptimizableConversionBaseTypeEnum")
              .WEB_APP_MCME_CONVERSION,
            id: "",
            name: "",
            pixelData: {
              customEventType: "OTHER",
              eventName: "",
              id: "",
              name: "",
              rule: null,
            },
          },
        ),
      );
    function u(t, n) {
      var o,
        a,
        i,
        l,
        u,
        c = t.application,
        d = t.id,
        m = t.isArchived,
        p = t.name,
        _ = t.pixel,
        f = (o = (a = n[d]) == null ? void 0 : a.count) != null ? o : 0,
        g =
          (i = (l = n[d]) == null ? void 0 : l.last_fired_time) != null
            ? i
            : null,
        h =
          f > e
            ? r("AdsPixelStatusEnum").ACTIVE
            : r("AdsPixelStatusEnum").INACTIVE;
      return s({
        applicationData: c,
        bapi_domains: (u = n[d]) == null ? void 0 : u.bapi_domains,
        conversionName: p,
        eventActivityStatus: new (r("SignalsWebsiteOptimizableSourceStatus"))(
          g != null && g !== 0
            ? new (r("DateTime"))(
                g,
                r("signalsNow").LOCAL_TIMEZONE_ID,
              ).toISOString()
            : null,
          h,
        ),
        eventVolume: f,
        id: d,
        isArchived: m,
        pixelData: _,
      });
    }
    ((l.SignalsOptimizableWebAppMCMEConversion = s),
      (l.fromSignalsWebAppMCMEConversionData = u));
  },
  98,
);
