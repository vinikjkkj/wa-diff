__d(
  "WAWebBulkCreateOrUpdateThreadsMetadata",
  [
    "WAWebGetUpdatedThreadMetadataRecord",
    "WAWebModelStorageUtils",
    "WAWebThreadsMetadataIdUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["thread-metadata"],
          async function (t) {
            var n = t[0];
            if (e.length !== 0) {
              var r = await n.bulkGet(
                  e.map(function (e) {
                    return o(
                      "WAWebThreadsMetadataIdUtils",
                    ).craftThreadMetadataDBId(e.threadId);
                  }),
                ),
                a = e.map(function (e, t) {
                  var n = r[t];
                  return o(
                    "WAWebGetUpdatedThreadMetadataRecord",
                  ).getUpdatedThreadMetadataRecord(e, n);
                });
              return n.bulkCreateOrMerge(a);
            }
          },
          "saveThreadsMetadata",
        );
    }
    l.bulkCreateOrUpdateThreadsMetadata = e;
  },
  98,
);
