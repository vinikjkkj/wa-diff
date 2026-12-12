__d(
  "WAWebAlbumsDownloadActions",
  [
    "$InternalEnum",
    "WAAbortError",
    "WALogger",
    "WAWebMediaTransferStages",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebWamEnumWebcRmrReasonCode",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum").Mirrored(["Downloading", "NeedsDownload", "Done"]),
      u = n("$InternalEnum").Mirrored(["Photos", "Videos", "Items"]);
    function c(e) {
      var t = R(e);
      return t.some(b)
        ? s.Downloading
        : t.some(function (e) {
              return o("WAWebMediaTransferStages").needsDownloadStage(
                e.mediaData.mediaStage,
              );
            })
          ? s.NeedsDownload
          : s.Done;
    }
    function d(e) {
      var t = S(e);
      return {
        count: t.length,
        kind: v(t),
        size: t.reduce(function (e, t) {
          var n;
          return e + ((n = t.mediaData.size) != null ? n : 0);
        }, 0),
      };
    }
    var m = new WeakMap(),
      p = new WeakMap();
    function _(e, t) {
      var n,
        r = (n = p.get(e)) != null ? n : new Set();
      return (
        p.set(e, r),
        r.add(t),
        function () {
          r.delete(t);
        }
      );
    }
    function f(e) {
      var t;
      (m.delete(e),
        (t = p.get(e)) == null ||
          t.forEach(function (e) {
            return e();
          }));
    }
    function g(t) {
      S(t).forEach(function (t) {
        var n;
        y(t);
        var a = { cancelled: !1 };
        (m.set(t, a),
          (n = p.get(t)) == null ||
            n.forEach(function (e) {
              return e();
            }),
          C(t, a)
            .catch(function (t) {
              var n = r("getErrorSafe")(t);
              n.name !== o("WAAbortError").ABORT_ERROR &&
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[albums] failed to download an album item",
                      ])),
                  )
                  .catching(n)
                  .sendLogs("album-item-download-failed");
            })
            .finally(function () {
              m.get(t) === a && f(t);
            }));
      });
    }
    function h(e) {
      R(e).forEach(function (e) {
        var t = y(e);
        (t != null ||
          o("WAWebMediaTransferStages").isDownloadingStage(
            e.mediaData.mediaStage,
          )) &&
          e.cancelDownload();
      });
    }
    function y(e) {
      var t = m.get(e);
      return (t != null && ((t.cancelled = !0), f(e)), t);
    }
    async function C(e, t) {
      if (
        (e.mediaObject != null &&
          (await e.mediaObject.getPendingProcess("fromDisk")),
        !t.cancelled)
      )
        return e.downloadMedia({
          downloadEvenIfExpensive: !0,
          isUserInitiated: !0,
          rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
            .MSG_CLICK,
          shouldSequenceDownload: !0,
          shouldThrowAbortError: !0,
        });
    }
    function b(e) {
      return (
        m.has(e) ||
        o("WAWebMediaTransferStages").isDownloadingStage(e.mediaData.mediaStage)
      );
    }
    function v(e) {
      return e.every(function (e) {
        return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE;
      })
        ? u.Photos
        : e.every(function (e) {
              return e.type === o("WAWebMsgType").MSG_TYPE.VIDEO;
            })
          ? u.Videos
          : u.Items;
    }
    function S(e) {
      return R(e).filter(function (e) {
        return o("WAWebMediaTransferStages").needsDownloadStage(
          e.mediaData.mediaStage,
        );
      });
    }
    function R(e) {
      return r("compactMap")(e, function (e) {
        return o("WAWebMsgCollection").MsgCollection.get(e);
      });
    }
    ((l.AlbumDownloadState = s),
      (l.AlbumDownloadKind = u),
      (l.getAlbumDownloadState = c),
      (l.getAlbumDownloadSummary = d),
      (l.subscribeToAlbumDownloadRequest = _),
      (l.downloadAlbumMedia = g),
      (l.cancelAlbumDownloads = h));
  },
  98,
);
