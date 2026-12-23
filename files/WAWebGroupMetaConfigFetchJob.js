__d(
  "WAWebGroupMetaConfigFetchJob",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAResultOrError",
    "WAWebGroupMetaConfigFetchJobMutation.graphql",
    "WAWebGroupMetaConfigFetchParser",
    "WAWebGroupMetaConfigUnit",
    "WAWebRelayClient",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebGroupMetaConfigFetchJobMutation.graphql")),
      d = 8,
      m = "UNSET",
      p = 30 * 1e3;
    async function _(e, t) {
      var n,
        a = o("WAWebGroupMetaConfigUnit").groupMetaConfigLogId(e);
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "[group-mc] fetching ",
            " configs for ",
            "",
          ])),
        t.length,
        a,
      );
      var i;
      try {
        i = await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebRelayClient").commitMutation(
            c,
            {
              input: {
                api_version: d,
                fetch_type: m,
                query_string: JSON.stringify(t),
                unit_id: o("WAWebGroupMetaConfigUnit").toMetaConfigGroupUnitId(
                  e,
                ),
                unit_type: o("WAWebGroupMetaConfigUnit")
                  .META_CONFIG_GROUP_UNIT_TYPE,
              },
            },
            { environmentType: "whatsapp_web" },
          ),
          p,
        );
      } catch (e) {
        return o("WAResultOrError").makeError({
          error: r("getErrorSafe")(e),
          kind: "network-error",
        });
      }
      var l = (n = i) == null ? void 0 : n.xwa_wa_meta_config_fetch;
      if (l == null)
        return o("WAResultOrError").makeError({ kind: "unexpected-response" });
      var _ = l.fetch_result_json;
      if (_ == null)
        return o("WAResultOrError").makeError({ kind: "server-fallback" });
      var f = o(
        "WAWebGroupMetaConfigFetchParser",
      ).parseGroupMetaConfigFetchResult(_);
      return f == null
        ? o("WAResultOrError").makeError({ kind: "unexpected-response" })
        : (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] fetched ",
                " values for ",
                ", mc_ep_version ",
                "",
              ])),
            f.size,
            a,
            String(l.mc_ep_version),
          ),
          o("WAResultOrError").makeResult({
            values: f,
            epVersion: l.mc_ep_version,
          }));
    }
    l.fetchGroupMetaConfig = _;
  },
  98,
);
