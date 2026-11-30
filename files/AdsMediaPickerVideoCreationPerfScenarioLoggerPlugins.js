__d(
  "AdsMediaPickerVideoCreationPerfScenarioLoggerPlugins",
  [
    "AdsCreativeEditorUserFlowLoggingUtils",
    "AdsPerfInteractionsController",
    "AdsVideoEncodingSuccessDataActionFlux",
    "AdsVideoUploadErrorDataActionFlux",
    "InteractionTracingMetrics",
    "VisibilityAPI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
      s = new Map(),
      u = new Map(),
      c = new Set();
    function d(e) {
      (s.delete(e), c.delete(e));
      for (var t of u) {
        var n = t[0],
          r = t[1];
        r === e && u.delete(n);
      }
    }
    function m(e) {
      if (c.has(e)) return !0;
      var t = r("AdsPerfInteractionsController").getActiveInteractionTraceAPI(
        e,
      );
      return t == null
        ? !1
        : (c.add(e),
          t.onLog(function () {
            d(e);
          }),
          !0);
    }
    function p() {
      return { encodedCounts: s.size, uploaderKeys: u.size };
    }
    var _ = function (t) {
      var e;
      return (e = t.actionType) != null ? e : "";
    };
    function f() {
      var e = r("AdsPerfInteractionsController").getAllOngoingInteraction();
      if (e.has("am.toast_card.video_upload")) {
        var t;
        return (t = e.get("am.toast_card.video_upload")) == null
          ? void 0
          : t.interactionID;
      }
      return null;
    }
    function g(e, t) {
      var n, a;
      if (t != null) {
        var i = u.get(t);
        if ((u.delete(t), i === e)) {
          var l = ((n = s.get(e)) != null ? n : 0) + 1,
            c =
              (a = r("InteractionTracingMetrics").get(e)) == null ||
              (a = a.annotations.int) == null
                ? void 0
                : a.videoUploadNumVideos;
          if (c == null || l < c) {
            s.set(e, l);
            return;
          }
          if ((s.delete(e), !!o("VisibilityAPI").isVisibilityHidden())) {
            var d = r(
              "AdsPerfInteractionsController",
            ).getActiveInteractionTraceAPI(e);
            d != null &&
              (d.addAnnotation(
                "videoUploadCompletedOnEncoding",
                "all_videos_encoded_tab_hidden",
              ),
              d.forceCompleteTrace());
          }
        }
      }
    }
    function h(t) {
      if (((e = f()), e != null)) {
        var n = "VIDEO.UPLOAD/user_edit_during_upload/" + (t.index + 1);
        r("InteractionTracingMetrics").addMarkerPoint(
          e,
          n,
          "AppTiming",
          void 0,
          babelHelpers.extends({}, t),
        );
      }
    }
    var y = {
        log: function (n) {
          if (
            (n.uploaderKey != null &&
              o(
                "AdsCreativeEditorUserFlowLoggingUtils",
              ).rememberCreativeMediaUpload(n.video.id, n.uploaderKey),
            (e = f()),
            e != null &&
              r("InteractionTracingMetrics").addMarkerPoint(
                e,
                o("AdsVideoEncodingSuccessDataActionFlux").actionType,
                "AppTiming",
              ),
            r("AdsPerfInteractionsController")
              .getAllOngoingInteraction()
              .has("am.toast_card.video_upload"))
          ) {
            var t;
            r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
              "am.toast_card.video_upload",
              ((t = {}), (t.video_length = Math.round(n.video.length)), t),
            );
          }
          e != null && g(e, n.uploaderKey);
        },
      },
      C = {
        log: function (n) {
          ((e = f()),
            e != null &&
              r("InteractionTracingMetrics").addMarkerPoint(
                e,
                o("AdsVideoUploadErrorDataActionFlux").actionType,
                "AppTiming",
              ),
            n.uploaderKey != null && u.delete(n.uploaderKey),
            n.error != null &&
              r("AdsPerfInteractionsController").annotateFailure(
                "am.toast_card.video_upload",
                o("AdsVideoUploadErrorDataActionFlux").actionType,
                { error: n.error },
              ));
        },
      },
      b = {
        log: function (n) {
          ((e = f()),
            e != null &&
              r("InteractionTracingMetrics").addMarkerPoint(
                e,
                _(babelHelpers.extends({ actionType: void 0 }, n)),
                "AppTiming",
              ));
        },
      },
      v = {
        log: function (n) {
          (o(
            "AdsCreativeEditorUserFlowLoggingUtils",
          ).rememberCreativeMediaUpload(n.videoID, n.uploaderKey),
            (e = f()),
            e != null &&
              r("InteractionTracingMetrics").addMarkerPoint(
                e,
                "VIDEO.UPLOADED_END_AND_START_ENCODING",
                "AppTiming",
              ));
          var t = e;
          t != null && m(t) && u.set(n.uploaderKey, t);
        },
      };
    ((l.getVideoUploadTrackingSizesForTest = p),
      (l.addMarkerPointUserInteraction = h),
      (l.AdsVideoDialogUploadAndEncodeVideoSuccessLoggerPlugin = y),
      (l.AdsVideoDialogUploadVideoFailLoggerPlugin = C),
      (l.AdsVideoDialogUploadAndEncodeVideoAbandonLoggerPlugin = b),
      (l.AdsVideoUploadVideoSuccessLoggerPlugin = v));
  },
  98,
);
