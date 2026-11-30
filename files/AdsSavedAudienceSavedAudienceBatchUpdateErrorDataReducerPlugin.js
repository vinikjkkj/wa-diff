__d(
  "AdsSavedAudienceSavedAudienceBatchUpdateErrorDataReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = Array.from(n.errors.keys()),
            r = t.getAll(e);
          return t.withMutations(function (e) {
            r.forEach(function (t, n) {
              e.set(n, t.done());
            });
          });
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
