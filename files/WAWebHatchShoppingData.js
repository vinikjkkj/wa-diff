__d(
  "WAWebHatchShoppingData",
  [
    "WAWebHatchJarvisMedia",
    "WAWebHatchJsonReaders",
    "WAWebHatchShoppingMoney",
    "WAWebHatchShoppingProductMetadata",
    "WAWebHatchShoppingShippingData",
    "WAWebHatchShoppingVariants",
    "WAWebHatchShoppingVmCdnImage",
    "WAWebHatchUrl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 50,
      s = 500;
    function u(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readArray(e, "products")) != null
            ? n
            : [],
        a = r.flatMap(function (e, n) {
          var r,
            a,
            i,
            l,
            s,
            u = (r = C(e, "name")) != null ? r : C(e, "product_name");
          if (u == null) return [];
          var c = C(e, "sale_price"),
            d = C(e, "price"),
            m = o("WAWebHatchJsonReaders").readString(e, "provider");
          return [
            {
              index: n,
              product: {
                title: u,
                brand:
                  (a =
                    (i =
                      (l = C(e, "brand")) != null
                        ? l
                        : C(e, "retailer_name")) != null
                      ? i
                      : C(e, "merchant")) != null
                    ? a
                    : "",
                imageUrl:
                  o("WAWebHatchJsonReaders").readBool(
                    e,
                    "is_image_available",
                  ) === !1
                    ? null
                    : v(
                        o("WAWebHatchJsonReaders").readString(e, "image_url"),
                        t,
                      ),
                price: c != null ? c : d,
                productUrl: o("WAWebHatchUrl").toWebUrl(
                  o("WAWebHatchJsonReaders").readString(e, "url"),
                ),
              },
              productId: o("WAWebHatchJsonReaders").readString(e, "product_id"),
              productType:
                o("WAWebHatchJsonReaders").readField(e, "type") === void 0
                  ? "catalog"
                  : o("WAWebHatchJsonReaders").readString(e, "type"),
              resultKind:
                o("WAWebHatchJsonReaders").readField(e, "result_kind") == null
                  ? null
                  : (s = C(e, "result_kind")) != null
                    ? s
                    : "",
              provider: m,
              connector: b(e, m),
              primaryAction: o("WAWebHatchJsonReaders").readString(
                e,
                "primary_action",
              ),
              currency: y(e),
              checkoutCreation:
                o("WAWebHatchJsonReaders").readBool(
                  e,
                  "is_agentic_checkout_creation_enabled",
                ) === !0,
              unavailable:
                o("WAWebHatchJsonReaders").readBool(e, "is_unavailable") === !0,
              fileMetadata: t,
            },
          ];
        });
      return babelHelpers.extends({ deliveredCount: a.length }, c(e, a), {
        subtitle: C(e, "subtitle"),
        widgetId: C(e, "widget_id"),
        products: a,
      });
    }
    function c(e, t) {
      var n,
        r,
        a,
        i = o("WAWebHatchJsonReaders").readObject(e, "collection"),
        l = C(i, "title"),
        s = l != null ? d(i, t) : null;
      return {
        label:
          (n =
            (r = (a = s != null ? l : null) != null ? a : C(e, "label")) != null
              ? r
              : C(e, "title")) != null
            ? n
            : l,
        resultFormat: i != null ? "collection" : "list",
        sections: s,
      };
    }
    function d(t, n) {
      var r = o("WAWebHatchJsonReaders").readArray(t, "lists");
      if (r == null || r.length < 2) return null;
      var a = new Map(
          n.map(function (e) {
            return [e.index, e];
          }),
        ),
        i = s,
        l = r.slice(0, e).flatMap(function (e, t) {
          var n = C(e, "label"),
            r = o("WAWebHatchJsonReaders").readArray(e, "product_indices");
          if (n == null || r == null) return [];
          var l = r.slice(0, i);
          i -= l.length;
          var s = Array.from(new Set(l), function (e) {
            return typeof e == "number" ? a.get(e) : null;
          }).filter(Boolean);
          return s.length > 0 ? [{ index: t, label: n, products: s }] : [];
        });
      return l.length >= 2 ? l : null;
    }
    function m(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(e, "product");
      if (
        !o("WAWebHatchShoppingVariants").isShoppingId(
          o("WAWebHatchJsonReaders").readString(r, "id"),
        )
      )
        return null;
      var a = S(r, t.fileMetadata),
        i = o("WAWebHatchShoppingMoney").getShoppingPrice(
          o("WAWebHatchShoppingMoney").decodeMoney(
            o("WAWebHatchJsonReaders").readObject(r, "current_price"),
            { normalizeCurrency: !0 },
          ),
          o("WAWebHatchShoppingMoney").decodeMoney(
            o("WAWebHatchJsonReaders").readObject(r, "original_price"),
            { normalizeCurrency: !0 },
          ),
        ),
        l = g(r, t.product, a, i);
      return {
        product: babelHelpers.extends({}, l, {
          price: (n = l.price) != null ? n : t.product.price,
          productUrl: t.product.productUrl,
        }),
        description: C(r, "description"),
        shippingReturns: o(
          "WAWebHatchShoppingShippingData",
        ).decodeShoppingShippingReturns(e),
        images: a,
        unavailable:
          o("WAWebHatchJsonReaders").readBool(r, "available") === !1 ||
          o("WAWebHatchShoppingVariants").outOfStock(
            o("WAWebHatchJsonReaders").readString(r, "stock_status"),
          ),
      };
    }
    function p(e, t, n) {
      var r, a;
      n === void 0 && (n = t.productId);
      var i = o("WAWebHatchJsonReaders").readObject(e, "product"),
        l = o("WAWebHatchJsonReaders").readString(i, "id");
      if (!o("WAWebHatchShoppingVariants").isShoppingId(l) || l !== n)
        return null;
      var s = l === t.productId ? t.product : null,
        u = (r = s == null ? void 0 : s.imageUrl) != null ? r : null,
        c = S(i, t.fileMetadata),
        d = o("WAWebHatchShoppingMoney").decodeMoney(
          o("WAWebHatchJsonReaders").readObject(i, "current_price"),
        ),
        m = o("WAWebHatchShoppingMoney").decodeMoney(
          o("WAWebHatchJsonReaders").readObject(i, "original_price"),
        ),
        p = o("WAWebHatchShoppingMoney").getShoppingPrice(d, m),
        _ =
          (a = o("WAWebHatchJsonReaders").readArray(i, "variant_groups")) !=
          null
            ? a
            : [],
        f = _.map(o("WAWebHatchShoppingVariants").decodeGroup).filter(Boolean),
        y = [
          ["variant_stock_status", "variant_pricing", "variant_images"].every(
            function (e) {
              var t = o("WAWebHatchJsonReaders")
                .readObjects(i, e)
                .map(function (e) {
                  return o("WAWebHatchJsonReaders").readString(e, "product_id");
                });
              return new Set(t).size === t.length;
            },
          ),
          o("WAWebHatchJsonReaders").readField(i, "variant_groups") ===
            void 0 ||
            o("WAWebHatchJsonReaders").readArray(i, "variant_groups") != null,
          f.length === _.length,
          new Set(
            f.map(function (e) {
              return e.dimension;
            }),
          ).size === f.length,
        ].every(Boolean);
      return {
        id: l,
        product: g(i, s, c, p),
        description: C(i, "description"),
        metadata: o(
          "WAWebHatchShoppingProductMetadata",
        ).decodeShoppingProductMetadata(e),
        shippingReturns: o(
          "WAWebHatchShoppingShippingData",
        ).decodeShoppingShippingReturns(e),
        assurances: o("WAWebHatchJsonReaders")
          .readObjects(i, "arts")
          .map(function (e) {
            return C(e, "text");
          })
          .filter(Boolean),
        url: o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(i, "url"),
        ),
        currentPrice: d,
        originalPrice: m,
        images: c.length > 0 ? c : [u].filter(Boolean),
        groups: f,
        variantsValid: y,
        available: o("WAWebHatchJsonReaders").readBool(i, "available"),
        stockStatus: o("WAWebHatchJsonReaders").readString(i, "stock_status"),
        checkoutCreation: h(e),
        variantStock: new Map(
          o("WAWebHatchJsonReaders")
            .readObjects(i, "variant_stock_status")
            .flatMap(function (e) {
              var t = o("WAWebHatchJsonReaders").readString(e, "product_id"),
                n = o("WAWebHatchJsonReaders").readString(e, "stock_status");
              return t != null && n != null ? [[t, n]] : [];
            }),
        ),
        variantPrices: new Map(
          o("WAWebHatchJsonReaders")
            .readObjects(i, "variant_pricing")
            .flatMap(function (e) {
              var t = o("WAWebHatchJsonReaders").readString(e, "product_id"),
                n = {
                  current: o("WAWebHatchShoppingMoney").decodeMoney(
                    o("WAWebHatchJsonReaders").readObject(e, "current_price"),
                  ),
                  original: o("WAWebHatchShoppingMoney").decodeMoney(
                    o("WAWebHatchJsonReaders").readObject(e, "original_price"),
                  ),
                };
              return t != null ? [[t, n]] : [];
            }),
        ),
        variantImages: new Map(
          o("WAWebHatchJsonReaders")
            .readObjects(i, "variant_images")
            .flatMap(function (e) {
              var n = o("WAWebHatchJsonReaders").readString(e, "product_id");
              return n != null ? [[n, S(e, t.fileMetadata)]] : [];
            }),
        ),
        actions: o("WAWebHatchJsonReaders")
          .readObjects(i, "actions")
          .map(function (e) {
            return o("WAWebHatchJsonReaders").readString(e, "type");
          })
          .filter(Boolean),
        related: R(e, t),
        seed: t,
      };
    }
    function _(e) {
      return new Map(
        e.groups.flatMap(function (t) {
          var n = t.options.filter(function (t) {
            return t.productIds.includes(e.id);
          });
          return n.length === 1 ? [[t.dimension, n[0].value]] : [];
        }),
      );
    }
    function f(e, t) {
      var n;
      return (t == null ? void 0 : t.id) === e.id
        ? (n = e.url) != null
          ? n
          : e.product.productUrl
        : null;
    }
    function g(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d =
          t != null
            ? t
            : {
                title: "",
                brand: "",
                imageUrl: null,
                price: null,
                productUrl: null,
              };
      return {
        title: (a = C(e, "name")) != null ? a : d.title,
        brand:
          (i = (l = C(e, "merchant_name")) != null ? l : C(e, "brand")) != null
            ? i
            : d.brand,
        imageUrl: (s = n[0]) != null ? s : d.imageUrl,
        price: (u = r == null ? void 0 : r.current) != null ? u : null,
        productUrl:
          (c = o("WAWebHatchUrl").toWebUrl(
            o("WAWebHatchJsonReaders").readString(e, "url"),
          )) != null
            ? c
            : d.productUrl,
      };
    }
    function h(e) {
      return o("WAWebHatchJsonReaders").readField(e, "eligibility") === void 0
        ? null
        : o("WAWebHatchJsonReaders").readBool(
            o("WAWebHatchJsonReaders").readObject(e, "eligibility"),
            "is_agentic_checkout_creation_enabled",
          ) === !0;
    }
    function y(e) {
      var t, n;
      return (t =
        (n = C(e, "currency")) != null ? n : C(e, "price_currency")) != null
        ? t
        : C(e, "currency_code");
    }
    function C(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readString(e, t)) == null
            ? void 0
            : n.trim();
      return r === "" ? null : r != null ? r : null;
    }
    function b(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, "connector"),
        r = o("WAWebHatchJsonReaders").readString(n, "id");
      if (!o("WAWebHatchShoppingVariants").isShoppingId(r, 160) || r !== t)
        return null;
      var a = o("WAWebHatchJsonReaders").readObject(n, "capabilities");
      return {
        id: r,
        productDetails:
          o("WAWebHatchJsonReaders").readBool(a, "product_details") === !0,
        addToCartVariants:
          o("WAWebHatchJsonReaders").readBool(a, "add_to_cart_variants") === !0,
      };
    }
    function v(e, t) {
      return o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(e, t) != null
        ? e
        : null;
    }
    function S(e, t) {
      var n = o("WAWebHatchJsonReaders")
        .readObjects(e, "images")
        .map(function (e) {
          var n,
            r = o("WAWebHatchJsonReaders").readString(e, "url");
          return (n = v(r, t)) != null
            ? n
            : o("WAWebHatchShoppingVmCdnImage").shoppingVmCdnImageUrl(r);
        })
        .filter(Boolean);
      return Array.from(new Set(n));
    }
    function R(e, t) {
      var n,
        r = t.connector,
        a = o("WAWebHatchJsonReaders").readObject(e, "connector"),
        i =
          r != null &&
          o("WAWebHatchJsonReaders").readString(a, "id") === r.id &&
          o("WAWebHatchJsonReaders").readBool(a, "connected") === !0,
        l = i ? (r == null ? void 0 : r.id) : null,
        s = i ? "browser" : t.productType;
      if (![l != null, s === "catalog"].some(Boolean)) return [];
      var c =
          r != null && i
            ? {
                id: r.id,
                capabilities: {
                  product_details: r.productDetails,
                  add_to_cart_variants: r.addToCartVariants,
                },
              }
            : null,
        d = (
          (n = o("WAWebHatchJsonReaders").readArray(e, "related_products")) !=
          null
            ? n
            : []
        ).map(function (e) {
          var t, n;
          return {
            type: s,
            provider: l,
            connector: c,
            product_id: o("WAWebHatchJsonReaders").readString(e, "id"),
            name: o("WAWebHatchJsonReaders").readString(e, "name"),
            brand: o("WAWebHatchJsonReaders").readString(e, "brand"),
            currency:
              (t = y(e)) != null
                ? t
                : (n = o("WAWebHatchShoppingMoney").decodeMoney(
                      o("WAWebHatchJsonReaders").readObject(e, "current_price"),
                    )) == null
                  ? void 0
                  : n.currency,
            price:
              o("WAWebHatchJsonReaders").readField(e, "current_price") ===
              void 0
                ? o("WAWebHatchJsonReaders").readString(e, "price")
                : o("WAWebHatchShoppingMoney").formatMoney(
                    o("WAWebHatchShoppingMoney").decodeMoney(
                      o("WAWebHatchJsonReaders").readObject(e, "current_price"),
                    ),
                  ),
            image_url: o("WAWebHatchJsonReaders").readString(e, "image_url"),
            url: o("WAWebHatchJsonReaders").readString(e, "url"),
            is_unavailable: o("WAWebHatchJsonReaders").readBool(
              e,
              "is_unavailable",
            ),
            is_agentic_checkout_creation_enabled: o(
              "WAWebHatchJsonReaders",
            ).readBool(e, "is_agentic_checkout_creation_enabled"),
          };
        });
      return u({ products: d }, t.fileMetadata)
        .products.filter(function (e) {
          return o("WAWebHatchShoppingVariants").isShoppingId(e.productId);
        })
        .map(function (e) {
          var t;
          return babelHelpers.extends({}, e, {
            vmCdnImageUrl: o(
              "WAWebHatchShoppingVmCdnImage",
            ).shoppingVmCdnImageUrl(
              (t = d[e.index]) == null ? void 0 : t.image_url,
            ),
          });
        });
    }
    ((l.decodeShoppingResults = u),
      (l.decodeShoppingBrowserDetails = m),
      (l.decodeShoppingDetails = p),
      (l.getShoppingSelections = _),
      (l.getShoppingPrice = o("WAWebHatchShoppingMoney").getShoppingPrice),
      (l.isShoppingId = o("WAWebHatchShoppingVariants").isShoppingId),
      (l.resolveShoppingVariant = o(
        "WAWebHatchShoppingVariants",
      ).resolveShoppingVariant),
      (l.getShoppingVariantUrl = f));
  },
  98,
);
