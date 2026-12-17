__d(
  "WAWebMexGroupEncryptionKeysUpdateHandler",
  [
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyServerState",
    "WAWebMexGroupEncryptionKeysNotifications",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3;
    function s(t, n) {
      return c(function () {
        return u(n);
      }, e);
    }
    async function u(e) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        return null;
      var t = o(
          "WAWebMexGroupEncryptionKeysNotifications",
        ).getGroupFromNotification(e),
        n = o(
          "WAWebMexGroupEncryptionKeysNotifications",
        ).getServerGroupKeyFromNotification(e);
      if (n == null || t == null) return null;
      var r = await o(
        "WAWebGroupRootKeyServerState",
      ).recordObservedServerGroupKey(t, n);
      return (
        o(
          "WAWebGroupRootKeyServerState",
        ).requestMissingRootKeyAfterServerChange(t),
        r ? t : null
      );
    }
    function c(e, t) {
      return e().catch(function (n) {
        if (t <= 1) throw n;
        return c(e, t - 1);
      });
    }
    l.mexHandleGroupEncryptionKeysUpdate = s;
  },
  98,
);
