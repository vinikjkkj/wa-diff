__d(
  "WAWebBizBroadcastContextualEntrypointUtils",
  [
    "WAWebAttachMediaCollection",
    "WAWebAttachMediaGetters",
    "WAWebBizBroadcastMediaProcessor",
    "WAWebBusinessBroadcastUserJourneyLogger",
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
    async function e(e, t) {
      t === void 0 && (t = e.type);
      try {
        var n = null;
        if (
          o("WAWebBizBroadcastMediaProcessor").SUPPORTED_MEDIA_TYPES.has(t) &&
          e.mediaData != null
        ) {
          var a,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p = e.mediaData,
            _ = null;
          ((a = e.mediaData) == null ? void 0 : a.mediaBlob) == null &&
            (await e.downloadMedia({
              downloadEvenIfExpensive: !0,
              rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
                .SEND_TO_CHAT,
              isUserInitiated: !0,
            }));
          var f = (i = e.mediaData) == null ? void 0 : i.mediaBlob;
          if (
            (f instanceof r("WAWebMediaOpaqueData")
              ? (_ = f.forceToBlob())
              : ((l = e.mediaData) == null ? void 0 : l.filehash) != null &&
                (_ = o(
                  "WAWebMediaInMemoryBlobCache",
                ).InMemoryMediaBlobCache.get(e.mediaData.filehash)),
            _ == null)
          )
            return null;
          var g = new File(
            [_],
            (s = e.filename) != null ? s : "forwarded-media",
            {
              type:
                _.type ||
                ((u = e.mediaData) == null ? void 0 : u.mimetype) ||
                "image/jpeg",
            },
          );
          n = {
            file: g,
            fileExt: o("WAWebFileUtils").getFileExtension(
              (c = e.filename) != null ? c : "",
            ),
            fileName: (d = e.filename) != null ? d : "",
            fileSize: p.size,
            mediaType: t,
            mimetype: p.mimetype,
            pageCount: (m = p.pageCount) != null ? m : 0,
            previewSize: { width: p.fullWidth, height: p.fullHeight },
            previewUrl: URL.createObjectURL(g),
          };
        }
        return n;
      } catch (e) {
        return (
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
            o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_FORWARD_MODAL,
            o("WAWebWamEnumSurfaceType").SURFACE_TYPE.FORWARD_MODAL,
            "attachment",
            r("getErrorSafe")(e).message,
          ),
          null
        );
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
    async function c(e) {
      if (e == null) return null;
      var t = new (r("WAWebAttachMediaCollection"))({
        chatParticipantCount: 1,
      });
      try {
        var n = [{ file: e }];
        await t.processAttachments(
          n,
          void 0,
          o("WAWebBizBroadcastMediaProcessor").SUPPORTED_MEDIA_TYPES,
          1,
        );
        var a = t.getPreviewableMedias(),
          i = a[0];
        if (i == null) return null;
        var l = {
          file: e,
          fileExt: o("WAWebAttachMediaGetters").getFileExt(i),
          fileName: i.filename,
          fileSize: o("WAWebAttachMediaGetters").getFilesize(i),
          mediaType: i.type,
          mimetype: i.mimetype,
          pageCount: i.documentPageCount,
          previewSize: i.fullPreviewSize,
          previewUrl: i.fullPreview,
        };
        return l;
      } catch (e) {
        return (
          o(
            "WAWebBusinessBroadcastUserJourneyLogger",
          ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
            o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_SHARE_MODAL,
            o("WAWebWamEnumSurfaceType").SURFACE_TYPE.SHARE_MODAL,
            "attachment",
            r("getErrorSafe")(e).message,
          ),
          null
        );
      } finally {
        t.delete();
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
