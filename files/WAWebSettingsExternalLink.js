__d(
  "WAWebSettingsExternalLink",
  ["WAWebExternalLink.react", "WAWebFaqUrl", "WAWebSettingsConst"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e !== o("WAWebSettingsConst").SettingsSteps.DeleteAccount
        ? (t == null ||
            t(e != null ? e : o("WAWebSettingsConst").SettingsSteps.Settings),
          !1)
        : (o("WAWebExternalLink.react").openExternalLink(
            o("WAWebFaqUrl").getDeleteAccountUrl(),
          ),
          !0);
    }
    l.handleSettingsExternalLink = e;
  },
  98,
);
