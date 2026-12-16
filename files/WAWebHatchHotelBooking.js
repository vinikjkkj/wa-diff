__d(
  "WAWebHatchHotelBooking",
  ["WAWebHatchJsonReaders", "WAWebHatchTaskDetails"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 864e5,
      s = 10,
      u =
        /^(?:[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])$/,
      c = /^([^\d.,\-\u2212]*)([-\u2212]?)([\d.,]+)([^\d.,]*)$/,
      d = /^\d+(?:\.(?!\d{3}$)\d+)?$/,
      m = /^\d{1,3}(?:,\d{3})+\.\d+$/,
      p = 3,
      _ = new Set([
        "total",
        "base_rate",
        "taxes_and_fees",
        "pay_now",
        "expedia_collected_total",
        "due_at_property",
        "detail",
        "lodging_detail",
        "earlier_booking",
      ]);
    function f(e, t) {
      var n,
        r,
        a = e.items;
      return (n = o("WAWebHatchJsonReaders").trimToNull(
        (r = t.propertyName) != null ? r : "",
      )) != null
        ? n
        : a.length === 1
          ? o("WAWebHatchJsonReaders").trimToNull(a[0].name)
          : null;
    }
    function g(t) {
      var n = Math.round((Date.parse(t.checkOut) - Date.parse(t.checkIn)) / e);
      return n > 0 ? n : null;
    }
    function h(e) {
      var t,
        n,
        r = o("WAWebHatchJsonReaders").trimToNull(
          (t = e.contactDisplayName) != null ? t : "",
        ),
        a = o("WAWebHatchJsonReaders").trimToNull(e.contactEmail),
        i = o("WAWebHatchJsonReaders").trimToNull(e.contactPhoneNumber),
        l = (n = r != null ? r : a) != null ? n : i;
      return l == null
        ? null
        : r != null
          ? { title: l, subtitle: a }
          : { title: l, subtitle: a != null ? i : null };
    }
    function y(e, t) {
      var n = t.room,
        r = t.trip,
        a = [],
        i = function (t, n) {
          var e = o("WAWebHatchJsonReaders").trimToNull(n != null ? n : "");
          e != null && a.push({ kind: t, text: e });
        };
      return (
        i("guest", e.contactDisplayName),
        i("email", e.contactEmail),
        i("phone", e.contactPhoneNumber),
        i("room", n == null ? void 0 : n.name),
        r != null &&
          (a.push({ kind: "dates", trip: r, nights: g(r) }),
          a.push({
            kind: "party",
            adults: r.rooms.reduce(function (e, t) {
              return e + t.adults;
            }, 0),
            children: r.rooms.reduce(function (e, t) {
              return e + t.childAges.length;
            }, 0),
            rooms: r.rooms.length,
          })),
        n != null &&
          n.bedOptions.length > 0 &&
          a.push({ kind: "bed_options", options: n.bedOptions }),
        (n == null ? void 0 : n.maxGuests) != null &&
          a.push({ kind: "max_guests", count: n.maxGuests }),
        i("location", t.location),
        E(e).forEach(function (e) {
          return i("note", e);
        }),
        a
      );
    }
    function C(e, t) {
      var n,
        r,
        a,
        i,
        l = $(e),
        s = M(l, "total"),
        u = k(l, t),
        c = [],
        d = function (t, n, r) {
          var e = o("WAWebHatchJsonReaders").trimToNull(n != null ? n : ""),
            a =
              t.kind === "text" &&
              o("WAWebHatchJsonReaders").trimToNull(t.text) == null;
          e != null &&
            !O(e) &&
            !a &&
            c.push({ label: t, amount: e, style: r, opensTaxesInfo: !1 });
        };
      return (
        d(I(t), (n = M(l, "base_rate")) == null ? void 0 : n.amount, "item"),
        d(
          { kind: "taxes_and_fees" },
          (r = M(l, "taxes_and_fees")) == null ? void 0 : r.amount,
          "item",
        ),
        T(l).forEach(function (e) {
          return d({ kind: "text", text: e.text }, e.amount, "item");
        }),
        u.totalIsTheCharge ||
          D(t, u.dueAtProperty).forEach(function (e) {
            return d(e.label, e.amount, "item");
          }),
        c.push({
          label: N(s, e.currency),
          amount: u.totalAmount,
          style: "total",
          opensTaxesInfo: !1,
        }),
        x(u) && d({ kind: "pay_now" }, u.payNow, "payment"),
        ((a = (i = t.payment) == null ? void 0 : i.installments) != null
          ? a
          : []
        ).forEach(function (e) {
          return d({ kind: "text", text: e.label }, e.amount, "payment");
        }),
        d({ kind: "due_at_property" }, u.dueAtProperty, "payment"),
        t.policies == null ? c : P(c)
      );
    }
    function b(e) {
      var t = e.freeCancellationUntil;
      return e.isRefundable === !1
        ? { kind: "non_refundable" }
        : e.isFreeCancellation !== !0
          ? null
          : e.hasPenalties
            ? t != null
              ? { kind: "full_refund_before", deadline: t }
              : null
            : { kind: "fully_refundable", until: t };
    }
    function v(e) {
      return e.hasPenalties && e.isRefundable !== !1 ? e.description : null;
    }
    function S(e) {
      return (e != null ? e : "").trim().toLowerCase() === "expedia";
    }
    function R(e, t) {
      var n,
        r = e.legalLinks,
        a = function (t) {
          var e;
          return (e = r.find(function (e) {
            return e.role === t;
          })) == null
            ? void 0
            : e.url;
        },
        i = a("terms_of_service"),
        l = a("privacy_statement"),
        s = a("property_details_and_restrictions");
      return t.trim().toLowerCase() === "expedia" &&
        i != null &&
        l != null &&
        s != null
        ? { kind: "expedia", termsUrl: i, privacyUrl: l, propertyRulesUrl: s }
        : r.length === 0
          ? null
          : {
              kind: "merchant",
              merchant: o("WAWebHatchJsonReaders").isBlankText(e.merchantName)
                ? (n = o("WAWebHatchTaskDetails").hatchShopifyMerchantName(
                    e,
                  )) == null
                  ? void 0
                  : n.replace(/^www\./, "")
                : e.merchantName.trim(),
              links: r.slice(0, p),
            };
    }
    function L(e) {
      return $(e).flatMap(function (e) {
        return e.type === "earlier_booking" &&
          !o("WAWebHatchJsonReaders").isBlankText(e.displayText)
          ? [e.displayText]
          : [];
      });
    }
    function E(e) {
      return $(e).flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").trimToNull(e.displayText);
        return e.type === "detail" && t != null ? [t] : [];
      });
    }
    function k(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        u,
        c,
        d = M(e, "due_at_property");
      return {
        totalAmount: o("WAWebHatchJsonReaders").trimToNull(
          (n = (r = M(e, "total")) == null ? void 0 : r.amount) != null
            ? n
            : "",
        ),
        payNow: o("WAWebHatchJsonReaders").trimToNull(
          (a = (i = M(e, "pay_now")) == null ? void 0 : i.amount) != null
            ? a
            : "",
        ),
        dueAtProperty:
          (l = o("WAWebHatchJsonReaders").trimToNull(
            (s =
              (u = t.payment) == null || (u = u.dueAtProperty) == null
                ? void 0
                : u.amount) != null
              ? s
              : "",
          )) != null
            ? l
            : o("WAWebHatchJsonReaders").trimToNull(
                (c = d == null ? void 0 : d.amount) != null ? c : "",
              ),
        totalIsTheCharge:
          d == null ||
          e.some(function (e) {
            return e.type === "charged_later";
          }),
      };
    }
    function I(e) {
      var t = e.trip != null ? g(e.trip) : null;
      return t != null ? { kind: "nights", count: t } : { kind: "base_rate" };
    }
    function T(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebHatchJsonReaders").trimToNull(e.displayText);
        return !_.has(e.type) && t != null
          ? [{ text: t, amount: e.amount }]
          : [];
      });
    }
    function D(e, t) {
      var n,
        r,
        o = (n = (r = e.price) == null ? void 0 : r.fees) != null ? n : [];
      return o.length > 0
        ? o.map(function (e) {
            return { label: { kind: "text", text: e.label }, amount: e.amount };
          })
        : [{ label: { kind: "property_fees" }, amount: t }];
    }
    function x(e) {
      var t = e.payNow,
        n = e.totalAmount,
        r = n != null && t != null && w(n, t);
      return !(e.totalIsTheCharge && e.dueAtProperty != null && r);
    }
    function $(e) {
      var t;
      return (t = e.stayTotals) != null ? t : e.totals;
    }
    function P(e) {
      var t = e.findIndex(function (e) {
          return e.label.kind === "taxes_and_fees";
        }),
        n =
          t >= 0
            ? t
            : e.findIndex(function (e) {
                return e.style === "total";
              });
      return e.map(function (e, t) {
        return t === n
          ? babelHelpers.extends({}, e, { opensTaxesInfo: !0 })
          : e;
      });
    }
    function N(e, t) {
      var n,
        r,
        a,
        i = o("WAWebHatchJsonReaders").trimToNull(
          (n = e == null ? void 0 : e.displayText) != null ? n : "",
        );
      if (i != null) return { kind: "text", text: i };
      var l =
        (r = o("WAWebHatchJsonReaders").trimToNull(
          (a = e == null ? void 0 : e.currency) != null ? a : "",
        )) != null
          ? r
          : o("WAWebHatchJsonReaders").trimToNull(t);
      return l != null
        ? { kind: "total_with_currency", currency: l.toUpperCase() }
        : { kind: "total" };
    }
    function M(e, t) {
      return e.find(function (e) {
        return e.type === t;
      });
    }
    function w(e, t) {
      if (e === t) return !0;
      var n = A(e),
        r = A(t);
      return (
        n != null &&
        r != null &&
        n.value === r.value &&
        n.currency === r.currency
      );
    }
    function A(e) {
      var t = c.exec(B(e).trim());
      if (t == null) return null;
      var n = t[1],
        r = t[2],
        o = t[3],
        a = t[4],
        i = F(o);
      return i == null
        ? null
        : { value: r === "" ? i : -i, currency: n.trim() + "|" + a.trim() };
    }
    function F(e) {
      return d.test(e) || m.test(e) ? Number(e.replace(/,/g, "")) : null;
    }
    function O(e) {
      var t = B(e).replace(/\D/g, "");
      return t !== "" && /^0+$/.test(t);
    }
    function B(e) {
      return e.replace(
        /(?:[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])/g,
        function (e) {
          for (
            var t, n, r = (t = e.codePointAt(0)) != null ? t : 0;
            u.test(String.fromCodePoint(r - 1));
          )
            r--;
          return String((((n = e.codePointAt(0)) != null ? n : 0) - r) % s);
        },
      );
    }
    ((l.hatchHotelName = f),
      (l.hatchHotelNights = g),
      (l.hatchGuestFact = h),
      (l.hatchStayDetails = y),
      (l.hatchHotelPriceLines = C),
      (l.hatchHotelRefund = b),
      (l.hatchPartialRefundPolicy = v),
      (l.isHatchExpediaCheckout = S),
      (l.hatchBookingConsent = R),
      (l.hatchHotelEarlierBookingNotices = L),
      (l.hatchDetailNotes = E));
  },
  98,
);
