__d(
  "WAWebHatchHitlLoggingValues",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 128,
      l = 128,
      s = 256,
      u = /^[A-Za-z][A-Za-z0-9_]*$/,
      c = /^[A-Za-z0-9][A-Za-z0-9_:-]*$/,
      d = /^[A-Za-z]{3}$/,
      m = new Set([
        "expedia",
        "duffel",
        "opentable",
        "shopify",
        "uber",
        "walmart",
        "muse_checkout",
      ]),
      p = new Set(["stripe_link", "shop_pay", "paypal"]),
      _ = "[ \\u00a0\\u202f]",
      f =
        "(?:\\p{Nd}{1,9}(?:[.,]\\p{Nd}{1,6})?|\\p{Nd}{1,3}(?:,\\p{Nd}{3}){1,3}(?:\\.\\p{Nd}{1,6})?|\\p{Nd}{1,2}(?:,\\p{Nd}{2}){1,3},\\p{Nd}{3}(?:\\.\\p{Nd}{1,6})?|\\p{Nd}{1,3}(?:\\.\\p{Nd}{3}){1,3}(?:,\\p{Nd}{1,6})?" +
        ("|\\p{Nd}{1,3}(?:" + _ + "\\p{Nd}{3}){1,3}(?:[.,]\\p{Nd}{1,6})?)"),
      g = new RegExp(
        "^" +
          _ +
          "*(?:[+-]?" +
          _ +
          "*[\\p{Sc}]?" +
          _ +
          "*|" +
          ("[\\p{Sc}]" + _ + "*[+-]?" + _ + "*)" + f) +
          (_ + "*[\\p{Sc}]?" + _ + "*$"),
        "u",
      ),
      h = 13,
      y = 19,
      C = 8,
      b = 4,
      v = 255,
      S =
        /[,\.\u066B](?:[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9]){1,2}$/,
      R = 3,
      L = new Set(
        "AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BOV BRL BSD BTN BWP BYN BZD CAD CDF CHE CHF CHW CLF CLP CNY COP COU CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MXV MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD USN UYI UYU UYW UZS VED VES VND VUV WST XAF XAG XAU XBA XBB XBC XBD XCD XCG XDR XOF XPD XPF XPT XSU XTS XUA XXX YER ZAR ZMW ZWG".split(
          " ",
        ),
      );
    function E(t) {
      return t == null || t.length > e ? null : u.test(t) ? t : null;
    }
    function k(e) {
      return e == null || e.length > s ? null : c.test(e) ? e : null;
    }
    function I(t) {
      if (t == null || t.length > e) return null;
      var n = t.trim();
      return d.test(n) && L.has(n.toUpperCase()) ? t : null;
    }
    function T(e) {
      var t = e == null ? void 0 : e.trim().toLowerCase();
      return t != null && m.has(t) ? e : null;
    }
    function D(e) {
      var t = e == null ? void 0 : e.trim().toLowerCase();
      return t != null && p.has(t) ? e : null;
    }
    function x(e, t) {
      var n;
      if (e == null || e.length > l) return null;
      var r = e.trim(),
        o = (n = I(t)) == null ? void 0 : n.trim(),
        a = [];
      t == null ? (a = A(r)) : o != null && (a = [o]);
      var i = M(r);
      if (i == null) return null;
      var s = w(i, a);
      if (s == null) return null;
      if (g.test(s)) return e;
      if (s.includes(".") || s.includes(",")) return null;
      var u = s.replaceAll($, ".").replaceAll(P, ",");
      return g.test(u) && !q(u) ? e : null;
    }
    var $ = "\u066B",
      P = "\u066C",
      N = [
        48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302,
        3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784,
        6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600,
        44016, 65296, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736,
        70864, 71248, 71360, 71472, 71904, 72016, 72784, 73040, 73120, 92768,
        93008, 120782, 120792, 120802, 120812, 120822, 123200, 123632, 125264,
      ];
    function M(e) {
      var t = !1,
        n = e.replace(
          /(?:[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])/g,
          function (e) {
            var n,
              r = (n = e.codePointAt(0)) != null ? n : 0,
              o = N.find(function (e) {
                return r >= e && r <= e + 9;
              });
            return o == null ? ((t = !0), e) : String(r - o);
          },
        );
      return t ? null : n;
    }
    function w(e, t) {
      var n = e.toLowerCase(),
        r = t.find(function (e) {
          return n.startsWith(e.toLowerCase());
        }),
        o = t.find(function (e) {
          return n.endsWith(e.toLowerCase());
        }),
        a = e;
      return (
        r != null
          ? (a = e.slice(r.length))
          : o != null && (a = e.slice(0, e.length - o.length)),
        q(a) || F(a) ? null : a
      );
    }
    function A(e) {
      return [e.slice(0, R), e.slice(-R)].filter(function (e) {
        return I(e) != null;
      });
    }
    function F(e) {
      var t = e.replace(/\D/g, "");
      return t.length >= h && t.length <= y && O(t)
        ? !0
        : t.length === C && !S.test(U(e)) && B(t);
    }
    function O(e) {
      for (var t = 0, n = 0; n < e.length; n++) {
        var r = Number(e[e.length - 1 - n]);
        if (n % 2 === 0) t += r;
        else {
          var o = r * 2;
          t += Math.floor(o / 10) + (o % 10);
        }
      }
      return t % 10 === 0;
    }
    function B(e) {
      var t = [
        { day: e.slice(6, 8), month: e.slice(4, 6), year: e.slice(0, 4) },
        { day: e.slice(0, 2), month: e.slice(2, 4), year: e.slice(4, 8) },
        { day: e.slice(2, 4), month: e.slice(0, 2), year: e.slice(4, 8) },
      ];
      return t.some(function (e) {
        var t = e.day,
          n = e.month,
          r = e.year;
        return W(+r, +n, +t);
      });
    }
    function W(e, t, n) {
      if (t < 1 || t > 12 || n < 1) return !1;
      var r = new Date(0);
      return (
        r.setUTCFullYear(e, t - 1, n),
        r.getUTCFullYear() === e &&
          r.getUTCMonth() === t - 1 &&
          r.getUTCDate() === n
      );
    }
    function q(e) {
      var t = U(e).split(".");
      return (
        t.length === b &&
        t.every(function (e) {
          return (
            e.length >= 1 && e.length <= 3 && /^\d+$/.test(e) && Number(e) <= v
          );
        })
      );
    }
    function U(e) {
      return e.replace(
        /^(?:[\t-\r \$\+\x2D\xA0\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u1680\u17DB\u2000-\u200A\u2028\u2029\u202F\u205F\u20A0-\u20C1\u3000\uA838\uFDFC\uFE69\uFEFF\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)+|(?:[\t-\r \$\+\x2D\xA0\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u1680\u17DB\u2000-\u200A\u2028\u2029\u202F\u205F\u20A0-\u20C1\u3000\uA838\uFDFC\uFE69\uFEFF\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)+$/g,
        "",
      );
    }
    ((i.hitlPlainToken = E),
      (i.hitlCorrelationId = k),
      (i.hitlCurrency = I),
      (i.hitlCheckoutProvider = T),
      (i.hitlPaymentMethod = D),
      (i.hitlMoney = x));
  },
  66,
);
