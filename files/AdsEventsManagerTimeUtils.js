__d(
  "AdsEventsManagerTimeUtils",
  [
    "fbt",
    "DateConsts",
    "DateTime",
    "LocalDate",
    "LocalDateInterval",
    "Timezone",
    "formatDate",
    "signalsNow",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "_",
      u = "M j, Y",
      c = "M j",
      d = "g:i A",
      m = 28,
      p = m * o("DateConsts").SEC_PER_DAY;
    function _() {
      var e = r("signalsNow").getNow(),
        t = r("signalsNow").LOCAL_TIMEZONE_ID;
      return r("LocalDateInterval").create(
        r("LocalDate").fromInstant(e - p, t),
        r("LocalDate").fromInstant(e, t),
      );
    }
    function f(t) {
      return "" + t.start.toISOString() + e + t.end.addDays(-1).toISOString();
    }
    function g(t) {
      if (t == null) return null;
      var n = t.split(e),
        o = n[0],
        a = n[1];
      if (o == null || a == null) return null;
      var i = 0,
        l = 0;
      try {
        ((i = r("LocalDate")
          .fromISOString(o)
          .toInstant(r("signalsNow").LOCAL_TIMEZONE_ID)),
          (l = r("LocalDate")
            .fromISOString(a)
            .addDays(1)
            .toInstant(r("signalsNow").LOCAL_TIMEZONE_ID)));
      } catch (e) {
        return null;
      }
      return l <= i ? null : { end: l, start: i };
    }
    function h(e) {
      return r("LocalDate").fromInstant(
        e,
        o("Timezone").getEnvironmentTimezoneID(),
      );
    }
    function y(e) {
      return r("DateTime").localCreate(e).format("m/d").toString();
    }
    function C(e, t) {
      var n = Math.floor((t - e) / o("DateConsts").SEC_PER_DAY);
      if (n >= 1) return s._(/*BTDS*/ "", [s._plural(n, "number")]);
      var r = Math.floor((t - e) / o("DateConsts").SEC_PER_HOUR);
      if (r >= 1) return s._(/*BTDS*/ "", [s._plural(r, "number")]);
      var a = Math.floor((t - e) / o("DateConsts").SEC_PER_MIN);
      return a >= 1
        ? s._(/*BTDS*/ "", [s._plural(a, "number")])
        : s._(/*BTDS*/ "");
    }
    function b(e, t) {
      var n = o("Timezone").getEnvironmentTimezoneID(),
        a = r("LocalDate").today(n),
        i = a.daysBetween(r("LocalDate").fromInstant(e, n));
      if (i >= a.getDayOfYear())
        return (
          r("formatDate")(e, u).toString() +
          " at " +
          r("formatDate")(e, d).toString()
        );
      switch (i) {
        case 0:
          return "Today at " + r("formatDate")(e, d).toString();
        case 1:
          return "Yesterday at " + r("formatDate")(e, d).toString();
        default:
          return (
            r("formatDate")(e, t === !0 ? u : c).toString() +
            " at " +
            r("formatDate")(e, d).toString()
          );
      }
    }
    function v(e) {
      return s._(/*BTDS*/ "", [
        s._param("date", e.startDateTime + " - " + e.endDateTime),
      ]);
    }
    function S(e, t) {
      var n = { endDateTime: b(t), startDateTime: b(e) };
      return v(n);
    }
    function R(e, t) {
      return t === 0 || e < t ? e : t;
    }
    function L(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("affectedEvents", t != null ? Math.min(e, t) : e),
      ]);
    }
    function E(e) {
      return s._(/*BTDS*/ "", [s._param("totalEvents", e)]);
    }
    function k(e) {
      return s._(/*BTDS*/ "", [s._param("firstDetectedTime", y(e))]);
    }
    function I(e) {
      return s._(/*BTDS*/ "", [s._param("lastDetectedTime", y(e))]);
    }
    ((l.DATE_RANGE_PICKER_MAX_SECONDS = p),
      (l.getDefaultDateRangePickerInterval = _),
      (l.encodeDateRange = f),
      (l.decodeDateRange = g),
      (l.getLocalDateFromInstant = h),
      (l.getFormattedDateStringFromTimestamp = y),
      (l.getTimeRangeFbt = C),
      (l.getFormattedStandardDate = b),
      (l.getDataTimeframe = S),
      (l.getEventDataEndTime = R),
      (l.getEffectedEventCount = L),
      (l.getTotalEventCount = E),
      (l.getFirstDetectedTime = k),
      (l.getLastDetectedTime = I));
  },
  226,
);
