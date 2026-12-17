__d(
  "WAWebGroupRootKeyShareEntries",
  ["WAWebGroupRootKeyGatingUtils", "WAWebGroupRootKeyStore"],
  function (t, n, r, o, a, i, l) {
    var e = 9;
    async function s(t, n, r, a) {
      var i;
      a === void 0 && (a = null);
      var l = {
        keyId: String(n.keyId),
        groupRootKey: n.rootKey,
        createdTimestampMs:
          (i = await o("WAWebGroupRootKeyStore").getGroupRootKeyCreationTime(
            t,
            n.keyId,
          )) != null
            ? i
            : void 0,
      };
      if (
        r === "none" ||
        !o("WAWebGroupRootKeyGatingUtils").isKeyHistoryShareEnabled()
      )
        return [l];
      var s = (
          await o("WAWebGroupRootKeyStore").getPastGroupRootKeys(t, Date.now())
        ).filter(function (e) {
          return e.keyId < n.keyId && e.isTrusted;
        }),
        u = s.slice(0, e),
        c = s.find(function (e) {
          return e.keyId === a;
        });
      return (
        c != null && !u.includes(c) && (u[e - 1] = c),
        [l].concat(
          u.map(function (e) {
            return {
              keyId: String(e.keyId),
              groupRootKey: e.rootKey,
              createdTimestampMs: e.createdTs,
            };
          }),
        )
      );
    }
    l.getShareKeyEntries = s;
  },
  98,
);
