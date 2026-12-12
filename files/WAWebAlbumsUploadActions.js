__d(
  "WAWebAlbumsUploadActions",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebAck",
    "WAWebFrontendMsgGetters",
    "WAWebMediaDataGetters",
    "WAWebMediaTransferStages",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum").Mirrored(["Uploading", "Failed", "Done"]);
    function u(e) {
      var t = g(e);
      return t.some(p)
        ? s.Uploading
        : t.some(function (e) {
              return o("WAWebMediaTransferStages").isUploadFailedStage(m(e));
            })
          ? s.Failed
          : s.Done;
    }
    function c(e) {
      g(e)
        .filter(p)
        .forEach(function (e) {
          m(e) === o("WAWebMediaTypes").MediaDataStage.PREPARING
            ? f(e)
            : e.cancelUpload();
        });
    }
    function d(t) {
      g(t)
        .filter(function (e) {
          return o("WAWebMediaTransferStages").isUploadFailedStage(m(e));
        })
        .forEach(function (t) {
          t.resumeUpload().catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[albums] failed to resume an album item upload",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("album-item-resume-upload-failed");
          });
        });
    }
    function m(e) {
      return o("WAWebMediaDataGetters").getMediaStage(
        o("WAWebFrontendMsgGetters").getMediaData(e),
      );
    }
    function p(e) {
      var t = m(e);
      return t === o("WAWebMediaTypes").MediaDataStage.PREPARING
        ? o("WAWebMsgGetters").getAck(e) !== o("WAWebAck").ACK.FAILED
        : o("WAWebMediaTransferStages").isUploadingStage(t);
    }
    var _ = new WeakSet();
    function f(e) {
      if (!_.has(e)) {
        _.add(e);
        var t = e.mediaData,
          n = function () {
            (o("WAWebMediaDataGetters").getMediaStage(t) ===
              o("WAWebMediaTypes").MediaDataStage.PREPARING &&
              o("WAWebMsgGetters").getAck(e) !== o("WAWebAck").ACK.FAILED) ||
              (e.off("change:ack", n),
              e.off("change:mediaData", r),
              t.off("change:mediaStage", n),
              _.delete(e),
              p(e) && e.cancelUpload());
          },
          r = function () {
            (t.off("change:mediaStage", n),
              (t = e.mediaData),
              t.on("change:mediaStage", n),
              n());
          };
        (e.on("change:ack", n),
          e.on("change:mediaData", r),
          t.on("change:mediaStage", n));
      }
    }
    function g(e) {
      return r("compactMap")(e, function (e) {
        return e.fromMe ? o("WAWebMsgCollection").MsgCollection.get(e) : null;
      });
    }
    ((l.AlbumUploadState = s),
      (l.getAlbumUploadState = u),
      (l.cancelAlbumUploads = c),
      (l.retryAlbumUploads = d));
  },
  98,
);
