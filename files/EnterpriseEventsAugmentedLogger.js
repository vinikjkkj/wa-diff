__d(
  "EnterpriseEventsAugmentedLogger",
  [
    "ActiveContextStore.brands",
    "AugmentedLogger",
    "BizSiteIdentifier.brands",
    "BusinessConsoleDynamicFields",
    "EnterpriseEventsAugLFalcoLoggerGetter",
    "SiteData",
    "augLStandardConsoleLogger",
    "getViewportDimensions",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function () {
        var e,
          t = r("getViewportDimensions").withoutScrollbars();
        return {
          enterprise_id: r("BusinessConsoleDynamicFields").enterprise_id,
          business_id: o("BizSiteIdentifier.brands").getBusinessID(),
          business_person_id: r("BusinessConsoleDynamicFields")
            .business_person_id,
          js_build_revision: r("SiteData").client_revision,
          js_cohort: r("SiteData").pkg_cohort,
          js_push_phase: r("SiteData").push_phase,
          section:
            (e = r("ActiveContextStore.brands").get()) == null
              ? void 0
              : e.pane,
          window_height: t.height,
          window_width: t.width,
        };
      },
      s = o("AugmentedLogger").createLogger(
        "Enterprise",
        e,
        r("EnterpriseEventsAugLFalcoLoggerGetter"),
        { logHook: r("augLStandardConsoleLogger") },
      ),
      u = s;
    l.default = u;
  },
  98,
);
