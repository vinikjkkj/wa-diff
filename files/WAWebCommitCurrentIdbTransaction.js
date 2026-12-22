__d(
  "WAWebCommitCurrentIdbTransaction",
  ["WAWeb-dexie", "nullthrows"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = r("nullthrows")(
          (t = r("WAWeb-dexie").currentTransaction) == null
            ? void 0
            : t.idbtrans,
        );
      (e(), n.commit == null || n.commit());
    }
    l.commitCurrentIdbTransaction = e;
  },
  98,
);
