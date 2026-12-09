__d(
  "LSSendCommunityChannelDirectInvite",
  ["LSIssueNewTask"],
  function (t, n, r, o, a, i) {
    function e() {
      var e = arguments,
        t = e[e.length - 1],
        r = [],
        o = [];
      return t.sequence([
        function (o) {
          return (
            (r[0] = new t.Map()),
            r[0].set("channel_id", e[0]),
            r[0].set("invitee_ids", e[1]),
            r[0].set("source", e[2]),
            r[0].set("entry_point", void 0),
            r[0].set("is_invite_sent_from_web", e[3]),
            (r[1] = r[0].get("channel_id")),
            (r[2] = t.toJSON(r[0])),
            t.storedProcedure(
              n("LSIssueNewTask"),
              ["community_channel_invite", "_", t.i64.to_string(r[1])].join(""),
              t.i64.cast([0, 462]),
              r[2],
              void 0,
              void 0,
              t.i64.cast([0, 0]),
              t.i64.cast([0, 0]),
              void 0,
              void 0,
              t.i64.cast([0, 0]),
              t.i64.cast([0, 0]),
            )
          );
        },
        function (e) {
          return t.resolve(o);
        },
      ]);
    }
    ((e.__sproc_name__ =
      "LSMailboxSendCommunityChannelDirectInviteStoredProcedure"),
      (e.__tables__ = []),
      (a.exports = e));
  },
  null,
);
