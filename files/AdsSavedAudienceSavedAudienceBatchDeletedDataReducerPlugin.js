__d(
  "AdsSavedAudienceSavedAudienceBatchDeletedDataReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return t.deleteMultipleValueOrError(n.savedAudienceIDs);
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
