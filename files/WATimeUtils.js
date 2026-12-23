__d(
  "WATimeUtils",
  ["Promise", "WAHex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 60,
      u = 5 * s,
      c = 60 * s,
      d = 24 * c,
      m = 7 * d,
      p = 365 * d,
      _ = 60 * 1e3,
      f = c * 1e3,
      g = 24 * f,
      h = 7 * g,
      y = 1 << 31,
      C = ~y,
      b = y + 1,
      v = { time: 0, day: -4 },
      S = 0,
      R = !1;
    function L() {
      return S;
    }
    function E() {
      return R;
    }
    function k(e) {
      ((S = e), (R = !0));
    }
    function I(e) {
      return oe(e).toUTCString();
    }
    function T(e) {
      var t = e | 0;
      return Math.max(b, Math.min(t, C));
    }
    function D(e) {
      return T(e / 1e3);
    }
    function x(e) {
      return typeof e != "number"
        ? o("WAHex").hexLongIsNegative(e)
          ? b
          : C
        : T(e);
    }
    function $(e) {
      return typeof e != "number"
        ? o("WAHex").hexLongIsNegative(e)
          ? b
          : C
        : e;
    }
    function P(e) {
      if (!/^-?\d+$/.test(e)) return null;
      var t = Number(e);
      return Number.isSafeInteger(t) ? t : null;
    }
    function N(e) {
      return e == null ? e : e > C ? D(e) : T(e);
    }
    function M() {
      return le() - S * 1e3;
    }
    function w(e) {
      return e;
    }
    function A(e) {
      return e;
    }
    function F(e) {
      return e * 1e3;
    }
    function O(e, t) {
      return B(z(), e, t);
    }
    function B(e, t, n) {
      var r = Math.max(t + n - e, 0);
      return Math.min(1e3 * r, ~(1 << 31));
    }
    function W(e, t) {
      var n = t != null ? t : z();
      return T(Math.ceil(n + Math.max(e, 0)));
    }
    function q(e, t) {
      var n = t != null ? t : z();
      return T(Math.ceil(n - Math.max(e, 0)));
    }
    var U = Math.pow(2, 48);
    function V(e) {
      return e >= U ? M() + 6e4 : e;
    }
    function H(e) {
      var t = Math.max(e - z(), 0);
      return Math.min(1e3 * t, ~(1 << 31));
    }
    function G(t) {
      var r = H(t);
      return new (e || (e = n("Promise")))(function (e) {
        return void setTimeout(e, r);
      });
    }
    function z() {
      return T(Date.now() / 1e3 - S);
    }
    function j() {
      return T(Date.now() / 1e3);
    }
    function K() {
      return T(new Date().setHours(0, 0, 0, 0) / 1e3 - S);
    }
    function Q() {
      return Date.now() - S * 1e3;
    }
    function X(e) {
      return Math.max(e - z(), 0);
    }
    function Y(e) {
      return X(e) > 0;
    }
    function J() {
      return performance.now();
    }
    function Z(e) {
      return Math.floor(performance.now() - e);
    }
    function ee(e, t) {
      return e < t ? e : t;
    }
    var te = (function () {
      function e() {
        var e = J();
        ((this.$1 = e), (this.$2 = e));
      }
      var t = e.prototype;
      return (
        (t.reset = function () {
          this.$2 = J();
        }),
        (t.elapsed = function () {
          return Z(this.$2);
        }),
        (t.cumulative = function () {
          return Z(this.$1);
        }),
        e
      );
    })();
    function ne(e, t, n) {
      return Math.abs(e - t) <= n;
    }
    function re(e, t) {
      return ne(z(), e, t);
    }
    function oe(e) {
      return new Date(e * 1e3);
    }
    function ae(e, t) {
      if (Math.abs(e - t) > d) return !1;
      var n = v.time === e ? v.day : oe(e + S).getDay(),
        r = v.time === t ? v.day : oe(t + S).getDay();
      return ((v.time = t), (v.day = r), n === r);
    }
    function ie(e) {
      var t = Number.parseInt(e, 16);
      return Number.isFinite(t) ? new Date(T(t) * 1e3) : null;
    }
    function le() {
      return Date.now();
    }
    function se(e) {
      var t = new Date(e);
      return isNaN(Number(t)) ? null : D(t.getTime());
    }
    function ue(e, t) {
      var n = Math.abs(e - t);
      return Math.ceil(n / g);
    }
    function ce(e) {
      var t = 864e5,
        n = new Date(e.getTime()),
        r = n.getUTCDay() || 7;
      n.setUTCDate(n.getUTCDate() + 4 - r);
      var o = new Date(Date.UTC(n.getUTCFullYear(), 0, 1)),
        a = Math.ceil(((n.getTime() - o.getTime()) / t + 1) / 7);
      return a;
    }
    ((l.MINUTE_SECONDS = s),
      (l.FIVE_MINUTES = u),
      (l.HOUR_SECONDS = c),
      (l.DAY_SECONDS = d),
      (l.WEEK_SECONDS = m),
      (l.YEAR_SECONDS = p),
      (l.MINUTE_MILLISECONDS = _),
      (l.HOUR_MILLISECONDS = f),
      (l.DAY_MILLISECONDS = g),
      (l.WEEK_MILLISECONDS = h),
      (l.DEFAULT_UNIXTIME = y),
      (l.MAX_INT = C),
      (l.getClockSkew = L),
      (l.hasClockSkew = E),
      (l.setClockSkew = k),
      (l.toHttpHeaderDate = I),
      (l.castToUnixTime = T),
      (l.castMilliSecondsToUnixTime = D),
      (l.castLongIntToUnixTime = x),
      (l.castLongIntToMillisTime = $),
      (l.decimalStringToMillisTime = P),
      (l.castMillisTimeToUnixTime = N),
      (l.millisTime = M),
      (l.castToMillisTime = w),
      (l.fromMillisTime = A),
      (l.castUnixTimeToMillisTime = F),
      (l.timeoutFor = O),
      (l.timeoutForAt = B),
      (l.futureUnixTime = W),
      (l.pastUnixTime = q),
      (l.miAdjustTimestamp = V),
      (l.cappedMillisecondsUntil = H),
      (l.delayUntil = G),
      (l.unixTime = z),
      (l.unixTimeWithoutClockSkewCorrection = j),
      (l.midnight = K),
      (l.unixTimeMs = Q),
      (l.secondsUntil = X),
      (l.isInFuture = Y),
      (l.monotonicTime = J),
      (l.monotonicTimeSince = Z),
      (l.oldest = ee),
      (l.MonotonicTimer = te),
      (l.happenedWithinAt = ne),
      (l.happenedWithin = re),
      (l.toDate = oe),
      (l.sameDay = ae),
      (l.convertHexToDate = ie),
      (l.performanceAbsoluteNow = le),
      (l.convertISO8601DateFormatToUnixTime = se),
      (l.daysDiff = ue),
      (l.weekOfYear = ce));
  },
  98,
);
