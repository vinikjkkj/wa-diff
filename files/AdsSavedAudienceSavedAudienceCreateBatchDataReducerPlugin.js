__d(
  "AdsSavedAudienceSavedAudienceCreateBatchDataReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return t.setLoading(
            n.savedAudiences.map(function (e) {
              return e.tempID;
            }),
          );
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
