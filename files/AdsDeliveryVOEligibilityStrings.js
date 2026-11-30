__d(
  "AdsDeliveryVOEligibilityStrings",
  [
    "fbt",
    "AdsLearnMore.react",
    "AdsValueOptimizationUtils",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = function () {
        return s._(/*BTDS*/ "", [
          s._param(
            "Business verification link",
            u.jsx("div", {
              className: "x1y1aw1k",
              children: u.jsx(r("GeoLink.react"), {
                href: "https://www.facebook.com/business/help/2058515294227817",
                target: "_blank",
                children: "Verify your business",
              }),
            }),
          ),
        ]);
      },
      C = function () {
        return s._(/*BTDS*/ "", [
          s._param("new line", u.jsx("br", {})),
          s._param(
            "About maximizing the value",
            u.jsx(r("AdsLearnMore.react"), {
              cmsID: o("AdsValueOptimizationUtils")
                .MAXIMIZE_VALUE_OPTIMIZATION_CMSID,
              label: s._(/*BTDS*/ ""),
            }),
          ),
          s._implicitParam(
            "=m2",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      };
    ((l.PIXEL_INELIGIBLE_VALUE_OPTIMIZATION_HOVER_CARD = c),
      (l.IOS14_INELIGIBLE_VALUE_OPTIMIZATION_HOVER_CARD = d),
      (l.INELIGIBLE_PIXEL_HOVER_CARD = m),
      (l.CAMPAIGN_GROUP_MIN_ROAS_DISABLED_HOVER_CARD = p),
      (l.CAMPAIGN_GROUP_MIN_ROAS_TRUST_TIER_DISABLED_HOVER_CARD = _),
      (l.CAMPAIGN_GROUP_MIN_ROAS_CATALOG_SALES_DISABLED_HOVER_CARD = f),
      (l.DELIVERY_STATUS_ACTIVE = g),
      (l.DELIVERY_STATUS_ACTION_REQUIRED = h),
      (l.getValueOptimizationDisableTooltipContent = y),
      (l.getNPVOtooltipContent = C));
  },
  226,
);
