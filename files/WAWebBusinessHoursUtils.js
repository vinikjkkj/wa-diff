__d(
  "WAWebBusinessHoursUtils",
  [
    "fbt",
    "invariant",
    "WAWebBusinessProfileTypes",
    "WAWebSmbUtilsTimeUtils",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    var e = { fri: 5, mon: 1, sat: 6, sun: 7, thu: 4, tue: 2, wed: 3 },
      c = { appointment_only: 3, open_24h: 1, specific_hours: 2 };
    function d(e) {
      return o("WAWebSmbUtilsTimeUtils").timeStringToMinutes(e) !== void 0;
    }
    function m(e, t) {
      if (
        e === o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES.SPECIFIC_HOURS
      )
        for (var n in t) {
          var r = t[n],
            a = r.closed,
            i = r.hours;
          if (!a)
            for (var l of i) {
              var s = l[0],
                u = l[1];
              if (!d(s) || !d(u)) return !1;
            }
        }
      return !0;
    }
    function p(e) {
      var t = e.dayValues,
        n = e.mode,
        r = e.note,
        o = e.timezone,
        a = [];
      for (var i in t) {
        var l = t[i],
          s = l.closed,
          u = l.hours;
        a.push({ closed: s, dayKey: i, hours: u });
      }
      var c = g(f(a), n);
      return { businessHours: { config: c, note: r, timezone: _(o) } };
    }
    function _(e) {
      return r("isStringNullOrEmpty")(e)
        ? Intl.DateTimeFormat().resolvedOptions().timeZone
        : e;
    }
    function f(e) {
      var t = [];
      for (var n of e) {
        var r = n.closed,
          a = n.dayKey,
          i = n.hours;
        !r &&
          o("WAWebBusinessProfileTypes").isBusinessHoursDayName(a) &&
          t.push({ dayKey: a, hours: i });
      }
      return t;
    }
    function g(e, t) {
      var n = {};
      for (var r of e) {
        var a = r.dayKey,
          i = r.hours,
          l = { mode: t };
        (t ===
          o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES.SPECIFIC_HOURS &&
          i &&
          (l.hours = i.map(function (e) {
            var t = e[0],
              n = e[1];
            return [
              o("WAWebSmbUtilsTimeUtils").timeStringToMinutes(t) || 0,
              o("WAWebSmbUtilsTimeUtils").timeStringToMinutes(n) || 0,
            ];
          })),
          (n[a] = l));
      }
      return n;
    }
    function h(t, n) {
      var r = [];
      for (var o of t) {
        var a = o.dayKey,
          i = o.hours,
          l = e[a],
          s = c[n];
        l != null && s != null && r.push.apply(r, y(l, s, n, i));
      }
      return r;
    }
    function y(e, t, n, r) {
      return n !==
        o("WAWebBusinessProfileTypes").BUSINESS_HOUR_MODES.SPECIFIC_HOURS || !r
        ? [{ close_time: 0, day_of_week: e, mode: t, open_time: 0 }]
        : r.map(function (n) {
            var r = n[0],
              a = n[1],
              i = o("WAWebSmbUtilsTimeUtils").timeStringToMinutes(r),
              l = o("WAWebSmbUtilsTimeUtils").timeStringToMinutes(a);
            return (
              (i != null && l != null) || u(0, 151315),
              { close_time: l, day_of_week: e, mode: t, open_time: i }
            );
          });
    }
    var C = 540,
      b = 1080;
    function v() {
      return [
        o("WAWebSmbUtilsTimeUtils").minutesToTime(C),
        o("WAWebSmbUtilsTimeUtils").minutesToTime(b),
      ];
    }
    function S(e) {
      if (!e || e.length === 0) return "";
      var t = e[0],
        n = t[0],
        r = t[1];
      return n + " - " + r + " temporary change";
    }
    function R(e, t) {
      return t.closed
        ? s._(/*BTDS*/ "")
        : e === "specific_hours"
          ? S(t.hours)
          : e === "open_24h"
            ? s._(/*BTDS*/ "")
            : e === "appointment_only"
              ? s._(/*BTDS*/ "")
              : "";
    }
    function L(e) {
      return e === "specific_hours"
        ? s._(/*BTDS*/ "")
        : e === "open_24h"
          ? s._(/*BTDS*/ "")
          : e === "appointment_only"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    ((l.isValidTime = d),
      (l.isValidBusinessHours = m),
      (l.convertToRawBusinessProfile = p),
      (l.resolveBusinessHoursTimezone = _),
      (l.projectOpenBusinessDays = f),
      (l.buildLegacyBusinessHoursConfig = g),
      (l.buildGraphQLOperatingRanges = h),
      (l.getDefaultHoursPair = v),
      (l.getStatusText = R),
      (l.getModeDisplayName = L));
  },
  226,
);
