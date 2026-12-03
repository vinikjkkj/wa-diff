__d(
  "WAWebStickerPackSounds",
  [
    "JSResourceForInteraction",
    "WAWebSoundStickerUtils",
    "WAWebStickerPackLimits",
  ],
  function (t, n, r, o, a, i, l) {
    var e = /^[A-Za-z0-9+=_-]{1,128}\.(opus|m4a)$/,
      s = new Set(["audio/ogg; codecs=opus"]),
      u = new Set(["audio/mp4", "audio/m4a", "audio/x-m4a"]);
    function c(e, t) {
      var n = h(e, t),
        r = [];
      for (var o of e != null ? e : []) {
        var a = y(o);
        a != null && r.push(a);
      }
      var i = _(r, function (e) {
        return C(e) && !n.has(e.soundFileName.toLowerCase());
      });
      return r.filter(function (e) {
        var t = e.soundFileName;
        return i.has(t);
      });
    }
    function d(e, t) {
      return Array.from(
        new Set(
          c(e, t).map(function (e) {
            var t = e.soundFileName;
            return t;
          }),
        ),
      );
    }
    function m(e, t, n) {
      var r = d(e, t);
      return r.length === 0
        ? n
        : babelHelpers.extends({}, n, {
            maxInputBytes:
              n.maxInputBytes +
              r.length * o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES,
            maxEntryBytesByName: new Map(
              r.map(function (e) {
                return [e, o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES];
              }),
            ),
          });
    }
    async function p(e, t, n, o) {
      if (c(n.stickers, n.trayIconFileName).length !== 0) {
        var a = await r("JSResourceForInteraction")(
            "WAWebAttachStickerPackSounds",
          )
            .__setRef("WAWebStickerPackSounds")
            .load(),
          i = a.attachStickerPackSounds;
        await i(e, t, n, o);
      }
    }
    function _(e, t) {
      var n = new Map(),
        r = new Set();
      for (var a of e) {
        var i = n.get(a.soundFileName);
        i == null
          ? n.set(a.soundFileName, a)
          : g(i, a) || r.add(a.soundFileName);
      }
      for (var l of f(n.keys())) r.add(l);
      var s = Array.from(n.values())
        .filter(function (e) {
          return !r.has(e.soundFileName) && t(e);
        })
        .map(function (e) {
          var t = e.soundFileName;
          return t;
        });
      return new Set(
        s.slice(0, o("WAWebStickerPackLimits").MAX_STICKERS_PER_PACK),
      );
    }
    function f(e) {
      var t = new Map();
      for (var n of e) {
        var r,
          o = n.toLowerCase();
        t.set(o, [].concat((r = t.get(o)) != null ? r : [], [n]));
      }
      return Array.from(t.values())
        .filter(function (e) {
          return e.length > 1;
        })
        .flat();
    }
    function g(e, t) {
      return e.filehash === t.filehash && e.mimetype === t.mimetype;
    }
    function h(e, t) {
      var n = new Set();
      for (var r of e != null ? e : []) {
        var o = r.fileName;
        o != null && n.add(o.toLowerCase());
      }
      return (t != null && n.add(t.toLowerCase()), n);
    }
    function y(e) {
      var t = e.audio,
        n = e.fileName;
      return n == null ||
        (t == null ? void 0 : t.fileName) == null ||
        t.fileSha256 == null ||
        t.mimetype == null
        ? null
        : {
            stickerFileName: n,
            soundFileName: t.fileName,
            filehash: t.fileSha256,
            mimetype: t.mimetype,
            waveform: t.waveform,
          };
    }
    function C(t) {
      var n,
        r = t.mimetype,
        o = t.soundFileName,
        a = (n = e.exec(o)) == null ? void 0 : n[1],
        i = a === "opus" ? s : a === "m4a" ? u : null;
      return (i == null ? void 0 : i.has(r.toLowerCase())) === !0;
    }
    ((l.getListedStickerPackSounds = c),
      (l.getReadableStickerPackSoundFileNames = d),
      (l.getStickerPackSoundZipLimits = m),
      (l.attachListedStickerPackSounds = p));
  },
  98,
);
