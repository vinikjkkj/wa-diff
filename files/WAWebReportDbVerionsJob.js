__d(
  "WAWebReportDbVerionsJob",
  [
    "WAJobOrchestratorTypes",
    "WAWebLocalSchemaVersions",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaVersions",
    "WAWebWebDbVersionNonAnonymousWamEvent",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "reportDbVersions",
          async function () {
            var e = await o(
              "WAWebLocalSchemaVersions",
            ).getLocalSchemaVersions();
            e.forEach(function (e, t) {
              var n = o("WAWebSchemaVersions").convertDBName(t);
              n == null ||
                !Number.isInteger(e) ||
                new (o(
                  "WAWebWebDbVersionNonAnonymousWamEvent",
                ).WebDbVersionNonAnonymousWamEvent)({
                  webDbName: n,
                  webDbVersionNumber: e,
                }).commit();
            });
          },
          {
            priority: o("WAJobOrchestratorTypes").JobPriority.BEST_EFFORT,
            maxTimeoutMs: 1e3 * 30,
          },
        )
        .waitUntilCompleted();
    }
    l.reportDbVersionsJob = e;
  },
  98,
);
