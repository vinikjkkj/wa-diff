__d(
  "WAWebGroupMembersRefreshJoinTimes",
  [
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGroupMemberJoinTimesFetches",
    "WAWebGroupMetadataCollection",
    "WAWebGroupQueryJob",
    "WAWebGroupQueryService",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set();
    function u(t) {
      var n = t.toString();
      if (!s.has(n)) {
        s.add(n);
        var a = r("WAWebGroupMetadataCollection").get(t);
        (a != null &&
          o(
            "WAWebGroupMemberJoinTimesFetches",
          ).markGroupMemberJoinTimesFetching(a, !0),
          (o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebGroupQueryService").GroupQueryService,
              ).tryQueryAndUpdateGroupMetadataById
            : o("WAWebGroupQueryJob").tryQueryAndUpdateGroupMetadataById)({
            id: t,
            request: "interactive",
          })
            .then(
              function (e) {
                var n = r("WAWebGroupMetadataCollection").get(t);
                n != null &&
                  (e
                    ? o(
                        "WAWebGroupMemberJoinTimesFetches",
                      ).markGroupMemberJoinTimesFetched(n)
                    : o(
                        "WAWebGroupMemberJoinTimesFetches",
                      ).markGroupMemberJoinTimesFetchFailed(n));
              },
              function (n) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "refreshGroupMemberJoinTimes: group query failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(n));
                var a = r("WAWebGroupMetadataCollection").get(t);
                a != null &&
                  o(
                    "WAWebGroupMemberJoinTimesFetches",
                  ).markGroupMemberJoinTimesFetchFailed(a);
              },
            )
            .finally(function () {
              a != null &&
                o(
                  "WAWebGroupMemberJoinTimesFetches",
                ).markGroupMemberJoinTimesFetching(a, !1);
            }));
      }
    }
    l.refreshGroupMemberJoinTimes = u;
  },
  98,
);
