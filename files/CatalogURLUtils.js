__d(
  "CatalogURLUtils",
  ["QueryString"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        business: [
          "/products",
          "/commerce/catalogs",
          "/settings/product-catalogs",
        ],
        www: ["/products", "/commerce/catalogs"],
      },
      s = {
        business: ["/commerce_manager", "/commerce"],
        www: ["/commerce_manager", "/commerce"],
      },
      u = ["home", "settings"],
      c = [
        "data_sources",
        "events",
        "feeds",
        "products",
        "sets",
        "shops_upsell",
        "templates",
        "video_creator_review",
        "video_template_hub",
      ],
      d = new RegExp(
        "(?:^|/)commerce/(\\d+)/(?:" + c.join("|") + ")(?:[/?#]|$)",
      );
    function m(t) {
      var n,
        r,
        o = t.getPath(),
        a = t.getSubdomain(),
        i = (n = e[a]) != null ? n : [],
        l = i.some(function (e) {
          return o.startsWith(e);
        });
      if (l) return !0;
      var c = (r = s[a]) != null ? r : [],
        m = c.some(function (e) {
          return o.startsWith(e);
        });
      return (
        m &&
        (u.some(function (e) {
          return o.includes(e);
        }) ||
          d.test(o))
      );
    }
    function p(e) {
      var t = e.pathname,
        n = e.query,
        o = t,
        a = r("QueryString").encode(n);
      return a === "" ? o : o + "?" + a;
    }
    function _(e, t) {
      var n = r("QueryString").encode(t);
      return n === "" ? e : "" + e + (e.includes("?") ? "&" : "?") + n;
    }
    function f(e) {
      var t,
        n =
          (t = e.match(/(?:commerce|products)\/catalogs\/(\d+)/)) != null
            ? t
            : e.match(d);
      return n != null ? n[1] : null;
    }
    ((l.isCatalogRoute = m),
      (l.convertLocationShapeToPath = p),
      (l.appendQueryToCatalogPath = _),
      (l.getCatalogIDFromURL = f));
  },
  98,
);
