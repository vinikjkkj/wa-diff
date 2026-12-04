__d(
  "WamMdExpansionAgentBrowserMdIdFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8208"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdExpansionAgentBrowserMdIdFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdExpansionAgentBrowserMdIdFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdExpansionAgentBrowserMdIdFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdExpansionAgentBrowserMdIdFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_expansion_agent_browser_md_id",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
