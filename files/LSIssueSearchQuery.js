__d(
  "LSIssueSearchQuery",
  ["LSIssueNewTask"],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        r = [],
        o = [];
      return t.sequence([
        function (o) {
          return t.db
            .table(67)
            .fetch([[[e[0], e[4]]]])
            .next()
            .then(function (o, a) {
              var i = o.done,
                l = o.value;
              return i
                ? t.sequence([
                    function (n) {
                      return (
                        (r[1] = t.i64.of_float(Date.now())),
                        t.db
                          .table(67)
                          .add({
                            query: e[0],
                            surfaceType: e[4],
                            statusPrimary: t.i64.cast([0, 1]),
                            statusSecondary: t.i64.cast([0, 1]),
                            startTimeMs: r[1],
                          })
                      );
                    },
                    function (o) {
                      return (
                        (r[2] = t.i64.cast([0, 0])),
                        (r[3] = new t.Map()),
                        r[3].set("query", e[0]),
                        r[3].set(
                          "include_bot_participant_group_thread_eligibility",
                          !1,
                        ),
                        r[3].set("supported_types", e[1]),
                        r[3].set("session_id", e[2]),
                        r[3].set("surface_type", e[4]),
                        r[3].set("selected_participants", e[5]),
                        r[3].set("group_id", e[6]),
                        r[3].set("community_id", e[8]),
                        r[3].set("thread_id", e[7]),
                        r[3].set("query_id", e[3]),
                        (r[4] = t.createArray()),
                        (r[10] = (r[4].push("search_primary"), r[4])),
                        (r[5] = t.i64.of_float(Date.now())),
                        (r[10] = (r[4].push(t.i64.to_string(r[5])), r[4])),
                        (r[6] = t.toJSON(r[4])),
                        (r[7] = t.toJSON(r[3])),
                        t.storedProcedure(
                          n("LSIssueNewTask"),
                          r[6],
                          t.i64.cast([0, 30]),
                          r[7],
                          void 0,
                          void 0,
                          t.i64.cast([0, 0]),
                          t.i64.cast([0, 0]),
                          void 0,
                          void 0,
                          t.i64.cast([0, 0]),
                          r[2],
                        )
                      );
                    },
                    function (o) {
                      return (
                        (r[8] = new t.Map()),
                        r[8].set("query", e[0]),
                        r[8].set(
                          "include_bot_participant_group_thread_eligibility",
                          !1,
                        ),
                        r[8].set("supported_types", e[1]),
                        r[8].set("session_id", e[2]),
                        r[8].set("surface_type", e[4]),
                        r[8].set("selected_participants", e[5]),
                        r[8].set("group_id", e[6]),
                        r[8].set("community_id", e[8]),
                        r[8].set("thread_id", e[7]),
                        r[8].set("query_id", e[3]),
                        (r[9] = t.toJSON(r[8])),
                        t.storedProcedure(
                          n("LSIssueNewTask"),
                          "search_secondary",
                          t.i64.cast([0, 31]),
                          r[9],
                          void 0,
                          void 0,
                          t.i64.cast([0, 0]),
                          t.i64.cast([0, 0]),
                          void 0,
                          void 0,
                          t.i64.cast([0, 0]),
                          t.i64.cast([0, 0]),
                        )
                      );
                    },
                  ])
                : ((a = l.item), 0);
            });
        },
        function (e) {
          return t.resolve(o);
        },
      ]);
    }
    ((e.__sproc_name__ = "LSSearchIssueSearchQueryStoredProcedure"),
      (e.__tables__ = ["search_queries"]),
      (a.exports = e));
  },
  null,
);
