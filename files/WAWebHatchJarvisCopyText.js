__d(
  "WAWebHatchJarvisCopyText",
  [
    "WAWebHatchJarvisMarkdownText",
    "WAWebHatchJarvisPayload",
    "WAWebHatchJarvisRender",
    "WAWebHatchJarvisReplyGate",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchShoppingData",
    "WAWebMsgGetters",
    "WAWebMuseResponsePlainText",
    "WAWebRichResponseCopyTextRegistry",
    "WAWebURLUtils",
    "isStringNotNullAndNotWhitespaceOnly",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("WAWebRichResponseCopyTextRegistry").registerRichResponseCopyText(s),
        function () {
          return o(
            "WAWebRichResponseCopyTextRegistry",
          ).unregisterRichResponseCopyText(s);
        }
      );
    }
    function s(e) {
      var t,
        n = e.unifiedResponse;
      if (n == null) return null;
      var r = o("WAWebHatchJarvisReplyGate").getHatchJarvisDrawMode({
        chatId: e.id.remote,
        hasForwardedAttribution:
          o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e) != null,
        isForwarded: o("WAWebMsgGetters").getIsForwarded(e),
        isFromMe: e.id.fromMe,
        unifiedResponse: n,
      });
      if (r === "none") return null;
      var a = o("WAWebHatchJarvisPayload").getHatchJarvisPayload(n);
      if (a == null) return null;
      var i =
          ((t = a.presentation) == null ? void 0 : t.kind) !==
            "shopping_cart" &&
          o("WAWebHatchJarvisRender").isHatchShoppingRenderable(
            a,
            e.id,
            r === "forwarded",
          ),
        l = o("WAWebHatchJarvisRender").buildHatchJarvisRender(
          a,
          n.response_id,
          { readOnly: r === "forwarded", shoppingEnabled: i },
        ),
        s = l.items,
        c = l.unifiedResponse;
      return o("WAWebMuseResponsePlainText").getResponsePlainText(
        c,
        function (e) {
          return u(s.get(e), i);
        },
      );
    }
    function u(e, t) {
      return e == null
        ? null
        : (function (n) {
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "audio" &&
              "podcast" in n
            ) {
              var a,
                i = n.podcast;
              return (a = i == null ? void 0 : i.title) != null ? a : "";
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "buttons" &&
              "buttons" in n
            ) {
              var l = n.buttons;
              return l
                .map(function (e) {
                  return e.label;
                })
                .join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "options" &&
              "options" in n
            ) {
              var s = n.options;
              return s.join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "list" &&
              "list" in n
            ) {
              var u = n.list;
              return [u.title, u.subtitle]
                .concat(
                  u.rows.flatMap(function (e, t) {
                    var n, r, a;
                    return [
                      e.section !==
                      ((n = u.rows[t - 1]) == null ? void 0 : n.section)
                        ? e.section
                        : null,
                      o("WAWebHatchJarvisWidgets").hatchJarvisListRowTitle(e),
                      e.body,
                      (r = e.trailing) == null ? void 0 : r.primary,
                      (a = e.trailing) == null ? void 0 : a.secondary,
                      e.metaText,
                    ];
                  }),
                )
                .filter(Boolean)
                .join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "products" &&
              "products" in n
            ) {
              var c = n.products;
              return (
                t && e.shoppingData != null
                  ? o("WAWebHatchShoppingData")
                      .decodeShoppingResults(e.shoppingData, e.fileMetadata)
                      .products.slice(0, 5)
                      .map(function (e) {
                        return e.product;
                      })
                  : c
              )
                .flatMap(function (e) {
                  return [e.brand, e.title, e.price];
                })
                .filter(r("isStringNotNullAndNotWhitespaceOnly"))
                .join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "link_card" &&
              "card" in n
            ) {
              var d,
                m = n.card;
              return (d = m.title) != null
                ? d
                : r("WAWebURLUtils").hostname(m.url);
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "pairing_share" &&
              "card" in n
            ) {
              var p = n.card;
              return [p.title, p.body].filter(Boolean).join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "pairing_launcher" &&
              "card" in n
            ) {
              var _ = n.card;
              return _.body;
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "letter" &&
              "letter" in n
            ) {
              var f = n.letter;
              return [f.title, f.byline].filter(Boolean).join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "idea_card" &&
              "card" in n
            ) {
              var g = n.card;
              return [g.title, g.summary].filter(Boolean).join("\n");
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "map" &&
              "placesMarkdown" in n
            ) {
              var h = n.placesMarkdown;
              return o(
                "WAWebHatchJarvisMarkdownText",
              ).getPlainTextFromJarvisMarkdown(h);
            }
            if (
              ((typeof n == "object" && n !== null) ||
                typeof n == "function") &&
              n.type === "payment_handoff" &&
              "fallbackText" in n
            ) {
              var y = n.fallbackText;
              return y;
            }
            return "";
          })(e);
    }
    ((l.registerHatchJarvisCopyText = e), (l.getHatchJarvisCopyText = s));
  },
  98,
);
