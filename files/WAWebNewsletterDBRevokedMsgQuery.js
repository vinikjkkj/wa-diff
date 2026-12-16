__d(
  "WAWebNewsletterDBRevokedMsgQuery",
  [
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "WAWebSchemaOrphanRevoke",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = new (r("WAWebMsgKey"))({
        fromMe: !e.fromMe,
        remote: e.remote,
        id: e.id,
        participant: e.participant,
      });
      return [e, t];
    }
    async function s(t) {
      var n = e(t),
        r = n.map(function (e) {
          return e.toString();
        }),
        a = await Promise.all([
          o("WAWebSchemaMessage")
            .getMessageTable()
            .anyOf(["protocolMessageKey"], r),
          o("WAWebSchemaMessage").getMessageTable().bulkGet(r, !1),
          o("WAWebSchemaOrphanRevoke").getOrphanRevokeTable().bulkGet(r),
        ]),
        i = a[0],
        l = a[1],
        s = a[2];
      return (
        [].concat(i, l).some(function (e) {
          return e != null && u(e);
        }) ||
        s.some(function (e) {
          return e != null && c(e);
        })
      );
    }
    function u(e) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.REVOKED && e.subtype === "admin"
      );
    }
    function c(e) {
      return e.subtype === "admin_revoke";
    }
    ((l.getNewsletterQuotedMessageKeys = e),
      (l.isNewsletterQuotedMessageRevoked = s));
  },
  98,
);
