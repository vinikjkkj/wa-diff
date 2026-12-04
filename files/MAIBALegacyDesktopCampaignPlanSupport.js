__d(
  "MAIBALegacyDesktopCampaignPlanSupport",
  [
    "ALToolTab",
    "AutoLoggingToolEnum",
    "AutoLoggingToolTabEnum",
    "MAIBACampaignPlanRowSlotContext",
    "MAIBALegacyDesktopCampaignPlanCapability",
    "MAIBALegacyDesktopCampaignPlanRow.react",
    "MAIBASurfaceContext",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.children,
        n = o("MAIBASurfaceContext").useMAIBASurfaceContext(),
        a = n.autoLoggingTool,
        i = o("ALToolTab").getCurrentToolTab(),
        l = i.tab;
      return o(
        "MAIBALegacyDesktopCampaignPlanCapability",
      ).isLegacyDesktopCampaignPlanSurface(
        a == null ? null : r("AutoLoggingToolEnum").getName(a),
        l == null ? null : r("AutoLoggingToolTabEnum").getName(l),
      )
        ? s.jsx(
            o("MAIBACampaignPlanRowSlotContext").MAIBACampaignPlanRowSlotContext
              .Provider,
            {
              value: r("MAIBALegacyDesktopCampaignPlanRow.react"),
              children: t,
            },
          )
        : t;
    }
    ((u.displayName = u.name + " [from " + i.id + "]"),
      (l.MAIBALegacyDesktopCampaignPlanProvider = u));
  },
  98,
);
