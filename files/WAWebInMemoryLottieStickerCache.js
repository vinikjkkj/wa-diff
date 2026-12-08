__d(
  "WAWebInMemoryLottieStickerCache",
  [
    "WAWebABProps",
    "WAWebLruCacheMap",
    "WAWebMediaMmsV4Download",
    "WAWebStickerErrorWamEvent",
    "WAWebStickerMimeUtils",
    "WAWebStickerPremiumStatus",
    "WAWebWamEnumStickerErrorType",
    "cr:34787",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (e = n("cr:34787")) != null ? e : null,
      c = 5e3,
      d =
        (s = u == null ? void 0 : u.createLottieStickerCache(c)) != null
          ? s
          : new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: c }),
      m = new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: c });
    function p(e, t, n) {
      return (
        (o("WAWebABProps").getABPropConfigValue(
          "enable_advanced_sticker_testing",
        ) ||
          n === o("WAWebStickerPremiumStatus").StickerPremiumStatus.PREMIUM) &&
        t === o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType &&
        d.has(e) &&
        m.has(e)
      );
    }
    function _(e) {
      var t = ["v", "ip", "op", "layers", "fr", "w", "h"];
      return t.every(function (t) {
        return Object.prototype.hasOwnProperty.call(e, t);
      });
    }
    var f = new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: c });
    async function g(e, t) {
      var n = d.has(e),
        r = m.has(e) || f.has(e);
      if (!(n && r)) {
        var a = await o("WAWebMediaMmsV4Download").extractBothLottieJSON(t, e),
          i = a.primary,
          l = a.secondary,
          s = n;
        if (i != null && !n)
          try {
            var u = JSON.parse(i);
            _(u) && (d.set(e, u), (s = !0));
          } catch (e) {
            new (o("WAWebStickerErrorWamEvent").StickerErrorWamEvent)({
              stickerErrorType: o("WAWebWamEnumStickerErrorType")
                .STICKER_ERROR_TYPE.RECEIVER_VALIDATION,
            }).commit();
          }
        if (s)
          if (l != null)
            try {
              var c = JSON.parse(l);
              _(c) && m.set(e, c);
            } catch (e) {}
          else i != null && f.set(e, !0);
      }
    }
    ((l.InMemoryLottieStickerCache = d),
      (l.InMemorySecondaryLottieStickerCache = m),
      (l.canShowSecondaryAnimation = p),
      (l.extractAndSetBothLottieJSONInMemoryCache = g));
  },
  98,
);
