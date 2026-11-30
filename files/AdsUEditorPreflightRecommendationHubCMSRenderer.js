__d(
  "AdsUEditorPreflightRecommendationHubCMSRenderer",
  ["AdsGetAdsHelpTrayOpenOnClick", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = function (t, n) {
        var e,
          o = (e = n.id) != null ? e : "",
          a = r("AdsGetAdsHelpTrayOpenOnClick")({ helpCenterID: o });
        return s.jsx(r("GeoLink.react"), {
          href: "/business/help/" + o,
          onClick: a,
          target: "_blank",
          children: t,
        });
      };
    l.PFRCMSRenderer = u;
  },
  98,
);
