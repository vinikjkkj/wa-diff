__d(
  "WmiMetadataEphemeralSyncResponseBackoffWriter",
  ["MpsErrors", "WmiErrorReport", "WmiMetadataDb"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      if (e.length !== 0)
        try {
          var t = await o("WmiMetadataDb").getMetadataDbPromise();
          await t.runInTransaction(
            ["ephemeralSyncResponseBackoff"],
            "readwrite",
            function (t) {
              return t.stores.ephemeralSyncResponseBackoff.bulkDelete(e);
            },
            "WmiMetadataDeleteEphemeralSyncResponseBackoff",
          );
        } catch (e) {
          o("WmiErrorReport").reportWmiError(
            o("MpsErrors").MpsErrors.classify(
              e,
              "metadata_delete_ephemeral_backoff",
              "infra",
            ),
            { loggerTags: ["wmi_metadata_write"] },
          );
        }
    }
    l.deleteEphemeralSyncResponseBackoffInfo = e;
  },
  98,
);
