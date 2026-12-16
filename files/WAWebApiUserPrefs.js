__d(
  "WAWebApiUserPrefs",
  ["WAWebModelStorageUtils", "WAWebSchemaUserPrefs"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebSchemaUserPrefs").getUserPrefsTable().createOrReplace(e);
    }
    function s(e) {
      return o("WAWebSchemaUserPrefs").getUserPrefsTable().get(e);
    }
    function u(e, t) {
      return o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["user-prefs"],
          function (n) {
            var r = n[0];
            return r.get(e).then(function (n) {
              return r.createOrReplace({
                key: e,
                value: t(n == null ? void 0 : n.value),
              });
            });
          },
          "updateUserPref",
        );
    }
    function c(e) {
      return o("WAWebSchemaUserPrefs").getUserPrefsTable().remove(e);
    }
    function d(e) {
      return o("WAWebSchemaUserPrefs")
        .getUserPrefsTable()
        .bulkCreateOrReplace(e);
    }
    function m() {
      return o("WAWebSchemaUserPrefs").getUserPrefsTable().clear();
    }
    function p() {
      return o("WAWebSchemaUserPrefs").getUserPrefsTable().all();
    }
    ((l.createOrReplaceUserPref = e),
      (l.getUserPref = s),
      (l.updateUserPref = u),
      (l.removeUserPref = c),
      (l.bulkCreateOrReplaceUserPrefs = d),
      (l.clearUserPrefs = m),
      (l.allUserPrefsIdb = p));
  },
  98,
);
