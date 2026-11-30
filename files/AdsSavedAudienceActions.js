__d(
  "AdsSavedAudienceActions",
  [
    "AdsSavedAudienceDataManager",
    "AdsSavedAudienceSavedAudienceBatchCreatedDataAction",
    "AdsSavedAudienceSavedAudienceBatchUpdatedDataAction",
    "AdsSavedAudienceSavedAudienceCreateBatchDataAction",
    "AdsSavedAudienceSavedAudienceDeleteBatchDataAction",
    "AdsSavedAudienceSavedAudienceUpdateAndShowDialogAction",
    "AdsSavedAudienceSavedAudienceUpdateBatchDataAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      (r("AdsSavedAudienceSavedAudienceCreateBatchDataAction").dispatch(
        { savedAudiences: e },
        { line: "37", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        e.forEach(function (e) {
          return r("AdsSavedAudienceDataManager").create(e);
        }));
    }
    function s(e) {
      (r("AdsSavedAudienceSavedAudienceBatchCreatedDataAction").dispatch(
        { savedAudiences: e },
        { line: "44", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        r("AdsSavedAudienceDataManager").loadAll(
          Array.from(e.values(), function (e) {
            return e.id;
          }),
        ));
    }
    function u(e) {
      (r("AdsSavedAudienceSavedAudienceDeleteBatchDataAction").dispatch(
        { savedAudienceIDs: e },
        { line: "55", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        e.forEach(function (e) {
          r("AdsSavedAudienceDataManager").delete(e);
        }));
    }
    function c(e) {
      (r("AdsSavedAudienceSavedAudienceUpdateBatchDataAction").dispatch(
        { savedAudiences: e },
        { line: "72", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        e.forEach(function (e) {
          return r("AdsSavedAudienceDataManager").update({
            failed_adset_ids: e.failed_adset_ids,
            id: e.id,
            name: e.name,
            targeting: e.targeting,
          });
        }));
    }
    function d(e) {
      (r("AdsSavedAudienceSavedAudienceUpdateAndShowDialogAction").dispatch(
        { savedAudience: e },
        { line: "91", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        r("AdsSavedAudienceDataManager").update(e));
    }
    function m(e) {
      (r("AdsSavedAudienceSavedAudienceBatchUpdatedDataAction").dispatch(
        { savedAudiences: e },
        { line: "98", module: "AdsSavedAudienceActions.js", moduleID: i.id },
      ),
        r("AdsSavedAudienceDataManager").loadAll(
          Array.from(e.values(), function (e) {
            return e.id;
          }),
        ));
    }
    ((l.create = e),
      (l.created = s),
      (l.update = c),
      (l.updateAndShowDialog = d),
      (l.updated = m),
      (l.delete = u));
  },
  98,
);
