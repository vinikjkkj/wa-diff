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
    function e(e, t) {
      var n,
        r,
        a =
          (n = o("WAWebHatchJsonReaders").readArray(e, "products")) != null
            ? n
            : [],
        i = a.flatMap(function (e, n) {
          var r,
            a,
            i,
            l,
            s,
            u = (r = f(e, "name")) != null ? r : f(e, "product_name");
          if (u == null) return [];
          var c = f(e, "sale_price"),
            d = f(e, "price"),
            m = o("WAWebHatchJsonReaders").readString(e, "provider");
          return [
            {
              index: n,
              product: {
                title: u,
                brand:
                  (a =
                    (i =
                      (l = f(e, "brand")) != null
                        ? l
                        : f(e, "retailer_name")) != null
                      ? i
                      : f(e, "merchant")) != null
                    ? a
                    : "",
                imageUrl:
                  o("WAWebHatchJsonReaders").readBool(
                    e,
                    "is_image_available",
                  ) === !1
                    ? null
                    : h(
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
                  : (s = f(e, "result_kind")) != null
                    ? s
                    : "",
              provider: m,
              connector: g(e, m),
              primaryAction: o("WAWebHatchJsonReaders").readString(
                e,
                "primary_action",
              ),
              currency: _(e),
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
      return {
        deliveredCount: i.length,
        label: (r = f(e, "label")) != null ? r : f(e, "title"),
        resultFormat:
          o("WAWebHatchJsonReaders").readObject(e, "collection") != null
            ? "collection"
            : "list",
        subtitle: f(e, "subtitle"),
        widgetId: f(e, "widget_id"),
        products: i,
      };
    }
    function s(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readObject(e, "product");
      if (
        !o("WAWebHatchShoppingVariants").isShoppingId(
          o("WAWebHatchJsonReaders").readString(r, "id"),
        )
      )
        return null;
      var a = y(r, t.fileMetadata),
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
        l = m(r, t.product, a, i);
      return {
        product: babelHelpers.extends({}, l, {
          price: (n = l.price) != null ? n : t.product.price,
          productUrl: t.product.productUrl,
        }),
        description: f(r, "description"),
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
    function u(e, t, n) {
      var r, a;
      n === void 0 && (n = t.productId);
      var i = o("WAWebHatchJsonReaders").readObject(e, "product"),
        l = o("WAWebHatchJsonReaders").readString(i, "id");
      if (!o("WAWebHatchShoppingVariants").isShoppingId(l) || l !== n)
        return null;
      var s = l === t.productId ? t.product : null,
        u = (r = s == null ? void 0 : s.imageUrl) != null ? r : null,
        c = y(i, t.fileMetadata),
        d = o("WAWebHatchShoppingMoney").decodeMoney(
          o("WAWebHatchJsonReaders").readObject(i, "current_price"),
        ),
        _ = o("WAWebHatchShoppingMoney").decodeMoney(
          o("WAWebHatchJsonReaders").readObject(i, "original_price"),
        ),
        g = o("WAWebHatchShoppingMoney").getShoppingPrice(d, _),
        h =
          (a = o("WAWebHatchJsonReaders").readArray(i, "variant_groups")) !=
          null
            ? a
            : [],
        b = h.map(o("WAWebHatchShoppingVariants").decodeGroup).filter(Boolean),
        v = [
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
          b.length === h.length,
          new Set(
            b.map(function (e) {
              return e.dimension;
            }),
          ).size === b.length,
        ].every(Boolean);
      return {
        id: l,
        product: m(i, s, c, g),
        description: f(i, "description"),
        metadata: o(
          "WAWebHatchShoppingProductMetadata",
        ).decodeShoppingProductMetadata(e),
        shippingReturns: o(
          "WAWebHatchShoppingShippingData",
        ).decodeShoppingShippingReturns(e),
        assurances: o("WAWebHatchJsonReaders")
          .readObjects(i, "arts")
          .map(function (e) {
            return f(e, "text");
          })
          .filter(Boolean),
        url: o("WAWebHatchUrl").toWebUrl(
          o("WAWebHatchJsonReaders").readString(i, "url"),
        ),
        currentPrice: d,
        originalPrice: _,
        images: c.length > 0 ? c : [u].filter(Boolean),
        groups: b,
        variantsValid: v,
        available: o("WAWebHatchJsonReaders").readBool(i, "available"),
        stockStatus: o("WAWebHatchJsonReaders").readString(i, "stock_status"),
        checkoutCreation: p(e),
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
              return n != null ? [[n, y(e, t.fileMetadata)]] : [];
            }),
        ),
        actions: o("WAWebHatchJsonReaders")
          .readObjects(i, "actions")
          .map(function (e) {
            return o("WAWebHatchJsonReaders").readString(e, "type");
          })
          .filter(Boolean),
        related: C(e, t),
        seed: t,
      };
    }
    function c(e) {
      return new Map(
        e.groups.flatMap(function (t) {
          var n = t.options.filter(function (t) {
            return t.productIds.includes(e.id);
          });
          return n.length === 1 ? [[t.dimension, n[0].value]] : [];
        }),
      );
    }
    function d(e, t) {
      var n;
      return (t == null ? void 0 : t.id) === e.id
        ? (n = e.url) != null
          ? n
          : e.product.productUrl
        : null;
    }
    function m(e, t, n, r) {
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
        title: (a = f(e, "name")) != null ? a : d.title,
        brand:
          (i = (l = f(e, "merchant_name")) != null ? l : f(e, "brand")) != null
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
    function p(e) {
      return o("WAWebHatchJsonReaders").readField(e, "eligibility") === void 0
        ? null
        : o("WAWebHatchJsonReaders").readBool(
            o("WAWebHatchJsonReaders").readObject(e, "eligibility"),
            "is_agentic_checkout_creation_enabled",
          ) === !0;
    }
    function _(e) {
      var t, n;
      return (t =
        (n = f(e, "currency")) != null ? n : f(e, "price_currency")) != null
        ? t
        : f(e, "currency_code");
    }
    function f(e, t) {
      var n,
        r =
          (n = o("WAWebHatchJsonReaders").readString(e, t)) == null
            ? void 0
            : n.trim();
      return r === "" ? null : r != null ? r : null;
    }
    function g(e, t) {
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
    function h(e, t) {
      return o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(e, t) != null
        ? e
        : null;
    }
    function y(e, t) {
      var n = o("WAWebHatchJsonReaders")
        .readObjects(e, "images")
        .map(function (e) {
          var n,
            r = o("WAWebHatchJsonReaders").readString(e, "url");
          return (n = h(r, t)) != null
            ? n
            : o("WAWebHatchShoppingVmCdnImage").shoppingVmCdnImageUrl(r);
        })
        .filter(Boolean);
      return Array.from(new Set(n));
    }
    function C(t, n) {
      var r,
        a = n.connector,
        i = o("WAWebHatchJsonReaders").readObject(t, "connector"),
        l =
          a != null &&
          o("WAWebHatchJsonReaders").readString(i, "id") === a.id &&
          o("WAWebHatchJsonReaders").readBool(i, "connected") === !0,
        s = l ? (a == null ? void 0 : a.id) : null,
        u = l ? "browser" : n.productType;
      if (![s != null, u === "catalog"].some(Boolean)) return [];
      var c =
          a != null && l
            ? {
                id: a.id,
                capabilities: {
                  product_details: a.productDetails,
                  add_to_cart_variants: a.addToCartVariants,
                },
              }
            : null,
        d = (
          (r = o("WAWebHatchJsonReaders").readArray(t, "related_products")) !=
          null
            ? r
            : []
        ).map(function (e) {
          var t, n;
          return {
            type: u,
            provider: s,
            connector: c,
            product_id: o("WAWebHatchJsonReaders").readString(e, "id"),
            name: o("WAWebHatchJsonReaders").readString(e, "name"),
            brand: o("WAWebHatchJsonReaders").readString(e, "brand"),
            currency:
              (t = _(e)) != null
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
      return e({ products: d }, n.fileMetadata)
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
    ((l.decodeShoppingResults = e),
      (l.decodeShoppingBrowserDetails = s),
      (l.decodeShoppingDetails = u),
      (l.getShoppingSelections = c),
      (l.getShoppingPrice = o("WAWebHatchShoppingMoney").getShoppingPrice),
      (l.isShoppingId = o("WAWebHatchShoppingVariants").isShoppingId),
      (l.resolveShoppingVariant = o(
        "WAWebHatchShoppingVariants",
      ).resolveShoppingVariant),
      (l.getShoppingVariantUrl = d));
  },
  98,
);
