__d(
  "WAWebLoggedOutIsRegisteredCheck",
  [
    "WAJids",
    "WAWebLocalStorage",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsLoginKeys",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      if (r("WAWebLocalStorage") == null) return !1;
      var e = r("WAWebLocalStorage").getItem(
        o("WAWebUserPrefsKeys").MD_KEYS.NOISE_INFO,
      );
      if (e == null) return !1;
      var t = r("WAWebLocalStorage").getItem(
        o("WAWebUserPrefsLoginKeys").WAWebUserPrefsLoginKeys.LAST_WID_MD,
      );
      if (t != null) return !0;
      var n = r("WAWebLocalStorage").getItem(o("WAWebUserPrefsKeys").KEYS.LID);
      if (n == null) return !1;
      var a;
      try {
        a = JSON.parse(n);
      } catch (e) {
        return !1;
      }
      return (
        typeof a == "string" &&
        o("WAJids").interpretAndValidateJid(a).jidType === "lidDevice"
      );
    }
    l.isRegisteredLightweight = e;
  },
  98,
);
