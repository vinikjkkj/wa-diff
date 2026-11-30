__d(
  "URCSecondaryTitleTooltipRegistry",
  ["CLOAdCreditTitleSecondaryTooltip.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = new Map([
        [
          "capi_crm_setup",
          function () {
            return s.jsx(r("CLOAdCreditTitleSecondaryTooltip.react"), {});
          },
        ],
        [
          "capi_crm_guidance",
          function () {
            return s.jsx(r("CLOAdCreditTitleSecondaryTooltip.react"), {});
          },
        ],
      ]);
    function c(e) {
      var t;
      if (e != null) return (t = u.get(e)) == null ? void 0 : t();
    }
    ((c.displayName = c.name + " [from " + i.id + "]"),
      (l.getSecondaryTitleTooltip = c));
  },
  98,
);
