__d(
  "WAWebPowerAdminHubEventsFormat",
  [
    "fbt",
    "WAWebDateTimeFormatCache",
    "WAWebL10N",
    "WAWebPowerAdminHubDate",
    "WAWebSharableEventDateTime",
    "WAWebSharableEventStrings",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = 1e3;
    function u(t, n) {
      var a = t * e,
        i = { weekday: "short", month: "short", day: "numeric" };
      return (
        new Date(a).getFullYear() !== new Date(n * e).getFullYear() &&
          (i.year = "numeric"),
        o("WAWebDateTimeFormatCache")
          .getCachedDateTimeFormat(r("WAWebL10N").getFullLocale(), i)
          .format(a)
      );
    }
    function c(e, t) {
      if (t != null && d(e, t))
        return o("WAWebSharableEventStrings").getSharableEventTimeLine(e, t);
      var n =
        t == null
          ? o("WAWebSharableEventStrings").getSharableEventStartTime(e, e)
          : o("WAWebSharableEventStrings").getSharableEventTimeLine(e, t);
      return s._(/*BTDS*/ "", [
        s._param(
          "date",
          o("WAWebPowerAdminHubDate").formatPowerAdminHubDate(e),
        ),
        s._param("time", n),
      ]);
    }
    function d(e, t) {
      return (
        o("WAWebSharableEventDateTime").getStartOfDay(e).getTime() !==
        o("WAWebSharableEventDateTime").getStartOfDay(Math.max(e, t)).getTime()
      );
    }
    ((l.formatPowerAdminHubEventDate = u),
      (l.formatPowerAdminHubEventWhen = c));
  },
  226,
);
