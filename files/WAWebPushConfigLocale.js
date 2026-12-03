__d(
  "WAWebPushConfigLocale",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return {
        lg: r("WAWebL10N").getLanguage(),
        lc: r("WAWebL10N").getRegion() || "",
      };
    }
    l.getPushConfigLocale = e;
  },
  98,
);
