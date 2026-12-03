__d(
  "WAWebCreateMediaUploadMetrics",
  [
    "WAWebAppTracker",
    "WAWebHttpErrors",
    "WAWebMapFileOriginToUploadOrigin",
    "WAWebMediaUpload2WamEvent",
    "WAWebMmsMediaTypes",
    "WAWebODS",
    "WAWebPairedMediaTypeUtils",
    "WAWebPairedMediaTypeWamUtils",
    "WAWebWamEnumConnectionType",
    "WAWebWamEnumMediaQuality",
    "WAWebWamEnumMediaUploadResultType",
    "WAWebWamEnumNetworkStackType",
    "WAWebWamEnumOverallLastUploadRetryPhaseType",
    "WAWebWamMediaMetricUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.fileOrigin,
        n = e.forwardedFromWeb,
        a = e.isHdPhoto,
        i = a === void 0 ? !1 : a,
        l = e.isViewOnce,
        u = e.pairedMediaType,
        c = e.type,
        d = e.uploadOrigin,
        m = e.uploadQpl,
        p = m === void 0 ? null : m,
        _ = e.userUploadAttemptCount,
        f = o("WAWebWamMediaMetricUtils").generateMediaEventId(),
        g = new (o("WAWebMediaUpload2WamEvent").MediaUpload2WamEvent)({
          mediaId: f,
          connectionType: o("WAWebWamEnumConnectionType").CONNECTION_TYPE
            .HOSTNAME,
          overallMediaType: o("WAWebWamMediaMetricUtils").getMetricMediaType(c),
          overallMmsVersion: 4,
          overallAttemptCount: _,
          networkStack: o("WAWebWamEnumNetworkStackType").NETWORK_STACK_TYPE
            .NATIVE,
          overallUploadMode: o(
            "WAWebWamMediaMetricUtils",
          ).getMetricOverallUploadModeType(c),
          overallIsForward: n,
          overallUploadOrigin: d,
          uploadSource: r("WAWebMapFileOriginToUploadOrigin")(t, n),
          isViewOnce: l,
          overallUserVisibleT: 0,
        });
      if (
        (o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.MediaUL,
        ),
        c === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE)
      ) {
        var h = i
          ? o("WAWebWamEnumMediaQuality").MEDIA_QUALITY.HIGHEST_QUALITY
          : o("WAWebWamEnumMediaQuality").MEDIA_QUALITY.DATA_SAVER;
        g.set({
          photoQualitySetting: h,
          pairedMediaType: o(
            "WAWebPairedMediaTypeWamUtils",
          ).pairedMediaTypeToWam(
            o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
              msgType: c,
              pairedMediaType: u,
            }),
          ),
        });
      }
      function y(e) {
        (g.set({ overallMediaSize: e }),
          p == null ||
            p.addPoint("handle_array_buffer_created", {
              int: { overall_media_size: s(e) },
            }));
      }
      function C(e) {
        var t = null;
        e instanceof o("WAWebHttpErrors").HttpStatusCodeError &&
          (g.set({ resumeHttpCode: e.status }), (t = e.status));
        var n = {};
        (t != null && (n.check_existing_http_status = t),
          p == null ||
            p.addPoint("handle_check_existing_error", {
              string: { check_existing_error_name: e.name },
              int: n,
            }));
      }
      function b() {
        (g.set({
          overallUploadResult: o("WAWebWamEnumMediaUploadResultType")
            .MEDIA_UPLOAD_RESULT_TYPE.DUPLICATE,
          overallIsFinal: !0,
          resumeHttpCode: 200,
        }),
          g.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(g, g.overallCumT),
          g.commit(),
          p == null ||
            p.addPoint("handle_check_existing_success", {
              bool: { check_existing_dedupe_hit: !0 },
            }));
      }
      function v(e) {
        var t = e.failCount,
          n = e.hostClass,
          r = e.hostName;
        (g.set({
          overallDomain: r,
          overallConnectionClass: n,
          overallRetryCount: t,
        }),
          p == null ||
            p.addPoint("handle_upload_host_found", {
              string: { host_name: r, host_class: n },
              int: { upload_host_attempt: t },
            }));
      }
      function S() {
        (g.set({
          resumeHttpCode: 404,
          overallUploadResult: o("WAWebWamEnumMediaUploadResultType")
            .MEDIA_UPLOAD_RESULT_TYPE.OK,
          overallIsFinal: !0,
          uploadHttpCode: 200,
          finalizeHttpCode: 200,
        }),
          g.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(g, g.overallCumT),
          g.commit(),
          r("WAWebODS").incr("web.media.upload.success"));
      }
      function R(e) {
        var t = o("WAWebWamMediaMetricUtils").getMetricUploadErrorResultType(e);
        g.set({ overallUploadResult: t, overallIsFinal: !0 });
        var n = o("WAWebWamMediaMetricUtils").getStatusCode(e);
        (n != null && ((g.uploadHttpCode = n), (g.finalizeHttpCode = n)),
          g.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(g, g.overallCumT),
          g.commit(),
          o("WAWebWamMediaMetricUtils").logErrorUnknownDetails(g, e),
          t !==
            o("WAWebWamEnumMediaUploadResultType").MEDIA_UPLOAD_RESULT_TYPE
              .ERROR_CANCEL &&
            (r("WAWebODS").incr("web.media.upload.error"),
            t ===
            o("WAWebWamEnumMediaUploadResultType").MEDIA_UPLOAD_RESULT_TYPE
              .ERROR_SERVER
              ? r("WAWebODS").incr("web.media.upload.error.server")
              : t ===
                  o("WAWebWamEnumMediaUploadResultType")
                    .MEDIA_UPLOAD_RESULT_TYPE.ERROR_UPLOAD &&
                r("WAWebODS").incr("web.media.upload.error.network")));
      }
      function L(e) {
        (g.set({ overallT: e }),
          p == null || p.addPoint("handle_upload_attempt_success"));
      }
      var E = function (t) {
        var e = t.error,
          n = t.failCount,
          r = t.overallLastUploadRetryPhase,
          a = t.overallT,
          i = new (o("WAWebMediaUpload2WamEvent").MediaUpload2WamEvent)(g.all),
          l = o("WAWebWamMediaMetricUtils").getStatusCode(e),
          s =
            r ===
            o("WAWebWamEnumOverallLastUploadRetryPhaseType")
              .OVERALL_LAST_UPLOAD_RETRY_PHASE_TYPE.FINALIZE
              ? l
              : i.finalizeHttpCode;
        (i.set({
          mediaId: o("WAWebWamMediaMetricUtils").generateMediaEventId(),
          overallUploadResult: o(
            "WAWebWamMediaMetricUtils",
          ).getMetricUploadErrorResultType(e),
          overallIsFinal: !1,
          overallT: a,
          overallRetryCount: n,
          overallLastUploadRetryPhase: r,
          finalizeHttpCode: s,
        }),
          l != null && (g.uploadHttpCode = l),
          g.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(g, g.overallCumT),
          i.commit(),
          o("WAWebWamMediaMetricUtils").logErrorUnknownDetails(g, e),
          p == null ||
            p.addPoint("handle_upload_attempt_error", {
              string: { upload_error_name: e.name },
              int: { upload_attempt: n, upload_retry_phase: r },
            }));
      };
      function k() {
        (g.startOverallEncryptT(), p == null || p.addPoint("encrypt_start"));
      }
      function I() {
        (g.markOverallEncryptT(), p == null || p.addPoint("encrypt_end"));
      }
      function T() {
        (g.set({ uploadIsStreaming: !0 }),
          p == null || p.addPoint("streaming_upload_start"));
      }
      function D(e) {
        g.set({ uploadBytesTransferred: e });
      }
      function x(e) {
        (e != null && g.set({ isViewOnce: e }), g.markOverallUserVisibleT());
      }
      return {
        handleStreamUploadStart: T,
        handleArrayBufferCreated: y,
        handleCheckExistingError: C,
        handleCheckExistingSuccess: b,
        handleUploadHostFound: v,
        handleUploadSuccess: S,
        handleUploadError: R,
        handleUploadAttemptSuccess: L,
        handleUploadAttemptError: E,
        mediaId: f,
        handleEncryptionStart: k,
        handleEncryptionSuccess: I,
        handleUploadProgress: D,
        handleSendMessageStart: x,
      };
    }
    function s(e) {
      return Math.round(e / 1024) * 1024;
    }
    l.default = e;
  },
  98,
);
