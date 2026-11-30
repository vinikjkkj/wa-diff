__d(
  "AdsReportBuilderRedirect",
  ["JSResource"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      r("JSResource").loadAll(
        [
          r("JSResource")("AdsRBRedirector").__setRef(
            "AdsReportBuilderRedirect",
          ),
        ],
        function (r) {
          r.redirect(e, t, n);
        },
      );
    }
    l.redirectToAdsReporting = e;
  },
  98,
);
