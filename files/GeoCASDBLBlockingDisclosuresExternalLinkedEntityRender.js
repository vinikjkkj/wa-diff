__d(
  "GeoCASDBLBlockingDisclosuresExternalLinkedEntityRender",
  ["GeoLink.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = function (t, n) {
        return n.url == null
          ? t
          : s.jsx(r("GeoLink.react"), {
              href: n.url,
              target: "_blank",
              children: t,
            });
      };
    l.default = u;
  },
  98,
);
