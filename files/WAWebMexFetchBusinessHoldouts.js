__d(
  "WAWebMexFetchBusinessHoldouts",
  [
    "WAWebLidMigrationUtils",
    "WAWebMexClient",
    "WAWebMexFetchBusinessHoldoutsQuery.graphql",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 8,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebMexFetchBusinessHoldoutsQuery.graphql"));
    async function c(e, t) {
      var n;
      if (e.length > s)
        throw r("err")(
          "business holdouts batch of " + e.length + " is too large",
        );
      var a = e.map(function (e) {
          var t;
          return (t = o("WAWebLidMigrationUtils").toPn(e)) != null ? t : e;
        }),
        i = await o("WAWebMexClient").fetchQuery(u, {
          input: {
            query_input: a.map(function (e) {
              return { jid: e.toJid() };
            }),
            telemetry: { context: "INTERACTIVE" },
          },
          holdouts_input: t.length > 0 ? { expose_holdouts: t } : null,
        }),
        l = new Map(
          ((n = i.xwa2_fetch_wa_users) != null ? n : []).map(function (e) {
            return [
              o("WAWebWidFactory").createWid(e.jid),
              e.business_holdouts_info,
            ];
          }),
        );
      return new Map(
        e.map(function (e, t) {
          return [
            e,
            (function (e) {
              if (
                ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.__typename === "XWA2BusinessHoldouts"
              ) {
                var t,
                  n = e;
                return ((t = n.assignments) != null ? t : []).flatMap(
                  function (e) {
                    var t = e.arm,
                      n = e.name,
                      r = e.version;
                    return t != null && n != null && r != null
                      ? [{ arm: t, name: n, version: r }]
                      : [];
                  },
                );
              }
              return null;
            })(l.get(a[t])),
          ];
        }),
      );
    }
    ((l.MAX_BUSINESS_HOLDOUTS_TARGETS = s), (l.fetchBusinessHoldouts = c));
  },
  98,
);
