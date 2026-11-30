__d(
  "AdsKPIObjectivesData",
  [
    "fbt",
    "ix",
    "AHGHelpTrayLink2.react",
    "AdsAPIObjectives",
    "AdsConvergenceObjectiveTooltipsStrings",
    "AdsODAXObjectiveStrings",
    "AdsPromotedObjectTypes",
    "AdsTargetingPotentialReachConstant",
    "AdsUniqueMetricsHelpID",
    "AdsUniqueMetricsID",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c,
      d = c || (c = o("react")),
      m = "202557046540920",
      p = "1629235777115312",
      _ = "686575801517987",
      f = "666398006849003",
      g = "175683976191028",
      h = "301780226847564",
      y = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        englishName: "Clicks to Website",
        shortName: s._(/*BTDS*/ ""),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_TRAFFIC_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22397"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      C = babelHelpers.extends({}, y, {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Traffic",
        shortName: s._(/*BTDS*/ ""),
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
      }),
      b = function (t) {
        var e = t.AdsLearnMore;
        return s._(/*BTDS*/ "", [
          s._param("Learn more", d.jsx(e, { cmsID: h })),
        ]);
      },
      v = function () {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m1",
            d.jsx(r("GeoLink.react"), {
              href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      S = babelHelpers.extends({}, C, {
        descReskinV1: b,
        selectorTooltip: b,
        selectorTooltipReskinV1: b,
        selectorTooltipForShortName: b,
      }),
      R = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        englishName: "Conversions",
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_CONVERSIONS_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        iconReskinV1: u("22398"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
        typeaheadSubtitleForPromotedObjectType:
          ((e = {}),
          (e[r("AdsPromotedObjectTypes").MOBILE_APP] = s._(/*BTDS*/ "")),
          e),
      },
      L = babelHelpers.extends({}, R, {
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "");
        },
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
      }),
      E = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Engagement",
        descConvergence: function () {
          return o("AdsConvergenceObjectiveTooltipsStrings")
            .CONVERGENCE_ENGAGEMENT_TOOLTIP;
        },
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        iconReskinV1: u("22391"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipForShortName: function (t) {
          var e = t.AdsLearnMore;
          return s._(/*BTDS*/ "", [
            s._param("Learn more", d.jsx(e, { cmsID: f })),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      k = babelHelpers.extends({}, E, { iconReskinV1: u("377143") }),
      I = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        englishName: "Page Post Engagement",
        shortName: s._(/*BTDS*/ ""),
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22391"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      T = babelHelpers.extends({}, I, {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Post engagement",
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "");
        },
      }),
      D = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Reach",
        shortName: s._(/*BTDS*/ ""),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_REACH_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        iconReskinV1: u("22393"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipForShortName: function (t) {
          var e = t.AdsLearnMore;
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
            s._param("Learn more", d.jsx(e, { cmsID: _ })),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      x = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Page Likes",
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22390"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      $ = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
      },
      P = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "App Installs",
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_APP_INSTALLS_TOOLTIP,
        descReskinV1: function (t) {
          var e = t.AdsLearnMore;
          return s._(/*BTDS*/ "", [
            s._param("Learn more", d.jsx(e, { cmsID: m })),
          ]);
        },
        iconReskinV1: u("22384"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m2",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      N = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Desktop App Installs",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      M = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Mobile App Installs",
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      w = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "App Engagement",
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22383"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      A = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Desktop App Engagement",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      F = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Mobile App Engagement",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      O = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Offer Claims",
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22389"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      B = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Event Responses",
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22386"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      W = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Store Traffic",
        shortName: s._(/*BTDS*/ ""),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_STORE_TRAFFIC_TOOLTIP,
        descReskinV1: function (t) {
          var e = t.AdsLearnMore;
          return s._(/*BTDS*/ "", [
            s._param("Learn more", d.jsx(e, { cmsID: g })),
          ]);
        },
        iconReskinV1: u("22394"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: "",
      },
      q = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Video Views",
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_VIDEO_VIEWS_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22395"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "");
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      U = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Product Catalog Sales",
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("22392"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      V = babelHelpers.extends({}, U, {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Catalog Sales",
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_CATALOG_SALES_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      }),
      H = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        conversionUnit: s._(/*BTDS*/ ""),
        conversionUnits: s._(/*BTDS*/ ""),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_LEAD_GENERATION_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
        englishName: "Lead Generation",
        iconReskinV1: u("22387"),
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipForShortName: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              d.jsx(r("AHGHelpTrayLink2.react"), {
                helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                children: s._(/*BTDS*/ ""),
              }),
            ),
          ]);
        },
      },
      G = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Brand Awareness",
        iconReskinV1: u("22385"),
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_BRAND_AWARENESS_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipForShortName: function (t) {
          var e = t.AdsLearnMore;
          return s._(/*BTDS*/ "", [
            s._param("Learn more", d.jsx(e, { cmsID: p })),
          ]);
        },
        typeaheadSubtitle: s._(/*BTDS*/ ""),
      },
      z = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Messages",
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_MESSAGES_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        iconReskinV1: u("377142"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "", [
            s._param(
              "Meta Accounts",
              o("AdsTargetingPotentialReachConstant")
                .ACCOUNT_CENTER_ACCOUNTS_LINK_TO_UNIQUE_METRICS_ARTICLE,
            ),
          ]);
        },
      },
      j = babelHelpers.extends({}, z, {
        descConvergence: o("AdsConvergenceObjectiveTooltipsStrings")
          .CONVERGENCE_MESSAGES_TOOLTIP,
        descReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
        iconReskinV1: u("377142"),
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
        selectorTooltipReskinV1: function () {
          return s._(/*BTDS*/ "");
        },
      }),
      K = babelHelpers.extends({}, z, {
        descConvergence: v,
        descReskinV1: v,
        iconReskinV1: u("377142"),
        selectorTooltip: v,
        selectorTooltipReskinV1: v,
      }),
      Q = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "No Objective",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      X = {
        name: o("AdsODAXObjectiveStrings").getObjectiveName(
          r("AdsAPIObjectives").OUTCOME_LEADS,
        ),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Outcome Leads",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      Y = {
        name: o("AdsODAXObjectiveStrings").getObjectiveName(
          r("AdsAPIObjectives").OUTCOME_ENGAGEMENT,
        ),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Outcome Engagement",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      J = {
        name: o("AdsODAXObjectiveStrings").getObjectiveName(
          r("AdsAPIObjectives").OUTCOME_SALES,
        ),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Outcome Sales",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      Z = {
        name: o("AdsODAXObjectiveStrings").getObjectiveName(
          r("AdsAPIObjectives").OUTCOME_AWARENESS,
        ),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Outcome Awareness",
        selectorTooltip: function () {
          return s._(/*BTDS*/ "");
        },
      },
      ee = {
        name: s._(/*BTDS*/ ""),
        lowercaseName: s._(/*BTDS*/ ""),
        englishName: "Mixed Objectives",
      },
      te = {
        LINK_CLICKS: y,
        TRAFFIC_GENERATION: C,
        LINK_CLICKS_MESSENGER_OBJECTIVE: S,
        CONVERSIONS: R,
        OFFLINE_CONVERSIONS: L,
        SOCIAL_INTERACTION: E,
        NEW_SOCIAL_INTERACTION_OBJECTIVE: k,
        POST_ENGAGEMENT: I,
        NEW_POST_ENGAGEMENT: T,
        REACH: D,
        PAGE_LIKES: x,
        PROFILE_FOLLOWERS: $,
        APP_INSTALLS: P,
        CANVAS_APP_INSTALLS: N,
        MOBILE_APP_INSTALLS: M,
        APP_ENGAGEMENT: w,
        CANVAS_APP_ENGAGEMENT: A,
        MOBILE_APP_ENGAGEMENT: F,
        OFFER_CLAIMS: O,
        EVENT_RESPONSES: B,
        STORE_VISITS: W,
        VIDEO_VIEWS: q,
        PRODUCT_CATALOG_SALES: U,
        NEW_CATALOG_SALES: V,
        LEAD_GENERATION: H,
        BRAND_AWARENESS: G,
        MESSAGES: z,
        MESSAGES_WITH_INSTAGRAM_AND_WHATSAPP: j,
        MESSAGES_WITH_INSTAGRAM: K,
        NONE: Q,
        OUTCOME_LEADS: X,
        OUTCOME_ENGAGEMENT: Y,
        OUTCOME_SALES: J,
        OUTCOME_AWARENESS: Z,
        MIXED: ee,
      };
    l.default = te;
  },
  226,
);
