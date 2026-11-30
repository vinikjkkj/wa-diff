__d(
  "AdsSavedAudienceSavedAudienceUpdateBatchDataReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return t.setUpdating(
            n.savedAudiences.map(function (e) {
              return e.id;
            }),
          );
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
