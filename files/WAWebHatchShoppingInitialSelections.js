__d(
  "WAWebHatchShoppingInitialSelections",
  [
    "WAWebHatchJsonReaders",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingVariants",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (!s(e)) return o("WAWebHatchShoppingData").getShoppingSelections(e);
      var t = new Map(
        e.groups.flatMap(function (t) {
          var n = u(e, t);
          return n == null ? [] : [[t.dimension, n]];
        }),
      );
      return o("WAWebHatchShoppingData").resolveShoppingVariant(e, t) == null
        ? o("WAWebHatchShoppingData").getShoppingSelections(e)
        : t;
    }
    function s(e) {
      return (
        e.variantsValid &&
        !e.seed.unavailable &&
        e.available !== !1 &&
        !o("WAWebHatchShoppingVariants").outOfStock(e.stockStatus) &&
        !o("WAWebHatchShoppingVariants").outOfStock(e.variantStock.get(e.id))
      );
    }
    function u(e, t) {
      var n = t.options.filter(function (t) {
        return t.productIds.includes(e.id);
      });
      if (n.length === 1) return n[0].value;
      if (n.length > 1) return null;
      var r = e.metadata.selectedVariants.filter(function (e) {
        return m(t).includes(p(e.label));
      });
      return r.length !== 0
        ? c(e.groups, t, r)
        : t.options.length === 1 && t.options[0].available
          ? t.options[0].value
          : null;
    }
    function c(e, t, n) {
      if (n.length !== 1) return null;
      var r = n[0],
        o = r.label,
        a = r.value;
      if (
        e.filter(function (e) {
          return m(e).includes(p(o));
        }).length !== 1
      )
        return null;
      var i = t.options.filter(function (e) {
        return d(e, a);
      });
      return i.length === 1 && i[0].available ? i[0].value : null;
    }
    function d(e, t) {
      return [e.value, e.label].map(p).includes(p(t));
    }
    function m(e) {
      return [e.dimension, e.label].map(p);
    }
    function p(e) {
      var t, n;
      return (t =
        (n = o("WAWebHatchJsonReaders").trimToNull(e)) == null
          ? void 0
          : n.toLowerCase()) != null
        ? t
        : "";
    }
    l.getShoppingInitialSelections = e;
  },
  98,
);
