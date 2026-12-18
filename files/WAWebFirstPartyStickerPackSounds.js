__d(
  "WAWebFirstPartyStickerPackSounds",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebImportedStickerSound",
    "WAWebSoundStickerGating",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 4,
      u = 3e4;
    async function c(e) {
      var t = new Map();
      if (
        e.every(function (e) {
          var t = e.sound;
          return t == null;
        })
      )
        return {
          stickers: e.map(function (e) {
            var t = e.sticker;
            return t;
          }),
          soundsByStickerId: t,
          hasMissedSounds: !1,
        };
      var n = o(
          "WAWebSoundStickerGating",
        ).isFirstPartyStickerSoundPacksEnabled()
          ? await m(e)
          : { clips: new Map(), hasMissedSounds: !1 },
        r = n.clips,
        a = n.hasMissedSounds,
        i = [];
      for (var l of e) {
        var s = l.sound,
          u = l.sticker;
        if (s == null) {
          i.push(u);
          continue;
        }
        var c = s.kind === "downloadable" ? r.get(s.filehash) : null;
        c != null &&
          (i.push(u), t.set(u.id, { clip: c, waveform: s.waveform }));
      }
      return { stickers: i, soundsByStickerId: t, hasMissedSounds: a };
    }
    function d(e, t) {
      e.forEach(function (e, n) {
        var r = e.clip,
          a = e.waveform,
          i = t(n);
        i != null &&
          (o("WAWebImportedStickerSound").noteListedStickerSound(
            i,
            o("WAWebBoolFunc").returnTrue,
          ),
          o("WAWebImportedStickerSound").attachImportedStickerSound(
            i,
            r,
            o("WAWebBoolFunc").returnTrue,
            a,
          ));
      });
    }
    async function m(e) {
      var t = p(e),
        n = { clips: new Map(), hasMissedSounds: !1 };
      if (t.length === 0) return n;
      var r = new AbortController(),
        o,
        a = new Promise(function (e) {
          o = self.setTimeout(function () {
            (r.abort(), e(null));
          }, u);
        }),
        i = function (t) {
          return ((n.hasMissedSounds = !0), t !== void 0 && g(t), null);
        };
      try {
        var l = await Promise.race([_(), a]);
        if (l == null) return (i(), n);
        var s = await f(t, function (e) {
          return r.signal.aborted
            ? Promise.resolve(i())
            : Promise.race([
                l(e, r.signal).catch(i),
                a.then(function () {
                  return i();
                }),
              ]);
        });
        t.forEach(function (e, t) {
          return n.clips.set(e.filehash, s[t]);
        });
      } finally {
        self.clearTimeout(o);
      }
      return n;
    }
    function p(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.sound;
        (r == null ? void 0 : r.kind) === "downloadable" &&
          t.set(r.filehash, r);
      }
      return Array.from(t.values());
    }
    async function _() {
      try {
        var e = await r("JSResourceForInteraction")(
            "WAWebFirstPartyStickerSoundDownload",
          )
            .__setRef("WAWebFirstPartyStickerPackSounds")
            .load(),
          t = e.downloadFirstPartyStickerSound;
        return t;
      } catch (e) {
        return (g(e), null);
      }
    }
    function f(e, t) {
      var n = [],
        r = 0,
        o = function () {
          if (r >= e.length) return Promise.resolve();
          var a = r++;
          return t(e[a]).then(function (e) {
            return ((n[a] = e), o());
          });
        };
      return Promise.all(Array.from({ length: Math.min(s, e.length) }, o)).then(
        function () {
          return n;
        },
      );
    }
    function g(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[sound-sticker] missed first-party sound: fetch-failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("sound-sticker-first-party-sound-missed", { sampling: 0.01 });
    }
    ((l.getFirstPartyStickerPackContents = c),
      (l.attachFirstPartyStickerPackSounds = d));
  },
  98,
);
