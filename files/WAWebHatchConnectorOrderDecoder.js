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
      var l = J(a, n, i);
      if (l == null) return null;
      var s = l.consent,
        u = l.fulfillments,
        c = l.items,
        d = l.legalUrls,
        m = l.payment,
        p = l.priceLines,
        _ = l.total;
      return {
        accountProviderName: S(a, i),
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
        itemsFooter: E(t, a, i, "items_footer"),
        legalUrls: d,
        limitNote: o("WAWebHatchJsonReaders").optText(a, "limit_note"),
        merchant: r,
        originalTotal: R(t, a, i),
        paymentFromProviderAccount: m.fromProviderAccount,
        paymentLabel: m.label,
        priceDetailsFooter: L(t, a, i),
        priceLines: p,
        storeHeading: W(a, n, i),
        substitutions: F(a),
        total: _,
        totalNote: o("WAWebHatchJsonReaders").optText(a, "total_note"),
        version: i,
      };
    }
    function S(e, t) {
      return t === u ? A(e, "account_provider_name") : null;
    }
    function R(e, t, n) {
      if (!k(e, n)) return null;
      var r = o("WAWebHatchJsonReaders").optString(t, "original_total");
      if (r == null) return null;
      var a = o("WAWebHatchJsonReaders").trimToNull(r);
      if (a == null || Array.from(r).length > d)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return a;
    }
    function L(e, t, n) {
      var r = E(e, t, n, "price_details_footer");
      return r === o("WAWebHatchJsonReaders").optText(t, "total_note")
        ? null
        : r;
    }
    function E(e, t, n, r) {
      if (!k(e, n)) return null;
      var a = o("WAWebHatchJsonReaders").optString(t, r);
      if (a != null && Array.from(a).length > m)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return o("WAWebHatchJsonReaders").trimToNull(a != null ? a : "");
    }
    function k(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        o("WAWebHatchJsonReaders").readField(e, "connector_payload"),
        "host",
      );
      return t === s && n === c;
    }
    var I = 200,
      T = g + 1,
      D = _ + I,
      x = "total",
      $ = "store",
      P = "fields";
    function N(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "price_lines",
        I,
        function (e) {
          return {
            amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
            info: w(e, !1),
            kind: O(e),
            label: ie(e, "label"),
          };
        },
      );
    }
    function M(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "pricing");
      if (
        t == null ||
        o("WAWebHatchJsonReaders").requireText(t, "status") !== "quoted"
      )
        return null;
      var n = o("WAWebHatchJsonReaders").optList(t, "lines", I, function (e) {
        return {
          amount: o("WAWebHatchJsonReaders").requireText(
            o("WAWebHatchJsonReaders").readField(e, "amount"),
            "formatted",
          ),
          info: w(e, !0),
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
    function w(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "info");
      if (n == null) return null;
      var r = A(n, "body"),
        a = A(n, "title");
      if (r == null || a == null) {
        if (t) throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
        return null;
      }
      return { body: r, title: a };
    }
    function A(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t);
      return typeof n == "string"
        ? o("WAWebHatchJsonReaders").trimToNull(n)
        : null;
    }
    function F(e) {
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
    function O(e) {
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
    function B(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        e,
        "request_preview_document",
      );
      if (
        n == null ||
        o("WAWebHatchJsonReaders").optBool(n, "truncated") === !0
      )
        return !1;
      var r = o("WAWebHatchJsonReaders").optList(n, "blocks", T, function (e) {
          return e;
        }),
        a = [];
      for (var i of r)
        for (var l of o("WAWebHatchJsonReaders").optList(
          i,
          "rows",
          D,
          function (e) {
            return e;
          },
        ))
          o("WAWebHatchJsonReaders").readField(l, "key") === x &&
            a.push(o("WAWebHatchJsonReaders").optText(l, "value"));
      return a.length === 1 && a[0] === t;
    }
    function W(e, t, n) {
      if (
        n !== u ||
        o("WAWebHatchJsonReaders").readField(e, "show_store_heading") !== !0
      )
        return null;
      var r = o("WAWebHatchJsonReaders").readField(
          t,
          "request_preview_document",
        ),
        a = o("WAWebHatchJsonReaders")
          .readObjects(r, "blocks")
          .filter(function (e) {
            return o("WAWebHatchJsonReaders").readField(e, "type") === P;
          })
          .flatMap(function (e) {
            return o("WAWebHatchJsonReaders").readObjects(e, "rows");
          })
          .find(function (e) {
            return o("WAWebHatchJsonReaders").readField(e, "key") === $;
          });
      return A(a, "value");
    }
    var q = new Set(["\\", "[", "]"]),
      U = new Set(["privacy_policy", "return_policy", "terms_of_service"]),
      V = 3,
      H = 4096,
      G = 64;
    function z(e) {
      var t = o("WAWebHatchJsonReaders").optList(
          e,
          "legal_links",
          V,
          function (e) {
            return e;
          },
        ),
        n = {};
      for (var r of t) {
        var a = o("WAWebHatchJsonReaders").requireText(r, "role"),
          i = o("WAWebHatchJsonReaders").requireText(r, "url");
        if (
          !U.has(a) ||
          n[a] != null ||
          o("WAWebHatchUrl").toHttpsUrl(i) == null
        )
          return null;
        n[a] = i;
      }
      return n;
    }
    function j(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "legal_consent");
      if (t == null) return null;
      if (t.length > H) return !1;
      if (t.trim() === "") return null;
      var n = K(t);
      return n.length > G ? !1 : n;
    }
    function K(e) {
      for (var t = [], n = "", r = 0; r < e.length; ) {
        var o = e[r],
          a = r + 1 < e.length ? e[r + 1] : null;
        if (o === "\\" && a != null && q.has(a)) {
          ((n += a), (r += 2));
          continue;
        }
        var i = o === "[" ? Q(e, r) : null;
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
    function Q(e, t) {
      var n = X(e, t);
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
    function X(e, t) {
      for (var n = "", r = t + 1; r < e.length && e[r] !== "]"; ) {
        var o = e[r];
        if (o === "[") return null;
        if (o === "\\") {
          var a = r + 1 < e.length ? e[r + 1] : null;
          if (a == null) return null;
          ((n += q.has(a) ? a : "" + o + a), r++);
        } else n += o;
        r++;
      }
      return { end: r, label: n };
    }
    function Y(e, t) {
      return t
        ? M(e)
        : {
            lines: N(e),
            total: o("WAWebHatchJsonReaders").requireText(e, "total"),
          };
    }
    function J(e, t, n) {
      var r = n === u,
        o = Z(e, r),
        a = ee(e, o, r),
        i = oe(e, n),
        l = Y(e, r);
      if (o == null || a == null || i == null || l == null) return null;
      var s = l.lines,
        c = l.total,
        d = z(e),
        m = j(e);
      return d == null || m === !1 || !B(t, c) || !ae(e)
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
    function Z(e, t) {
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
              imageUrl: le(i),
              choices: t ? se(i) : [],
              name: o("WAWebHatchJsonReaders").requireText(i, "name"),
              previousPrice: ue(i, "previous_price"),
              price: ie(i, "price"),
              priceChangeText: ue(i, "price_change_text"),
              quantity: Number(s),
              unitPrice: ue(i, "unit_price"),
            },
          ]));
      }
      return a;
    }
    function ee(e, t, n) {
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
        var c = te(u, a, l, i, n);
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
    function te(e, t, n, r, a) {
      var i = ne(o("WAWebHatchJsonReaders").requireText(e, "method")),
        l = o("WAWebHatchJsonReaders").requireText(e, "id");
      if (i == null || r.has(l)) return null;
      r.add(l);
      var s = o("WAWebHatchJsonReaders")
        .optList(e, "item_ids", t.length, function (e) {
          return ce(e);
        })
        .map(function (e) {
          return t.indexOf(e);
        });
      for (var u of s) {
        if (u < 0 || n.has(u)) return null;
        n.add(u);
      }
      return {
        address: ie(e, "address"),
        arrivals: o("WAWebHatchJsonReaders").optList(
          e,
          "arrivals",
          h,
          function (e) {
            return ce(e);
          },
        ),
        delivery: re(e, i),
        fromProviderAccount:
          a && o("WAWebHatchJsonReaders").readField(e, "source") === p,
        fee: ie(e, "fee"),
        itemIndexes: s,
        method: i,
        window: o("WAWebHatchJsonReaders").optText(e, "window"),
      };
    }
    function ne(e) {
      return e === "delivery"
        ? "delivery"
        : e === "pickup"
          ? "pickup"
          : e === "shipping"
            ? "shipping"
            : null;
    }
    function re(e, t) {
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
    function oe(e, t) {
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
            brand: ie(n, "card_brand"),
            fromProviderAccount: !1,
            label: null,
            last4: a,
          };
    }
    function ae(e) {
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
    function ie(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t),
        r = o("WAWebHatchJsonReaders").optText(e, t);
      if (n != null && r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r;
    }
    function le(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "image_url");
      return t == null ||
        t.length > y ||
        o("WAWebHatchUrl").toHttpsUrl(t) == null
        ? null
        : t;
    }
    function se(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "selection_summary",
        C,
        function (e) {
          return ce(e);
        },
      );
    }
    function ue(e, t) {
      return o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readStringOrEmpty(e, t),
      );
    }
    function ce(e) {
      if (typeof e != "string" || e.trim() === "")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e.trim();
    }
    l.decodeHatchConnectorOrder = b;
  },
  98,
);
