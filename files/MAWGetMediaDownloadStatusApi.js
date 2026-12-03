__d(
  "MAWGetMediaDownloadStatusApi",
  [
    "MAWCreateMaybeAddPointForMediaRender",
    "MAWCurrentUser",
    "MAWLoggerUtils",
    "MAWMediaDownloadStatus",
    "MWFBLogger",
    "MpsMediaEntryCache",
    "MpsMediaManagerV2",
    "WAMediaStorageV2Gate",
    "WmiChunkApi",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = o("MWFBLogger")
        .MWMediaLogger()
        .tags([
          o("MAWLoggerUtils").Tag.MediaDownload,
          o("MAWLoggerUtils").Tag.MessageReceive,
        ]),
      u = async function (n, r) {
        var t,
          a = o(
            "MAWCreateMaybeAddPointForMediaRender",
          ).createMaybeAddPointForMediaRender(r);
        (a("get_media_download_status_api_start", {
          string: { fetch_by: "plaintextHash" },
        }),
          a("get_media_download_status_api_get_media_start"));
        var i =
          (t = o("MpsMediaEntryCache").getEntry(n)) != null
            ? t
            : o("MpsMediaEntryCache").hasEvicted()
              ? await o("MpsMediaManagerV2").loadEntry(n)
              : null;
        if (
          (a("get_media_download_status_api_get_media_end", {
            bool: { has_media: i != null },
          }),
          i == null)
        )
          return (
            a("get_media_download_status_api_fail", {
              string: { fail_reason: "media_not_found" },
            }),
            s.DEBUG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "getMediaDownloadStatusByPlaintextHash - media not found for plaintextHash: ",
                  "",
                ])),
              n,
            ),
            c("get_by_mediaPlaintextHash_missing_media")
          );
        a("get_media_download_status_api_get_status_from_media_start", {
          string: {
            media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
          },
        });
        var l = await d(i);
        return (
          a("get_media_download_status_api_get_status_from_media_end", {
            string: {
              media_storage: o("WAMediaStorageV2Gate").mediaStorageLabel,
            },
          }),
          a("get_media_download_status_api_end"),
          l
        );
      };
    function c(e) {
      return {
        mainMediaStatus: r("MAWMediaDownloadStatus").MISSING_FILE,
        mainMediaStatusDetails: e,
        previewMediaStatus: r("MAWMediaDownloadStatus").MISSING_FILE,
        previewMediaStatusDetails: e,
      };
    }
    async function d(e) {
      if (o("WAMediaStorageV2Gate").MediaStorageV2 != null)
        return m(
          e,
          o("WAMediaStorageV2Gate").MediaStorageV2.getStoredMediaKind,
        );
      var t = await o("WmiChunkApi").getChunkApi().get(e.plaintextHash),
        n = e.thumbnailHash,
        a =
          n != null && n !== e.plaintextHash
            ? await o("WmiChunkApi").getChunkApi().get(n)
            : t,
        i = e.serverMediaType === "image" || e.serverMediaType === "video";
      return {
        mainMediaStatus:
          t != null
            ? r("MAWMediaDownloadStatus").SUCCESS
            : r("MAWMediaDownloadStatus").MISSING_FILE,
        mainMediaStatusDetails: "status_from_media",
        previewMediaStatus: i
          ? a != null
            ? r("MAWMediaDownloadStatus").SUCCESS
            : r("MAWMediaDownloadStatus").MISSING_FILE
          : void 0,
        previewMediaStatusDetails: "status_from_media",
      };
    }
    async function m(e, t) {
      var n = o("MAWCurrentUser").getID(),
        a = e.plaintextHash,
        i = e.thumbnailHash,
        l =
          e.decodedMediaEntry.progressiveJpegDetails == null &&
          i != null &&
          i !== a
            ? i
            : null,
        s = await Promise.all([t(n, a), l != null ? t(n, l) : null]),
        u = s[0],
        c = s[1],
        d = l != null ? c != null : u != null,
        m = e.serverMediaType === "image" || e.serverMediaType === "video";
      return {
        mainMediaStatus:
          u === "fullsize"
            ? r("MAWMediaDownloadStatus").SUCCESS
            : r("MAWMediaDownloadStatus").MISSING_FILE,
        mainMediaStatusDetails: "status_from_media_storage",
        previewMediaStatus: m
          ? d
            ? r("MAWMediaDownloadStatus").SUCCESS
            : r("MAWMediaDownloadStatus").MISSING_FILE
          : void 0,
        previewMediaStatusDetails: "status_from_media_storage",
      };
    }
    l.getMediaDownloadStatusByPlaintextHash = u;
  },
  98,
);
