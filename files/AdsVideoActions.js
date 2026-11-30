__d(
  "AdsVideoActions",
  [
    "AdsAddToastCardAction",
    "AdsInstagramVideoUploadStartDataAction",
    "AdsInterfacesLogger",
    "AdsPerfInteractionConstants",
    "AdsPerfInteractionsController",
    "AdsVideoBatchLoadErrorDataAction",
    "AdsVideoBatchLoadedDataAction",
    "AdsVideoFilterDataAction",
    "AdsVideoItemClickedDataAction",
    "AdsVideoOpenSelectorDataAction",
    "AdsVideoSearchDataAction",
    "AdsVideoUploadCancelDataAction",
    "AdsVideoUploadErrorDataActionFlux",
    "AdsVideoUploadFinishDataAction",
    "AdsVideoUploadStartDataAction",
    "AdsVideoUploadStatus",
    "AdsVideoUploadToastCardUtils",
    "AdsVideoUploadUtil",
    "InteractionTracingMetrics",
    "QPLUserFlow",
    "VideoAdsCreationSessionStateManager",
    "WaterfallIDGenerator",
    "isStringNullOrEmpty",
    "logVultureJSDeadCodeUsage",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      r("AdsVideoOpenSelectorDataAction").dispatch(
        {},
        { line: "53", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function s(e) {
      r("AdsVideoBatchLoadedDataAction").dispatch(
        { videos: e },
        { line: "59", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function u(e) {
      r("AdsVideoBatchLoadErrorDataAction").dispatch(
        { errors: e },
        { line: "65", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function c() {
      r("AdsVideoItemClickedDataAction").dispatch(
        {},
        { line: "71", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function d(e, t, n, o, a) {
      r("AdsVideoUploadStartDataAction").dispatch(
        {
          title: e,
          accountID: t,
          videoID: n,
          editingVideo: !0,
          context: o,
          hostID: a,
        },
        { line: "81", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function m(e, t, n, a, l, s, u, c, d) {
      var m = String(o("WaterfallIDGenerator").generate());
      (r("VideoAdsCreationSessionStateManager").startUploadSession(m),
        a != null
          ? r("QPLUserFlow").addPoint(
              r("qpl")._(218956945, "1379"),
              "start_upload_files",
            )
          : r("QPLUserFlow").addPoint(
              r("qpl")._(218970632, "4565"),
              "start_upload_files",
            ),
        e.forEach(function (p, _) {
          return r("AdsVideoUploadStartDataAction").dispatch(
            {
              accountID: t,
              businessFolderToken: a,
              context:
                _ !== 0 && n != null
                  ? o("AdsVideoUploadUtil").getBulkUploadVideoUploaderContext(n)
                  : n,
              entryPoint: l,
              file: p,
              uploaderKey: o("AdsVideoUploadUtil").generateCustomUploaderKey(
                _,
                p.name,
              ),
              waterfallID: m,
              adgroupIDs: s,
              isLocalVideoUpload: u,
              isUVF: c,
              isMultiUploadEligible: d,
              isBulkUpload: e.length > 1,
            },
            { line: "115", module: "AdsVideoActions.js", moduleID: i.id },
          );
        }));
    }
    function p(e, t, n, a, l, s, u, c) {
      var d = String(o("WaterfallIDGenerator").generate());
      r("VideoAdsCreationSessionStateManager").startUploadSession(d);
      var m = r("isStringNullOrEmpty")(u) ? null : u;
      e
        ? r("AdsVideoUploadStartDataAction").dispatch(
            {
              accountID: l,
              file: e,
              context: c,
              uploaderKey: a,
              waterfallID: d,
              isSphericalReupload: !0,
              reEncodingFormat: s,
              originalSphericalVideoID: m,
            },
            { line: "154", module: "AdsVideoActions.js", moduleID: i.id },
          )
        : !r("isStringNullOrEmpty")(t) &&
          !r("isStringNullOrEmpty")(n) &&
          r("AdsVideoUploadStartDataAction").dispatch(
            {
              accountID: l,
              title: n,
              url: t,
              context: c,
              uploaderKey: a,
              waterfallID: d,
              isSphericalReupload: !0,
              reEncodingFormat: s,
              originalSphericalVideoID: m,
            },
            { line: "165", module: "AdsVideoActions.js", moduleID: i.id },
          );
    }
    function _(e, t, n, a, l, s, u) {
      if (
        (e.forEach(function (e, o) {
          return r("AdsVideoUploadStartDataAction").dispatch(
            {
              accountID: t,
              file: e,
              uploaderKey: o,
              context: n,
              adgroupIDs: a,
              isMultiUploadEligible: u,
            },
            { line: "191", module: "AdsVideoActions.js", moduleID: i.id },
          );
        }),
        a)
      ) {
        var c = [],
          d = { videoUploadingAdgroupIDs: a };
        if (l != null && l && e.size === 0) {
          var m,
            p =
              (m = r("AdsPerfInteractionsController")
                .getAllOngoingInteraction()
                .get("am.toast_card.video_upload")) == null
                ? void 0
                : m.interactionID;
          (p != null &&
            (r("InteractionTracingMetrics").addMarkerPoint(
              p,
              o("AdsVideoUploadErrorDataActionFlux").actionType,
              "AppTiming",
            ),
            r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
              "am.toast_card.video_upload",
              {
                videoUploadErrorCallsite: o("AdsPerfInteractionConstants")
                  .VideoUploadErrorCallsiteEnums.UPLOAD_BULK_VIDEOS,
                videoUploadErrorMessage: "All uploaded videos are invalid",
              },
              s,
            )),
            (c = o("AdsVideoUploadToastCardUtils").createToastCard(
              [],
              "error",
              null,
              o("AdsVideoUploadToastCardUtils").DISMISS_TIMER,
              d,
              void 0,
              void 0,
              void 0,
              void 0,
              void 0,
              void 0,
              s != null ? s : void 0,
            )));
        } else
          c = o("AdsVideoUploadToastCardUtils").createToastCard(
            [],
            "progress",
            null,
            null,
            d,
            0,
            r("AdsVideoUploadStatus").UPLOADING,
          );
        r("AdsAddToastCardAction").dispatch(
          { dismissUseCase: "videoUpload", toastCard: c[0] },
          { line: "252", module: "AdsVideoActions.js", moduleID: i.id },
        );
      }
    }
    function f(e, t, n, a) {
      var l = String(o("WaterfallIDGenerator").generate());
      (r("VideoAdsCreationSessionStateManager").startUploadSession(l),
        r("AdsVideoUploadStartDataAction").dispatch(
          { accountID: n, title: e, url: t, context: a, waterfallID: l },
          { line: "267", module: "AdsVideoActions.js", moduleID: i.id },
        ));
    }
    function g(e, t, n, o, a, l, s, u, c, d, m) {
      a != null && a.length > 0
        ? (r("AdsInterfacesLogger").logOnce({
            eventName: "ig_start_upload_unuploaded_video_ui",
            data: {
              subsequent_data: JSON.stringify({
                video_count: a.length,
                source_instagram_media_id: t,
                child_video_id: a,
              }),
            },
          }),
          a.forEach(function (a) {
            return r("AdsVideoUploadStartDataAction").dispatch(
              {
                title: e,
                sourceInstagramMediaID: t,
                accountID: n,
                context: l,
                childVideoSourceInstagramMediaID: a,
                adgroupIDs: o,
                isPartnershipAd: u,
                sponsorInstagramID: c,
                partnershipAdAdCode: d,
                selectedAudioSpec: m,
              },
              { line: "301", module: "AdsVideoActions.js", moduleID: i.id },
            );
          }))
        : (r("AdsInterfacesLogger").logOnce({
            eventName: "ig_start_upload_unuploaded_video_ui",
            data: {
              subsequent_data: JSON.stringify({
                video_count: 1,
                source_instagram_media_id: t,
              }),
            },
          }),
          r("AdsVideoUploadStartDataAction").dispatch(
            {
              title: e,
              sourceInstagramMediaID: t,
              accountID: n,
              context: l,
              adgroupIDs: o,
              isIGMediaPickerSource: s,
              isPartnershipAd: u,
              sponsorInstagramID: c,
              partnershipAdAdCode: d,
              selectedAudioSpec: m,
            },
            { line: "324", module: "AdsVideoActions.js", moduleID: i.id },
          ));
    }
    function h(e, t) {
      r("AdsInstagramVideoUploadStartDataAction").dispatch(
        { url: e, accountID: t },
        { line: "343", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function y(e) {
      r("AdsVideoUploadCancelDataAction").dispatch(
        typeof e == "string" ? { uploaderKey: e } : {},
        { line: "350", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function C(e) {
      e.forEach(function (e, t) {
        return y(t);
      });
    }
    function b(e) {
      e.forEach(function (e) {
        return y(e);
      });
    }
    function v() {
      r("AdsVideoUploadFinishDataAction").dispatch(
        {},
        { line: "369", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function S(e) {
      r("AdsVideoFilterDataAction").dispatch(
        { query: e },
        { line: "373", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    function R(e) {
      r("logVultureJSDeadCodeUsage")("AdsVideoActions.sort");
    }
    function L(e, t) {
      r("AdsVideoSearchDataAction").dispatch(
        {
          mediaLibraryTags: t == null || t.length === 0 ? void 0 : t,
          query: e === "" ? void 0 : e,
        },
        { line: "386", module: "AdsVideoActions.js", moduleID: i.id },
      );
    }
    ((l.openSelector = e),
      (l.videoBatchLoaded = s),
      (l.videoBatchLoadError = u),
      (l.videoClicked = c),
      (l.startVideoEdit = d),
      (l.startUpload = m),
      (l.startSphericalReUpload = p),
      (l.startUploadWithFileMap = _),
      (l.startImport = f),
      (l.startSourceInstagramMediaImport = g),
      (l.startInstagramVideoLibraryImport = h),
      (l.cancelUpload = y),
      (l.cancelUploadWithFileMap = C),
      (l.cancelUploads = b),
      (l.finishUpload = v),
      (l.filter = S),
      (l.sort = R),
      (l.search = L));
  },
  98,
);
