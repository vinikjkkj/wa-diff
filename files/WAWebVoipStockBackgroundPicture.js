__d(
  "WAWebVoipStockBackgroundPicture",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebODS",
    "WAWebVoipStockBackgroundAssets",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 8e3;
    async function c(t) {
      var n = o("WAWebVoipStockBackgroundAssets").stockPictures.get(t.id);
      if (n == null || n.packageHash !== t.packageHash) return null;
      var a = new AbortController();
      try {
        var i = await o("WAPromiseTimeout").promiseTimeout(
          d(n.url, n.integrity, a.signal),
          u,
        );
        return (
          r("WAWebODS").incr("web.call.video_effects.background_asset.loaded"),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] loaded stock image: ",
                " B",
              ])),
            i.size,
          ),
          { columns: 1, rows: 1, tiles: [i] }
        );
      } catch (e) {
        return (
          a.abort(),
          r("WAWebODS").incr(
            "web.call.video_effects.background_asset.fallback",
          ),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] stock image unavailable, trying the effect package",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function d(e, t, n) {
      var o = await self.fetch(e, {
        credentials: "omit",
        integrity: t,
        signal: n,
      });
      if (!o.ok) throw r("err")("stock picture HTTP " + o.status);
      var a = await o.blob();
      if (a.size === 0 || (a.type !== "image/jpeg" && a.type !== "image/webp"))
        throw r("err")("invalid stock picture response");
      return a;
    }
    l.tryStockPicture = c;
  },
  98,
);
