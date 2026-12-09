__d(
  "AdsCampaignGroupDraftFragmentStore",
  [
    "AdsBaseDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentsDataProvider",
    "AdsObjectTypes",
    "AdsStrongIDRejectionLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = null,
        a = null;
      for (var i of e) {
        var l = i.fbid,
          s = i.type;
        if (
          typeof l == "string" &&
          l !== "" &&
          s === r("AdsObjectTypes").CAMPAIGN_GROUP
        ) {
          n = l;
          break;
        }
        a == null &&
          (typeof l != "string"
            ? (a = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                .InvalidFBIDType)
            : l === ""
              ? (a = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                  .EmptyFBID)
              : (a = o("AdsStrongIDRejectionLogger").StrongIDRejectionReason
                  .WrongLevel));
      }
      return (
        a != null && o("AdsStrongIDRejectionLogger").logStrongIDRejection(t, a),
        n
      );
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
        var a = n.prototype;
        return (
          (a.getFirstRawWithStrongIDs = function (n) {
            var t = e(
              n,
              o("AdsStrongIDRejectionLogger").StrongIDReadAPI
                .CampaignDraftFragmentGetFirstRaw,
            );
            return t == null ? null : this.getRaw(t);
          }),
          (a.isFirstNewWithStrongIDs = function (n) {
            var t = e(
              n,
              o("AdsStrongIDRejectionLogger").StrongIDReadAPI
                .CampaignDraftFragmentIsFirstNew,
            );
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
