__d(
  "WAWebPowerAdminHubDate",
  ["WAWebClock", "WAWebContactsAndGroupsThisWeek"],
  function (t, n, r, o, a, i, l) {
    var e = 7;
    function s(t, n, r) {
      var a = o("WAWebContactsAndGroupsThisWeek").getCalendarDaysBetween(
        o("WAWebClock").Clock.convertGlobalToLocalUnixTime(t),
        o("WAWebClock").Clock.convertGlobalToLocalUnixTime(n),
      );
      if (a <= 0) return r.today;
      if (a === 1) return r.yesterday;
      if (a <= e) return r.daysAgo(a);
      var i = u(t, n);
      return r.onDate != null ? r.onDate(i) : i;
    }
    function u(e, t) {
      var n = new Date(
          o("WAWebClock").Clock.convertGlobalToLocalUnixTime(e) * 1e3,
        ),
        r =
          t == null
            ? new Date()
            : new Date(
                o("WAWebClock").Clock.convertGlobalToLocalUnixTime(t) * 1e3,
              );
      return n.getFullYear() === r.getFullYear()
        ? o("WAWebClock").Clock.monthDayStr(e)
        : o("WAWebClock").Clock.monthDayYearStr(e);
    }
    ((l.formatPowerAdminHubRecentDate = s), (l.formatPowerAdminHubDate = u));
  },
  98,
);
