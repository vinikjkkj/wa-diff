__d(
  "WAWebGroupRootKeyServerRefresh",
  [
    "WAWebGroupQueryGroupJob",
    "WAWebGroupRootKeyServerState",
    "WAWebParseMexGroupEncryptionKey",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await s(e);
      return t == null
        ? !1
        : (await o("WAWebGroupRootKeyServerState").recordServerGroupKey(e, t),
          !0);
    }
    async function s(e) {
      var t = await o("WAWebGroupQueryGroupJob").fetchGroupInfoWithBotFallback({
          groupId: e.toString(),
        }),
        n = t.response;
      return o("WAWebParseMexGroupEncryptionKey").parseMexServerGroupKey(
        n == null ? void 0 : n.serverGroupKeyData,
      );
    }
    ((l.refreshServerGroupKey = e), (l.fetchServerGroupKey = s));
  },
  98,
);
