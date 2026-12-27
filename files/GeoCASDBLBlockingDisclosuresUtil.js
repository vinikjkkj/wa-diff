__d(
  "GeoCASDBLBlockingDisclosuresUtil",
  ["ix", "IPB4BImage.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t, n) {
        switch (t) {
          case "MBS_FB_IG":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368731") },
              n,
            );
          case "MBS_IG_FB":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368741") },
              n,
            );
          case "MBS_FB_WABA":
            return u.jsx(
              r("IPB4BImage.react"),
              {
                "data-data-testid": "geo-blocking-disclosures-mbs-fb-waba-icon",
                src: s("368735"),
              },
              n,
            );
          case "MBS_WABA_FB":
            return u.jsx(
              r("IPB4BImage.react"),
              {
                "data-data-testid": "geo-blocking-disclosures-mbs-fb-waba-icon",
                src: s("368751"),
              },
              n,
            );
          case "MBS_FB":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368739") },
              n,
            );
          case "MBS_FB_MBS":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368733") },
              n,
            );
          case "MBS_IG":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368749") },
              n,
            );
          case "MBS_IG_MBS":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368743") },
              n,
            );
          case "MBS_WABA":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368755") },
              n,
            );
          case "MBS_WABA_MBS":
            return u.jsx(
              r("IPB4BImage.react"),
              { "data-testid": void 0, src: s("368753") },
              n,
            );
          default:
            return null;
        }
      };
    l.getIcon = c;
  },
  98,
);
