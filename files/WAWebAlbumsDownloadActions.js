__d(
  "WAWebAlbumsDownloadActions",
  [
    "$InternalEnum",
    "WAAbortError",
    "WALogger",
    "WAWebAlbumsHdCopies",
    "WAWebMediaTransferStages",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebWamEnumWebcRmrReasonCode",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = n("$InternalEnum").Mirrored([
        "Downloading",
        "NeedsDownload",
        "NeedsHdDownload",
        "Done",
      ]),
      u = n("$InternalEnum").Mirrored([
        "Photos",
        "Videos",
        "Items",
        "HdPhotos",
      ]);
    function c(e) {
      var t = $(e),
        n = o("WAWebAlbumsHdCopies").getAlbumDownloadHdCopies(t);
      return t.some(E) || n.some(D)
        ? s.Downloading
        : t.some(I)
          ? s.NeedsDownload
          : n.some(I)
            ? s.NeedsHdDownload
            : s.Done;
    }
    function d(e) {
      var t = R(e);
      if (t.length === 0) {
        var n = L(e);
        return { count: n.length, kind: u.HdPhotos, size: T(n) };
      }
      return { count: t.length, kind: S(t), size: T(t) };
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
    function g(e) {
      C(R(e), "album-item-download-failed");
    }
    function h(e) {
      C(L(e), "album-hd-copy-download-failed");
    }
    function y(e) {
      var t = $(e),
        n = o("WAWebAlbumsHdCopies")
          .getAlbumDownloadHdCopies(t)
          .filter(function (e) {
            return (
              e.mediaData.mediaStage !==
              o("WAWebMediaTypes").MediaDataStage.PROGRESSIVE_READY
            );
          }),
        r = [].concat(t.filter(k), n.filter(D));
      [].concat(t, n).forEach(function (e) {
        var t = b(e);
        (t != null || r.includes(e)) && e.cancelDownload();
      });
    }
    function C(t, n) {
      t.forEach(function (t) {
        var a;
        b(t);
        var i = { cancelled: !1 };
        (m.set(t, i),
          (a = p.get(t)) == null ||
            a.forEach(function (e) {
              return e();
            }),
          v(t, i)
            .catch(function (t) {
              var a = r("getErrorSafe")(t);
              a.name !== o("WAAbortError").ABORT_ERROR &&
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[albums] failed to download an album item",
                      ])),
                  )
                  .catching(a)
                  .sendLogs(n);
            })
            .finally(function () {
              m.get(t) === i && f(t);
            }));
      });
    }
    function b(e) {
      var t = m.get(e);
      return (t != null && ((t.cancelled = !0), f(e)), t);
    }
    async function v(e, t) {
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
    function S(e) {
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
    function R(e) {
      return $(e).filter(I);
    }
    function L(e) {
      return o("WAWebAlbumsHdCopies").getAlbumDownloadHdCopies($(e)).filter(I);
    }
    function E(e) {
      return m.has(e) || k(e);
    }
    function k(e) {
      return o("WAWebMediaTransferStages").isDownloadingStage(
        e.mediaData.mediaStage,
      );
    }
    function I(e) {
      return o("WAWebMediaTransferStages").needsDownloadStage(
        e.mediaData.mediaStage,
      );
    }
    function T(e) {
      var t = e.map(function (e) {
        return e.mediaData.size;
      });
      return t.every(function (e) {
        return e != null && e > 0;
      })
        ? t.reduce(function (e, t) {
            return e + t;
          }, 0)
        : null;
    }
    function D(e) {
      var t = e.mediaData.mediaStage;
      return (
        (E(e) || x(e)) &&
        t !== o("WAWebMediaTypes").MediaDataStage.PROGRESSIVE_READY
      );
    }
    function x(e) {
      var t;
      return (
        e.mediaData.mediaStage ===
          o("WAWebMediaTypes").MediaDataStage.PREPARING &&
        ((t = e.mediaObject) == null
          ? void 0
          : t.getDownloadPromises().some(function (e) {
              return e != null;
            })) === !0
      );
    }
    function $(e) {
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
      (l.downloadAlbumHdMedia = h),
      (l.cancelAlbumDownloads = y));
  },
  98,
);
