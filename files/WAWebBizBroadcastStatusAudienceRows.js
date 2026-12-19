__d(
  "WAWebBizBroadcastStatusAudienceRows",
  [
    "WAWebBizBroadcastAccountLids",
    "WAWebLidMigrationUtils",
    "WAWebSchemaMessageInfo",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o("WAWebLidMigrationUtils").getAlternateMsgKey(e),
        n = await o("WAWebSchemaMessageInfo")
          .getMessageInfoTable()
          .anyOf(
            ["msgKey"],
            t == null ? [e.toString()] : [e.toString(), t.toString()],
          ),
        r = n
          .map(function (e) {
            return {
              receiver: o("WAWebWidFactory").createUserWidOrThrow(
                e.receiverUserJid,
              ),
              viewed: e.read != null,
            };
          })
          .filter(function (e) {
            var t = e.receiver;
            return !o("WAWebUserUtils").isMeAccount(t);
          }),
        a = await o("WAWebBizBroadcastAccountLids").resolveAccountLids(
          r.map(function (e) {
            var t = e.receiver;
            return t;
          }),
        ),
        i = new Set(),
        l = new Set();
      for (var s of r) {
        var u = s.receiver,
          c = s.viewed,
          d = a == null ? void 0 : a.get(u);
        if (d == null) return null;
        (i.add(d), c && l.add(d));
      }
      return { recipients: Array.from(i), viewers: Array.from(l) };
    }
    l.getStatusRecipientsAndViewers = e;
  },
  98,
);
