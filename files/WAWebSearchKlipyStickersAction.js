__d(
  "WAWebSearchKlipyStickersAction",
  [
    "WALogger",
    "WAPromiseLoop",
    "WAWebExternalStickerUtils",
    "WAWebKlipyApi",
    "WAWebStickerModel",
    "WAWebStickerSearchAspectRatioGating",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 4,
      u = 20,
      c = 100,
      d = 1e-4;
    async function m(t, n, a, i, l) {
      l === void 0 &&
        (l = o(
          "WAWebStickerSearchAspectRatioGating",
        ).getStickerSearchMaxAspectRatio());
      var s = !1,
        u = await Promise.all(
          ["gifs", "stickers"].map(async function (a) {
            try {
              var u = await p(a, t, n, i, l);
              return u.map(function (e) {
                return babelHelpers.extends({}, e, { id: a + ":" + e.id });
              });
            } catch (t) {
              return (
                n.aborted ||
                  ((s = !0),
                  o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Klipy sticker search failed for ",
                          "",
                        ])),
                      a,
                    )
                    .catching(r("getErrorSafe")(t))
                    .sendLogs("klipy-sticker-search-failed")),
                []
              );
            }
          }),
        );
      s && !n.aborted && (a == null || a());
      var c = new Set();
      return u
        .flat()
        .filter(function (e) {
          return c.has(e.url) ? !1 : (c.add(e.url), !0);
        })
        .map(function (e) {
          var t = new (o("WAWebStickerModel").StickerModel)({
            id: "klipy:" + e.id,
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
    async function p(e, t, n, r, a) {
      var i = [],
        l = _(a);
      return (
        await o("WAPromiseLoop").promiseLoop(
          async function (c, d, m) {
            var p = await o("WAWebKlipyApi").fetchKlipyPage({
              appKey: r != null ? r : void 0,
              aspectRatio: l,
              catalog: e,
              contentFilter: "low",
              formatFilter: "webp",
              page: m + 1,
              perPage: o("WAWebKlipyApi").KLIPY_MAX_PER_PAGE,
              query: t,
              signal: n,
            });
            for (var _ of p.items) {
              var g = f(_, a);
              g != null && i.push(g);
            }
            (m + 1 >= s ||
              i.length >= u ||
              p.items.length === 0 ||
              !p.hasNext) &&
              c();
          },
          void 0,
        ),
        i
      );
    }
    function _(e) {
      return { min: Math.floor(c / e + d) / c, max: Math.ceil(c * e - d) / c };
    }
    function f(e, t) {
      var n = e.file;
      if (e.id == null || n == null) return null;
      for (var r of [n.sm, n.md, n.hd]) {
        var o = g(r == null ? void 0 : r.webp, t);
        if (o != null)
          return {
            id: String(e.id),
            url: o.url,
            width: o.width,
            height: o.height,
            accessibilityLabel:
              e.title != null && e.title !== "" ? e.title : null,
          };
      }
      return null;
    }
    function g(e, t) {
      var n = e == null ? void 0 : e.width,
        r = e == null ? void 0 : e.height,
        a = e == null ? void 0 : e.url;
      return n == null ||
        r == null ||
        !o("WAWebExternalStickerUtils").hasExternalStickerDimensions(n, r, t) ||
        !h(e == null ? void 0 : e.size) ||
        !o("WAWebExternalStickerUtils").isKlipyMediaURL(a)
        ? null
        : { url: a, width: n, height: r };
    }
    function h(e) {
      return (
        e != null &&
        e > 0 &&
        e < o("WAWebExternalStickerUtils").MAX_GIPHY_STICKER_SIZE_BYTES
      );
    }
    ((l.searchKlipyStickers = m),
      (l.getKlipyAspectRatioBounds = _),
      (l.parseKlipyStickerAsset = f));
  },
  98,
);
