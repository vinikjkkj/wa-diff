__d(
  "WAWebBizBroadcastBlockedUserIds",
  [
    "WAWebBizBroadcastAccountLids",
    "WAWebSchemaBlocklist",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = await o("WAWebSchemaBlocklist").getBlocklistTable().all(),
        t = e.map(function (e) {
          return o("WAWebWidFactory").createUserWidOrThrow(e.id);
        }),
        n = await o("WAWebBizBroadcastAccountLids").resolveAccountLids(t);
      if (n == null)
        throw r("err")("Ambiguous account mapping for a blocked user");
      return new Set([].concat(t, Array.from(n.values())));
    }
    l.getBlockedUserIds = e;
  },
  98,
);
