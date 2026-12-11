__d(
  "WAWebPowerAdminHubDate",
  ["WAWebClock"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = new Date(
        o("WAWebClock").Clock.convertGlobalToLocalUnixTime(e) * 1e3,
      );
      return t.getFullYear() === new Date().getFullYear()
        ? o("WAWebClock").Clock.monthDayStr(e)
        : o("WAWebClock").Clock.monthDayYearStr(e);
    }
    l.formatPowerAdminHubDate = e;
  },
  98,
);
