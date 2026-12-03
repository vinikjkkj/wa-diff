__d(
  "AdsCampaignGroupDraftFragmentStore",
  [
    "AdsBaseDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentsDataProvider",
    "AdsObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      for (var t of e) {
        var n = t.fbid,
          o = t.type;
        if (
          typeof n == "string" &&
          n !== "" &&
          o === r("AdsObjectTypes").CAMPAIGN_GROUP
        )
          return n;
      }
      return null;
    }
    var s = (function (t) {
        function n() {
          return (
            t.call(
              this,
              r("AdsCampaignGroupDraftFragmentsDataProvider").toFluxStore(),
            ) || this
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.getFirstRawWithStrongIDs = function (n) {
            var t = e(n);
            return t == null ? null : this.getRaw(t);
          }),
          (o.isFirstNewWithStrongIDs = function (n) {
            var t = e(n);
            return t != null && this.isNew(t);
          }),
          n
        );
      })(r("AdsBaseDraftFragmentStore")),
      u = new s();
    l.default = u;
  },
  98,
);
