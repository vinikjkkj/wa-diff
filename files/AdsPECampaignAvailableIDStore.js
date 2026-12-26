__d(
  "AdsPECampaignAvailableIDStore",
  [
    "AdsAdObjectIDUtils",
    "AdsCampaignDraftFragmentStore",
    "AdsPEBaseAvailableIDStore",
    "AdsPECampaignSortLiveSelectors",
    "memoizeLastByArgs",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          for (var t, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (t = e.call.apply(e, [this].concat(a)) || this),
            (t.$AdsPECampaignAvailableIDStore$p_1 = r("memoizeLastByArgs")(
              function (e) {
                return e.map(o("AdsAdObjectIDUtils").fromCampaignFBID);
              },
            )),
            (t.getAvailableStrongIDs = function () {
              return t.$AdsPECampaignAvailableIDStore$p_1(t.getAvailableIDs());
            }),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.__getAdLevel = function () {
            return "campaign";
          }),
          (n.__getIDKey = function () {
            return "campaignIDs";
          }),
          (n.__getObjectLevel = function () {
            return r("observeRuntimeType")(
              "ad_set",
              "AdsPECampaignAvailableIDStore.__getObjectLevel.return",
            );
          }),
          (n.__getDraftFragmentStore = function () {
            return r("observeRuntimeType")(
              r("AdsCampaignDraftFragmentStore"),
              "AdsPECampaignAvailableIDStore.__getDraftFragmentStore.return",
            );
          }),
          (n.__getSortInfoSelector = function () {
            return r("observeRuntimeType")(
              o("AdsPECampaignSortLiveSelectors").getSortInfo,
              "AdsPECampaignAvailableIDStore.__getSortInfoSelector.return",
            );
          }),
          (n.__getCombinedErrorsForAdAccountSelector = function () {
            return null;
          }),
          (n.__handleDeletionStart = function (t) {
            (r("observeRuntimeType")(
              t,
              "AdsPECampaignAvailableIDStore.__handleDeletionStart.action",
            ),
              t.campaignIDs && this.__updateDeletedIDList(t.campaignIDs));
          }),
          t
        );
      })(r("AdsPEBaseAvailableIDStore")),
      s = new e();
    l.default = s;
  },
  98,
);
