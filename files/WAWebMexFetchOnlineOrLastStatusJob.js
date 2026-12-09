__d(
  "WAWebMexFetchOnlineOrLastStatusJob",
  [
    "WABase64",
    "WAWebBackendErrors",
    "WAWebMexClient",
    "WAWebMexFetchOnlineOrLastStatusJobQuery.graphql",
    "WAWebSchemaChat",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1024,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebMexFetchOnlineOrLastStatusJobQuery.graphql"));
    async function c(e) {
      for (var t = await m(e), n = [], r = 0; r < e.length; r += s)
        n.push(e.slice(r, r + s));
      var a = await Promise.all(
          n.map(function (e) {
            return o("WAWebMexClient").fetchQuery(u, d(e, t));
          }),
        ),
        i = new Map(
          e.map(function (e) {
            return [e.toString(), e];
          }),
        ),
        l = new Map();
      return (
        a.forEach(function (e) {
          var t,
            n =
              (t = e.xwa2_presence_data_platform_get_online_or_last_status) ==
              null
                ? void 0
                : t.presences;
          if (n == null)
            throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
              500,
              "missing presences in response",
            );
          n.forEach(function (e) {
            var t = e.last_seen,
              n = e.user,
              r = n == null ? null : i.get(n),
              o = t == null ? null : Number(t);
            r != null &&
              (o == null || Number.isFinite(o)) &&
              l.set(r, { isOnline: o == null, lastSeen: o });
          });
        }),
        l
      );
    }
    function d(e, t) {
      return {
        input: {
          last_active_filter: "LAST_DAY",
          online_or_last_status_input: e.map(function (e) {
            var n = e.toString(),
              r = t.get(n);
            return r == null ? { jid: n } : { jid: n, tc_token: r };
          }),
        },
      };
    }
    async function m(e) {
      var t = await o("WAWebSchemaChat")
          .getChatTable()
          .anyOf(
            ["accountLid"],
            e.map(function (e) {
              return e.toString();
            }),
          ),
        n = new Map();
      return (
        t.forEach(function (e) {
          var t = e.accountLid,
            r = e.tcToken;
          t != null && r != null && n.set(t, o("WABase64").encodeB64(r));
        }),
        n
      );
    }
    ((l.ONLINE_OR_LAST_STATUS_BATCH_SIZE = s), (l.fetchOnlineOrLastStatus = c));
  },
  98,
);
