__d(
  "AdsPECampaignGroupAvailableIDStore",
  [
    "AdsAdObjectIDUtils",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsPEBaseAvailableIDStore",
    "AdsPECampaignGroupSortLiveSelectors",
    "adsCampaignGroupValidationBootloadedErrorsSelectors",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.getAvailableStrongIDs = function () {
              var e = t.getAvailableIDs(),
                n = t.$AdsPECampaignGroupAvailableIDStore$p_1;
              if (n != null && n.weakIDs === e) return n.strongIDs;
              var r = e.map(o("AdsAdObjectIDUtils").fromCampaignGroupFBID);
              return (
                (t.$AdsPECampaignGroupAvailableIDStore$p_1 = {
                  weakIDs: e,
                  strongIDs: r,
                }),
                r
              );
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getAdLevel = function () {
            return "campaignGroup";
          }),
          (n.__getIDKey = function () {
            return "campaignGroupIDs";
          }),
          (n.__getObjectLevel = function () {
            return r("observeRuntimeType")(
              "campaign",
              "AdsPECampaignGroupAvailableIDStore.__getObjectLevel.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsCampaignGroupDraftFragmentStore"),
              "AdsPECampaignGroupAvailableIDStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getSortInfoSelector = function () {
            return r("observeRuntimeType")(
              o("AdsPECampaignGroupSortLiveSelectors").getSortInfo,
              "AdsPECampaignGroupAvailableIDStore.__getSortInfoSelector.return",
            );
          }),
          (n.__getCombinedErrorsForAdAccountSelector = function () {
            return r("observeRuntimeType")(
              o("adsCampaignGroupValidationBootloadedErrorsSelectors")
                .adsCampaignGroupValidationBootloadedErrorsSelectors
                .combinedErrorsForAdAccountSelector,
              "AdsPECampaignGroupAvailableIDStore.__getCombinedErrorsForAdAccountSelector.return",
            );
          }),
          (n.__handleDeletionStart = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsPECampaignGroupAvailableIDStore.__handleDeletionStart.action",
            ),
              t.campaignGroupIDs &&
                this.__updateDeletedIDList(t.campaignGroupIDs));
          }),
          t
        );
      })(r("AdsPEBaseAvailableIDStore")),
      s = new e();
    l.default = s;
  },
  98,
);
