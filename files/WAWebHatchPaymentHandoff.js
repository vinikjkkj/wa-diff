__d(
  "WAWebHatchPaymentHandoff",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    var e = "payment_handoff",
      s = 1,
      u = "upi",
      c = "INR",
      d = "IN",
      m = "payment-handoff.",
      p = 200,
      _ = 2048,
      f = "upi://pay?",
      g = 1200 * 1e3,
      h = "18",
      y = "bcurr",
      C = /^[\x20-\x7E]+$/,
      b = /^[A-Za-z0-9_-]+$/,
      v = /^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+$/,
      S = /^\d{1,15}(\.\d{1,2})?$/,
      R = /^\d{2}$/,
      L = /\s/,
      E =
        /(?:[\0-\x1F\x7F-\x9F\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uD800-\uDFFF\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/,
      k = new Set([
        "QRexpire",
        "QRts",
        "gstBrkUp",
        "invoiceNo",
        "qrMedium",
        "refUrl",
      ]);
    function I(t) {
      if (t == null || t.kind !== e) return null;
      var n = t.data,
        r = t.id;
      if (
        r == null ||
        !W(r) ||
        o("WAWebHatchJsonReaders").readInteger(n, "version") !== s ||
        o("WAWebHatchJsonReaders").readString(n, "rail") !== u
      )
        return null;
      var a = D(n);
      return a != null ? babelHelpers.extends({}, a, { id: r }) : null;
    }
    function T(e, t) {
      return e.expiresAtMs - t <= g;
    }
    function D(e) {
      var t,
        n = q((t = o("WAWebHatchJsonReaders")).readString(e, "checkout_id")),
        r = q(t.readString(t.readObject(e, "merchant"), "display_name")),
        a = x(t.readObject(e, "amount")),
        i = t.readInteger(e, "expires_at_ms");
      if (n == null || r == null || a == null || i == null || i <= 0)
        return null;
      var l = $(o("WAWebHatchJsonReaders").readObject(e, "upi"), a);
      return l != null
        ? babelHelpers.extends(
            { amountMinor: a, checkoutId: n, expiresAtMs: i, merchantName: r },
            l,
          )
        : null;
    }
    function x(e) {
      var t = o("WAWebHatchJsonReaders").readInteger(e, "minor");
      return t != null &&
        t > 0 &&
        o("WAWebHatchJsonReaders").readString(e, "currency") === c
        ? t
        : null;
    }
    function $(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readString(e, "qr_link"),
        a = r != null ? A(r) : null;
      if (r == null || a == null) return null;
      var i = (n = a.get("pa")) == null ? void 0 : n.trim();
      if (i == null || !P(a, i, t)) return null;
      var l = q(o("WAWebHatchJsonReaders").readString(e, "payee_vpa"));
      return l == null || M(l, i) ? { payeeVpa: l, qrLink: r } : null;
    }
    function P(e, t, n) {
      var r, o;
      return (
        v.test(t) &&
        w(e.get("am")) === n &&
        ((r = e.get("cu")) != null ? r : c) === c &&
        ((o = e.get("cc")) != null ? o : d) === d &&
        N(e.get("mode"))
      );
    }
    function N(e) {
      return e == null || (R.test(e) && e !== h);
    }
    function M(e, t) {
      return v.test(e) && e.toLowerCase() === t.toLowerCase();
    }
    function w(e) {
      if (e == null || !S.test(e)) return null;
      var t = e.split("."),
        n = t[0],
        r = t[1],
        o = r === void 0 ? "" : r,
        a = Number(n) * 100 + Number(o.padEnd(2, "0"));
      return Number.isSafeInteger(a) && a > 0 ? a : null;
    }
    function A(e) {
      if (e.length > _ || !e.startsWith(f) || !C.test(e) || e.includes("#"))
        return null;
      var t = new Map(),
        n = e.slice(f.length).split("&");
      return n.every(function (e) {
        return F(t, e);
      })
        ? t
        : null;
    }
    function F(e, t) {
      var n = t.indexOf("="),
        r = n < 0 ? t : t.slice(0, n),
        o = r.toLowerCase(),
        a = B(n < 0 ? "" : t.slice(n + 1));
      return !O(r) || e.has(o) || a == null || E.test(a)
        ? !1
        : (e.set(o, a), !0);
    }
    function O(e) {
      var t = e.toLowerCase();
      return b.test(e) && t !== y && (e === t || k.has(e));
    }
    function B(e) {
      try {
        return decodeURIComponent(e.replaceAll("+", " "));
      } catch (e) {
        return null;
      }
    }
    function W(e) {
      return e.startsWith(m) && e.length <= p && !L.test(e) && !E.test(e);
    }
    function q(e) {
      var t = e == null ? void 0 : e.trim();
      return t != null && t !== "" && t.length <= p && !E.test(t) ? t : null;
    }
    ((l.HATCH_PAYMENT_HANDOFF_KIND = e),
      (l.parseHatchPaymentHandoff = I),
      (l.isHatchPaymentHandoffExpiryInRange = T));
  },
  98,
);
