__d(
  "WAWebParseStickerPackMessageProto",
  [
    "WALogger",
    "WALongInt",
    "WATimeUtils",
    "WAWebE2EProtoParserApi",
    "WAWebHandleMsgError",
    "WAWebMediaMessageGetValidatedProperties",
    "WAWebMsgType",
    "WAWebParseForwardedNewsletterMessageInfo",
    "WAWebStickerPackLimits",
    "WAWebWamEnumE2eFailureReason",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3,
      u = o("WAWebStickerPackLimits").MAX_STICKERS_PER_PACK * s;
    function c(e) {
      var t,
        n,
        a,
        i = e.baseMessage,
        l = e.messageProtobuf,
        s = e.msgContext,
        c = l.stickerPackMessage;
      if (c == null) return null;
      if (r("justknobx")._("7544")) {
        var p,
          _ = (p = c.stickers) != null ? p : [],
          f = _.reduce(function (e, t) {
            var n, r;
            return (
              e +
              ((n = (r = t.emojis) == null ? void 0 : r.length) != null ? n : 0)
            );
          }, 0);
        if (
          _.length > o("WAWebStickerPackLimits").MAX_STICKERS_PER_PACK ||
          f > u
        )
          throw new (o("WAWebHandleMsgError").MessageValidationError)(
            "sticker_pack_over_limit",
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_PROTOCOL_BUFFER,
          );
      }
      var g = c.caption,
        h = o(
          "WAWebMediaMessageGetValidatedProperties",
        ).getValidatedMediaMessageProperties(
          c,
          i,
          s,
          o("WAWebMsgType").MSG_TYPE.STICKER_PACK,
        ),
        y = h.fileEncSha256,
        C = h.fileSha256,
        b = h.mediaKey,
        v = h.url,
        S = [];
      (t = c.stickers) == null ||
        t.forEach(function (e) {
          var t = m(e.audio);
          S.push(
            babelHelpers.extends(
              {
                fileName: e.fileName,
                emojis: e.emojis,
                isLottie: e.isLottie,
                mimetype: e.mimetype,
                isAnimated: e.isAnimated,
                accessibilityLabel: e.accessibilityLabel,
              },
              t != null ? { audio: t } : null,
            ),
          );
        });
      var R = babelHelpers.extends({}, i, d(S, c.contextInfo), {
        type: o("WAWebMsgType").MSG_TYPE.STICKER_PACK,
        kind: o("WAWebMsgType").MsgKind.StickerPack,
        caption: g,
        deprecatedMms3Url: o("WAWebE2EProtoParserApi").decodeUrl(v),
        description: c.packDescription,
        isCaptionByUser: g != null,
        filename: c.name,
        filehash: o("WAWebE2EProtoParserApi").decodeBytes(C),
        encFilehash: o("WAWebE2EProtoParserApi").decodeBytes(y),
        mediaKey: o("WAWebE2EProtoParserApi").decodeBytes(b),
        directPath: c.directPath,
        stickerPackId: c.stickerPackId,
        thumbnailDirectPath: c.thumbnailDirectPath,
        thumbnailSha256: o("WAWebE2EProtoParserApi").decodeBytes(
          c.thumbnailSha256,
        ),
        thumbnailEncSha256: o("WAWebE2EProtoParserApi").decodeBytes(
          c.thumbnailEncSha256,
        ),
        mediaKeyTimestamp:
          c.mediaKeyTimestamp != null
            ? o("WALongInt").numberOrThrowIfTooLarge(c.mediaKeyTimestamp)
            : o("WATimeUtils").unixTime(),
        stickers: S,
        stickerPackPublisher: c.publisher,
        stickerPackSize: o("WALongInt").numberOrThrowIfTooLarge(
          (n = c.stickerPackSize) != null ? n : 0,
        ),
        trayIconFileName: c.trayIconFileName,
        size: o("WALongInt").numberOrThrowIfTooLarge(
          (a = c.fileLength) != null ? a : 0,
        ),
      });
      return { msgData: R, contextInfo: null };
    }
    function d(t, n) {
      var a = n == null ? void 0 : n.forwardedNewsletterMessageInfo;
      if (
        a == null ||
        !t.some(function (e) {
          var t = e.audio;
          return t != null;
        })
      )
        return null;
      try {
        return {
          stickerPackChannelOrigin: o(
            "WAWebParseForwardedNewsletterMessageInfo",
          ).parseForwardedNewsletterMessageInfo(a),
        };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "parseStickerPackMessageProto: unreadable Channel marker on a sound pack",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("sticker-pack-channel-marker-unreadable", {
              sampling: 0.01,
            }),
          { stickerPackChannelOrigin: {} }
        );
      }
    }
    function m(e) {
      if (e != null) {
        var t = e.fileName,
          n = e.fileSha256,
          r = e.mimetype,
          a = e.waveform,
          i = {};
        return (
          t != null && (i.fileName = t),
          n != null &&
            (i.fileSha256 = o("WAWebE2EProtoParserApi").decodeBytes(n)),
          r != null && (i.mimetype = r),
          a != null &&
            (i.waveform = o("WAWebE2EProtoParserApi").decodeBytes(a)),
          i
        );
      }
    }
    l.default = c;
  },
  98,
);
