__d(
  "CAPIForWebTermsTooltipContent",
  ["fbt", "GeoHintText.react", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/legal/terms",
      d = "https://www.facebook.com/legal/technology_terms";
    function m(e) {
      return u.jsx(r("GeoHintText.react"), {
        children: s._(/*BTDS*/ "", [
          s._param(
            "Platform Terms link",
            u.jsx(r("GeoLink.react"), {
              href: c,
              onClick: e == null ? void 0 : e.onPlatformTermsClick,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
          s._param(
            "Business Tools Terms link",
            u.jsx(r("GeoLink.react"), {
              href: d,
              onClick: e == null ? void 0 : e.onBusinessToolsTermsClick,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]),
      });
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.getCAPIForWebTermsTooltipContent = m));
  },
  226,
);
