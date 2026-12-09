__d(
  "LSUpsertCommunityMemberRanges",
  ["LSArrayGetObjectAt"],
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
                (r[3] = (r[0].push(t.i64.cast([0, 0])), r[0])),
                e[2] === !0
                  ? t.resolve((r[1] = !0))
                  : t.sequence([
                      function (o) {
                        return (
                          (r[3] = !1),
                          (r[4] = t.i64.of_int32(e[1].length)),
                          t.i64.gt(r[4], t.i64.cast([0, 0]))
                            ? t.loopAsync(r[4], function (o) {
                                return (
                                  (r[5] = o),
                                  t.sequence([
                                    function (o) {
                                      return t
                                        .nativeTypeOperation(
                                          "Array",
                                          n("LSArrayGetObjectAt"),
                                          e[1],
                                          r[5],
                                        )
                                        .then(function (e) {
                                          var t;
                                          return (
                                            (t = e),
                                            (r[6] = t[0]),
                                            (r[7] = t[1]),
                                            t
                                          );
                                        });
                                    },
                                    function (e) {
                                      return (r[3] =
                                        r[3] ||
                                        t.i64.eq(t.i64.cast([0, 1]), r[6]));
                                    },
                                  ])
                                );
                              })
                            : t.resolve()
                        );
                      },
                      function (e) {
                        return (r[1] = r[3]);
                      },
                    ])
              );
            },
            function (n) {
              return (
                e[9] !== void 0 ? (r[2] = e[9]) : (r[2] = ""),
                t.db
                  .table(189)
                  .put({
                    communityId: e[0],
                    isAdmin: r[1],
                    minName: "",
                    source: e[7],
                    requestId: r[2],
                    maxName: e[6],
                    isLoadingBefore: !1,
                    isLoadingAfter: e[4],
                    hasMoreBefore: !1,
                    hasMoreAfter: e[3],
                    nextPageCursor: e[5],
                  })
              );
            },
          ]);
        },
        function (e) {
          return t.resolve(o);
        },
      ]);
    }
    ((e.__sproc_name__ = "LSMailboxUpsertCommunityMemberRangesStoredProcedure"),
      (e.__tables__ = ["community_members_ranges_v2__generated"]),
      (a.exports = e));
  },
  null,
);
