__d(
  "WAWebContactsAndGroupsBirthdays",
  ["WAWebContactsAndGroupsSampleData", "WAWebFrontendContactGetters"],
  function (t, n, r, o, a, i, l) {
    var e = 6,
      s = /^--(\d{2})-(\d{2})$/,
      u = 2e3,
      c = 2,
      d = 3,
      m = 1440 * 60 * 1e3,
      p = new Set(),
      _ = null;
    function f(t, n) {
      return t
        .flatMap(function (t) {
          var r = y(o("WAWebFrontendContactGetters").getBirthday(t), n);
          return r != null && r <= e
            ? [{ contact: t, date: C(n, r), daysUntil: r }]
            : [];
        })
        .sort(function (e, t) {
          return e.daysUntil - t.daysUntil;
        });
    }
    function g(e) {
      var t = o("WAWebContactsAndGroupsSampleData").getSampleContacts();
      return [].concat(
        t.slice(0, c).map(function (t) {
          return { contact: t, date: e, daysUntil: 0 };
        }),
        t.slice(c, c + 1).map(function (t) {
          return { contact: t, date: C(e, d), daysUntil: d };
        }),
      );
    }
    function h(e, t) {
      return y(e, t) === 0;
    }
    function y(e, t) {
      var n = e == null ? null : s.exec(e);
      if (n == null) return null;
      var r = Number(n[1]) - 1,
        o = Number(n[2]);
      if (new Date(u, r, o).getMonth() !== r) return null;
      var a = new Date(t.getFullYear(), t.getMonth(), t.getDate()),
        i = new Date(t.getFullYear(), r, o);
      return (
        i < a && (i = new Date(t.getFullYear() + 1, r, o)),
        Math.round((i.getTime() - a.getTime()) / m)
      );
    }
    function C(e, t) {
      return new Date(e.getFullYear(), e.getMonth(), e.getDate() + t);
    }
    function b(e) {
      return v(e.id);
    }
    function v(e) {
      if (!o("WAWebContactsAndGroupsSampleData").isSampleDataOn()) return !1;
      var t = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        (p.size === 0 || _ !== t) &&
          ((p = new Set(
            o("WAWebContactsAndGroupsSampleData")
              .getSampleContacts()
              .slice(0, c)
              .map(function (e) {
                return e.id.toString();
              }),
          )),
          (_ = t)),
        p.has(e.toString())
      );
    }
    ((l.UPCOMING_BIRTHDAY_DAYS = e),
      (l.getUpcomingBirthdays = f),
      (l.getSampleUpcomingBirthdays = g),
      (l.isBirthdayToday = h),
      (l.getDaysUntilBirthday = y),
      (l.isSampleBirthday = b),
      (l.isSampleBirthdayForId = v));
  },
  98,
);
