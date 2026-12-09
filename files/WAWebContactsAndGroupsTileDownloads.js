__d(
  "WAWebContactsAndGroupsTileDownloads",
  [
    "WALogger",
    "WAWebChatTrust",
    "WAWebMediaData",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaTypes",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumWebcRmrReasonCode",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 2,
      u = new Set([
        o("WAWebMediaTypes").MediaDataStage.EXISTS,
        o("WAWebMediaTypes").MediaDataStage.INIT,
      ]),
      c = [],
      d = new Set(),
      m = new WeakSet(),
      p = new WeakSet();
    function _(e) {
      return (
        !c.includes(e) && !d.has(e) && f(e) && (c.push(e), h()),
        function () {
          var t = c.indexOf(e);
          t !== -1 && c.splice(t, 1);
        }
      );
    }
    function f(e) {
      return (
        r("justknobx")._("9102") &&
        e.mediaData.type === r("WAWebMediaData").TYPE.IMAGE &&
        (g(e.mediaData) || (m.has(e) && C(e))) &&
        o("WAWebUserPrefsGeneral").getAutoDownloadPhotos() &&
        o("WAWebChatTrust").canAutoDownloadMedia(e)
      );
    }
    function g(e) {
      var t = e.filehash,
        n = e.mediaStage;
      return (
        u.has(n) ||
        (n === o("WAWebMediaTypes").MediaDataStage.RESOLVED &&
          t != null &&
          !o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.has(t))
      );
    }
    function h() {
      if (document.visibilityState === "hidden") {
        document.addEventListener("visibilitychange", h, { once: !0 });
        return;
      }
      if (!navigator.onLine) {
        window.addEventListener("online", h, { once: !0 });
        return;
      }
      for (; d.size < s; ) {
        var e = c.shift();
        if (e == null) return;
        f(e) && y(e);
      }
    }
    function y(t) {
      (d.add(t),
        m.delete(t) && p.add(t),
        t
          .downloadMedia({
            downloadEvenIfExpensive: !1,
            isUserInitiated: !1,
            rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
              .MSG_RENDER,
          })
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "People album tile download failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("people-album-tile-download-failed");
          })
          .finally(function () {
            (d.delete(t), C(t) && !p.has(t) && m.add(t), h());
          }));
    }
    function C(e) {
      var t = e.mediaObject;
      return (
        (t == null ? void 0 : t.downloadStage) ===
        o("WAWebMediaTypes").DownloadStage.NEED_POKE
      );
    }
    l.requestTileDownload = _;
  },
  98,
);
