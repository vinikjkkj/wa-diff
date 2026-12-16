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
        a = e.getMessageKeyHash,
        i = e.isHdPhoto,
        l = i === void 0 ? !1 : i,
        u = e.isViewOnce,
        c = e.pairedMediaType,
        d = e.type,
        m = e.uploadOrigin,
        p = e.uploadQpl,
        _ = p === void 0 ? null : p,
        f = e.userUploadAttemptCount,
        g = o("WAWebWamMediaMetricUtils").generateMediaEventId(),
        h = new (o("WAWebMediaUpload2WamEvent").MediaUpload2WamEvent)({
          mediaId: g,
          connectionType: o("WAWebWamEnumConnectionType").CONNECTION_TYPE
            .HOSTNAME,
          overallMediaType: o("WAWebWamMediaMetricUtils").getMetricMediaType(d),
          overallMmsVersion: 4,
          overallAttemptCount: f,
          networkStack: o("WAWebWamEnumNetworkStackType").NETWORK_STACK_TYPE
            .NATIVE,
          overallUploadMode: o(
            "WAWebWamMediaMetricUtils",
          ).getMetricOverallUploadModeType(d),
          overallIsForward: n,
          overallUploadOrigin: m,
          uploadSource: r("WAWebMapFileOriginToUploadOrigin")(t, n),
          isViewOnce: u,
          overallUserVisibleT: 0,
        });
      if (
        (o("WAWebAppTracker").AppTracker.start(
          o("WAWebAppTracker").AppTrackerType.MediaUL,
        ),
        d === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE)
      ) {
        var y = l
          ? o("WAWebWamEnumMediaQuality").MEDIA_QUALITY.HIGHEST_QUALITY
          : o("WAWebWamEnumMediaQuality").MEDIA_QUALITY.DATA_SAVER;
        h.set({
          photoQualitySetting: y,
          pairedMediaType: o(
            "WAWebPairedMediaTypeWamUtils",
          ).pairedMediaTypeToWam(
            o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
              msgType: d,
              pairedMediaType: c,
            }),
          ),
        });
      }
      function C(e) {
        var t = a == null ? void 0 : a();
        (t != null && e.set({ messageKeyHash: t }), e.commit());
      }
      function b(e) {
        (h.set({ overallMediaSize: e }),
          _ == null ||
            _.addPoint("handle_array_buffer_created", {
              int: { overall_media_size: s(e) },
            }));
      }
      function v(e) {
        var t = null;
        e instanceof o("WAWebHttpErrors").HttpStatusCodeError &&
          (h.set({ resumeHttpCode: e.status }), (t = e.status));
        var n = {};
        (t != null && (n.check_existing_http_status = t),
          _ == null ||
            _.addPoint("handle_check_existing_error", {
              string: { check_existing_error_name: e.name },
              int: n,
            }));
      }
      function S() {
        (h.set({
          overallUploadResult: o("WAWebWamEnumMediaUploadResultType")
            .MEDIA_UPLOAD_RESULT_TYPE.DUPLICATE,
          overallIsFinal: !0,
          resumeHttpCode: 200,
        }),
          h.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(h, h.overallCumT),
          C(h),
          _ == null ||
            _.addPoint("handle_check_existing_success", {
              bool: { check_existing_dedupe_hit: !0 },
            }));
      }
      function R(e) {
        var t = e.failCount,
          n = e.hostClass,
          r = e.hostName;
        (h.set({
          overallDomain: r,
          overallConnectionClass: n,
          overallRetryCount: t,
        }),
          _ == null ||
            _.addPoint("handle_upload_host_found", {
              string: { host_name: r, host_class: n },
              int: { upload_host_attempt: t },
            }));
      }
      function L() {
        (h.set({
          resumeHttpCode: 404,
          overallUploadResult: o("WAWebWamEnumMediaUploadResultType")
            .MEDIA_UPLOAD_RESULT_TYPE.OK,
          overallIsFinal: !0,
          uploadHttpCode: 200,
          finalizeHttpCode: 200,
        }),
          h.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(h, h.overallCumT),
          C(h),
          r("WAWebODS").incr("web.media.upload.success"));
      }
      function E(e) {
        var t = o("WAWebWamMediaMetricUtils").getMetricUploadErrorResultType(e);
        h.set({
          overallUploadResult: t,
          overallIsFinal: !0,
          debugMediaException: e.name,
        });
        var n = o("WAWebWamMediaMetricUtils").getStatusCode(e);
        (n != null && ((h.uploadHttpCode = n), (h.finalizeHttpCode = n)),
          h.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(h, h.overallCumT),
          C(h),
          o("WAWebWamMediaMetricUtils").logErrorUnknownDetails(h, e),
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
      function k(e) {
        (h.set({ overallT: e }),
          _ == null || _.addPoint("handle_upload_attempt_success"));
      }
      var I = function (t) {
        var e = t.error,
          n = t.failCount,
          r = t.overallLastUploadRetryPhase,
          a = t.overallT,
          i = new (o("WAWebMediaUpload2WamEvent").MediaUpload2WamEvent)(h.all),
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
          debugMediaException: e.name,
        }),
          l != null && (h.uploadHttpCode = l),
          h.markOverallCumT(),
          o("WAWebAppTracker").AppTracker.stop(
            o("WAWebAppTracker").AppTrackerType.MediaUL,
          ),
          o("WAWebAppTracker").attachWAMAppContext(h, h.overallCumT),
          C(i),
          o("WAWebWamMediaMetricUtils").logErrorUnknownDetails(h, e),
          _ == null ||
            _.addPoint("handle_upload_attempt_error", {
              string: { upload_error_name: e.name },
              int: { upload_attempt: n, upload_retry_phase: r },
            }));
      };
      function T() {
        (h.startOverallEncryptT(), _ == null || _.addPoint("encrypt_start"));
      }
      function D() {
        (h.markOverallEncryptT(), _ == null || _.addPoint("encrypt_end"));
      }
      function x() {
        (h.set({ uploadIsStreaming: !0 }),
          _ == null || _.addPoint("streaming_upload_start"));
      }
      function $(e) {
        h.set({ uploadBytesTransferred: e });
      }
      function P(e) {
        (e != null && h.set({ isViewOnce: e }), h.markOverallUserVisibleT());
      }
      return {
        handleStreamUploadStart: x,
        handleArrayBufferCreated: b,
        handleCheckExistingError: v,
        handleCheckExistingSuccess: S,
        handleUploadHostFound: R,
        handleUploadSuccess: L,
        handleUploadError: E,
        handleUploadAttemptSuccess: k,
        handleUploadAttemptError: I,
        mediaId: g,
        handleEncryptionStart: T,
        handleEncryptionSuccess: D,
        handleUploadProgress: $,
        handleSendMessageStart: P,
      };
    }
    function s(e) {
      return Math.round(e / 1024) * 1024;
    }
    l.default = e;
  },
  98,
);
