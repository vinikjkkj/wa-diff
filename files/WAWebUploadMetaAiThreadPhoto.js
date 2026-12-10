__d(
  "WAWebUploadMetaAiThreadPhoto",
  [
    "WAMediaCalculateFilehash",
    "WAWebFileUtils",
    "WAWebImageUtils",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaObject",
    "WAWebMediaOpaqueData",
    "WAWebMmsMediaTypes",
    "WAWebWamEnumUploadOriginType",
    "err",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 640;
    async function s(t) {
      var n = await o("WAWebImageUtils").rotateAndResize(
          t,
          e,
          o("WAWebImageUtils").BLOB + o("WAWebImageUtils").CANVAS,
          { fitToSquare: !0 },
        ),
        a = r("nullthrows")(n.images.blob),
        i = await o("WAMediaCalculateFilehash").calculateFilehash(
          await o("WAWebFileUtils").blobToArrayBuffer(a),
        ),
        l = new (o("WAWebMediaObject").MediaObject)(),
        s = await r("WAWebMediaOpaqueData").createFromData(a, "image/jpeg");
      ((l.filehash = i), (l.mediaBlob = s));
      try {
        var u = await o("WAWebMediaMmsV4Upload").uploadMedia({
          mimetype: "image/jpeg",
          mediaObject: l,
          mediaType: o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE,
          canEnableFastForward: !1,
          forwardedFromWeb: !1,
          uploadOrigin: o("WAWebWamEnumUploadOriginType").UPLOAD_ORIGIN_TYPE
            .UNKNOWN,
          fileOrigin: null,
          isViewOnce: !1,
        });
        if (u.kind !== "success")
          throw r("err")("Meta AI thread photo upload failed: " + u.kind);
        var c = u.mediaEntry,
          d = r("nullthrows")(c.directPath),
          m = r("nullthrows")(c.mediaKey),
          p = r("nullthrows")(c.encFilehash),
          _ = r("nullthrows")(c.mediaKeyTimestamp);
        return {
          jpeg: a,
          descriptor: {
            direct_path: d,
            file_sha256: i,
            file_enc_sha256: p,
            media_key: m,
            media_key_timestamp: _,
          },
        };
      } finally {
        s.autorelease();
      }
    }
    l.uploadMetaAiThreadPhoto = s;
  },
  98,
);
