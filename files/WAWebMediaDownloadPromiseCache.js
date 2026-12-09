__d(
  "WAWebMediaDownloadPromiseCache",
  ["WAAbortError", "WAWebMediaTypes", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.downloadQpl,
        n = e.existingDownloadConfig,
        r = e.existingDownloadPromise,
        a = e.mediaObject,
        i = e.shouldStoreInMemory,
        l = e.shouldThrow;
      return (
        n && i && (n.shouldStoreInMemory = !0),
        r.then(
          function () {
            a.downloadStage === o("WAWebMediaTypes").DownloadStage.RESOLVED
              ? t.endSuccess({
                  string: { downloadResult: "existing_download_promise" },
                })
              : t.endFail("existing_download_not_resolved", {
                  string: {
                    downloadResult: "existing_download_promise",
                    downloadStage: String(a.downloadStage),
                  },
                });
          },
          function (e) {
            if ((s(t, e), l)) throw e;
          },
        )
      );
    }
    function s(e, t) {
      if (e.isActive()) {
        var n = r("getErrorSafe")(t);
        if (n.name === o("WAAbortError").ABORT_ERROR) {
          e.endCancel(void 0, { string: { earlyExitReason: "aborted" } });
          return;
        }
        e.endFailWithError("download_failed", n.message);
      }
    }
    ((l.finishExistingDownload = e), (l.endDownloadQplWithError = s));
  },
  98,
);
