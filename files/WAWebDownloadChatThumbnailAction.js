__d(
  "WAWebDownloadChatThumbnailAction",
  [
    "Promise",
    "WAWebBackendRuntime",
    "WAWebChatTrust",
    "WAWebMediaDownloadMmsThumbnail",
    "WAWebMediaDownloadService",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      return o("WAWebChatTrust").canFetchChatThumbnail(t.msg.unsafe())
        ? o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime")
              .runtime(o("WAWebMediaDownloadService").MediaDownloadService)
              .downloadMmsThumbnail(t)
          : r("WAWebMediaDownloadMmsThumbnail")(t)
        : (e || (e = n("Promise"))).resolve();
    }
    l.downloadChatThumbnail = s;
  },
  98,
);
