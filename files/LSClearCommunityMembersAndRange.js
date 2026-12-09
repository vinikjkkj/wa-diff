__d(
  "LSClearCommunityMembersAndRange",
  ["LSClearCommunityMembersRangeTable", "LSClearCommunityMembersTable"],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        r = [],
        o = [];
      return t.sequence([
        function (r) {
          return t.sequence([
            function (r) {
              return t.storedProcedure(
                n("LSClearCommunityMembersTable"),
                e[0],
                e[1],
                e[2],
              );
            },
            function (r) {
              return t.storedProcedure(
                n("LSClearCommunityMembersRangeTable"),
                e[0],
                e[1],
              );
            },
          ]);
        },
        function (e) {
          return t.resolve(o);
        },
      ]);
    }
    ((e.__sproc_name__ =
      "LSMailboxClearCommunityMembersAndRangeStoredProcedure"),
      (e.__tables__ = []),
      (a.exports = e));
  },
  null,
);
