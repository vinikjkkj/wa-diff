__d(
  "WAWebLoggedOutStoredAccountId",
  ["WAWebLocalStorage", "WAWebUserPrefsKeys", "WAWebUserPrefsLoginKeys"],
  function (t, n, r, o, a, i, l) {
    function e() {
      try {
        return (r("WAWebLocalStorage") == null
          ? void 0
          : r("WAWebLocalStorage").getItem(
              o("WAWebUserPrefsKeys").MD_KEYS.NOISE_INFO,
            )) != null
          ? null
          : s();
      } catch (e) {
        return null;
      }
    }
    function s() {
      var e, t;
      return (e =
        (t =
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(
                o("WAWebUserPrefsLoginKeys").WAWebUserPrefsLoginKeys
                  .LAST_WID_MD,
              )) != null
          ? t
          : r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(
                o("WAWebUserPrefsKeys").KEYS.LID,
              )) != null
        ? e
        : null;
    }
    ((l.readOrphanAccountId = e), (l.readStoredAccountId = s));
  },
  98,
);
