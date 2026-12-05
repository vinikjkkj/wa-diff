__d(
  "WAWebHatchConnectorOrderDecoder",
  ["WAWebHatchJsonReaders", "WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2,
      s = 200,
      u = 1e6,
      c = 20,
      d = 16,
      m = new Set(["delivery", "shipping"]);
    function p(e, t) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return _(e, t);
      });
    }
    function _(t, n) {
      var r = o("WAWebHatchJsonReaders").optText(n, "display_name"),
        a = o("WAWebHatchJsonReaders").readField(
          t,
          "connector_checkout_payload",
        );
      if (r == null || o("WAWebHatchJsonReaders").readField(a, "version") !== e)
        return null;
      var i = P(a, n);
      if (i == null) return null;
      var l = i.consent,
        s = i.fulfillments,
        u = i.items,
        c = i.legalUrls,
        d = i.payment,
        m = i.total;
      return {
        cardBrand: d.brand,
        cardLast4: d.last4,
        caption: o("WAWebHatchJsonReaders").optText(a, "caption"),
        consent: l,
        fulfillments: s,
        isTotalEstimate:
          o("WAWebHatchJsonReaders").optBool(a, "total_is_estimate") === !0,
        items: u.map(function (e) {
          var t = e[1];
          return t;
        }),
        legalUrls: c,
        limitNote: o("WAWebHatchJsonReaders").optText(a, "limit_note"),
        merchant: r,
        priceLines: C(a),
        total: m,
        totalNote: o("WAWebHatchJsonReaders").optText(a, "total_note"),
      };
    }
    var f = 200,
      g = c + 1,
      h = s + f,
      y = "total";
    function C(e) {
      return o("WAWebHatchJsonReaders").optList(
        e,
        "price_lines",
        f,
        function (e) {
          return {
            amount: o("WAWebHatchJsonReaders").requireText(e, "amount"),
            kind: b(e),
            label: O(e, "label"),
          };
        },
      );
    }
    function b(e) {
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
    function v(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(
        e,
        "request_preview_document",
      );
      if (
        n == null ||
        o("WAWebHatchJsonReaders").optBool(n, "truncated") === !0
      )
        return !1;
      var r = o("WAWebHatchJsonReaders").optList(n, "blocks", g, function (e) {
          return e;
        }),
        a = [];
      for (var i of r)
        for (var l of o("WAWebHatchJsonReaders").optList(
          i,
          "rows",
          h,
          function (e) {
            return e;
          },
        ))
          o("WAWebHatchJsonReaders").readField(l, "key") === y &&
            a.push(o("WAWebHatchJsonReaders").optText(l, "value"));
      return a.length === 1 && a[0] === t;
    }
    var S = new Set(["\\", "[", "]"]),
      R = new Set(["privacy_policy", "return_policy", "terms_of_service"]),
      L = 3,
      E = 4096,
      k = 64;
    function I(e) {
      var t = o("WAWebHatchJsonReaders").optList(
          e,
          "legal_links",
          L,
          function (e) {
            return e;
          },
        ),
        n = {};
      for (var r of t) {
        var a = o("WAWebHatchJsonReaders").requireText(r, "role"),
          i = o("WAWebHatchJsonReaders").requireText(r, "url");
        if (
          !R.has(a) ||
          n[a] != null ||
          o("WAWebHatchUrl").toHttpsUrl(i) == null
        )
          return null;
        n[a] = i;
      }
      return n;
    }
    function T(e) {
      var t = o("WAWebHatchJsonReaders").optString(e, "legal_consent");
      if (t == null) return null;
      if (t.length > E) return !1;
      if (t.trim() === "") return null;
      var n = D(t);
      return n.length > k ? !1 : n;
    }
    function D(e) {
      for (var t = [], n = "", r = 0; r < e.length; ) {
        var o = e[r],
          a = r + 1 < e.length ? e[r + 1] : null;
        if (o === "\\" && a != null && S.has(a)) {
          ((n += a), (r += 2));
          continue;
        }
        var i = o === "[" ? x(e, r) : null;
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
    function x(e, t) {
      var n = $(e, t);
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
    function $(e, t) {
      for (var n = "", r = t + 1; r < e.length && e[r] !== "]"; ) {
        var o = e[r];
        if (o === "[") return null;
        if (o === "\\") {
          var a = r + 1 < e.length ? e[r + 1] : null;
          if (a == null) return null;
          ((n += S.has(a) ? a : "" + o + a), r++);
        } else n += o;
        r++;
      }
      return { end: r, label: n };
    }
    function P(e, t) {
      var n = N(e),
        r = M(e, n),
        a = A(e),
        i = o("WAWebHatchJsonReaders").requireText(e, "total");
      if (n == null || r == null || a == null) return null;
      var l = I(e),
        s = T(e);
      return l == null || s === !1 || !v(t, i) || !F(e)
        ? null
        : {
            consent: s,
            fulfillments: r,
            items: n,
            legalUrls: l,
            payment: a,
            total: i,
          };
    }
    function N(e) {
      var t = o("WAWebHatchJsonReaders").optList(e, "items", s, function (e) {
        return e;
      });
      if (t.length === 0) return null;
      var n = new Set(),
        r = [];
      for (var a of t) {
        var i = o("WAWebHatchJsonReaders").requireText(a, "id"),
          l = o("WAWebHatchJsonReaders").readField(a, "quantity");
        if (n.has(i) || !o("WAWebHatchJsonReaders").isIntegerIn(l, 1, u))
          return null;
        (n.add(i),
          r.push([
            i,
            {
              name: o("WAWebHatchJsonReaders").requireText(a, "name"),
              price: O(a, "price"),
              quantity: Number(l),
            },
          ]));
      }
      return r;
    }
    function M(e, t) {
      if (t == null) return null;
      var n = o("WAWebHatchJsonReaders").optList(
        e,
        "fulfillments",
        c,
        function (e) {
          return e;
        },
      );
      if (n.length === 0) return null;
      var r = t.map(function (e) {
          var t = e[0];
          return t;
        }),
        a = new Set(),
        i = new Set(),
        l = [];
      for (var s of n) {
        var u = w(s, r, i, a);
        if (u == null) return null;
        l.push(u);
      }
      return i.size !== 0 && i.size !== r.length ? null : l;
    }
    function w(e, t, n, r) {
      var a = o("WAWebHatchJsonReaders").requireText(e, "method"),
        i = o("WAWebHatchJsonReaders").requireText(e, "id");
      if (!m.has(a) || r.has(i)) return null;
      r.add(i);
      var l = o("WAWebHatchJsonReaders")
        .optList(e, "item_ids", t.length, function (e) {
          return B(e);
        })
        .map(function (e) {
          return t.indexOf(e);
        });
      for (var s of l) {
        if (s < 0 || n.has(s)) return null;
        n.add(s);
      }
      return {
        address: O(e, "address"),
        arrivals: o("WAWebHatchJsonReaders").optList(
          e,
          "arrivals",
          d,
          function (e) {
            return B(e);
          },
        ),
        fee: O(e, "fee"),
        itemIndexes: l,
        method: a === "delivery" ? "delivery" : "shipping",
        window: o("WAWebHatchJsonReaders").optText(e, "window"),
      };
    }
    function A(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "payment");
      if (t == null) return { brand: null, last4: null };
      var n = o("WAWebHatchJsonReaders").optText(t, "card_last4");
      return n == null || !/^\d{4}$/.test(n)
        ? null
        : { brand: O(t, "card_brand"), last4: n };
    }
    function F(e) {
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
    function O(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, t),
        r = o("WAWebHatchJsonReaders").optText(e, t);
      if (n != null && r == null)
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return r;
    }
    function B(e) {
      if (typeof e != "string" || e.trim() === "")
        throw new (o("WAWebHatchJsonReaders").HatchMalformedJsonError)();
      return e.trim();
    }
    l.decodeHatchConnectorOrder = p;
  },
  98,
);
