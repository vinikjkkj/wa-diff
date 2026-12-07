__d(
  "WAWebSlashCommandsReminderTimeTokenData",
  [],
  function (t, n, r, o, a, i) {
    var e = {
        a: 1,
        an: 1,
        one: 1,
        two: 2,
        three: 3,
        four: 4,
        five: 5,
        six: 6,
        seven: 7,
        eight: 8,
        nine: 9,
        ten: 10,
      },
      l = [
        "jan(?:uary)?",
        "feb(?:ruary)?",
        "mar(?:ch)?",
        "apr(?:il)?",
        "may",
        "june?",
        "july?",
        "aug(?:ust)?",
        "sept?(?:ember)?",
        "oct(?:ober)?",
        "nov(?:ember)?",
        "dec(?:ember)?",
      ],
      s = [
        "mon(?:day)?",
        "tue(?:s(?:day)?)?",
        "wed(?:nesday|s)?",
        "thu(?:r(?:s(?:day)?)?)?",
        "fri(?:day)?",
        "sat(?:urday)?",
        "sun(?:day)?",
      ],
      u = 0,
      c = 60,
      d = 24 * c,
      m = 2e3,
      p = 12,
      _ = 31;
    function f(e) {
      return { kind: "date", day: e, month: u, year: null };
    }
    function g(e) {
      var t = e.toLowerCase();
      return (
        s.findIndex(function (e) {
          return new RegExp("^" + e + "$").test(t);
        }) + 1
      );
    }
    function h(e, t) {
      var n = t.toLowerCase().startsWith("h") ? e * c : e;
      return n > 0 && n <= d ? { offsetMinutes: n } : "refuse";
    }
    function y(e) {
      return e === "tonight"
        ? { anchors: !0, day: { kind: "today" }, partOfDay: "evening" }
        : e === "today"
          ? { anchors: !0, day: { kind: "today" } }
          : { anchors: !0, day: { kind: "days", days: 1 } };
    }
    function C(e, t) {
      var n =
          t === "morning"
            ? "morning"
            : t === "afternoon"
              ? "afternoon"
              : "evening",
        r = e == null ? void 0 : e.trim().toLowerCase();
      return r == null || r === "good"
        ? {
            weak: !0,
            greeting: r === "good",
            needsDay: t === "night",
            partOfDay: n,
          }
        : r === "this"
          ? { anchors: !0, day: { kind: "today" }, partOfDay: n }
          : { anchors: !0, partOfDay: n };
    }
    function b(e) {
      return babelHelpers.extends({}, C(null, e), { greeting: !0 });
    }
    function v(e, t, n) {
      var r = t >= 1 && t <= p && e >= 1 && e <= _;
      return r
        ? { day: { kind: "date", day: e, month: t, year: n } }
        : "refuse";
    }
    function S(e, t) {
      return e.includes(".") && !e.endsWith(".") && t == null;
    }
    function R(e) {
      return e.toLowerCase().startsWith("w");
    }
    function L(t) {
      var n;
      return (n = e[t.toLowerCase()]) != null ? n : Number(t);
    }
    function E(e) {
      return e == null ? null : e.length === 2 ? m + Number(e) : Number(e);
    }
    function k(e) {
      var t = e.toLowerCase();
      return (
        l.findIndex(function (e) {
          return new RegExp("^" + e + "$").test(t);
        }) + 1
      );
    }
    ((i.MONTHS = l),
      (i.WEEKDAYS = s),
      (i.ANY_MONTH = u),
      (i.dateOfMonth = f),
      (i.toWeekday = g),
      (i.toOffset = h),
      (i.buildDayWord = y),
      (i.buildPartOfDay = C),
      (i.buildGreeting = b),
      (i.dateToken = v),
      (i.isDecimal = S),
      (i.isWeek = R),
      (i.toCount = L),
      (i.toYear = E),
      (i.toMonth = k));
  },
  66,
);
