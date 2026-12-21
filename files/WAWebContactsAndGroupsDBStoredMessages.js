__d(
  "WAWebContactsAndGroupsDBStoredMessages",
  ["WAWebDBMsgUtils", "WAWebSchemaMessage"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebSchemaMessage")
        .getMessageTable()
        .anyOfPrimaryKeys(["id"], e);
      return new Set(t);
    }
    function s(e) {
      return o("WAWebDBMsgUtils").getMsgsByMsgKey([].concat(e));
    }
    ((l.getStoredMsgIds = e), (l.getStoredMsgRows = s));
  },
  98,
);
