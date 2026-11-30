__d(
  "AdsThreadsStreamVideoValidationPlugin",
  ["AdsCreationMediaConfigDataStore", "AdsVideoValidationMigrationUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        type: "adsVideoValidation",
        key: "threadsStream",
        getErrors: function (t, n, a, i, l, s, u) {
          var e =
            u != null
              ? u
              : r("AdsCreationMediaConfigDataStore")
                  .getCached("data")
                  .getValue();
          return o("AdsVideoValidationMigrationUtils").validateThreadsStream(
            t,
            n,
            e == null ? void 0 : e.threads_stream,
          );
        },
        platform: "threads",
        position: "stream",
      },
      s = e;
    l.default = s;
  },
  98,
);
