__d(
  "AdsEventsManagerFreeCapigStringUtils",
  [
    "fbt",
    "CAPICPAUpsellStatsConstants",
    "CAPIFreeCapigUpsellCopy",
    "CapigUrlConstants",
    "GeoLink.react",
    "GeoPopover.react",
    "GeoTooltip.react",
    "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function () {
        var e = u.jsx(r("GeoPopover.react"), {
            content: o(
              "CAPIFreeCapigUpsellCopy",
            ).getCAPICPAValuePropTooltipContent(),
            isSticky: !1,
            position: "right",
            children: u.jsx("strong", {
              style: { borderBottom: "1px dotted #000" },
              children: s._(/*BTDS*/ "", [
                s._param(
                  "percentage",
                  o("CAPICPAUpsellStatsConstants").getCAPICPAReductionPercent(),
                ),
              ]),
            }),
          }),
          t = u.jsx(r("GeoTooltip.react"), {
            content: o(
              "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
            ).getCAPIForWebTermsTooltipContent(),
            children: u.jsx(r("GeoLink.react"), {
              children: o("CAPIFreeCapigUpsellCopy").SEE_TERMS_LABEL,
            }),
          });
        return s._(/*BTDS*/ "", [
          s._param("cpa-reduction-message", e),
          s._param("see-terms", t),
        ]);
      },
      d = function () {
        var e = u.jsx(r("GeoTooltip.react"), {
            content: o(
              "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
            ).getCAPIForWebTermsTooltipContent(),
            children: u.jsx(r("GeoLink.react"), {
              children: o("CAPIFreeCapigUpsellCopy").SEE_TERMS_LABEL,
            }),
          }),
          t = u.jsx(r("GeoLink.react"), {
            href: o("CapigUrlConstants").CAPIG_LEARN_HOW_IT_WORKS_URL,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
          n = u.jsx(r("GeoLink.react"), {
            href: o("CapigUrlConstants").CAPIG_WEB_CONVERSIONS_API_URL,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          });
        return s._(/*BTDS*/ "", [
          s._param("business-manager-link", n),
          s._param("see-terms", e),
          s._param("learn-how-it-works", t),
          s._implicitParam(
            "=m1",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      },
      m = function () {
        var e = u.jsx(r("GeoTooltip.react"), {
            content: o(
              "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
            ).getCAPIForWebTermsTooltipContent(),
            children: u.jsx(r("GeoLink.react"), {
              children: o("CAPIFreeCapigUpsellCopy").SEE_TERMS_LABEL,
            }),
          }),
          t = u.jsx(r("GeoLink.react"), {
            href: o("CapigUrlConstants").CAPIG_LEARN_HOW_IT_WORKS_URL,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
          n = u.jsx(r("GeoLink.react"), {
            href: o("CapigUrlConstants").CAPIG_WEB_CONVERSIONS_API_URL,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          });
        return s._(/*BTDS*/ "", [
          s._param("business-manager-link", n),
          s._param("see-terms", e),
          s._param("learn-how-it-works", t),
        ]);
      },
      p = function () {
        var e = u.jsx(r("GeoTooltip.react"), {
            content: o(
              "SignalsConversionsAPICapigIntegrationsSetupTileDetails",
            ).getCAPIForWebTermsTooltipContent(),
            children: u.jsx(r("GeoLink.react"), {
              children: o("CAPIFreeCapigUpsellCopy").SEE_TERMS_LABEL,
            }),
          }),
          t = u.jsx(r("GeoLink.react"), {
            href: o("CapigUrlConstants").CAPIG_LEARN_HOW_IT_WORKS_URL,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          });
        return s._(/*BTDS*/ "", [
          s._param("see-terms", e),
          s._param("learn-how-it-works", t),
          s._implicitParam(
            "=m1",
            u.jsx("strong", { children: s._(/*BTDS*/ "") }),
          ),
        ]);
      };
    ((l.getBusinessLevelFreeCapigCheckBoxLabel = c),
      (l.getDataSourceCreationBusinessLevelFreeCapigCheckBoxLabel = d),
      (l.getDataSourceCreationBusinessLevelFreeCapigOptedInDescription = m),
      (l.getDataSourceCreationDatasetLevelFreeCapigCheckBoxLabel = p));
  },
  226,
);
