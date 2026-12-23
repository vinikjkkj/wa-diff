__d(
  "WAWebSoundStickerAudioPlayer",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebDownloadManager",
    "WAWebMediaAutoDownloadQueue",
    "WAWebMediaGatingUtils",
    "WAWebMediaGetDownloadOriginForMsg",
    "WAWebMediaLoad",
    "WAWebMmsMediaTypes",
    "WAWebMsgModelPropUtils",
    "WAWebNewsletterMetadataCollection",
    "WAWebNewsletterMetadataGetters",
    "WAWebPttAudioChannels",
    "WAWebSoundStickerAudioValidation",
    "WAWebSoundStickerGating",
    "WAWebSoundStickerLimits",
    "WAWebSoundStickerUtils",
    "WAWebStartMediaDownloadQpl",
    "WAWebStickerSoundDuration",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumDownloadOriginType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 20,
      d = 300 * 1e3,
      m = 500,
      p = new Set(),
      _ = new Map(),
      f = new Map(),
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = null,
      b = 0,
      v = null;
    function S() {
      return C;
    }
    function R(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function L(t, n) {
      var a = n.onStart,
        i = n.onUnavailable,
        l = t.id.toString();
      if (C === l) {
        P();
        return;
      }
      P();
      var s = t.stickerAudio,
        u = s == null ? void 0 : s.filehash;
      if (
        s == null ||
        u == null ||
        !o("WAWebSoundStickerUtils").isSoundStickerPlayable(t) ||
        !o("WAWebSoundStickerGating").isSoundStickerPlaybackEnabled()
      ) {
        i();
        return;
      }
      var c = ++b,
        d = new Audio();
      M(l);
      var m = function () {
          c === b && (P(), i());
        },
        p = f.get(u);
      if (p != null) {
        w({ attempt: c, audio: d, url: p, onStart: a, fail: m });
        return;
      }
      (d.load(),
        F(s, babelHelpers.extends({}, A(t), { isPreload: !1 })).then(
          function (e) {
            c === b && w({ attempt: c, audio: d, url: e, onStart: a, fail: m });
          },
          function (t) {
            (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[sound-sticker] clip unavailable: ",
                    "",
                  ])),
                r("getErrorSafe")(t).message,
              )
              .sendLogs("sound-sticker-clip-unavailable", { sampling: 0.01 }),
              m());
          },
        ));
    }
    function E(e, t, n) {
      var a = n.onStart,
        i = n.onUnavailable;
      if (C === e) {
        P();
        return;
      }
      if (
        (P(), !o("WAWebSoundStickerGating").isSoundStickerPlaybackEnabled())
      ) {
        i();
        return;
      }
      var l = ++b,
        u = new Audio();
      M(e);
      var c = function () {
        l === b && (P(), i());
      };
      (u.load(),
        o("WAWebMediaLoad")
          .transcode(
            t.blob,
            t.mimetype,
            o("WAWebSoundStickerLimits").getSoundStickerFallbackDecodeOptions(),
          )
          .then(
            function (e) {
              var t = URL.createObjectURL(e);
              if (l !== b) {
                URL.revokeObjectURL(t);
                return;
              }
              w({
                attempt: l,
                audio: u,
                url: t,
                onStart: a,
                fail: c,
                revokeUrlOnRelease: !0,
              });
            },
            function (e) {
              (o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[sound-sticker] imported clip unavailable: ",
                      "",
                    ])),
                  r("getErrorSafe")(e).message,
                )
                .sendLogs("sound-sticker-imported-clip-unavailable", {
                  sampling: 0.01,
                }),
                c());
            },
          ));
    }
    function k(e) {
      var t = e.stickerAudio,
        n = t == null ? void 0 : t.filehash;
      t == null ||
        n == null ||
        W(n) ||
        !o("WAWebSoundStickerGating").isSoundStickerPlaybackEnabled() ||
        !o("WAWebSoundStickerUtils").isSoundStickerPlayable(e) ||
        o("WAWebMediaGatingUtils").isMediaAutoDownloadDisabled() ||
        !o("WAWebUserPrefsGeneral").getAutoDownloadAudio() ||
        t.size <= 0 ||
        t.size >=
          o("WAWebMediaAutoDownloadQueue").AUDIO_AUTO_DOWNLOAD_SIZE_LIMIT ||
        !o("WAWebMsgModelPropUtils").isTrustedForAutoDownload(e) ||
        !x(e) ||
        F(t, babelHelpers.extends({}, A(e), { isPreload: !0 })).catch(
          function (e) {
            (o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[sound-sticker] prefetch failed: ",
                    "",
                  ])),
                r("getErrorSafe")(e).message,
              )
              .sendLogs("sound-sticker-prefetch-failed", { sampling: 0.01 }),
              h.set(n, o("WATimeUtils").unixTimeMs()));
          },
        );
    }
    async function I(e) {
      var t = e.stickerAudio,
        n = t == null ? void 0 : t.filehash;
      if (t == null || n == null) throw r("err")("missing sticker audio");
      return (
        await F(t, babelHelpers.extends({}, A(e), { isPreload: !1 })),
        D(n)
      );
    }
    async function T(e) {
      var t = e.filehash;
      if (t == null) throw r("err")("missing sticker audio filehash");
      return (
        await F(e, {
          type: o("WAWebSoundStickerUtils").isChannelStickerAudio(e)
            ? o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_AUDIO
            : o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO,
          downloadOrigin: o("WAWebWamEnumDownloadOriginType")
            .DOWNLOAD_ORIGIN_TYPE.STICKER_PICKER,
          isPreload: !1,
        }),
        D(t)
      );
    }
    function D(e) {
      var t = g.get(e);
      if (t == null) throw r("err")("missing checked sticker audio");
      var n = o("WAWebStickerSoundDuration").readStickerSoundDurationMs(
        new Uint8Array(t.audio),
        t.mimetype,
      );
      if (n == null || n <= 0) throw r("err")("invalid clip duration");
      return {
        blob: new Blob([t.audio], { type: t.mimetype }),
        filehash: e,
        mimetype: t.mimetype,
        durationMs: n,
      };
    }
    function x(e) {
      if (!e.id.remote.isNewsletter()) return !0;
      var t = r("WAWebNewsletterMetadataCollection").get(e.id.remote);
      return (
        t != null &&
        o("WAWebNewsletterMetadataGetters").getIsSubscribedOrOwned(t)
      );
    }
    function $(e) {
      var t;
      return (
        y.set(e, ((t = y.get(e)) != null ? t : 0) + 1),
        function () {
          var t,
            n = ((t = y.get(e)) != null ? t : 1) - 1;
          if (n > 0) {
            y.set(e, n);
            return;
          }
          (y.delete(e), C === e && P());
        }
      );
    }
    function P() {
      b++;
      var e = v;
      ((v = null), e == null || e.release(), M(null));
    }
    function N(e) {
      C === e && P();
    }
    function M(e) {
      C !== e &&
        ((C = e),
        p.forEach(function (e) {
          return e();
        }));
    }
    function w(e) {
      var t = e.attempt,
        n = e.audio,
        r = e.fail,
        a = e.onStart,
        i = e.revokeUrlOnRelease,
        l = i === void 0 ? !1 : i,
        s = e.url,
        u = o("WAWebPttAudioChannels").MainAudioChannel.registerMedia(n),
        c = null,
        d = function () {
          var e;
          ((e = v) == null ? void 0 : e.attempt) === t && P();
        },
        p = function () {
          c == null &&
            (c = self.setTimeout(
              d,
              o("WAWebSoundStickerUtils").getMaxStickerSoundDurationMs() + m,
            ));
        };
      (n.addEventListener("playing", p),
        n.addEventListener("ended", d),
        n.addEventListener("pause", d),
        n.addEventListener("error", r),
        (v = {
          attempt: t,
          audio: n,
          release: function () {
            (c != null && self.clearTimeout(c),
              n.removeEventListener("playing", p),
              n.removeEventListener("ended", d),
              n.removeEventListener("pause", d),
              n.removeEventListener("error", r),
              n.pause(),
              u(),
              l && URL.revokeObjectURL(s));
          },
        }),
        (n.src = s),
        a(),
        n.play().catch(r));
    }
    function A(e) {
      return {
        type: e.id.remote.isNewsletter()
          ? o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_AUDIO
          : o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO,
        downloadOrigin: r("WAWebMediaGetDownloadOriginForMsg")(e),
      };
    }
    function F(e, t) {
      var n = t.downloadOrigin,
        o = t.isPreload,
        a = t.type,
        i = e.filehash;
      if (i == null) return Promise.reject(r("err")("missing filehash"));
      var l = _.get(i);
      if (l != null)
        return l.isPreload && !o
          ? l.promise.catch(function () {
              return F(e, { downloadOrigin: n, type: a, isPreload: !1 });
            })
          : l.promise;
      var s = O(e, i, o, a, n).then(function (e) {
        return (h.delete(i), f.set(i, e), q(), e);
      });
      return (
        s.catch(function () {
          var e;
          ((e = _.get(i)) == null ? void 0 : e.promise) === s && _.delete(i);
        }),
        _.set(i, { isPreload: o, promise: s }),
        s
      );
    }
    async function O(e, t, n, a, i) {
      if (e.size > o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES)
        throw r("err")("clip too large");
      var l = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "DownloadSoundStickerAudio",
        }),
        s;
      try {
        s = await o(
          "WAWebDownloadManager",
        ).downloadManager.downloadAndMaybeDecrypt({
          directPath: e.directPath,
          encFilehash: e.encFilehash,
          filehash: t,
          mediaKey: e.mediaKey,
          mediaKeyTimestamp: e.mediaKeyTimestamp,
          mimetype: e.mimetype,
          isMimetypeAllowed: o("WAWebSoundStickerUtils")
            .isSoundStickerAudioMimetype,
          maxBytes: o(
            "WAWebSoundStickerLimits",
          ).getStickerAudioDownloadMaxBytes(e.size),
          signal: new AbortController().signal,
          type: a,
          userDownloadAttemptCount: 0,
          isAutomatic: n,
          isPreload: n,
          downloadQpl: l,
          downloadOrigin: i,
        });
      } catch (e) {
        throw (
          l.endFailWithError("download_failed", r("getErrorSafe")(e).message),
          e
        );
      }
      if (s.byteLength > o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES)
        throw (
          l.endFail("invalid_sticker_audio", {
            string: { earlyExitReason: "invalid_sticker_audio" },
          }),
          r("err")("invalid clip")
        );
      var u;
      try {
        u = await o("WAWebSoundStickerAudioValidation").checkSoundStickerAudio({
          input: s.slice(0),
          mimetype: e.mimetype,
          downloadQpl: l,
        });
      } catch (e) {
        throw (
          l.endFailWithError(
            "invalid_sticker_audio",
            r("getErrorSafe")(e).message,
          ),
          e
        );
      }
      var c;
      try {
        c = await B(u);
      } catch (e) {
        throw (
          l.endFailWithError("transcode_failed", r("getErrorSafe")(e).message),
          e
        );
      }
      return (g.set(t, u), l.endSuccess(), URL.createObjectURL(c));
    }
    function B(e) {
      var t = e.audio,
        n = e.mimetype;
      return o("WAWebMediaLoad").transcode(
        new Blob([t], { type: n }),
        n,
        o("WAWebSoundStickerLimits").getSoundStickerFallbackDecodeOptions(),
      );
    }
    function W(e) {
      var t = h.get(e);
      return t != null && o("WATimeUtils").unixTimeMs() - t < d;
    }
    function q() {
      for (var e of f) {
        var t = e[0],
          n = e[1];
        if (f.size <= c) return;
        (_.delete(t), f.delete(t), g.delete(t), U(n));
      }
    }
    function U(e) {
      var t = v;
      if (t == null || t.audio.src !== e) {
        URL.revokeObjectURL(e);
        return;
      }
      var n = function () {
        (t.audio.removeEventListener("ended", n),
          t.audio.removeEventListener("pause", n),
          URL.revokeObjectURL(e));
      };
      (t.audio.addEventListener("ended", n),
        t.audio.addEventListener("pause", n));
    }
    ((l.getPlayingSoundStickerKey = S),
      (l.subscribeToSoundStickerPlayback = R),
      (l.toggleSoundSticker = L),
      (l.toggleSoundStickerClip = E),
      (l.prefetchSoundSticker = k),
      (l.getSoundStickerClipForUpload = I),
      (l.getSavedSoundStickerClipForUpload = T),
      (l.retainSoundStickerView = $),
      (l.stopSoundSticker = P),
      (l.stopSoundStickerIfPlaying = N));
  },
  98,
);
