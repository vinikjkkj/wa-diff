__d(
  "WhatsAppAdsManagerOnboardingIntegrityFbts",
  [
    "fbt",
    "GeoLink.react",
    "URI",
    "XBusinessSettingsControllerRouteBuilder",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = function (n, o) {
        return s._(/*BTDS*/ "", [
          s._param(
            "update business details link",
            c.jsx(r("GeoLink.react"), {
              href: new (e || (e = r("URI")))(
                r("XBusinessSettingsControllerRouteBuilder")
                  .buildUri({ tab: "info", business_id: n != null ? n : "" })
                  .setSubDomain("business"),
              ),
              target: "_blank",
              onClick: o,
              children: "Update business details",
            }),
          ),
        ]);
      };
    ((l.BUSINESS_INFO_STEP_LABEL = d),
      (l.MISSING_BUSINESS_DETAILS_ERROR_TITLE = m),
      (l.MISSING_BUSINESS_DETAILS_ERROR_DESCRIPTION = p),
      (l.missingBusinessDetailsErrorMessage = _));
  },
  226,
);
