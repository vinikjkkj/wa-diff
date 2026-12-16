__d(
  "WAWebMediaPrepHelpers",
  [
    "invariant",
    "WALogger",
    "WAWebChatGetters",
    "WAWebFrontendChatGetters",
    "WAWebMediaGatingUtils",
    "WAWebMmsMediaTypes",
    "WAWebMmsMsgMediaType",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebSendMsgResultAction",
    "WAWebStateUtils",
    "WAWebWamEnumDownloadOriginType",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamMediaMetricUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e;
    function u(e, t) {
      if (t.type === "product")
        return o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
          .PRODUCT_CATALOG;
      var n = o("WAWebStateUtils").unproxy(e);
      return o("WAWebChatGetters").getIsGroup(n)
        ? o("WAWebFrontendChatGetters").getIsCAG(n)
          ? o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.COMMUNITY
          : o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.CHAT_GROUP
        : o("WAWebChatGetters").getIsNewsletter(n)
          ? o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.CHANNEL
          : o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
              .CHAT_PERSONAL;
    }
    function c(e) {
      var t = o("WAWebMmsMsgMediaType").getMsgMediaType(e);
      return t === o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT;
    }
    var d = [
      o("WAWebMmsMediaTypes").MEDIA_TYPES.VIDEO,
      o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE,
    ];
    function m(e) {
      var t = o("WAWebMmsMsgMediaType").getMsgMediaType(e);
      return d.includes(t);
    }
    function p(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT
        ? c(e)
        : e.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK
          ? !0
          : o("WAWebMsgGetters").getIsStatus(e.unsafe())
            ? m(e)
            : !1;
    }
    function _(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT
        ? o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_DOCUMENT
        : e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
          ? o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_IMAGE
          : e.type === o("WAWebMsgType").MSG_TYPE.VIDEO
            ? o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_VIDEO
            : e.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK
              ? o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_STICKER_PACK
              : s(
                  !1,
                  "getMediaTypeForThumbnails: attempt to create thumbnail for unsupported media type",
                );
    }
    function f(t) {
      var n = t.fullPreviewSize,
        a = t.mediaObject,
        i = t.mediaResultEntry,
        l = t.mediaType,
        s = t.uploadEncryptedThumbnail,
        u = t.uploadThumbnailResult,
        c = u == null ? void 0 : u.mediaEntry;
      if (s === !0) {
        var d;
        if (c && u && n)
          return {
            thumbnailDirectPath: c.directPath,
            thumbnailSha256: u.filehash,
            thumbnailEncSha256: c.encFilehash,
            thumbnailHeight: n.height,
            thumbnailWidth: n.width,
          };
        var m = {
          thumbnailResultEntry: c,
          uploadThumbnailResult: u,
          fullPreviewSize: n,
        };
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose(
                  ["upload failed: thumbnail data incomplete\nDebug info:", ""],
                  [
                    "upload failed: thumbnail data incomplete\\nDebug info:",
                    "",
                  ],
                )),
              JSON.stringify(m),
            )
            .sendLogs("mms-thumbnail-data-incomplete"),
          (d = u == null ? void 0 : u.error) != null
            ? d
            : r("err")("upload failed: thumbnail data incomplete")
        );
      }
      var p = a.contentInfo,
        _ = p.fullHeight,
        f = p.fullWidth;
      if (
        i.getThumbnailDirectPath() != null &&
        i.getThumbnailSha256() != null &&
        f != null &&
        _ != null &&
        o(
          "WAWebMediaGatingUtils",
        ).isThumbnailGenerationOnServerEnabledForMediaType(l)
      )
        return {
          thumbnailDirectPath: i.getThumbnailDirectPath(),
          thumbnailSha256: i.getThumbnailSha256(),
          thumbnailHeight: _,
          thumbnailWidth: f,
        };
    }
    var g = 3;
    function h(e) {
      var t,
        n,
        r = e.error,
        a = e.msg;
      (t = a.wamMessageSendReporter) == null ||
        t.setMediaUploadError(
          o("WAWebWamMediaMetricUtils").getMetricFailedUploadResultType({
            error: r,
            uploadStage: (n = a.mediaObject) == null ? void 0 : n.uploadStage,
          }),
        );
    }
    function y(e) {
      var t;
      return (
        (t = e.wamMessageSendReporter) == null ||
          t.postFailure({
            result: o("WAWebWamEnumMessageSendResultType")
              .MESSAGE_SEND_RESULT_TYPE.ERROR_UPLOAD,
            isTerminal: !0,
          }),
        o("WAWebSendMsgResultAction").SendMsgResult.ERROR_UPLOAD
      );
    }
    ((l.getDownloadOriginForChat = u),
      (l.shouldUploadThumbnail = p),
      (l.getMediaTypeForThumbnails = _),
      (l.maybeGetThumbnailData = f),
      (l.MEDIA_UPLOAD_MAX_RETRIES = g),
      (l.recordMediaUploadFailure = h),
      (l.errorUpload = y));
  },
  98,
);
