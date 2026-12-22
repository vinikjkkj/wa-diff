__d(
  "WAWebBusinessFolderUserPrefs",
  ["WAWebEventEmitter", "WAWebUserPrefsIndexedDBStorage"],
  function (t, n, r, o, a, i, l) {
    var e = "WABusinessFolderSyncedActivated",
      s = new (r("WAWebEventEmitter"))();
    function u() {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(e) === !0;
    }
    async function c(t) {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.setOrThrow(e, t);
    }
    async function d() {
      await c(!1);
    }
    function m(t) {
      (o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.applySyncSet(e, t),
        s.trigger("activationChange", t));
    }
    ((l.BUSINESS_FOLDER_SYNCED_ACTIVATED_KEY = e),
      (l.businessFolderPrefsEventEmitter = s),
      (l.getBusinessFolderSyncedActivated = u),
      (l.setBusinessFolderSyncedActivated = c),
      (l.clearBusinessFolderSyncedActivated = d),
      (l.applyBusinessFolderSyncedActivatedFromBridge = m));
  },
  98,
);
