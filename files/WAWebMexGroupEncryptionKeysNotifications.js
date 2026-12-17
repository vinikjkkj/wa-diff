__d(
  "WAWebMexGroupEncryptionKeysNotifications",
  [
    "WAWebMexGroupEncryptionKeysNotificationsQuery.graphql",
    "WAWebParseMexGroupEncryptionKey",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    e !== void 0 ||
      (e = n("WAWebMexGroupEncryptionKeysNotificationsQuery.graphql"));
    function s(e) {
      var t = o("WAWebWidFactory").createWid(
        e.xwa2_notify_group_on_prop_change.id,
      );
      return t.isGroup() ? t : null;
    }
    function u(e) {
      var t,
        n = e.xwa2_notify_group_on_prop_change;
      return o("WAWebParseMexGroupEncryptionKey").parseMexServerGroupKey(
        (t = n.group_encryption_key) != null ? t : null,
      );
    }
    ((l.getGroupFromNotification = s),
      (l.getServerGroupKeyFromNotification = u));
  },
  98,
);
