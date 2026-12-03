__d(
  "WAWebGenerateStickerPackMessageProto",
  ["WABase64", "WAWebE2EProtoUtils", "WAWebSoundStickerGating", "WAWebWid"],
  function (t, n, r, o, a, i, l) {
    var e = ["audio"],
      s = ["audio"];
    function u(e) {
      var t,
        n,
        r = e.contextInfo,
        a = e.json,
        i = e.mediaMetadata,
        l = i === void 0 ? {} : i,
        s = e.msgContext,
        u =
          (t = r == null ? void 0 : r.forwardedNewsletterMessageInfo) != null
            ? t
            : c(a.stickerPackChannelOrigin),
        _ = s !== "quoted" && m(a.stickers) && d(a.to);
      return {
        stickerPackMessage: babelHelpers.extends(
          {
            stickerPackId: a.stickerPackId,
            name: a.filename,
            publisher: a.stickerPackPublisher,
            fileSha256: o("WAWebE2EProtoUtils").encodeBytes(l.filehash),
            fileEncSha256: o("WAWebE2EProtoUtils").encodeBytes(l.encFilehash),
            mediaKey: o("WAWebE2EProtoUtils").encodeBytes(l.mediaKey),
            directPath: a.directPath,
            caption: a.caption,
            packDescription: a.description,
            thumbnailSha256: o("WAWebE2EProtoUtils").encodeBytes(
              l.thumbnailSha256,
            ),
            thumbnailEncSha256: o("WAWebE2EProtoUtils").encodeBytes(
              l.thumbnailEncSha256,
            ),
            thumbnailDirectPath: a.thumbnailDirectPath,
            stickers: (n = a.stickers) == null ? void 0 : n.map(_ ? p : f),
            fileLength: a.size,
            trayIconFileName: a.trayIconFileName,
            stickerPackSize: a.stickerPackSize,
          },
          _ && u != null
            ? { contextInfo: { forwardedNewsletterMessageInfo: u } }
            : null,
        ),
      };
    }
    function c(e) {
      return e != null
        ? {
            newsletterJid: o("WAWebE2EProtoUtils").encodeJid(e.newsletterId),
            newsletterName: e.newsletterName,
            serverMessageId: e.serverMessageId,
          }
        : null;
    }
    function d(e) {
      return (
        !r("WAWebWid").isNewsletter(e) ||
        o("WAWebSoundStickerGating").isChannelStickerPackSoundEnabled()
      );
    }
    function m(e) {
      return (
        (e == null
          ? void 0
          : e.some(function (e) {
              var t = e.audio;
              return t != null;
            })) === !0
      );
    }
    function p(t) {
      var n = t.audio,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return n == null
        ? r
        : babelHelpers.extends({}, r, {
            audio: {
              fileName: n.fileName,
              fileSha256: _(n.fileSha256),
              mimetype: n.mimetype,
              waveform: _(n.waveform),
            },
          });
    }
    function _(e) {
      return e != null ? o("WABase64").decodeB64(e) : void 0;
    }
    function f(e) {
      var t = e.audio,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s);
      return n;
    }
    l.default = u;
  },
  98,
);
