__d(
  "WAWebDBGetEventMessagesForChat",
  [
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebSchemaMessage",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "The legacy event pagination anchor no longer exists";
    function s(e, t, n) {
      return c(
        t,
        n,
        o("WAWebDBMessageUtils").beginningOfChat(e),
        o("WAWebDBMessageUtils").endOfChat(e),
      );
    }
    function u(e, t) {
      return c(e, t, "", "\uFFFF", !0);
    }
    async function c(t, n, a, i, l) {
      l === void 0 && (l = !1);
      var s = o("WAWebSchemaMessage").getMessageTable(),
        u = n == null ? null : await s.get(n.toString());
      if (l && n != null && u == null) throw r("err")(e);
      var c = u == null ? [i, 1 / 0] : [u.internalId, u.isEventMsg],
        d = await s.between(["internalId", "isEventMsg"], [a, 0], c, {
          lowerInclusive: !1,
          upperInclusive: !1,
          reverse: !0,
          limit: t,
        });
      return d.map(function (e) {
        return o("WAWebDBMessageSerialization").messageFromDbRow(e);
      });
    }
    ((l.LEGACY_EVENT_PAGE_ANCHOR_MISSING = e),
      (l.getEventMessagesForChat = s),
      (l.getEventMessagesAcrossChats = u));
  },
  98,
);
