__d(
  "WAWebContactsAndGroupsThisWeek",
  ["WATimeUtils", "WAWebContactsAndGroupsActivityV11Gating"],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = e * o("WATimeUtils").DAY_SECONDS;
    function u() {
      return o("WAWebContactsAndGroupsActivityV11Gating").isActivityV11Shown()
        ? s
        : o("WATimeUtils").WEEK_SECONDS;
    }
    function c(e, t) {
      return e != null && e > 0 && t - e <= u();
    }
    function d(e, t) {
      return e != null && e > 0 && t - e <= o("WATimeUtils").WEEK_SECONDS;
    }
    function m(e, t) {
      return Math.round((p(t) - p(e)) / o("WATimeUtils").DAY_MILLISECONDS);
    }
    function p(e) {
      var t = new Date(
        o("WATimeUtils").castUnixTimeToMillisTime(
          o("WATimeUtils").castToUnixTime(e),
        ),
      );
      return (t.setHours(0, 0, 0, 0), t.getTime());
    }
    ((l.THIS_WEEK_IN_SECONDS = o("WATimeUtils").WEEK_SECONDS),
      (l.ACTIVITY_DAYS = e),
      (l.ACTIVITY_WINDOW_IN_SECONDS = s),
      (l.getActivityWindowInSeconds = u),
      (l.happenedInActivityWindow = c),
      (l.happenedThisWeek = d),
      (l.getCalendarDaysBetween = m));
  },
  98,
);
