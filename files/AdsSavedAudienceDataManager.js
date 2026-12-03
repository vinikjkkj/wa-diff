__d(
  "AdsSavedAudienceDataManager",
  [
    "invariant",
    "AdsAMViewCloseSavedAudienceCreateDialogAction",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "AdsSavedAudienceActions",
    "AdsSavedAudienceSavedAudienceBatchCreateErrorDataAction",
    "AdsSavedAudienceSavedAudienceBatchCreatedDataAction",
    "AdsSavedAudienceSavedAudienceBatchDeleteErrorDataAction",
    "AdsSavedAudienceSavedAudienceBatchDeletedDataAction",
    "AdsSavedAudienceSavedAudienceBatchLoadErrorDataAction",
    "AdsSavedAudienceSavedAudienceBatchLoadedDataAction",
    "AdsSavedAudienceSavedAudienceBatchUpdateErrorDataAction",
    "AdsTargetingSavedAudienceDataLoader",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.loadAll = function (t) {
            var e = this;
            t.forEach(function (t) {
              return e.load(t);
            });
          }),
          (n.__getMultiple = function (t) {
            return o(
              "AdsTargetingSavedAudienceDataLoader",
            ).loadSavedAudiencesByID(t);
          }),
          (n.__onBatchLoaded = function (t) {
            r("AdsSavedAudienceSavedAudienceBatchLoadedDataAction").dispatch(
              { savedAudiences: t },
              {
                line: "48",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchLoadError = function (t) {
            r("AdsSavedAudienceSavedAudienceBatchLoadErrorDataAction").dispatch(
              { errors: t },
              {
                line: "54",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchCreated = function (t) {
            o("AdsSavedAudienceActions").created(t);
          }),
          (n.__onBatchCreateError = function (t) {
            r(
              "AdsSavedAudienceSavedAudienceBatchCreateErrorDataAction",
            ).dispatch(
              { errors: t },
              {
                line: "67",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchUpdated = function (t) {
            o("AdsSavedAudienceActions").updated(t);
          }),
          (n.__onBatchUpdateError = function (t) {
            r(
              "AdsSavedAudienceSavedAudienceBatchUpdateErrorDataAction",
            ).dispatch(
              { errors: t },
              {
                line: "80",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchDeleted = function (t) {
            r("AdsSavedAudienceSavedAudienceBatchDeletedDataAction").dispatch(
              { savedAudienceIDs: Array.from(t.keys()) },
              {
                line: "89",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchDeleteError = function (t) {
            r(
              "AdsSavedAudienceSavedAudienceBatchDeleteErrorDataAction",
            ).dispatch(
              { errors: t },
              {
                line: "95",
                module: "AdsSavedAudienceDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.create = function (t) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .adaccount(t.accountID)
                .edge("saved_audiences")
                .batched()
                .post({
                  name: t.name,
                  targeting: t.targeting,
                  description: t.description,
                }),
              function (n) {
                t.onCreateSavedAudienceSuccess != null
                  ? t.onCreateSavedAudienceSuccess(n.id, t.name, t.targeting)
                  : e.__handleSuccess(["create"], t.tempID, null, {
                      accountID: t.accountID,
                      id: n.id,
                      name: t.name,
                      targeting: t.targeting,
                      tempID: t.tempID,
                    });
                var o = new Map();
                (o.set(n.id, { id: n.id, accountID: t.accountID }),
                  r(
                    "AdsSavedAudienceSavedAudienceBatchCreatedDataAction",
                  ).dispatch(
                    { savedAudiences: o },
                    {
                      line: "144",
                      module: "AdsSavedAudienceDataManager.js",
                      moduleID: i.id,
                    },
                  ),
                  r("AdsAMViewCloseSavedAudienceCreateDialogAction").dispatch(
                    {},
                    {
                      line: "147",
                      module: "AdsSavedAudienceDataManager.js",
                      moduleID: i.id,
                    },
                  ));
              },
              function (n) {
                (t.onCreateSavedAudienceFailure != null &&
                  t.onCreateSavedAudienceFailure(n),
                  (n.accountID = t.accountID),
                  e.__handleError(["create"], t.tempID, null, n));
              },
            );
          }),
          (n.update = function (t) {
            var e = this,
              n = { name: t.name, failed_adset_ids: t.failed_adset_ids };
            (t.targeting != null && (n.targeting = t.targeting),
              r("promiseDone")(
                o("AdsGraphAPI")
                  .get(i.id)
                  .object("saved_audience", t.id)
                  .batched()
                  .post(n),
                function (n) {
                  var r = {
                    id: t.id,
                    name: t.name,
                    sync_status: n.sync_status,
                  };
                  (t.targeting != null && (r.targeting = t.targeting),
                    e.__handleSuccess(["update"], t.id, null, r));
                },
                function (n) {
                  e.__handleError(["update"], t.id, null, n);
                },
              ));
          }),
          (n.delete = function (t) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("saved_audience", t)
                .batched()
                .remove(),
              function (n) {
                e.__handleSuccess(["delete"], t, null, { id: t });
              },
              function (n) {
                e.__handleError(["delete"], t, null, n);
              },
            );
          }),
          (n.load = function (t) {
            s(0, 1537, this.constructor.name, "load");
          }),
          t
        );
      })(r("AdsBaseDataManager")),
      u = new e();
    l.default = u;
  },
  98,
);
