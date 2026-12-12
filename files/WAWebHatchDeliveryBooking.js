__d(
  "WAWebHatchDeliveryBooking",
  [
    "fbt",
    "WAWebClock",
    "WAWebHatchDeliveryCurrency",
    "WAWebHatchScheduledTaskTime",
    "WAWebL10N",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = o("WAWebHatchDeliveryCurrency").hatchDeliveryFractionDigits(
          e.currency,
        ),
        n = Number(e.amount);
      return new Intl.NumberFormat(r("WAWebL10N").getFullLocale(), {
        currency: e.currency,
        maximumFractionDigits: t,
        minimumFractionDigits: t,
        style: "currency",
      }).format(n === 0 ? 0 : n);
    }
    function u(e) {
      var t = o("WAWebHatchScheduledTaskTime").getKnownTimeZone(e.timeZone),
        n = new Date(e.startAtMs),
        r =
          e.endAtMs != null && e.endAtMs !== e.startAtMs
            ? new Date(e.endAtMs)
            : null,
        a = k(n, t),
        i = r != null ? k(r, t) : a;
      if (r != null && a !== i) {
        var l = !S(n, r, t);
        return E(g(R(n, t, l), a), g(R(r, t, l), i));
      }
      return g(f(n, r, t), a);
    }
    function c(e) {
      var t;
      return (t = e.shortAddress) != null ? t : e.formattedAddress;
    }
    function d(e, t) {
      var n = e.time;
      if (n == null) return String(t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""));
      var r = u(n);
      return n.kind === "scheduled_window"
        ? String(
            t
              ? s._(/*BTDS*/ "", [s._param("time", r)])
              : s._(/*BTDS*/ "", [s._param("time", r)]),
          )
        : String(
            t
              ? s._(/*BTDS*/ "", [s._param("time", r)])
              : s._(/*BTDS*/ "", [s._param("time", r)]),
          );
    }
    function m(e, t) {
      return e.contactName == null
        ? t
        : String(
            s._(/*BTDS*/ "", [
              s._param("schedule", t),
              s._param("contact", e.contactName),
            ]),
          );
    }
    function p(e) {
      var t = e.priceBreakdown,
        n = e.total;
      if (
        t.length === 0 ||
        t.some(function (e) {
          return e.kind === "discount";
        })
      )
        return null;
      var r = o("WAWebHatchDeliveryCurrency").hatchDeliveryFractionDigits(
          n.currency,
        ),
        a = 0;
      for (var i of t) a += _(i.amount.amount, r);
      var l = _(n.amount, r);
      return !Number.isSafeInteger(a) || !Number.isSafeInteger(l)
        ? null
        : a === l
          ? t
          : null;
    }
    function _(e, t) {
      var n = e.startsWith("-"),
        r = e.replace(/^[-+]/, "").split("."),
        o = r[0],
        a = r[1],
        i = a === void 0 ? "" : a,
        l = "" + o + i.padEnd(t, "0").slice(0, t),
        s = Number(l === "" ? "0" : l);
      return n ? -s : s;
    }
    function f(e, t, n) {
      if (t == null || t.getTime() === e.getTime()) return R(e, n, !1);
      if (v(e, t, n)) return L(h(e, n, !1), E(b(e, n), b(t, n)));
      var r = !S(e, t, n);
      return E(R(e, n, r), R(t, n, r));
    }
    function g(e, t) {
      return t == null
        ? e
        : String(s._(/*BTDS*/ "", [s._param("time", e), s._param("zone", t)]));
    }
    function h(e, t, n) {
      return new Intl.DateTimeFormat(
        r("WAWebL10N").getFullLocale(),
        babelHelpers.extends(
          { day: "numeric", month: "short", timeZone: t },
          n ? { year: "numeric" } : null,
        ),
      ).format(e);
    }
    function y(e, t) {
      var n = new Intl.DateTimeFormat("en", {
          day: "2-digit",
          month: "2-digit",
          timeZone: t,
          year: "numeric",
        }).formatToParts(e),
        r = function (t) {
          var e, r;
          return (e =
            (r = n.find(function (e) {
              return e.type === t;
            })) == null
              ? void 0
              : r.value) != null
            ? e
            : "";
        };
      return { day: r("day"), month: r("month"), year: r("year") };
    }
    function C(e, t) {
      var n = y(e, t),
        r = n.day,
        o = n.month,
        a = n.year;
      return a + "-" + o + "-" + r;
    }
    function b(e, t) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
        minute: "numeric",
        timeZone: t,
      }).format(e);
    }
    function v(e, t, n) {
      return C(e, n) === C(t, n);
    }
    function S(e, t, n) {
      return y(e, n).year === y(t, n).year;
    }
    function R(e, t, n) {
      return L(h(e, t, n), b(e, t));
    }
    function L(e, t) {
      return String(
        s._(/*BTDS*/ "", [s._param("day", e), s._param("time", t)]),
      );
    }
    function E(e, t) {
      return String(s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]));
    }
    function k(e, t) {
      var n,
        o = new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
          hour: "numeric",
          timeZone: t,
          timeZoneName: "short",
        }).formatToParts(e);
      return (n = o.find(function (e) {
        return e.type === "timeZoneName";
      })) == null
        ? void 0
        : n.value;
    }
    ((l.hatchDeliveryMoneyText = e),
      (l.hatchDeliveryTimeText = u),
      (l.hatchDeliveryStopAddress = c),
      (l.hatchDeliveryStopSchedule = d),
      (l.hatchDeliveryStopSummary = m),
      (l.hatchDeliveryPriceLines = p));
  },
  226,
);
