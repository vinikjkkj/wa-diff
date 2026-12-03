__d(
  "WAWebSharableEventReconcileJob",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebDBSharableEvent",
    "WAWebDBSharableEventDeletion",
    "WAWebRelayClient",
    "WAWebSharableEventCredentials",
    "WAWebSharableEventReconcileJobQuery.graphql",
    "chunkArray",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebSharableEventReconcileJobQuery.graphql")),
      c = 500;
    async function d() {
      var e = await o("WAWebDBSharableEvent").getSharableEventIds();
      if (e.length !== 0) {
        await o(
          "WAWebSharableEventCredentials",
        ).waitForSharableEventCredentials("reconcile");
        var t = await Promise.all(r("chunkArray")(e, c).map(m)),
          n = new Set(t.flat()),
          a = e.filter(function (e) {
            return !n.has(e);
          });
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[sharable_event][reconcile] checked=",
              " expired=",
              "",
            ])),
          e.length,
          a.length,
        ),
          a.length !== 0 &&
            (await o(
              "WAWebDBSharableEventDeletion",
            ).deleteSharableEventsLocally(a),
            o("WAWebBackendApi").frontendFireAndForget(
              "applySharableEventUpdate",
              { deletedEventIds: a },
            )));
      }
    }
    async function m(e) {
      var t,
        n = await o("WAWebRelayClient").fetchQuery(
          u,
          { input: { event_ids: Array.from(e) } },
          { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
        ),
        a =
          n == null || (t = n.xwa_event_validate_cached_event_ids) == null
            ? void 0
            : t.retained_event_ids;
      if (a == null)
        throw r("err")(
          "[sharable_event] xwa_event_validate_cached_event_ids returned no ids",
        );
      return a;
    }
    l.reconcileSharableEventCache = d;
  },
  98,
);
