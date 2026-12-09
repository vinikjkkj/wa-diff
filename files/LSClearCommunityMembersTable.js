__d(
  "LSClearCommunityMembersTable",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        n = [],
        r = [];
      return t.sequence([
        function (r) {
          return (
            e[1] !== void 0 ? (n[0] = e[1]) : (n[0] = ""),
            t.i64.neq(e[0], void 0) ? (n[1] = !1) : (n[1] = !0),
            t.i64.neq(e[2], void 0)
              ? t.forEach(
                  t.filter(t.db.table(170).fetch(), function (r) {
                    return (
                      (n[1] || t.i64.eq(r.source, e[0])) &&
                      t.i64.eq(r.groupThreadId, e[2]) &&
                      r.requestId === n[0]
                    );
                  }),
                  function (e) {
                    return e.delete();
                  },
                )
              : t.forEach(
                  t.filter(t.db.table(170).fetch(), function (r) {
                    return (
                      (n[1] || t.i64.eq(r.source, e[0])) && r.requestId === n[0]
                    );
                  }),
                  function (e) {
                    return e.delete();
                  },
                )
          );
        },
        function (e) {
          return t.resolve(r);
        },
      ]);
    }
    ((e.__sproc_name__ = "LSMailboxClearCommunityMembersTableStoredProcedure"),
      (e.__tables__ = ["community_members"]),
      (a.exports = e));
  },
  null,
);
