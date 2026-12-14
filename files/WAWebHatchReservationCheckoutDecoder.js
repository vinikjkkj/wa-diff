__d(
  "WAWebHatchReservationCheckoutDecoder",
  ["WAWebHatchApprovalRecordDecoder", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["isEligible", "paymentType"],
      s = 1024,
      u = 2e3,
      c = 20,
      d = 16,
      m = 64,
      p = 64,
      _ = 1,
      f = /^([0-9]{1,15})(?:\.([0-9]{1,6}))?$/,
      g = /^[A-Z]{3}$/,
      h = new Set([
        "XAG",
        "XAU",
        "XBA",
        "XBB",
        "XBC",
        "XBD",
        "XDR",
        "XFO",
        "XFU",
        "XPD",
        "XPT",
        "XSU",
        "XTS",
        "XUA",
        "XXX",
      ]),
      y = "total",
      C = "card",
      b = ["payment_method_label", "card_brand", "card_last4"],
      v = "provider_account",
      S = null;
    function R(t, n) {
      var r,
        a,
        i = L(t, n);
      if (i == null) return null;
      var l = o("WAWebHatchApprovalRecordDecoder").decodeHatchCheckoutBody(
        o("WAWebHatchJsonReaders").readObject(
          t,
          "reservation_checkout_payload",
        ),
        o("WAWebHatchJsonReaders").readStringOrEmpty(n, "icon_url"),
      );
      return {
        reservationCheckout: i,
        shopifyCheckout: babelHelpers.extends({}, l, {
          paymentId:
            (r = (a = i.paymentSelection) == null ? void 0 : a.paymentId) !=
            null
              ? r
              : "",
          paymentOptions: i.walletOptions.map(function (t) {
            var n = t.isEligible,
              r = t.paymentType,
              o = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return o;
          }),
        }),
      };
    }
    function L(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(
        e,
        "reservation_checkout_payload",
      );
      return n == null
        ? null
        : o("WAWebHatchJsonReaders").decodeOrNull(function () {
            return E(n, t);
          });
    }
    function E(e, t) {
      if (o("WAWebHatchJsonReaders").readField(e, "version") !== _)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var n = T(e, "title"),
        r = T(e, "subtitle");
      for (var a of b) {
        var i;
        D((i = o("WAWebHatchJsonReaders").optString(e, a)) != null ? i : "", s);
      }
      var l = o("WAWebHatchJsonReaders")
          .requireString(e, "currency")
          .trim()
          .toUpperCase(),
        u = x(l),
        c = P(e, u);
      if (c !== N(e, l, u))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return (
        o("WAWebHatchJsonReaders").optList(e, "legal_links", d, function (e) {
          return e;
        }),
        {
          title: n,
          subtitle: r,
          detailRows: o("WAWebHatchJsonReaders")
            .optList(t, "detail_rows", p, M)
            .flatMap(function (e) {
              return e != null ? [e] : [];
            }),
          paymentSelection: w(
            o("WAWebHatchJsonReaders").readField(e, "payment_selection"),
          ),
          walletOptions: o("WAWebHatchJsonReaders")
            .optList(e, "payment_options", m, A)
            .flatMap(function (e) {
              return e != null ? [e] : [];
            }),
          providerPayment: k(e),
        }
      );
    }
    function k(e) {
      var t,
        n,
        r = o("WAWebHatchJsonReaders").optObject(e, "payment");
      if (r == null) return null;
      if (
        o("WAWebHatchJsonReaders").readField(r, "source") !== v ||
        o("WAWebHatchJsonReaders").readField(e, "payment_selection") != null ||
        ((t =
          (n = o("WAWebHatchJsonReaders").readArray(e, "payment_options")) ==
          null
            ? void 0
            : n.length) != null
          ? t
          : 0) > 0
      )
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return { label: I(r, "label"), caption: I(r, "payment_caption") };
    }
    function I(e, t) {
      return o("WAWebHatchJsonReaders").optString(e, t) == null
        ? null
        : T(e, t);
    }
    function T(e, t) {
      var n = o("WAWebHatchJsonReaders").requireString(e, t);
      if (o("WAWebHatchJsonReaders").isBlankText(n))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return D(n, s).trim();
    }
    function D(e, t) {
      if (e.length > t)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e;
    }
    function x(e) {
      if (!g.test(e) || h.has(e) || !$(e))
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var t = new Intl.NumberFormat("en", {
        style: "currency",
        currency: e,
      }).resolvedOptions().maximumFractionDigits;
      if (t == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function $(e) {
      return (
        S == null &&
          (S = new Set(
            typeof Intl.supportedValuesOf == "function"
              ? Intl.supportedValuesOf("currency")
              : [],
          )),
        S.has(e)
      );
    }
    function P(e, t) {
      var n,
        r = f.exec(o("WAWebHatchJsonReaders").requireString(e, "amount"));
      if (r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var a = r[1].replace(/^0+(?=[0-9])/, ""),
        i = ((n = r[2]) != null ? n : "").replace(/0+$/, "");
      if (i.length > t)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return i === "" ? a : a + "." + i;
    }
    function N(e, t, n) {
      var r = o("WAWebHatchJsonReaders").readField(e, "totals");
      if (!Array.isArray(r) || r.length === 0 || r.length > c)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      var a = r.map(function (e, a) {
        var i = o("WAWebHatchJsonReaders").optString(e, "type"),
          l =
            a === r.length - 1
              ? i === y
              : (i == null ? void 0 : i.trim().toLowerCase()) !== y;
        if (
          !o("WAWebHatchJsonReaders").isObject(e) ||
          !l ||
          o("WAWebHatchJsonReaders")
            .requireString(e, "currency")
            .trim()
            .toUpperCase() !== t
        )
          throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return (T(e, "display_text"), P(e, n));
      });
      return a[a.length - 1];
    }
    function M(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "label");
      if (typeof t != "string" || o("WAWebHatchJsonReaders").isBlankText(t))
        return null;
      var n = o("WAWebHatchJsonReaders").readField(e, "value"),
        r = typeof n == "string" ? n : "";
      return (D(t, s), D(r, u), { label: t.trim(), value: r.trim() });
    }
    function w(e) {
      return o("WAWebHatchJsonReaders").isObject(e)
        ? o("WAWebHatchJsonReaders").decodeOrNull(function () {
            var t = o("WAWebHatchJsonReaders").optText(e, "payment_id"),
              n = o("WAWebHatchJsonReaders").optText(e, "payment_method"),
              r = o("WAWebHatchJsonReaders").optText(e, "payment_type");
            return t == null && n == null && r == null
              ? null
              : { paymentId: t, paymentMethod: n, paymentType: r };
          })
        : null;
    }
    function A(e) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        var t,
          n = (t = o("WAWebHatchJsonReaders")).optText(e, "payment_id"),
          r = t.optText(e, "payment_method"),
          a = t.optText(e, "payment_type"),
          i = t.optBool(e, "is_eligible"),
          l = b.map(function (t) {
            var n;
            return (
              (n = o("WAWebHatchJsonReaders").optString(e, t)) != null ? n : ""
            ).trim();
          }),
          s = l[0],
          u = l[1],
          c = l[2];
        return n == null || r == null
          ? null
          : {
              paymentId: n,
              paymentMethod: r,
              paymentMethodLabel: s,
              cardBrand: u,
              cardLast4: c,
              paymentType: a != null ? a : C,
              isEligible: i != null ? i : !0,
            };
      });
    }
    ((l.decodeHatchReservationCard = R),
      (l.decodeHatchReservationCheckout = L));
  },
  98,
);
