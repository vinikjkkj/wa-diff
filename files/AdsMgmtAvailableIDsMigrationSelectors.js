__d(
  "AdsMgmtAvailableIDsMigrationSelectors",
  [
    "AdsPEAdgroupAvailableIDStore",
    "AdsPECampaignAvailableIDStore",
    "AdsPECampaignGroupAvailableIDStore",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("observeRuntimeType")(
        r("AdsPECampaignGroupAvailableIDStore").getAvailableIDs,
        "AdsMgmtAvailableIDsMigrationSelectors.getCampaignGroupAvailableIDsSelector.return",
      );
    }
    function s() {
      return r("observeRuntimeType")(
        r("AdsPECampaignAvailableIDStore").getAvailableIDs,
        "AdsMgmtAvailableIDsMigrationSelectors.getCampaignAvailableIDsSelector.return",
      );
    }
    function u() {
      return r("observeRuntimeType")(
        r("AdsPEAdgroupAvailableIDStore").getAvailableIDs,
        "AdsMgmtAvailableIDsMigrationSelectors.getAdgroupAvailableIDsSelector.return",
      );
    }
    function c() {
      return r("observeRuntimeType")(
        r("AdsPECampaignGroupAvailableIDStore").getAvailableCount,
        "AdsMgmtAvailableIDsMigrationSelectors.getCampaignGroupAvailableCountSelector.return",
      );
    }
    function d() {
      return r("observeRuntimeType")(
        r("AdsPECampaignAvailableIDStore").getAvailableCount,
        "AdsMgmtAvailableIDsMigrationSelectors.getCampaignAvailableCountSelector.return",
      );
    }
    function m() {
      return r("observeRuntimeType")(
        r("AdsPEAdgroupAvailableIDStore").getAvailableCount,
        "AdsMgmtAvailableIDsMigrationSelectors.getAdgroupAvailableCountSelector.return",
      );
    }
    ((l.getCampaignGroupAvailableIDsSelector = e),
      (l.getCampaignAvailableIDsSelector = s),
      (l.getAdgroupAvailableIDsSelector = u),
      (l.getCampaignGroupAvailableCountSelector = c),
      (l.getCampaignAvailableCountSelector = d),
      (l.getAdgroupAvailableCountSelector = m));
  },
  98,
);
