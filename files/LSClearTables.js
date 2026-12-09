__d(
  "LSClearTables",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        n = [],
        r = [];
      return t.sequence([
        function (n) {
          return t.sequence([
            function (e) {
              return t.forEach(t.db.table(67).fetch(), function (e) {
                return e.delete();
              });
            },
            function (e) {
              return t.forEach(t.db.table(66).fetch(), function (e) {
                return e.delete();
              });
            },
            function (e) {
              return t.forEach(t.db.table(65).fetch(), function (e) {
                return e.delete();
              });
            },
            function (n) {
              return e[0] === void 0 || e[0] === !0
                ? t.forEach(t.db.table(69).fetch(), function (e) {
                    return e.delete();
                  })
                : t.resolve();
            },
          ]);
        },
        function (e) {
          return t.resolve(r);
        },
      ]);
    }
    ((e.__sproc_name__ = "LSSearchClearTablesStoredProcedure"),
      (e.__tables__ = [
        "search_queries",
        "server_search_sections",
        "server_search_results",
        "message_search_results",
      ]),
      (a.exports = e));
  },
  null,
);
