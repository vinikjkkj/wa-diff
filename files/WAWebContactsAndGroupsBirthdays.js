__d(
  "WAWebContactsAndGroupsBirthdays",
  [
    "WATimeUtils",
    "WAWebContactsAndGroupsSampleData",
    "WAWebFrontendContactGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6,
      s = /^--(\d{2})-(\d{2})$/,
      u = 2e3,
      c = 2,
      d = 3,
      m = new Set(),
      p = null;
    function _(t, n) {
      return t
        .flatMap(function (t) {
          if (o("WAWebFrontendContactGetters").getIsContactBlocked(t))
            return [];
          var r = h(o("WAWebFrontendContactGetters").getBirthday(t), n);
          return r != null && r <= e
            ? [{ contact: t, date: y(n, r), daysUntil: r }]
            : [];
        })
        .sort(function (e, t) {
          return e.daysUntil - t.daysUntil;
        });
    }
    function f(e) {
      var t = o("WAWebContactsAndGroupsSampleData").getSampleContacts();
      return [].concat(
        t.slice(0, c).map(function (t) {
          return { contact: t, date: e, daysUntil: 0 };
        }),
        t.slice(c, c + 1).map(function (t) {
          return { contact: t, date: y(e, d), daysUntil: d };
        }),
      );
    }
    function g(e, t) {
      return h(e, t) === 0;
    }
    function h(e, t) {
      var n = e == null ? null : s.exec(e);
      if (n == null) return null;
      var r = Number(n[1]) - 1,
        a = Number(n[2]);
      if (new Date(u, r, a).getMonth() !== r) return null;
      var i = new Date(t.getFullYear(), t.getMonth(), t.getDate()),
        l = new Date(t.getFullYear(), r, a);
      return (
        l < i && (l = new Date(t.getFullYear() + 1, r, a)),
        Math.round(
          (l.getTime() - i.getTime()) / o("WATimeUtils").DAY_MILLISECONDS,
        )
      );
    }
    function y(e, t) {
      return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
    }
    function C(e) {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return !1;
      var t = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        (m.size === 0 || p !== t) &&
          ((m = new Set(
            o("WAWebContactsAndGroupsSampleData")
              .getSampleContacts()
              .slice(0, c)
              .map(function (e) {
                return e.id.toString();
              }),
          )),
          (p = t)),
        m.has(e.toString())
      );
    }
    ((l.UPCOMING_BIRTHDAY_DAYS = e),
      (l.getUpcomingBirthdays = _),
      (l.getSampleUpcomingBirthdays = f),
      (l.isBirthdayToday = g),
      (l.getDaysUntilBirthday = h),
      (l.isSampleBirthdayForId = C));
  },
  98,
);
