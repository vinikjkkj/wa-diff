__d(
  "WAWebStickerPackUtils",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAMediaCalculateFilehash",
    "WAWebApiParse",
    "WAWebCanvasUtils",
    "WAWebImportedStickerSound",
    "WAWebMediaBoundedUnzip",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaLoad",
    "WAWebSoundStickerGating",
    "WAWebStickerModel",
    "WAWebStickerPackConstants",
    "WAWebStickerPackSoundEntries",
    "err",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e, t) {
      t === void 0 && (t = null);
      var n = e instanceof Blob ? e : e.getBlob();
      if (n == null) throw r("err")("blob is null");
      return o("WAWebMediaBoundedUnzip").unzipBlobWithLimits(n, await C(t));
    }
    async function u(e, t) {
      var n = await f(e, t),
        r = n.stickers;
      return Array.from(r.values());
    }
    async function c(e, t) {
      var n = await f(e, t),
        r = n.entries,
        o = n.stickers;
      return (
        await d(o, t),
        g(t) && (await _(r, o, t)),
        Array.from(o.values())
      );
    }
    async function d(e, t) {
      var n;
      if (
        ((n = t.stickers) == null
          ? void 0
          : n.some(function (e) {
              var t = e.audio;
              return t != null;
            })) === !0
      ) {
        var r = h(t);
        for (var a of await m(t)) {
          var i = a != null ? e.get(a) : null;
          i != null &&
            o("WAWebImportedStickerSound").noteListedStickerSound(i, r);
        }
      }
    }
    async function m(e) {
      try {
        var t = await y(),
          n = t.getListedStickerPackSounds;
        return n(e.stickers, e.trayIconFileName).map(function (e) {
          var t = e.stickerFileName;
          return t;
        });
      } catch (t) {
        var r;
        return (
          b(t),
          ((r = e.stickers) != null ? r : [])
            .filter(function (e) {
              var t = e.audio;
              return p(t);
            })
            .map(function (e) {
              var t = e.fileName;
              return t;
            })
        );
      }
    }
    function p(e) {
      return (
        (e == null ? void 0 : e.fileName) != null &&
        e.fileSha256 != null &&
        e.mimetype != null
      );
    }
    async function _(e, t, n) {
      try {
        var r = await y(),
          o = r.attachListedStickerPackSounds;
        await o(e, t, n, h(n));
      } catch (e) {
        b(e);
      }
    }
    async function f(e, t) {
      var n = o("WAWebStickerPackSoundEntries").getStickerPackSoundEntryNames(
          t.stickers,
          t.trayIconFileName,
        ),
        r = await s(e, t),
        a = await v(r, t, n);
      return { entries: r, stickers: a };
    }
    function g(e) {
      var t;
      return (
        ((t = e.stickers) == null
          ? void 0
          : t.some(function (e) {
              var t = e.audio;
              return t != null;
            })) === !0 && h(e)()
      );
    }
    function h(e) {
      return e.id.remote.isNewsletter() ||
        e.forwardedNewsletterMessageInfo != null ||
        e.stickerPackChannelOrigin != null
        ? o("WAWebSoundStickerGating").isChannelStickerPackSoundEnabled
        : o("WAWebSoundStickerGating").isStickerPackSoundEnabled;
    }
    function y() {
      return r("JSResourceForInteraction")("WAWebStickerPackSounds")
        .__setRef("WAWebStickerPackUtils")
        .load();
    }
    async function C(e) {
      if (e == null || !g(e))
        return o("WAWebMediaBoundedUnzip").STICKER_PACK_ZIP_LIMITS;
      try {
        var t = await y(),
          n = t.getStickerPackSoundZipLimits;
        return n(
          e.stickers,
          e.trayIconFileName,
          o("WAWebMediaBoundedUnzip").STICKER_PACK_ZIP_LIMITS,
        );
      } catch (e) {
        return (b(e), o("WAWebMediaBoundedUnzip").STICKER_PACK_ZIP_LIMITS);
      }
    }
    function b(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[sound-sticker] dropping imported sound: audio-step-failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("sound-sticker-imported-sound-dropped", { sampling: 0.01 });
    }
    async function v(e, t, n) {
      var r = t.stickers,
        a = t.trayIconFileName,
        i = new Map(),
        l = async function () {
          var e = s[0],
            t = s[1];
          if (
            e === a ||
            o("WAWebStickerPackSoundEntries").isStickerPackSoundEntry(e, n)
          )
            return 1;
          if (t instanceof Uint8Array) {
            var l,
              u = t.buffer,
              c = await o("WAMediaCalculateFilehash").calculateFilehash(u),
              d =
                r == null
                  ? void 0
                  : r.find(function (t) {
                      return t.fileName === e;
                    }),
              m =
                (l = d == null ? void 0 : d.mimetype) != null
                  ? l
                  : "image/webp";
            o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
              c,
              new Blob([u], { type: m }),
            );
            var p = new (o("WAWebStickerModel").StickerModel)({
              mimetype: m,
              width: 250,
              height: 250,
              filehash: c,
              id: c,
              directPath: "",
              mediaKey: "",
              encFilehash: "",
              mediaKeyTimestamp: 0,
            });
            if (d != null) {
              var _, f;
              p.mediaData.set({
                isLottie: (_ = d.isLottie) != null ? _ : !1,
                isAnimated: (f = d.isAnimated) != null ? f : !1,
              });
            }
            i.set(e, p);
          }
        };
      for (var s of Object.entries(e)) await l();
      return i;
    }
    function S(e) {
      if (o("WAWebApiParse").isStickerPackURL(e)) {
        var t = new URL(e),
          n = t.pathname.split("/"),
          r = n[0],
          a = n[1],
          i = n[2];
        return i;
      }
    }
    async function R(e, t) {
      t === void 0 && (t = o("WAWebStickerPackConstants").STICKER_GRID_COUNT);
      var n = o("WAWebCanvasUtils").createCanvas(
          o("WAWebStickerPackConstants").THUMBNAIL_LENGTH,
          o("WAWebStickerPackConstants").THUMBNAIL_WIDTH,
        ),
        a = r("nullthrows")(n.getContext("2d")),
        i = e.slice(0, t);
      if (i.length < t) {
        var l = await L(i[0]);
        return (
          l != null &&
            a.drawImage(
              l,
              0,
              0,
              o("WAWebStickerPackConstants").THUMBNAIL_LENGTH,
              o("WAWebStickerPackConstants").THUMBNAIL_WIDTH,
            ),
          n
        );
      }
      var s = await Promise.all(
        i.map(async function (e, t) {
          var n = await L(e);
          return n != null ? { image: n, index: t } : null;
        }),
      );
      for (var u of s)
        if (u != null) {
          var c = u.image,
            d = u.index,
            m = d % 2,
            p = Math.floor(d / 2),
            _ =
              o("WAWebStickerPackConstants").PADDING +
              m *
                (o("WAWebStickerPackConstants").IMAGE_LENGTH +
                  o("WAWebStickerPackConstants").GRID_GAP),
            f =
              o("WAWebStickerPackConstants").PADDING +
              p *
                (o("WAWebStickerPackConstants").IMAGE_WIDTH +
                  o("WAWebStickerPackConstants").GRID_GAP);
          a.drawImage(
            c,
            _,
            f,
            o("WAWebStickerPackConstants").IMAGE_LENGTH,
            o("WAWebStickerPackConstants").IMAGE_WIDTH,
          );
        }
      return n;
    }
    async function L(e) {
      if (e == null) return null;
      var t = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(
        e.mediaData.filehash,
      );
      if (t == null) return null;
      var n = window.URL.createObjectURL(t);
      try {
        return await o("WAWebMediaLoad").loadImage(n);
      } finally {
        window.URL.revokeObjectURL(n);
      }
    }
    ((l.unzipStickerPackMedia = s),
      (l.decompressStickerPackMedia = u),
      (l.importStickerPackMedia = c),
      (l.extractStickerPackIdFromUrl = S),
      (l.generateStickerGridThumbnail = R));
  },
  98,
);
