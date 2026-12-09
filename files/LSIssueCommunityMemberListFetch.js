__d(
  "LSIssueCommunityMemberListFetch",
  ["LSIssueNewTaskWithExtraOperations", "LSUpsertCommunityMemberRanges"],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        r = [],
        o = [];
      return t.sequence([
        function (o) {
          return t.sequence([
            function (o) {
              return (
                (r[0] = t.createArray()),
                (r[4] = (r[0].push(t.i64.cast([0, 0])), r[0])),
                (r[1] = t.createArray()),
                t.storedProcedure(
                  n("LSUpsertCommunityMemberRanges"),
                  e[0],
                  e[1],
                  e[2],
                  !1,
                  !0,
                  "",
                  e[5],
                  e[6],
                  e[9],
                  e[11],
                )
              );
            },
            function (o) {
              return (
                (r[2] = new t.Map()),
                r[2].set("community_id", e[0]),
                r[2].set("roles", e[1]),
                r[2].set("fetch_admins_only", e[2]),
                r[2].set("cursor", e[4]),
                r[2].set("source", e[6]),
                r[2].set("thread_key", e[7]),
                r[2].set("search_text", e[8]),
                r[2].set("thread_roles", e[9]),
                r[2].set("group_thread_id", e[10]),
                r[2].set("request_id", e[11]),
                (r[3] = t.toJSON(r[2])),
                t.storedProcedure(
                  n("LSIssueNewTaskWithExtraOperations"),
                  "fetch_community_member_list",
                  t.i64.cast([0, 355]),
                  r[3],
                  void 0,
                  void 0,
                  t.i64.cast([0, 0]),
                  t.i64.cast([0, 0]),
                  void 0,
                  void 0,
                  t.i64.cast([0, 0]),
                  void 0,
                  t.i64.cast([0, 0]),
                )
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
      "LSMailboxIssueCommunityMemberListFetchStoredProcedure"),
      (e.__tables__ = []),
      (a.exports = e));
  },
  null,
);
