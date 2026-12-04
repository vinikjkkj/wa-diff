__d(
  "WAWebBizBroadcastCreateFromAttachmentAction",
  [
    "WAWebBizBroadcastContextualEntrypointUtils",
    "WAWebBizBroadcastRemoteMediaFile",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebMsgType",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumSurfaceType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = await o("WAWebBizBroadcastRemoteMediaFile").fetchRemoteMediaFile({
          fileName: "broadcast-media",
          mediaType: "image",
          signal: t,
          url: e.originalUrl,
        }),
        a = n.file,
        i = await o(
          "WAWebBizBroadcastContextualEntrypointUtils",
        ).getAttachmentDataFromFile(a, function (e) {
          t.aborted || c(r("getErrorSafe")(e).message);
        });
      if (i == null || i.mediaType !== o("WAWebMsgType").MSG_TYPE.IMAGE) {
        var l = i == null ? void 0 : i.previewUrl;
        throw (
          l != null && URL.revokeObjectURL(l),
          r("err")("Create From media is not an attachable image")
        );
      }
      return i;
    }
    async function s(e, t) {
      if (t.aborted) return null;
      var n = null,
        a = await o(
          "WAWebBizBroadcastContextualEntrypointUtils",
        ).getAttachmentDataFromMsg(e, e.type, function (e) {
          n = r("getErrorSafe")(e).message;
        });
      return (a == null && u(t, n, e), a);
    }
    function u(e, t, n) {
      e.aborted || c(t != null ? t : n.mediaData.mediaStage);
    }
    function c(e) {
      o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.createBroadcastButtonClickFailed(
        o("WAWebWamEnumEntryPoint").ENTRY_POINT.BB_HOME,
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE.BB_HOME,
        "attachment",
        e,
      );
    }
    ((l.loadConnectedAttachment = e), (l.loadWhatsAppAttachment = s));
  },
  98,
);
