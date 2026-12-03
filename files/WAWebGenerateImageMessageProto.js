__d(
  "WAWebGenerateImageMessageProto",
  [
    "WATypeUtils",
    "WAWebE2EProtoUtils",
    "WAWebMediaGatingUtils",
    "WAWebMsgType",
    "WAWebWid",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.contextInfo,
        n = e.json,
        a = e.mediaMetadata,
        i = e.msgContext;
      if (a == null)
        throw r("err")(
          "generateImageMessageProto: generating image protobuf without mediaMetadata",
        );
      var l = n.mimetype || a.mimetype,
        u = {};
      (r("WAWebWid").isStatus(n.to) &&
        (u = {
          thumbnailDirectPath: a.thumbnailDirectPath,
          thumbnailSha256: o("WAWebE2EProtoUtils").encodeBytes(
            a.thumbnailSha256,
          ),
          thumbnailEncSha256: o("WAWebE2EProtoUtils").encodeBytes(
            a.thumbnailEncSha256,
          ),
        }),
        o("WAWebMediaGatingUtils").isThumbnailGenerationForMsgOnServerEnabled(
          n,
        ) &&
          (u = {
            thumbnailDirectPath: a.thumbnailDirectPath,
            thumbnailSha256: o("WAWebE2EProtoUtils").encodeBytes(
              a.thumbnailSha256,
            ),
          }));
      var c = babelHelpers.extends(
        {
          url: a.url,
          mimetype: l,
          caption: n.caption,
          directPath: a.directPath,
          fileSha256: o("WAWebE2EProtoUtils").encodeBytes(a.filehash),
          fileEncSha256: o("WAWebE2EProtoUtils").encodeBytes(a.encFilehash),
          height: a.height,
          width: a.width,
          fileLength: o("WATypeUtils").isNumber(n.size) ? n.size : void 0,
          mediaKey: o("WAWebE2EProtoUtils").encodeBytes(a.mediaKey),
          mediaKeyTimestamp: o("WATypeUtils").isNumber(a.mediaKeyTimestamp)
            ? a.mediaKeyTimestamp
            : void 0,
          jpegThumbnail: n.isViewOnce
            ? void 0
            : o("WAWebE2EProtoUtils").encodeBytes(n.body),
          contextInfo: t,
          viewOnce: n.isViewOnce,
          annotations: n.interactiveAnnotations,
        },
        u,
        s(n.qrUrl, i),
      );
      return (
        o("WAWebE2EProtoUtils").validateOutgoingRequiredMediaProperties(
          n.type,
          c,
          r("WAWebWid").isNewsletter(n.to),
        ),
        n.type === o("WAWebMsgType").MSG_TYPE.INSTANT_IMAGE
          ? { instantImageMessage: c }
          : { imageMessage: c }
      );
    }
    function s(e, t) {
      return t !== "quoted" && e != null && e !== "" ? { qrUrl: e } : {};
    }
    l.default = e;
  },
  98,
);
