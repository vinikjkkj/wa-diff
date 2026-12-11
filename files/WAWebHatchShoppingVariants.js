__d(
  "WAWebHatchShoppingVariants",
  ["WAWebHatchJsonReaders", "WAWebHatchShoppingMoney"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = u(e, t);
      if (
        n == null ||
        n.some(function (e) {
          return !e.available;
        })
      )
        return null;
      var r = c(e.id, n);
      return r == null ||
        h(e.variantStock.get(r)) ||
        (r === e.id && (e.available === !1 || h(e.stockStatus)))
        ? null
        : d(e, r);
    }
    function s(e, t) {
      var n = u(e, t);
      return n == null ? null : c(e.id, n);
    }
    function u(e, t) {
      if (!e.variantsValid || t.size !== e.groups.length) return null;
      var n = e.groups
        .map(function (e) {
          return e.options.find(function (n) {
            return n.value === t.get(e.dimension);
          });
        })
        .filter(Boolean);
      return n.length === e.groups.length ? n : null;
    }
    function c(e, t) {
      var n = t.map(function (e) {
          return e.productIds;
        }),
        r =
          n.length === 0
            ? [e]
            : n[0].filter(function (e) {
                return n.every(function (t) {
                  return t.includes(e);
                });
              }),
        o = g(r, e);
      return p(o) ? o : null;
    }
    function d(e, t) {
      var n,
        r,
        a =
          t === e.id
            ? { current: e.currentPrice, original: e.originalPrice }
            : e.variantPrices.get(t);
      return {
        id: t,
        price: o("WAWebHatchShoppingMoney").getShoppingPrice(
          (n = a == null ? void 0 : a.current) != null ? n : null,
          (r = a == null ? void 0 : a.original) != null ? r : null,
        ),
        images: m(e, t),
      };
    }
    function m(e, t) {
      var n;
      if (t === e.id && e.images.length > 1) return e.images;
      var r = (n = e.variantImages.get(t)) != null ? n : [];
      return r.length > 0 || t !== e.id ? r : e.images;
    }
    function p(e, t) {
      return (
        t === void 0 && (t = 512),
        e == null
          ? !1
          : [
              e !== "",
              e === e.trim(),
              e.length <= t,
              !/[\0-\x1F\x7F-\x9F]/.test(e),
            ].every(Boolean)
      );
    }
    function _(e) {
      var t,
        n = y(e, "dimension"),
        r = y(e, "display_name"),
        a =
          (t = o("WAWebHatchJsonReaders").readArray(e, "options")) != null
            ? t
            : [],
        i = a.map(f).filter(Boolean),
        l =
          new Set(
            i.map(function (e) {
              return e.value;
            }),
          ).size === i.length,
        s = i.flatMap(function (e) {
          return e.productIds;
        }),
        u = new Set(s).size === s.length;
      return [
        n != null,
        r != null,
        i.length > 0,
        i.length === a.length,
        l,
        u,
      ].every(Boolean) &&
        n != null &&
        r != null
        ? { dimension: n, label: r, options: i }
        : null;
    }
    function f(e) {
      var t = y(e, "label"),
        n = o("WAWebHatchJsonReaders").readString(e, "value"),
        r = o("WAWebHatchJsonReaders").readArray(e, "product_ids");
      if (r == null) return null;
      var a = r.filter(function (e) {
        return typeof e == "string";
      });
      return t == null ||
        n == null ||
        n === "" ||
        o("WAWebHatchJsonReaders").readBool(e, "is_available") == null ||
        (a.length === 0 &&
          o("WAWebHatchJsonReaders").readBool(e, "is_available") !== !1) ||
        a.length !== r.length ||
        !a.every(function (e) {
          return p(e);
        })
        ? null
        : {
            label: t,
            value: n,
            available:
              o("WAWebHatchJsonReaders").readBool(e, "is_available") === !0,
            productIds: Array.from(new Set(a)),
          };
    }
    function g(e, t) {
      return e.includes(t) ? t : e.length === 1 ? e[0] : null;
    }
    function h(e) {
      var t;
      return ["OUT_OF_STOCK", "NOT_AVAILABLE"].includes(
        (t = e == null ? void 0 : e.toUpperCase()) != null ? t : "",
      );
    }
    function y(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readString(e, t)) == null
            ? void 0
            : n.trim();
      return r === "" ? null : r != null ? r : null;
    }
    ((l.resolveShoppingVariant = e),
      (l.resolveSelectedShoppingSkuId = s),
      (l.isShoppingId = p),
      (l.decodeGroup = _),
      (l.outOfStock = h));
  },
  98,
);
