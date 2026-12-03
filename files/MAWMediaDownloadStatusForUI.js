__d(
  "MAWMediaDownloadStatusForUI",
  [
    "MAWBridge",
    "MAWMediaDownloadStatus",
    "MAWVideoAudioValidationUtils",
    "WAIsDownloadMediaErrorRetryable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.details,
        n = e.hash,
        r = e.status,
        o = e.type,
        a = e.validationResult;
      s({ details: t, hash: n, status: r, type: o, validationResult: a });
    }
    function s(e) {
      var t = e.details,
        n = e.hash,
        r = e.status,
        a = e.type,
        i = e.validationResult;
      o("MAWBridge")
        .getBridge()
        .fireAndForget("event", "updateMediaStatus", {
          details: t,
          key: n,
          status: r,
          type: a,
          validationResult: i,
        });
    }
    function u(t) {
      e({
        details: "download_and_handle_media",
        hash: t,
        status: r("MAWMediaDownloadStatus").DOWNLOADING,
        type: "main",
      });
    }
    function c(t, n, a) {
      a === void 0 && (a = "main");
      var i = n != null ? n : {},
        l = i.audioStreamReport,
        s = i.mimeType,
        u = i.videoStreamReport;
      e({
        details: "handle_media_download_end",
        hash: t,
        status: r("MAWMediaDownloadStatus").SUCCESS,
        type: a,
        validationResult: o(
          "MAWVideoAudioValidationUtils",
        ).normalizeValidationResult({
          audioAvgBitsPerSecond: l == null ? void 0 : l.avgBitsPerSecond,
          audioNumberOfChannels: l == null ? void 0 : l.numberOfChannels,
          audioSamplingRate: l == null ? void 0 : l.samplingRate,
          audioStreamType: l == null ? void 0 : l.streamType,
          validatedMimeType: s,
          videoAvgBitsPerSecond: u == null ? void 0 : u.avgBitsPerSecond,
          videoCalculatedFps: u == null ? void 0 : u.calculatedFps,
          videoDuration: u == null ? void 0 : u.duration,
          videoHeight: u == null ? void 0 : u.videoHeight,
          videoNominalFps: u == null ? void 0 : u.nominalFps,
          videoStreamType: u == null ? void 0 : u.streamType,
          videoWidth: u == null ? void 0 : u.videoWidth,
        }),
      });
    }
    function d(e, t, n) {
      (n === void 0 && (n = "main"),
        o("WAIsDownloadMediaErrorRetryable").isDownloadMediaErrorRetryable(t)
          ? m(e, t, n)
          : p(e, t, n));
    }
    function m(t, n, o) {
      (o === void 0 && (o = "main"),
        e({
          details: n,
          hash: t,
          status: r("MAWMediaDownloadStatus").MANUAL_RETRYABLE_FAILURE,
          type: o,
        }));
    }
    function p(t, n, o) {
      (o === void 0 && (o = "main"),
        e({
          details: n,
          hash: t,
          status: r("MAWMediaDownloadStatus").NOT_MANUAL_RETRYABLE_FAILURE,
          type: o,
        }));
    }
    ((l.sendMediaDownloadStatusToUI = e),
      (l.sendUIStatusDownloading = u),
      (l.sendUIStatusSuccess = c),
      (l.sendUIStatusFailure = d));
  },
  98,
);
