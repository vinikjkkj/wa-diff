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
        a = T(n, t),
        i = r != null ? T(r, t) : a;
      if (r != null && a !== i) {
        var l = !L(n, r, t);
        return I(y(E(n, t, l), a), y(E(r, t, l), i));
      }
      return y(h(n, r, t), a);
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
    function f(e) {
      return e.cardLast4 != null || e.paymentMethodLabel != null;
    }
    function g(e) {
      return f(e) || e.isSavedFromProvider;
    }
    function h(e, t, n) {
      if (t == null || t.getTime() === e.getTime()) return E(e, n, !1);
      if (R(e, t, n)) return k(C(e, n, !1), I(S(e, n), S(t, n)));
      var r = !L(e, t, n);
      return I(E(e, n, r), E(t, n, r));
    }
    function y(e, t) {
      return t == null
        ? e
        : String(s._(/*BTDS*/ "", [s._param("time", e), s._param("zone", t)]));
    }
    function C(e, t, n) {
      return new Intl.DateTimeFormat(
        r("WAWebL10N").getFullLocale(),
        babelHelpers.extends(
          { day: "numeric", month: "short", timeZone: t },
          n ? { year: "numeric" } : null,
        ),
      ).format(e);
    }
    function b(e, t) {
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
    function v(e, t) {
      var n = b(e, t),
        r = n.day,
        o = n.month,
        a = n.year;
      return a + "-" + o + "-" + r;
    }
    function S(e, t) {
      return new Intl.DateTimeFormat(r("WAWebL10N").getFullLocale(), {
        hour: "numeric",
        hourCycle: o("WAWebClock").Clock.getIs24Hour() ? "h23" : "h12",
        minute: "numeric",
        timeZone: t,
      }).format(e);
    }
    function R(e, t, n) {
      return v(e, n) === v(t, n);
    }
    function L(e, t, n) {
      return b(e, n).year === b(t, n).year;
    }
    function E(e, t, n) {
      return k(C(e, t, n), S(e, t));
    }
    function k(e, t) {
      return String(
        s._(/*BTDS*/ "", [s._param("day", e), s._param("time", t)]),
      );
    }
    function I(e, t) {
      return String(s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]));
    }
    function T(e, t) {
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
      (l.hatchDeliveryPriceLines = p),
      (l.hatchDeliveryHasCard = f),
      (l.hatchDeliveryHasPaymentRow = g));
  },
  226,
);
