__d(
  "WAWebBizBroadcastContextualEntrypointUtils",
  [
    "WAWebAttachMediaCollection",
    "WAWebAttachMediaGetters",
    "WAWebBizBroadcastMediaProcessor",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebCreateMediaBlobUrl",
    "WAWebFileUtils",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaOpaqueData",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumSurfaceType",
    "WAWebWamEnumWebcRmrReasonCode",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t, n) {
      (t === void 0 && (t = e.type),
        n === void 0 &&
          (n = function (t) {
            o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
              o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_FORWARD_MODAL,
              o("WAWebWamEnumSurfaceType").SURFACE_TYPE.FORWARD_MODAL,
              "attachment",
              r("getErrorSafe")(t).message,
            );
          }));
      try {
        var a = null;
        if (
          o("WAWebBizBroadcastMediaProcessor").SUPPORTED_MEDIA_TYPES.has(t) &&
          e.mediaData != null
        ) {
          var i,
            l,
            s,
            u,
            c,
            d,
            m,
            p,
            _ = e.mediaData,
            f = null;
          ((i = e.mediaData) == null ? void 0 : i.mediaBlob) == null &&
            (await e.downloadMedia({
              downloadEvenIfExpensive: !0,
              rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
                .SEND_TO_CHAT,
              isUserInitiated: !0,
            }));
          var g = (l = e.mediaData) == null ? void 0 : l.mediaBlob;
          if (
            (g instanceof r("WAWebMediaOpaqueData")
              ? (f = g.forceToBlob())
              : ((s = e.mediaData) == null ? void 0 : s.filehash) != null &&
                (f = o(
                  "WAWebMediaInMemoryBlobCache",
                ).InMemoryMediaBlobCache.get(e.mediaData.filehash)),
            f == null)
          )
            return null;
          var h = new File(
            [f],
            (u = e.filename) != null ? u : "forwarded-media",
            {
              type:
                f.type ||
                ((c = e.mediaData) == null ? void 0 : c.mimetype) ||
                "image/jpeg",
            },
          );
          a = {
            file: h,
            fileExt: o("WAWebFileUtils").getFileExtension(
              (d = e.filename) != null ? d : "",
            ),
            fileName: (m = e.filename) != null ? m : "",
            fileSize: _.size,
            mediaType: t,
            mimetype: _.mimetype,
            pageCount: (p = _.pageCount) != null ? p : 0,
            previewSize: { width: _.fullWidth, height: _.fullHeight },
            previewUrl: o("WAWebCreateMediaBlobUrl").createMediaBlobUrl(h),
          };
        }
        return a;
      } catch (e) {
        return (n(e), null);
      }
    }
    function s(e) {
      try {
        var t,
          n,
          a =
            (t = e.interactivePayload) == null || (t = t.buttons) == null
              ? void 0
              : t.at(0);
        if (a == null) return null;
        var i = a.name,
          l = a.buttonParamsJson,
          s = l != null ? JSON.parse(l) : null;
        if (i == null || s == null) return null;
        var u =
          i === "cta_url"
            ? {
                displayText: s.display_text,
                linkTrackingEnabled:
                  (n = s.link_tracking_enabled) != null ? n : !1,
                type: "cta_url",
                url: s.url,
              }
            : i === "cta_call"
              ? {
                  displayText: s.display_text,
                  phoneNumber: s.phone_number,
                  type: "cta_call",
                }
              : i === "quick_reply"
                ? { displayText: s.display_text, type: "quick_reply" }
                : null;
        return u;
      } catch (e) {
        return (
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
            o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_FORWARD_MODAL,
            o("WAWebWamEnumSurfaceType").SURFACE_TYPE.FORWARD_MODAL,
            "cta_button",
            r("getErrorSafe")(e).message,
          ),
          null
        );
      }
    }
    function u(e) {
      var t, n;
      return (t =
        (n = e.caption) != null
          ? n
          : o("WAWebBizBroadcastMediaProcessor").SUPPORTED_MEDIA_TYPES.has(
                e.type,
              )
            ? null
            : e.body) != null
        ? t
        : null;
    }
    async function c(e, t) {
      if (
        (t === void 0 &&
          (t = function (t) {
            o(
              "WAWebBusinessBroadcastUserJourneyLogger",
            ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
              o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_SHARE_MODAL,
              o("WAWebWamEnumSurfaceType").SURFACE_TYPE.SHARE_MODAL,
              "attachment",
              r("getErrorSafe")(t).message,
            );
          }),
        e == null)
      )
        return null;
      var n = new (r("WAWebAttachMediaCollection"))({
        chatParticipantCount: 1,
      });
      try {
        var a = [{ file: e }];
        await n.processAttachments(
          a,
          void 0,
          o("WAWebBizBroadcastMediaProcessor").SUPPORTED_MEDIA_TYPES,
          1,
        );
        var i = n.getPreviewableMedias(),
          l = i[0];
        if (l == null) return null;
        var s = {
          file: e,
          fileExt: o("WAWebAttachMediaGetters").getFileExt(l),
          fileName: l.filename,
          fileSize: o("WAWebAttachMediaGetters").getFilesize(l),
          mediaType: l.type,
          mimetype: l.mimetype,
          pageCount: l.documentPageCount,
          previewSize: l.fullPreviewSize,
          previewUrl: l.fullPreview,
        };
        return s;
      } catch (e) {
        return (t(e), null);
      } finally {
        n.delete();
      }
    }
    function d(e, t) {
      if (e == null || !t) return null;
      try {
        var n,
          a = e.trim().split(/\s+/),
          i = (n = a.pop()) != null ? n : "",
          l = a.join(" ");
        return {
          type: "cta_url",
          displayText: l,
          linkTrackingEnabled: !1,
          url: i,
        };
      } catch (e) {
        return (
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
            o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_SHARE_MODAL,
            o("WAWebWamEnumSurfaceType").SURFACE_TYPE.SHARE_MODAL,
            "cta_button",
            r("getErrorSafe")(e).message,
          ),
          null
        );
      }
    }
    ((l.getAttachmentDataFromMsg = e),
      (l.getCTAButtonDataFromMsgText = s),
      (l.getMessageFromMsg = u),
      (l.getAttachmentDataFromFile = c),
      (l.getCTAURLDataFromMsgText = d));
  },
  98,
);
