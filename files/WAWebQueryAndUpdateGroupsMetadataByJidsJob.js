__d(
  "WAWebQueryAndUpdateGroupsMetadataByJidsJob",
  [
    "WALogger",
    "WAWebDefinePersistedJob",
    "WAWebQueryAndUpdateGroupMetadataJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      var n = await d(t);
      if (n.length !== 0)
        try {
          var a = await d(n);
          a.length > 0 &&
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-info] explicit dirty recovery exhausted for ",
                    " groups",
                  ])),
                a.length,
              )
              .sendLogs("incomplete-dirty-group-metadata");
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-info] explicit dirty recovery retry failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("failed-to-retry-dirty-group-metadata");
        }
    }
    var c = o("WAWebDefinePersistedJob")
      .defineWebPersistedJob()
      .finalStep("queryAndUpdateGroupsMetadataByJids", u)
      .end();
    async function d(e) {
      return e.length === 0
        ? []
        : o(
            "WAWebQueryAndUpdateGroupMetadataJob",
          ).queryAndUpdateAllGroupMetadata({
            batchQueryArgs: {
              groupJids: e,
              queryContext: "per_group_dirty_recovery_truncatable",
            },
          });
    }
    ((l.queryAndUpdateDirtyGroupsMetadata = u),
      (l.queryAndUpdateGroupsMetadataByJidsJob = c));
  },
  98,
);
