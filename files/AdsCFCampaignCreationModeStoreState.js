__d(
  "AdsCFCampaignCreationModeStoreState",
  ["AdsCFCampaignCreationMode", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(
        r("immutable").Record({
          creationMode: r("AdsCFCampaignCreationMode").SINGLE,
          previousCreationMode: null,
          extraData: null,
        }),
      ),
      s = e;
    l.default = s;
  },
  98,
);
