__d(
  "WAWebSearchGiphyStickersAction",
  [
    "WALogger",
    "WAPromiseLoop",
    "WAWebGifPanelGifInfo",
    "WAWebGiphyStickerUtils",
    "WAWebL10N",
    "WAWebPonyfillsFetch",
    "WAWebStickerModel",
    "WAWebStickerSearchAspectRatioGating",
    "WAWebURLUtils",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 50,
      u = 4,
      c = 20;
    async function d(t, n, a, i) {
      i === void 0 &&
        (i = o(
          "WAWebStickerSearchAspectRatioGating",
        ).getStickerSearchMaxAspectRatio());
      var l = !1,
        s = await Promise.all(
          ["gifs", "stickers"].map(async function (a) {
            try {
              return await m(a, t, n, i);
            } catch (t) {
              return (
                n.aborted ||
                  ((l = !0),
                  o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Giphy sticker search failed for ",
                          "",
                        ])),
                      a,
                    )
                    .catching(r("getErrorSafe")(t))
                    .sendLogs("giphy-sticker-search-failed")),
                []
              );
            }
          }),
        );
      l && !n.aborted && (a == null || a());
      var u = new Set();
      return s
        .flat()
        .filter(function (e) {
          return u.has(e.id) ? !1 : (u.add(e.id), !0);
        })
        .map(function (e) {
          var t = new (o("WAWebStickerModel").StickerModel)({
            id: "giphy:" + e.id,
            mimetype: "image/webp",
            width: e.width,
            height: e.height,
            externalUrl: e.url,
          });
          return (
            t.mediaData.set({ accessibilityLabel: e.accessibilityLabel }),
            t
          );
        });
    }
    async function m(e, t, n, a) {
      var i = [],
        l = o("WAWebGiphyStickerUtils").getGiphyAspectRatioParams(a),
        d = r("WAWebL10N").getNormalizedLocale(),
        m = (function (e) {
          if (e === "zh-HK") return "zh-TW";
          if (e === "pt-BR") return "pt";
          {
            var t = e;
            return t;
          }
        })(d),
        p = o("WAWebGifPanelGifInfo").GIPHY_LOCALES.includes(m) ? m : "",
        _ = 0;
      return (
        await o("WAPromiseLoop").promiseLoop(
          async function (d, m, f) {
            var g,
              h = r("WAWebURLUtils").build(
                "https://api.giphy.com/v1/" + e + "/search",
                babelHelpers.extends(
                  {
                    api_key: o("WAWebGifPanelGifInfo").GIPHY_KEY,
                    q: t,
                    limit: s,
                    offset: _,
                    rating: "pg-13",
                    lang: p,
                  },
                  l,
                ),
              ),
              y = await r("WAWebPonyfillsFetch")(h, {
                signal: n,
                referrerPolicy: "no-referrer",
              });
            if (!y.ok) throw r("err")("Giphy sticker search HTTP failure");
            var C = await y.json(),
              b = C == null ? void 0 : C.data;
            if (!Array.isArray(b))
              throw r("err")("Invalid Giphy sticker search response");
            for (var v of b) {
              var S = o("WAWebGiphyStickerUtils").parseGiphyStickerAsset(v, a);
              S != null && i.push(S);
            }
            var R = b.length;
            _ += R;
            var L = (g = C.pagination) == null ? void 0 : g.total_count;
            (f + 1 >= u || i.length >= c || R <= 0 || (L != null && _ >= L)) &&
              d();
          },
          void 0,
        ),
        i
      );
    }
    l.searchGiphyStickers = d;
  },
  98,
);
