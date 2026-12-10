__d(
  "WAWebSyncedNonWAContactUtils",
  [
    "JSResourceForInteraction",
    "WAJids",
    "WAWebApiContact",
    "WAWebContactCollection",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")("WAWebOutContactCollection").__setRef(
      "WAWebSyncedNonWAContactUtils",
    );
    function s(e) {
      var t,
        n = e.accountLid;
      return n != null &&
        (t = o("WAWebContactCollection").ContactCollection.get(n)) != null
        ? t
        : null;
    }
    function u(t, n) {
      var r,
        o = c(t);
      if (o == null) return !1;
      var a =
        n === void 0
          ? (r = e.getModuleIfRequired()) == null
            ? void 0
            : r.OutContactCollection
          : n;
      return (a == null ? void 0 : a.get(o)) != null;
    }
    function c(e) {
      var t = e == null ? void 0 : e.id;
      if (t == null || !t.isRegularUser()) return null;
      var n = t.isLid() ? o("WAWebApiContact").getPnIfLidIsLatestMapping(t) : t;
      return n != null ? o("WAJids").toPhoneUserJid(n.user) : null;
    }
    ((l.getDeactivatedChatContact = s),
      (l.isSyncedNonWAContact = u),
      (l.getSyncedNonWAContactId = c));
  },
  98,
);
