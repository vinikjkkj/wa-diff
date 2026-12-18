__d(
  "WAWebAnimatedEmojiAssetLoader",
  [
    "WAConcurrentPriorityPromiseQueue",
    "WALogger",
    "WAWebEmojiConst",
    "WAWebMediaHostsUtil",
    "WAWebPonyfillsFetch",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = "/wa/static/network_resource",
      m = "nw_media";
    async function p(t) {
      ((u = u != null ? u : new Map()), (c = c != null ? c : new Map()));
      var n = await _();
      o("WAWebEmojiConst")
        .getSupportedAnimatedEmojisAssetIdsMapping(t)
        .forEach(async function (t) {
          var r = t[0],
            a = t[1];
          try {
            var i,
              l = await n(a),
              s = await l.text();
            (i = c) == null || i.set(r, s);
          } catch (t) {
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "initAnimatedEmojiAssets: fetch failed",
                ])),
            );
          }
        });
    }
    async function _() {
      var e = new (r("WAConcurrentPriorityPromiseQueue"))(5, { emojis: 5 }),
        t = await o("WAWebMediaHostsUtil").getStaticMediaHostName();
      return function (n) {
        var o = r("WAWebURLUtils").build("" + t + d, {
          cat: m,
          id: n,
          _nc_cat: 1,
        });
        return e.enqueue(
          function () {
            return r("WAWebPonyfillsFetch")(o);
          },
          { group: "emojis", priority: 1 },
        );
      };
    }
    function f(e) {
      var t,
        n,
        r = (t = u) == null ? void 0 : t.get(e);
      if (r != null) return r;
      var a = (n = c) == null ? void 0 : n.get(e);
      if (a != null)
        try {
          var i,
            l,
            d = JSON.parse(a);
          return (
            (i = u) == null || i.set(e, d),
            (l = c) == null || l.delete(e),
            d
          );
        } catch (e) {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "initAnimatedEmojiAssets: parse failed",
              ])),
          );
        }
    }
    ((l.initAnimatedEmojiAssets = p),
      (l.createAnimatedEmojiDownloader = _),
      (l.getAnimatedEmojiAsset = f));
  },
  98,
);
