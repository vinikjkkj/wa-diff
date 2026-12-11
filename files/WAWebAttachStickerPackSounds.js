__d(
  "WAWebAttachStickerPackSounds",
  [
    "WABase64",
    "WALogger",
    "WAWebImportedStickerSound",
    "WAWebPreviewImportedStickerSound",
    "WAWebStickerPackSounds",
    "WAWebStickerSoundClipCheck",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 4,
      u = 64,
      c = 100;
    async function d(e, t, n, r) {
      var a = o("WAWebStickerPackSounds").getListedStickerPackSounds(
          n.stickers,
          n.trayIconFileName,
        ),
        i = new Map();
      for (var l of a)
        if (
          e[l.soundFileName] != null &&
          t.has(l.stickerFileName) &&
          p(e[l.stickerFileName], l)
        ) {
          var s,
            u = (s = i.get(l.soundFileName)) != null ? s : [];
          (u.push(l), i.set(l.soundFileName, u));
        }
      var c = Array.from(i.values()),
        d = await f(c, function (t) {
          var n = t[0];
          return o("WAWebStickerSoundClipCheck").checkStickerSoundClip({
            bytes: e[n.soundFileName],
            filehash: n.filehash,
            mimetype: n.mimetype,
          });
        });
      (c.forEach(function (e, n) {
        var a = d[n];
        if (a != null)
          for (var i of e) {
            var l = i.stickerFileName,
              s = i.waveform,
              u = t.get(l);
            u != null &&
              o("WAWebImportedStickerSound").attachImportedStickerSound(
                u,
                a,
                r,
                m(s),
              );
          }
      }),
        d.some(function (e) {
          return e != null;
        }) &&
          (await o(
            "WAWebPreviewImportedStickerSound",
          ).prepareImportedStickerSoundPreview()));
    }
    function m(e) {
      if (e != null) {
        var t;
        try {
          t = new Uint8Array(o("WABase64").decodeB64(e));
        } catch (e) {
          return;
        }
        return t.length > 0 &&
          t.length <= u &&
          t.every(function (e) {
            return e <= c;
          })
          ? e
          : void 0;
      }
    }
    function p(e, t) {
      var n = t.filehash,
        r =
          e != null
            ? o("WAWebStickerSoundClipCheck").getStickerSoundSha256(e)
            : null;
      return r != null && _(r, n);
    }
    function _(e, t) {
      try {
        var n;
        return (
          (n = o("WABase64")).encodeB64(n.decodeB64(e)) ===
          n.encodeB64(n.decodeB64(t))
        );
      } catch (e) {
        return !1;
      }
    }
    function f(e, t) {
      return e.length === 0
        ? Promise.resolve([])
        : Promise.all(
            e.slice(0, s).map(function (e) {
              return g(e, t);
            }),
          ).then(async function (n) {
            return [].concat(n, await f(e.slice(s), t));
          });
    }
    async function g(t, n) {
      try {
        return await n(t);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sound-sticker] dropping imported sound: check-failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("sound-sticker-imported-sound-dropped", {
              sampling: 0.01,
            }),
          null
        );
      }
    }
    l.attachStickerPackSounds = d;
  },
  98,
);
