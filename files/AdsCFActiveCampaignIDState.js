__d(
  "AdsCFActiveCampaignIDState",
  ["AdsCFCampaignCreationMode", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = r("immutable")).Map([
        [r("AdsCFCampaignCreationMode").IMPORT, e.Set()],
        [r("AdsCFCampaignCreationMode").SINGLE, e.Set()],
        [r("AdsCFCampaignCreationMode").USING_EXISTING, e.Set()],
      ]),
      u = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.clearIDs = function () {
            return this.set("ids", r("immutable").Set()).set("idsMap", s);
          }),
          t
        );
      })(e.Record({ ids: e.Set(), idsMap: s }));
    l.default = u;
  },
  98,
);
