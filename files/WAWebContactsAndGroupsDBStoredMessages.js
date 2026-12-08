__d(
  "WAWebContactsAndGroupsDBStoredMessages",
  ["WAWebSchemaMessage"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o("WAWebSchemaMessage")
        .getMessageTable()
        .anyOfPrimaryKeys(["id"], e);
      return new Set(t);
    }
    l.getStoredMsgIds = e;
  },
  98,
);
