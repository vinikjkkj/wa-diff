__d(
  "WAWebContactsAndGroupsBirthdays",
  [
    "WATimeUtils",
    "WAWebContactsAndGroupsActivityV11Gating",
    "WAWebContactsAndGroupsSampleData",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebFrontendContactGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6;
    function s() {
      return o("WAWebContactsAndGroupsActivityV11Gating").isActivityV11Shown()
        ? o("WAWebContactsAndGroupsThisWeek").ACTIVITY_DAYS
        : e;
    }
    var u = /^--(\d{2})-(\d{2})$/,
      c = 2e3,
      d = 2,
      m = 3,
      p = new Set(),
      _ = null;
    function f(e, t) {
      return e
        .flatMap(function (e) {
          if (o("WAWebFrontendContactGetters").getIsContactBlocked(e))
            return [];
          var n = y(o("WAWebFrontendContactGetters").getBirthday(e), t);
          return n != null && n <= s()
            ? [{ contact: e, date: C(t, n), daysUntil: n }]
            : [];
        })
        .sort(function (e, t) {
          return e.daysUntil - t.daysUntil;
        });
    }
    function g(e) {
      var t = o("WAWebContactsAndGroupsSampleData").getSampleContacts();
      return [].concat(
        t.slice(0, d).map(function (t) {
          return { contact: t, date: e, daysUntil: 0 };
        }),
        t.slice(d, d + 1).map(function (t) {
          return { contact: t, date: C(e, m), daysUntil: m };
        }),
      );
    }
    function h(e, t) {
      return y(e, t) === 0;
    }
    function y(e, t) {
      var n = e == null ? null : u.exec(e);
      if (n == null) return null;
      var r = Number(n[1]) - 1,
        a = Number(n[2]);
      if (new Date(c, r, a).getMonth() !== r) return null;
      var i = new Date(t.getFullYear(), t.getMonth(), t.getDate()),
        l = new Date(t.getFullYear(), r, a);
      return (
        l < i && (l = new Date(t.getFullYear() + 1, r, a)),
        Math.round(
          (l.getTime() - i.getTime()) / o("WATimeUtils").DAY_MILLISECONDS,
        )
      );
    }
    function C(e, t) {
      return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
    }
    function b(e) {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return !1;
      var t = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        (p.size === 0 || _ !== t) &&
          ((p = new Set(
            o("WAWebContactsAndGroupsSampleData")
              .getSampleContacts()
              .slice(0, d)
              .map(function (e) {
                return e.id.toString();
              }),
          )),
          (_ = t)),
        p.has(e.toString())
      );
    }
    ((l.getUpcomingBirthdayDays = s),
      (l.getUpcomingBirthdays = f),
      (l.getSampleUpcomingBirthdays = g),
      (l.isBirthdayToday = h),
      (l.getDaysUntilBirthday = y),
      (l.isSampleBirthdayForId = b));
  },
  98,
);
