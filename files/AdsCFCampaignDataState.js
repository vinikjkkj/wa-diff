__d(
  "AdsCFCampaignDataState",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(
      r("immutable").Record({
        campaignsByCampaignGroupID: r("immutable").Map(),
        candidateCampaign: null,
        hasFetched: !1,
      }),
    );
    l.default = e;
  },
  98,
);
