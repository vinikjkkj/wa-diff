__d(
  "MAWGetMediaValidationResultApi",
  [
    "MAWVideoAudioValidationUtils",
    "MpsMediaEntryCache",
    "MpsMediaManagerV2",
    "WAMediaManager",
    "WAStartMediaDownloadQplFlow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t, n) {
      var e,
        r = o("WAStartMediaDownloadQplFlow").startMediaDownloadQplFlow({
          downloadEntry: "UILayout",
          e2eePlatform:
            (e = o("MpsMediaEntryCache").getEntry(t)) == null
              ? void 0
              : e.e2eePlatform,
          msgType: null,
          protocolMsgId: null,
          triggerUIView: "thread",
        }),
        a = await o("MpsMediaManagerV2")
          .mpsMediaManager()
          .enqueueDownloadFullSize({
            fullSizePlaintextHash: t,
            mediaDownloadFlow: r,
            priority: o("WAMediaManager").MediaTaskPriority.LOW,
          });
      if (!a.success)
        return (
          r.endFail("get_media_validation_result_fail", {
            string: { failReason: a.error },
          }),
          null
        );
      r.endSuccess();
      var i = a.value.validatedResult,
        l = i.audioStreamReport,
        s = i.mimeType,
        u = i.videoStreamReport;
      return o("MAWVideoAudioValidationUtils").normalizeValidationResult({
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
      });
    };
    l.getMediaValidationResultByPlainTextHash = e;
  },
  98,
);
