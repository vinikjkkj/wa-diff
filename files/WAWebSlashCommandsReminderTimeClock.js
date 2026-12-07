__d(
  "WAWebSlashCommandsReminderTimeClock",
  [],
  function (t, n, r, o, a, i) {
    var e = { morning: 9, afternoon: 14, evening: 18 },
      l = { morning: [0, 11], afternoon: [12, 18], evening: [17, 23] },
      s = 9,
      u = 6,
      c = 12,
      d = 23;
    function m(e, t, n) {
      return e != null ? _(e, t) : p(t, n);
    }
    function p(t, n) {
      return t != null
        ? { hour: e[t], minute: 0 }
        : n
          ? { hour: s, minute: 0 }
          : null;
    }
    function _(e, t) {
      var n = e.meridiem != null ? f(e, e.meridiem === "pm") : g(e, t);
      return n == null || y(n.hour, t) ? n : null;
    }
    function f(e, t) {
      var n = e.hour,
        r = e.minute;
      return n < 1 || n > c ? null : { hour: (n % c) + (t ? c : 0), minute: r };
    }
    function g(e, t) {
      var n = e.exact,
        r = e.hour,
        o = e.minute;
      if (r > d || (r === 0 && !n)) return null;
      var a = h(r, n, t);
      return { hour: a ? r + c : r, minute: o };
    }
    function h(e, t, n) {
      return t || e >= c
        ? !1
        : n === "afternoon" || n === "evening" || (n !== "morning" && e <= u);
    }
    function y(e, t) {
      if (t == null) return !0;
      var n = l[t],
        r = n[0],
        o = n[1];
      return e >= r && e <= o;
    }
    i.resolveReminderClock = m;
  },
  66,
);
