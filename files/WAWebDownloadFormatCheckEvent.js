__d(
  "WAWebDownloadFormatCheckEvent",
  [
    "WAKaleidoscopeClassifyRoute",
    "WAWebDownloadFormatCheckMessageType",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMimeTypeEssence",
    "WAWebMimeTypes",
    "WAWebMmsMediaTypes",
    "WAWebWamEnumDownloadOriginType",
    "WAWebWamEnumFormatCheckClassifierRouteType",
    "WAWebWamEnumFormatCheckDataSourceType",
    "WAWebWamEnumFormatCheckExecutionStatusType",
    "WAWebWamEnumFormatCheckSurfaceType",
    "WAWebXplatAttachmentFormatCheckEventWamEvent",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 4,
      u = "2",
      c = 0,
      d = 1e6,
      m = new Set(Object.keys(o("WAWebMimeTypes").MIMETYPES)),
      p = new Set([
        (e = o("WAWebMmsMediaTypes")).MEDIA_TYPES.THUMBNAIL_DOCUMENT,
        e.MEDIA_TYPES.THUMBNAIL_IMAGE,
        e.MEDIA_TYPES.THUMBNAIL_VIDEO,
        e.MEDIA_TYPES.THUMBNAIL_LINK,
        e.MEDIA_TYPES.NEWSLETTER_THUMBNAIL_LINK,
        e.MEDIA_TYPES.THUMBNAIL_STICKER_PACK,
      ]);
    function _(e) {
      var t = e.chatWid,
        n = e.declaredMimeType,
        r = e.downloadOrigin,
        a = e.elapsedMs,
        i = e.fileSize,
        l = e.isGif,
        c = e.isViewOnce,
        m = e.mediaType,
        _ = e.msgType,
        y = e.rawMimeType,
        v = e.result,
        S = e.strictValidation,
        R = e.surface,
        L = e.thumbnailOf,
        E = e.withStreamCheck,
        k = o("WAWebMmsMediaTypes").mediaTypeToKaleidoscopeMediaType(m),
        I = babelHelpers.extends(
          {
            formatCheckLoggingVersion: s,
            formatCheckVersionString: u,
            formatCheckClassifierRoute: C(k),
            formatCheckSurface:
              R != null
                ? R
                : b(
                    r,
                    m,
                    t,
                    (L == null ? void 0 : L.isNewsletterStatus) === !0,
                  ),
            formatCheckDataSource:
              L != null || p.has(m)
                ? o("WAWebWamEnumFormatCheckDataSourceType")
                    .FORMAT_CHECK_DATA_SOURCE_TYPE.THUMB_CDN
                : o("WAWebWamEnumFormatCheckDataSourceType")
                    .FORMAT_CHECK_DATA_SOURCE_TYPE.CONTENT_CDN,
            formatCheckFileSize: i,
            formatCheckTimeElapsedNs: Math.round(a * d),
          },
          h(v),
        ),
        T = o("WAWebDownloadFormatCheckMessageType").androidMessageType({
          isGif: l === !0 || (L == null ? void 0 : L.isGif) === !0,
          isNewsletterStatusThumbnail:
            (L == null ? void 0 : L.isNewsletterStatus) === !0,
          isViewOnce: c,
          mediaType: m,
          msgType: _,
        });
      (T != null && (I.formatCheckExpectedMmsType = T),
        S != null &&
          g(v) &&
          (I.formatCheckClassifyFlags = o(
            "WAKaleidoscopeClassifyRoute",
          ).kaleidoscopeClassifyFlags(
            o("WAKaleidoscopeClassifyRoute").kaleidoscopeClassifyRoute(k, y),
            babelHelpers.extends({}, S, {
              withStreamCheck: E != null ? E : void 0,
            }),
          )));
      var D = f(m, n);
      (D != null && (I.formatCheckMimetypeHint = D),
        new (o(
          "WAWebXplatAttachmentFormatCheckEventWamEvent",
        ).XplatAttachmentFormatCheckEventWamEvent)(I).commit());
    }
    function f(e, t) {
      if (t == null) return null;
      var n = o("WAWebMmsMediaTypes").getValidMimeTypes(
        o("WAWebMmsMediaTypes").mediaTypeToMsgTypeSupportedByAllowlist(e),
      );
      if ((n == null ? void 0 : n.has(t)) === !0) return t;
      var r = o("WAWebMimeTypeEssence").getMimeTypeEssence(t);
      return m.has(r) ? r : null;
    }
    function g(e) {
      return (
        e.success ||
        (e.error.errorName !== "worker-connection-timeout" &&
          e.error.errorName !== "worker-connection-runtime-error")
      );
    }
    function h(e) {
      if (!e.success)
        return { formatCheckExecutionStatus: y(e.error.errorName) };
      var t = e.value,
        n = t.extension,
        r = t.mimetype,
        a = t.reason,
        i = t.score,
        l = {
          formatCheckExecutionStatus: o(
            "WAWebWamEnumFormatCheckExecutionStatusType",
          ).FORMAT_CHECK_EXECUTION_STATUS_TYPE.COMPLETED,
          formatCheckReturnCode: c,
          formatCheckScore: i,
          formatCheckReason: a,
          formatCheckMimetypeDetected: r,
        };
      return (n != null && (l.formatCheckExtensionDetected = n), l);
    }
    function y(e) {
      return e === "wasm-runtime-error" ||
        e === "wasm-result-not-json" ||
        e === "wasm-invalid-json"
        ? o("WAWebWamEnumFormatCheckExecutionStatusType")
            .FORMAT_CHECK_EXECUTION_STATUS_TYPE.ENGINE_ERROR_RESULT
        : e === "worker-connection-timeout" ||
            e === "worker-connection-runtime-error"
          ? o("WAWebWamEnumFormatCheckExecutionStatusType")
              .FORMAT_CHECK_EXECUTION_STATUS_TYPE.UNEXPECTED_EXCEPTION
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function C(e) {
      return e === "image"
        ? o("WAWebWamEnumFormatCheckClassifierRouteType")
            .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.IMAGE_FILE
        : e === "video" || e === "gif"
          ? o("WAWebWamEnumFormatCheckClassifierRouteType")
              .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.VIDEO_FILE
          : e === "audio"
            ? o("WAWebWamEnumFormatCheckClassifierRouteType")
                .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.PTT_FILE
            : e === "sound-sticker-audio"
              ? o("WAWebWamEnumFormatCheckClassifierRouteType")
                  .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.AUDIO_FILE
              : e === "sticker-pack"
                ? o("WAWebWamEnumFormatCheckClassifierRouteType")
                    .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.STICKER_PACK_FILE
                : e === "document"
                  ? o("WAWebWamEnumFormatCheckClassifierRouteType")
                      .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE.GENERIC_FILE
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function b(e, t, n, r) {
      return (function (e) {
        if (
          e ===
          o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE.CHAT
        ) {
          var a;
          return (a = R(t)) != null
            ? a
            : v(n)
              ? o("WAWebWamEnumFormatCheckSurfaceType")
                  .FORMAT_CHECK_SURFACE_TYPE.AI
              : o("WAWebWamEnumFormatCheckSurfaceType")
                  .FORMAT_CHECK_SURFACE_TYPE.CHAT;
        }
        if (
          e ===
          o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
            .STATUS
        )
          return o("WAWebMediaCryptoEligibilityUtils").isNewsletterMediaType(
            t,
          ) || r
            ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
                .NEWSLETTER_STATUS
            : o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
                .STATUS;
        {
          var i = e;
          return i;
        }
      })(S(e));
    }
    function v(e) {
      return e != null && (e.isBot() || e.isAiHub());
    }
    function S(e) {
      return e ===
        o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
          .CHAT_PERSONAL ||
        e ===
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.CHAT_GROUP ||
        e ===
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.COMMUNITY ||
        e ===
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.BROADCAST ||
        e ===
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.INTEROP ||
        e ===
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.EVENT_COVER
        ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE.CHAT
        : e ===
            o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.STATUS_USER
          ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
              .STATUS
          : e ===
              o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.CHANNEL
            ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
                .NEWSLETTER
            : e ===
                o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                  .STICKER_PICKER
              ? o("WAWebWamEnumFormatCheckSurfaceType")
                  .FORMAT_CHECK_SURFACE_TYPE.STICKER_ASSET
              : e ===
                  o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.BLOKS
                ? o("WAWebWamEnumFormatCheckSurfaceType")
                    .FORMAT_CHECK_SURFACE_TYPE.BLOKS
                : e ===
                      o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                        .STATUS_ADS ||
                    e ===
                      o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                        .WAMO_STATUS ||
                    e ===
                      o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                        .WAMO_BIZ_PROFILE ||
                    e ===
                      o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                        .WAMO_PREFERENCES
                  ? o("WAWebWamEnumFormatCheckSurfaceType")
                      .FORMAT_CHECK_SURFACE_TYPE.WAMO
                  : e ===
                        o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                          .PRODUCT_CATALOG ||
                      e ===
                        o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                          .RICH_ORDER_STATUS
                    ? o("WAWebWamEnumFormatCheckSurfaceType")
                        .FORMAT_CHECK_SURFACE_TYPE.CATALOG
                    : e ===
                        o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
                          .PROFILE_PICTURE
                      ? o("WAWebWamEnumFormatCheckSurfaceType")
                          .FORMAT_CHECK_SURFACE_TYPE.PROFILE
                      : e ===
                            o("WAWebWamEnumDownloadOriginType")
                              .DOWNLOAD_ORIGIN_TYPE.GDPR ||
                          e ===
                            o("WAWebWamEnumDownloadOriginType")
                              .DOWNLOAD_ORIGIN_TYPE.MESSAGE_HISTORY_SYNC ||
                          e ===
                            o("WAWebWamEnumDownloadOriginType")
                              .DOWNLOAD_ORIGIN_TYPE.WA_BACKUP
                        ? o("WAWebWamEnumFormatCheckSurfaceType")
                            .FORMAT_CHECK_SURFACE_TYPE.FILE
                        : e ===
                              o("WAWebWamEnumDownloadOriginType")
                                .DOWNLOAD_ORIGIN_TYPE.P2B ||
                            e ===
                              o("WAWebWamEnumDownloadOriginType")
                                .DOWNLOAD_ORIGIN_TYPE.EVENT_PRESET
                          ? o("WAWebWamEnumFormatCheckSurfaceType")
                              .FORMAT_CHECK_SURFACE_TYPE.UNKNOWN
                          : (function () {
                              throw Error(
                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                  e,
                              );
                            })();
    }
    function R(e) {
      return e === o("WAWebMmsMediaTypes").MEDIA_TYPES.PRODUCT ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.PRODUCT_CATALOG_IMAGE
        ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
            .CATALOG
        : e === o("WAWebMmsMediaTypes").MEDIA_TYPES.PAYMENT_BG_IMAGE
          ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
              .PAYMENTS
          : e === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER_PACK ||
              e === o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_STICKER_PACK
            ? o("WAWebWamEnumFormatCheckSurfaceType").FORMAT_CHECK_SURFACE_TYPE
                .STICKER_ASSET
            : e === o("WAWebMmsMediaTypes").MEDIA_TYPES.MAIBA_FILE
              ? o("WAWebWamEnumFormatCheckSurfaceType")
                  .FORMAT_CHECK_SURFACE_TYPE.AI
              : null;
    }
    l.logDownloadFormatCheck = _;
  },
  98,
);
