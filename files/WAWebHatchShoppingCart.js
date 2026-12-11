__d(
  "WAWebHatchShoppingCart",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 200,
      s = Math.pow(2, 31) - 1,
      u = ["provider", "captured_at"],
      c = ["provider", "title", "subtitle", "icon", "icon_url"],
      d = ["brand", "image_url", "product_id"];
    function m(e) {
      return o("WAWebHatchJsonReaders").decodeOrNull(function () {
        return p(e);
      });
    }
    function p(e) {
      var t,
        n = o("WAWebHatchJsonReaders").optText(e, "title"),
        r = o("WAWebHatchJsonReaders").readArray(e, "items");
      if (n == null || r == null) return null;
      h(e, u);
      var a = o("WAWebHatchJsonReaders").optObject(e, "attribution");
      h(a, c);
      var i = o("WAWebHatchJsonReaders").optText(e, "subtotal"),
        l = f(r);
      return l == null
        ? null
        : {
            itemCount: l.reduce(function (e, t) {
              return e + y(t);
            }, 0),
            items: l,
            merchantName:
              (t = o("WAWebHatchJsonReaders").optText(e, "retailer_name")) !=
              null
                ? t
                : _(a),
            subtotal: i,
            title: n,
          };
    }
    function _(e) {
      return o("WAWebHatchJsonReaders").optText(e, "provider") != null
        ? o("WAWebHatchJsonReaders").optText(e, "title")
        : null;
    }
    function f(t) {
      if (t.length > e) return null;
      var n = new Set(),
        r = [];
      for (var o of t) {
        var a = g(o);
        if (a == null || n.has(a.id)) return null;
        (n.add(a.id), r.push(a));
      }
      return r;
    }
    function g(e) {
      h(e, d);
      var t = o("WAWebHatchJsonReaders").optText(e, "id"),
        n = o("WAWebHatchJsonReaders").optText(e, "name"),
        r = o("WAWebHatchJsonReaders").readField(e, "quantity");
      return t == null ||
        n == null ||
        typeof r != "number" ||
        !Number.isFinite(r) ||
        r <= 0
        ? null
        : {
            id: t,
            linePrice: o("WAWebHatchJsonReaders").optText(e, "line_price"),
            name: n,
            quantity: r,
            unitPrice: o("WAWebHatchJsonReaders").optText(e, "unit_price"),
          };
    }
    function h(e, t) {
      t.forEach(function (t) {
        return o("WAWebHatchJsonReaders").optString(e, t);
      });
    }
    function y(e) {
      return Number.isInteger(e.quantity) ? Math.min(e.quantity, s) : 1;
    }
    l.decodeHatchShoppingCart = m;
  },
  98,
);
