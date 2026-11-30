__d(
  "AdsCampaignGroupDerivedPaths",
  ["$InternalEnum", "generatePaths"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        ACTIVITY_STATUS: "activity_status",
        ALLOWED_STATUSES: "allowedStatuses",
        BOOSTED_COMPONENT_CLIENT_APP_ID: "boostedComponentClientAppID",
        BOOSTED_COMPONENT_PRODUCT: "boostedComponentProduct",
      }),
      s = Object.freeze(
        Object.fromEntries(
          e.members().map(function (t) {
            return [e.getName(t), t.valueOf()];
          }),
        ),
      ),
      u = [
        { pathKeys: [], expandsTo: s },
        {
          pathKeys: ["ACTIVITY_STATUS"],
          expandsTo: { LABEL: "label", STATUS: "status", SUB_TEXT: "subText" },
        },
      ],
      c = r("generatePaths")(u),
      d = c;
    l.default = d;
  },
  98,
);
