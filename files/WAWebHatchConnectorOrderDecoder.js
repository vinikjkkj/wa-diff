__d(
  "WAWebHatchConnectorOrderDecoder",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([2, 3]),
      s = 2,
      u = 3,
      c = "instacart",
      d = 32,
      m = 2e3,
      p = "provider_account",
      _ = 200,
      f = 1e6,
      g = 20,
      h = 16,
      y = 2048,
      C = 30;
    function b(e, t) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return v(e, t);
      });
    }
    function v(t, n) {
      var r = o("WAWebHatchJsonReaders").optText(n, "display_name"),
        a = o("WAWebHatchJsonReaders").readField(
          t,
          "connector_checkout_payload",
        ),
        i = o("WAWebHatchJsonReaders").readField(a, "version");
      if (r == null || typeof i != "number" || !e.has(i)) return null;
      var l = K(a, n, i);
      if (l == null) return null;
      var s = l.consent,
        u = l.fulfillments,
        c = l.items,
        d = l.legalUrls,
        m = l.payment,
        p = l.priceLines,
        _ = l.total;
      return {
        cardBrand: m.brand,
        cardLast4: m.last4,
        caption: o("WAWebHatchJsonReaders").optText(a, "caption"),
        consent: s,
        fulfillments: u,
        isTotalEstimate:
          o("WAWebHatchJsonReaders").optBool(a, "total_is_estimate") === !0,
        items: c.map(function (e) {
          var t = e[1];
          return t;
        }),
        itemsFooter: L(t, a, i, "items_footer"),
        legalUrls: d,
        limitNote: o("WAWebHatchJsonReaders").optText(a, "limit_note"),
        merchant: r,
        originalTotal: S(t, a, i),
        paymentFromProviderAccount: m.fromProviderAccount,
        paymentLabel: m.label,
        priceDetailsFooter: R(t, a, i),
        priceLines: p,
        substitutions: M(a),
        total: _,
        totalNote: o("WAWebHatchJsonReaders").optText(a, "total_note"),
        version: i,
      };
    }
    function S(e, t, n) {
      if (!E(e, n)) return null;
      var r = o("WAWebHatchJsonReaders").optString(t, "original_total");
      if (r == null) return null;
      var a = o("WAWebHatchJsonReaders").trimToNull(r);
      if (a == null || Array.from(r).length > d)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return a;
    }
    function R(e, t, n) {
      var r = L(e, t, n, "price_details_footer");
      return r === o("WAWebHatchJsonReaders").optText(t, "total_note")
        ? null
        : r;
    }
    function L(e, t, n, r) {
      if (!E(e, n)) return null;
      var a = o("WAWebHatchJsonReaders").optString(t, r);
      if (a != null && Array.from(a).length > m)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return o("WAWebHatchJsonReaders").trimToNull(a != null ? a : "");
    }
    function E(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        o("WAWebHatchJsonReaders").readField(e, "connector_payload"),
        "host",
      );
      return t === s && n === c;
    }
    var k = 200,
      I = g + 1,
      T = _ + k,
      D = "total";
    function x(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "price_lines",
        k,
        function (e) {
          return {
            amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
            info: P(e, !1),
            kind: w(e),
            label: ne(e, "label"),
          };
        },
      );
    }
    function $(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "pricing");
      if (
        t == null ||
        o("WAWebHatchJsonReaders").requireText(t, "status") !== "quoted"
      )
        return null;
      var n = o("WAWebHatchJsonReaders").optList(t, "lines", k, function (e) {
        return {
          amount: o("WAWebHatchJsonReaders").requireText(
            o("WAWebHatchJsonReaders").readField(e, "amount"),
            "formatted",
          ),
          info: P(e, !0),
          kind: null,
          label: o("WAWebHatchJsonReaders").requireText(e, "label"),
        };
      });
      return n.length === 0
        ? null
        : {
            lines: n,
            total: o("WAWebHatchJsonReaders").requireText(
              o("WAWebHatchJsonReaders").readField(t, "total"),
              "formatted",
            ),
          };
    }
    function P(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "info");
      if (n == null) return null;
      var r = N(n, "body"),
        a = N(n, "title");
      if (r == null || a == null) {
        if (t) throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return null;
      }
      return { body: r, title: a };
    }
    function N(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      return typeof n == "string"
        ? o("WAWebHatchJsonReaders").trimToNull(n)
        : null;
    }
    function M(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "substitutions"),
        n = o("WAWebHatchJsonReaders").readField(t, "enabled");
      if (!o("WAWebHatchJsonReaders").isObject(t) || typeof n != "boolean")
        return null;
      var r = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(t, "learn_more_url"),
      );
      return {
        enabled: n,
        learnMoreUrl: o("WAWebHatchUrl").toHttpsUrl(r) != null ? r : null,
        note: o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readStringOrEmpty(t, "note"),
        ),
      };
    }
    function w(e) {
      var t = (function (e) {
        return e === "discount"
          ? "discount"
          : e === "fee"
            ? "fee"
            : e === "subtotal"
              ? "subtotal"
              : e === "tax"
                ? "tax"
                : e === "tip"
                  ? "tip"
                  : null;
      })(o("WAWebHatchJsonReaders").requireText(e, "kind"));
      if (t == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return t;
    }
    function A(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        e,
        "request_preview_document",
      );
      if (
        n == null ||
        o("WAWebHatchJsonReaders").optBool(n, "truncated") === !0
      )
        return !1;
      var r = o("WAWebHatchJsonReaders").optList(n, "blocks", I, function (e) {
          return e;
        }),
        a = [];
      for (var i of r)
        for (var l of o("WAWebHatchJsonReaders").optList(
          i,
          "rows",
          T,
          function (e) {
            return e;
          },
        ))
          o("WAWebHatchJsonReaders").readField(l, "key") === D &&
            a.push(o("WAWebHatchJsonReaders").optText(l, "value"));
      return a.length === 1 && a[0] === t;
    }
    var F = new Set(["\\", "[", "]"]),
      O = new Set(["privacy_policy", "return_policy", "terms_of_service"]),
      B = 3,
      W = 4096,
      q = 64;
    function U(e) {
      var t = o("WAWebHatchJsonReaders").optList(
          e,
          "legal_links",
          B,
          function (e) {
            return e;
          },
        ),
        n = {};
      for (var r of t) {
        var a = o("WAWebHatchJsonReaders").requireText(r, "role"),
          i = o("WAWebHatchJsonReaders").requireText(r, "url");
        if (
          !O.has(a) ||
          n[a] != null ||
          o("WAWebHatchUrl").toHttpsUrl(i) == null
        )
          return null;
        n[a] = i;
      }
      return n;
    }
    function V(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "legal_consent");
      if (t == null) return null;
      if (t.length > W) return !1;
      if (t.trim() === "") return null;
      var n = H(t);
      return n.length > q ? !1 : n;
    }
    function H(e) {
      for (var t = [], n = "", r = 0; r < e.length; ) {
        var o = e[r],
          a = r + 1 < e.length ? e[r + 1] : null;
        if (o === "\\" && a != null && F.has(a)) {
          ((n += a), (r += 2));
          continue;
        }
        var i = o === "[" ? G(e, r) : null;
        if (i == null) {
          ((n += o), r++);
          continue;
        }
        (n !== "" && (t.push({ text: n, url: null }), (n = "")),
          t.push({ text: i.label, url: i.url }),
          (r = i.end));
      }
      return (n !== "" && t.push({ text: n, url: null }), t);
    }
    function G(e, t) {
      var n = z(e, t);
      if (n == null || e[n.end + 1] !== "(") return null;
      var r = e.indexOf(")", n.end + 2);
      if (r < 0 || n.label === "") return null;
      var a = e.slice(n.end + 2, r).trim();
      return a.includes("(")
        ? null
        : o("WAWebHatchUrl").toHttpsUrl(a) != null
          ? { end: r + 1, label: n.label, url: a }
          : null;
    }
    function z(e, t) {
      for (var n = "", r = t + 1; r < e.length && e[r] !== "]"; ) {
        var o = e[r];
        if (o === "[") return null;
        if (o === "\\") {
          var a = r + 1 < e.length ? e[r + 1] : null;
          if (a == null) return null;
          ((n += F.has(a) ? a : "" + o + a), r++);
        } else n += o;
        r++;
      }
      return { end: r, label: n };
    }
    function j(e, t) {
      return t
        ? $(e)
        : {
            lines: x(e),
            total: o("WAWebHatchJsonReaders").requireText(e, "total"),
          };
    }
    function K(e, t, n) {
      var r = n === u,
        o = Q(e, r),
        a = X(e, o, r),
        i = ee(e, n),
        l = j(e, r);
      if (o == null || a == null || i == null || l == null) return null;
      var s = l.lines,
        c = l.total,
        d = U(e),
        m = V(e);
      return d == null || m === !1 || !A(t, c) || !te(e)
        ? null
        : {
            consent: m,
            fulfillments: a,
            items: o,
            legalUrls: d,
            payment: i,
            priceLines: s,
            total: c,
          };
    }
    function Q(e, t) {
      var n = o("WAWebHatchJsonReaders").optList(e, "items", _, function (e) {
        return e;
      });
      if (n.length === 0) return null;
      var r = new Set(),
        a = [];
      for (var i of n) {
        var l = o("WAWebHatchJsonReaders").requireText(i, "id"),
          s = o("WAWebHatchJsonReaders").readField(i, "quantity");
        if (r.has(l) || !o("WAWebHatchJsonReaders").isIntegerIn(s, 1, f))
          return null;
        (r.add(l),
          a.push([
            l,
            {
              imageUrl: re(i),
              choices: t ? oe(i) : [],
              name: o("WAWebHatchJsonReaders").requireText(i, "name"),
              previousPrice: ae(i, "previous_price"),
              price: ne(i, "price"),
              priceChangeText: ae(i, "price_change_text"),
              quantity: Number(s),
              unitPrice: ae(i, "unit_price"),
            },
          ]));
      }
      return a;
    }
    function X(e, t, n) {
      if (t == null) return null;
      var r = o("WAWebHatchJsonReaders").optList(
        e,
        "fulfillments",
        g,
        function (e) {
          return e;
        },
      );
      if (r.length === 0) return null;
      var a = t.map(function (e) {
          var t = e[0];
          return t;
        }),
        i = new Set(),
        l = new Set(),
        s = [];
      for (var u of r) {
        var c = Y(u, a, l, i, n);
        if (c == null) return null;
        s.push(c);
      }
      return l.size !== 0 && l.size !== a.length
        ? null
        : n && l.size === 0 && s.length === 1
          ? [
              babelHelpers.extends({}, s[0], {
                itemIndexes: a.map(function (e, t) {
                  return t;
                }),
              }),
            ]
          : s;
    }
    function Y(e, t, n, r, a) {
      var i = J(o("WAWebHatchJsonReaders").requireText(e, "method")),
        l = o("WAWebHatchJsonReaders").requireText(e, "id");
      if (i == null || r.has(l)) return null;
      r.add(l);
      var s = o("WAWebHatchJsonReaders")
        .optList(e, "item_ids", t.length, function (e) {
          return ie(e);
        })
        .map(function (e) {
          return t.indexOf(e);
        });
      for (var u of s) {
        if (u < 0 || n.has(u)) return null;
        n.add(u);
      }
      return {
        address: ne(e, "address"),
        arrivals: o("WAWebHatchJsonReaders").optList(
          e,
          "arrivals",
          h,
          function (e) {
            return ie(e);
          },
        ),
        delivery: Z(e, i),
        fromProviderAccount:
          a && o("WAWebHatchJsonReaders").readField(e, "source") === p,
        fee: ne(e, "fee"),
        itemIndexes: s,
        method: i,
        window: o("WAWebHatchJsonReaders").optText(e, "window"),
      };
    }
    function J(e) {
      return e === "delivery"
        ? "delivery"
        : e === "pickup"
          ? "pickup"
          : e === "shipping"
            ? "shipping"
            : null;
    }
    function Z(e, t) {
      if (t !== "delivery") return null;
      var n = o("WAWebHatchJsonReaders").readField(e, "details");
      if (n == null) return null;
      var r = o("WAWebHatchJsonReaders").optText(n, "dropoff_label"),
        a = o("WAWebHatchJsonReaders").optText(n, "footer"),
        i = o("WAWebHatchJsonReaders").optText(n, "instructions"),
        l = o("WAWebHatchJsonReaders").optText(n, "delivery_mode");
      return r == null && a == null && i == null && l == null
        ? null
        : { dropoffLabel: r, footer: a, instructions: i, mode: l };
    }
    function ee(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "payment");
      if (n == null)
        return {
          brand: null,
          fromProviderAccount: !1,
          label: null,
          last4: null,
        };
      if (t === u) {
        var r = o("WAWebHatchJsonReaders").optText(n, "label");
        return r == null
          ? null
          : {
              brand: null,
              fromProviderAccount:
                o("WAWebHatchJsonReaders").readField(n, "source") === p,
              label: r,
              last4: null,
            };
      }
      var a = o("WAWebHatchJsonReaders").optText(n, "card_last4");
      return a == null || !/^\d{4}$/.test(a)
        ? null
        : {
            brand: ne(n, "card_brand"),
            fromProviderAccount: !1,
            label: null,
            last4: a,
          };
    }
    function te(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "contact");
      if (t == null) return !0;
      if (!o("WAWebHatchJsonReaders").isObject(t)) return !1;
      var n = o("WAWebHatchJsonReaders").optText(t, "email"),
        r = o("WAWebHatchJsonReaders").optText(t, "phone");
      return (o("WAWebHatchJsonReaders").readField(t, "email") != null &&
        n == null) ||
        (o("WAWebHatchJsonReaders").readField(t, "phone") != null && r == null)
        ? !1
        : n != null || r != null;
    }
    function ne(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t),
        r = o("WAWebHatchJsonReaders").optText(e, t);
      if (n != null && r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r;
    }
    function re(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "image_url");
      return t == null ||
        t.length > y ||
        o("WAWebHatchUrl").toHttpsUrl(t) == null
        ? null
        : t;
    }
    function oe(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "selection_summary",
        C,
        function (e) {
          return ie(e);
        },
      );
    }
    function ae(e, t) {
      return o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    function ie(e) {
      if (typeof e != "string" || e.trim() === "")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e.trim();
    }
    l.decodeHatchConnectorOrder = b;
  },
  98,
);
