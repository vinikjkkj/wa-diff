__d(
  "WAWebAlbumsUploadActions",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebAck",
    "WAWebAlbumsHdCopies",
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
      s = n("$InternalEnum").Mirrored([
        "Uploading",
        "Failed",
        "HdFailed",
        "Done",
      ]);
    function u(e) {
      var t = b(e),
        n = o("WAWebAlbumsHdCopies").getAlbumHdCopies(t);
      return [].concat(t, n).some(f)
        ? s.Uploading
        : t.some(h)
          ? s.Failed
          : n.some(h)
            ? s.HdFailed
            : s.Done;
    }
    function c(e) {
      var t = b(e);
      []
        .concat(t, o("WAWebAlbumsHdCopies").getAlbumHdCopies(t))
        .filter(f)
        .forEach(function (e) {
          _(e) === o("WAWebMediaTypes").MediaDataStage.PREPARING
            ? C(e)
            : e.cancelUpload();
        });
    }
    function d(e) {
      p(b(e).filter(h), "album-item-resume-upload-failed");
    }
    function m(e) {
      var t = o("WAWebAlbumsHdCopies").getAlbumHdCopies(b(e));
      p(t.filter(h), "album-hd-copy-resume-upload-failed");
    }
    function p(t, n) {
      t.forEach(function (t) {
        t.resumeUpload().catch(function (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[albums] failed to resume an album media upload",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs(n);
        });
      });
    }
    function _(e) {
      return o("WAWebMediaDataGetters").getMediaStage(
        o("WAWebFrontendMsgGetters").getMediaData(e),
      );
    }
    function f(e) {
      var t = _(e);
      return t === o("WAWebMediaTypes").MediaDataStage.PREPARING
        ? g(e)
        : o("WAWebMediaTransferStages").isUploadingStage(t);
    }
    function g(e) {
      return (
        e.local && o("WAWebMsgGetters").getAck(e) === o("WAWebAck").ACK.CLOCK
      );
    }
    function h(e) {
      return o("WAWebMediaTransferStages").isUploadFailedStage(_(e));
    }
    var y = new WeakSet();
    function C(e) {
      if (!y.has(e)) {
        y.add(e);
        var t = e.mediaData,
          n = function () {
            (o("WAWebMediaDataGetters").getMediaStage(t) ===
              o("WAWebMediaTypes").MediaDataStage.PREPARING &&
              g(e)) ||
              (e.off("change:ack", n),
              e.off("change:mediaData", r),
              t.off("change:mediaStage", n),
              y.delete(e),
              f(e) && e.cancelUpload());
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
    function b(e) {
      return r("compactMap")(e, function (e) {
        return e.fromMe ? o("WAWebMsgCollection").MsgCollection.get(e) : null;
      });
    }
    ((l.AlbumUploadState = s),
      (l.getAlbumUploadState = u),
      (l.cancelAlbumUploads = c),
      (l.retryAlbumUploads = d),
      (l.retryAlbumHdUploads = m));
  },
  98,
);
