__d(
  "WAWebHatchConnectorOrderDecoder",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([2, 3]),
      s = 3,
      u = "provider_account",
      c = 200,
      d = 1e6,
      m = 20,
      p = 16,
      _ = 2048,
      f = 30;
    function g(e, t) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return h(e, t);
      });
    }
    function h(t, n) {
      var r = o("WAWebHatchJsonReaders").optText(n, "display_name"),
        a = o("WAWebHatchJsonReaders").readField(
          t,
          "connector_checkout_payload",
        ),
        i = o("WAWebHatchJsonReaders").readField(a, "version");
      if (r == null || typeof i != "number" || !e.has(i)) return null;
      var l = W(a, n, i);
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
        legalUrls: d,
        limitNote: o("WAWebHatchJsonReaders").optText(a, "limit_note"),
        merchant: r,
        paymentFromProviderAccount: m.fromProviderAccount,
        paymentLabel: m.label,
        priceLines: p,
        substitutions: k(a),
        total: _,
        totalNote: o("WAWebHatchJsonReaders").optText(a, "total_note"),
        version: i,
      };
    }
    var y = 200,
      C = m + 1,
      b = c + y,
      v = "total";
    function S(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "price_lines",
        y,
        function (e) {
          return {
            amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
            info: L(e, !1),
            kind: I(e),
            label: K(e, "label"),
          };
        },
      );
    }
    function R(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "pricing");
      if (
        t == null ||
        o("WAWebHatchJsonReaders").requireText(t, "status") !== "quoted"
      )
        return null;
      var n = o("WAWebHatchJsonReaders").optList(t, "lines", y, function (e) {
        return {
          amount: o("WAWebHatchJsonReaders").requireText(
            o("WAWebHatchJsonReaders").readField(e, "amount"),
            "formatted",
          ),
          info: L(e, !0),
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
    function L(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "info");
      if (n == null) return null;
      var r = E(n, "body"),
        a = E(n, "title");
      if (r == null || a == null) {
        if (t) throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return null;
      }
      return { body: r, title: a };
    }
    function E(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      return typeof n == "string"
        ? o("WAWebHatchJsonReaders").trimToNull(n)
        : null;
    }
    function k(e) {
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
    function I(e) {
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
    function T(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        e,
        "request_preview_document",
      );
      if (
        n == null ||
        o("WAWebHatchJsonReaders").optBool(n, "truncated") === !0
      )
        return !1;
      var r = o("WAWebHatchJsonReaders").optList(n, "blocks", C, function (e) {
          return e;
        }),
        a = [];
      for (var i of r)
        for (var l of o("WAWebHatchJsonReaders").optList(
          i,
          "rows",
          b,
          function (e) {
            return e;
          },
        ))
          o("WAWebHatchJsonReaders").readField(l, "key") === v &&
            a.push(o("WAWebHatchJsonReaders").optText(l, "value"));
      return a.length === 1 && a[0] === t;
    }
    var D = new Set(["\\", "[", "]"]),
      x = new Set(["privacy_policy", "return_policy", "terms_of_service"]),
      $ = 3,
      P = 4096,
      N = 64;
    function M(e) {
      var t = o("WAWebHatchJsonReaders").optList(
          e,
          "legal_links",
          $,
          function (e) {
            return e;
          },
        ),
        n = {};
      for (var r of t) {
        var a = o("WAWebHatchJsonReaders").requireText(r, "role"),
          i = o("WAWebHatchJsonReaders").requireText(r, "url");
        if (
          !x.has(a) ||
          n[a] != null ||
          o("WAWebHatchUrl").toHttpsUrl(i) == null
        )
          return null;
        n[a] = i;
      }
      return n;
    }
    function w(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "legal_consent");
      if (t == null) return null;
      if (t.length > P) return !1;
      if (t.trim() === "") return null;
      var n = A(t);
      return n.length > N ? !1 : n;
    }
    function A(e) {
      for (var t = [], n = "", r = 0; r < e.length; ) {
        var o = e[r],
          a = r + 1 < e.length ? e[r + 1] : null;
        if (o === "\\" && a != null && D.has(a)) {
          ((n += a), (r += 2));
          continue;
        }
        var i = o === "[" ? F(e, r) : null;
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
    function F(e, t) {
      var n = O(e, t);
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
    function O(e, t) {
      for (var n = "", r = t + 1; r < e.length && e[r] !== "]"; ) {
        var o = e[r];
        if (o === "[") return null;
        if (o === "\\") {
          var a = r + 1 < e.length ? e[r + 1] : null;
          if (a == null) return null;
          ((n += D.has(a) ? a : "" + o + a), r++);
        } else n += o;
        r++;
      }
      return { end: r, label: n };
    }
    function B(e, t) {
      return t
        ? R(e)
        : {
            lines: S(e),
            total: o("WAWebHatchJsonReaders").requireText(e, "total"),
          };
    }
    function W(e, t, n) {
      var r = n === s,
        o = q(e, r),
        a = U(e, o, r),
        i = z(e, n),
        l = B(e, r);
      if (o == null || a == null || i == null || l == null) return null;
      var u = l.lines,
        c = l.total,
        d = M(e),
        m = w(e);
      return d == null || m === !1 || !T(t, c) || !j(e)
        ? null
        : {
            consent: m,
            fulfillments: a,
            items: o,
            legalUrls: d,
            payment: i,
            priceLines: u,
            total: c,
          };
    }
    function q(e, t) {
      var n = o("WAWebHatchJsonReaders").optList(e, "items", c, function (e) {
        return e;
      });
      if (n.length === 0) return null;
      var r = new Set(),
        a = [];
      for (var i of n) {
        var l = o("WAWebHatchJsonReaders").requireText(i, "id"),
          s = o("WAWebHatchJsonReaders").readField(i, "quantity");
        if (r.has(l) || !o("WAWebHatchJsonReaders").isIntegerIn(s, 1, d))
          return null;
        (r.add(l),
          a.push([
            l,
            {
              imageUrl: Q(i),
              choices: t ? X(i) : [],
              name: o("WAWebHatchJsonReaders").requireText(i, "name"),
              previousPrice: Y(i, "previous_price"),
              price: K(i, "price"),
              priceChangeText: Y(i, "price_change_text"),
              quantity: Number(s),
              unitPrice: Y(i, "unit_price"),
            },
          ]));
      }
      return a;
    }
    function U(e, t, n) {
      if (t == null) return null;
      var r = o("WAWebHatchJsonReaders").optList(
        e,
        "fulfillments",
        m,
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
        var c = V(u, a, l, i, n);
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
    function V(e, t, n, r, a) {
      var i = H(o("WAWebHatchJsonReaders").requireText(e, "method")),
        l = o("WAWebHatchJsonReaders").requireText(e, "id");
      if (i == null || r.has(l)) return null;
      r.add(l);
      var s = o("WAWebHatchJsonReaders")
        .optList(e, "item_ids", t.length, function (e) {
          return J(e);
        })
        .map(function (e) {
          return t.indexOf(e);
        });
      for (var c of s) {
        if (c < 0 || n.has(c)) return null;
        n.add(c);
      }
      return {
        address: K(e, "address"),
        arrivals: o("WAWebHatchJsonReaders").optList(
          e,
          "arrivals",
          p,
          function (e) {
            return J(e);
          },
        ),
        delivery: G(e, i),
        fromProviderAccount:
          a && o("WAWebHatchJsonReaders").readField(e, "source") === u,
        fee: K(e, "fee"),
        itemIndexes: s,
        method: i,
        window: o("WAWebHatchJsonReaders").optText(e, "window"),
      };
    }
    function H(e) {
      return e === "delivery"
        ? "delivery"
        : e === "pickup"
          ? "pickup"
          : e === "shipping"
            ? "shipping"
            : null;
    }
    function G(e, t) {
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
    function z(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "payment");
      if (n == null)
        return {
          brand: null,
          fromProviderAccount: !1,
          label: null,
          last4: null,
        };
      if (t === s) {
        var r = o("WAWebHatchJsonReaders").optText(n, "label");
        return r == null
          ? null
          : {
              brand: null,
              fromProviderAccount:
                o("WAWebHatchJsonReaders").readField(n, "source") === u,
              label: r,
              last4: null,
            };
      }
      var a = o("WAWebHatchJsonReaders").optText(n, "card_last4");
      return a == null || !/^\d{4}$/.test(a)
        ? null
        : {
            brand: K(n, "card_brand"),
            fromProviderAccount: !1,
            label: null,
            last4: a,
          };
    }
    function j(e) {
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
    function K(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t),
        r = o("WAWebHatchJsonReaders").optText(e, t);
      if (n != null && r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r;
    }
    function Q(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "image_url");
      return t == null ||
        t.length > _ ||
        o("WAWebHatchUrl").toHttpsUrl(t) == null
        ? null
        : t;
    }
    function X(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "selection_summary",
        f,
        function (e) {
          return J(e);
        },
      );
    }
    function Y(e, t) {
      return o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    function J(e) {
      if (typeof e != "string" || e.trim() === "")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e.trim();
    }
    l.decodeHatchConnectorOrder = g;
  },
  98,
);
