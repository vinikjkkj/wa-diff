__d(
  "WAWebBorderlessAlbumTransfer",
  [
    "WAWebAlbumsDownloadActions",
    "WAWebAlbumsHdCopies",
    "WAWebAlbumsUploadActions",
    "WAWebMsgCollection",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 4;
    function s(t, n) {
      var r = t.map(function (e) {
        return e.id;
      });
      return o("WAWebAlbumsUploadActions").getAlbumUploadState(r) !==
        o("WAWebAlbumsUploadActions").AlbumUploadState.Done
        ? !0
        : n
          ? o("WAWebAlbumsDownloadActions").getAlbumDownloadState(r) !==
            o("WAWebAlbumsDownloadActions").AlbumDownloadState.Done
          : o("WAWebAlbumsDownloadActions").getAlbumDownloadState(
              r.slice(0, e),
            ) ===
            o("WAWebAlbumsDownloadActions").AlbumDownloadState.Downloading;
    }
    function u(e, t) {
      var n = o("WAWebMsgCollection").MsgCollection.byParentMessage(e.id),
        a = r("WAWebNoop"),
        i = function () {
          (l(), t());
        },
        l = function () {
          a();
          var n = new Set(
            [e].concat(
              o("WAWebAlbumsHdCopies").getAlbumHdCopies([e]),
              o("WAWebAlbumsHdCopies").getAlbumDownloadHdCopies([e]),
            ),
          );
          a = c(Array.from(n), t, i);
        };
      return (
        l(),
        n.on(["add", "remove", "reset"], i),
        function () {
          (n.off(["add", "remove", "reset"], i), a());
        }
      );
    }
    function c(e, t, n) {
      var r = e.map(function (e) {
        return {
          mediaData: e.mediaData,
          msg: e,
          unsubscribeRequest: o(
            "WAWebAlbumsDownloadActions",
          ).subscribeToAlbumDownloadRequest(e, t),
        };
      });
      return (
        r.forEach(function (e) {
          var r = e.mediaData,
            o = e.msg;
          (o.on("change:ack", t),
            o.on("change:mediaData", n),
            r == null || r.on("change:mediaStage", t));
        }),
        function () {
          r.forEach(function (e) {
            var r = e.mediaData,
              o = e.msg,
              a = e.unsubscribeRequest;
            (a(),
              o.off("change:ack", t),
              o.off("change:mediaData", n),
              r == null || r.off("change:mediaStage", t));
          });
        }
      );
    }
    ((l.isAlbumTransferPending = s), (l.watchTransfer = u));
  },
  98,
);
