__d(
  "WAWebRichResponseForwardMediaReupload",
  [
    "WAPromiseEach",
    "WAWebMediaGetUploadOriginForChat",
    "WAWebRichResponseForwardMediaResolver",
    "WAWebUnifiedResponseUtils",
    "WAWebUploadRichResponseForwardMedia",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.cache,
        n = e.chat,
        r = e.media;
      try {
        var a = await o(
          "WAWebRichResponseForwardMediaResolver",
        ).resolveRichResponseForwardMediaBytes(t, r);
        return await s(a, n);
      } catch (e) {
        throw o(
          "WAWebRichResponseForwardMediaResolver",
        ).reportRichResponseForwardMediaFailure(e);
      }
    }
    async function s(e, t) {
      var n = await Promise.all(
        e.map(async function (e) {
          var t = e.bytes,
            n = e.item;
          return {
            bytes: t,
            id: await o("WAWebUnifiedResponseUtils").computeRichResponseMediaId(
              n.url,
            ),
            mediaType: n.mediaType,
          };
        }),
      );
      return o("WAPromiseEach").promiseEach(n, async function (e) {
        var n = e.bytes,
          a = e.id,
          i = e.mediaType;
        return {
          id: a,
          previewMedia: await o(
            "WAWebUploadRichResponseForwardMedia",
          ).uploadRichResponseForwardMedia(
            babelHelpers.extends({}, n, {
              entryPoint: "RichResponseForward",
              mediaType: i,
              uploadOrigin: r("WAWebMediaGetUploadOriginForChat")(t),
            }),
          ),
        };
      });
    }
    l.reuploadRichResponseForwardMedia = e;
  },
  98,
);
