__d(
  "WAWebDownloadVideoThumbnail",
  [
    "WALogger",
    "WAPromiseLoop",
    "WAWebDownloadManager",
    "WAWebDownloadManagerErrors",
    "WAWebExperienceIdWamFields",
    "WAWebImageUtils",
    "WAWebMediaConstants",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaFileErrors",
    "WAWebMediaGetDownloadOriginForMsg",
    "WAWebMediaLoadErrors",
    "WAWebMediaOpaqueData",
    "WAWebMediaPartialVideoSidecarGating",
    "WAWebMmsMediaTypes",
    "WAWebMsgGetters",
    "WAWebMsgModelPropUtils",
    "WAWebSerializeError",
    "WAWebStartMediaDownloadQpl",
    "WAWebThumbnailOutcomeLogger",
    "WAWebURLUtils",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 1,
      p = 1.5;
    async function _(t) {
      var n = t.chat,
        a = t.downloadQpl,
        i = t.isAutomatic,
        l = t.isEncrypted,
        s = t.msg;
      return await o("WAPromiseLoop").promiseLoop(
        async function (t, u, c) {
          try {
            var d = r("WAWebMediaGetDownloadOriginForMsg")(s.unsafe()),
              _ = Math.max(parseInt(s.mediaData.duration, 10), 1),
              f = {
                video: { size: s.mediaData.size, duration: _ },
                secondsToDownload: c === 0 ? m : p,
                streamingSidecar: s.streamingSidecar,
              },
              g = await o(
                "WAWebDownloadManager",
              ).downloadManager.downloadAndMaybeDecrypt({
                directPath: s.directPath,
                encFilehash: s.encFilehash,
                filehash: s.filehash,
                mediaKey: s.mediaKey,
                mediaKeyTimestamp: s.mediaKeyTimestamp,
                mimetype: s.mimetype,
                type: o("WAWebMsgGetters").getIsNewsletterMsg(s.unsafe())
                  ? o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_VIDEO
                  : o("WAWebMmsMediaTypes").MEDIA_TYPES.VIDEO,
                signal: new AbortController().signal,
                userDownloadAttemptCount: 0,
                partialVideoOpts: f,
                isPreload: !0,
                isAutomatic: i,
                chatWid: n == null ? void 0 : n.id,
                isGif: !!s.unsafe().isGif,
                isViewOnce: !!s.isViewOnce,
                msgType: s.type,
                downloadQpl: a,
                downloadOrigin: d,
                experienceIds: o("WAWebExperienceIdWamFields").getExperienceIds(
                  s.unsafe(),
                ),
              }),
              h = new Blob([g], { type: "video/mp4" }),
              y = await o("WAWebImageUtils").generateVideoThumbsAndDuration({
                file: h,
                maxDimensions: [o("WAWebMediaConstants").VIDEO_THUMB_MAX_EDGE],
                debugHint: "downloadVideoThumbnail",
                throwOnBlack: !0,
                logContext: {
                  callsite: "DOWNLOAD_VIDEO_THUMBNAIL",
                  downloadOrigin: o(
                    "WAWebThumbnailOutcomeLogger",
                  ).thumbnailDownloadOriginFromWam(d),
                  isEncrypted: l,
                  mediaType: o(
                    "WAWebThumbnailOutcomeLogger",
                  ).thumbnailMediaTypeFromMsgType(s.type),
                },
              }),
              C = y.thumbs,
              b = C[0];
            t(b);
          } catch (t) {
            if (
              n == null &&
              (t instanceof o("WAWebMediaLoadErrors").UnableToPlayVideoError ||
                t instanceof
                  o("WAWebMediaFileErrors").InconclusivePartialVideo) &&
              c === 0
            ) {
              (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[generateThumbnailFromVideo] retry: ",
                    "",
                  ])),
                r("getErrorSafe")(t).name,
              ),
                a.addAnnotations({ bool: { hasRetry: !0 } }),
                a.addPoint("video_thumbnail_retry_start"));
              return;
            }
            throw t;
          }
        },
        void 0,
      );
    }
    async function f(e) {
      var t = e.chat,
        n = e.isAutomatic,
        a = n === void 0 ? !0 : n,
        i = e.msg,
        l = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "DownloadVideoThumbnail",
        });
      if (!o("WAWebMsgModelPropUtils").isTrustedForAutoDownload(i.unsafe())) {
        l.endFail("untrusted_message", {
          string: { earlyExitReason: "untrusted_message" },
        });
        return;
      }
      if ((t == null ? void 0 : t.isSuspendedOrTerminated()) === !0) {
        l.endFail("suspended_or_terminated_chat", {
          string: { earlyExitReason: "suspended_or_terminated_chat" },
        });
        return;
      }
      var m = i.directPath,
        p = i.encFilehash,
        f = i.filehash;
      if (!f || !m) {
        l.endFail("missing_download_path_or_filehash", {
          string: { earlyExitReason: "missing_download_path_or_filehash" },
        });
        return;
      }
      var g = o("WAWebMediaCryptoEligibilityUtils").isMediaCryptoExpectedForMsg(
        i.unsafe(),
      );
      if (g && !p) {
        l.endFail("missing_encrypted_filehash", {
          string: { earlyExitReason: "missing_encrypted_filehash" },
        });
        return;
      }
      var h = i.mediaData,
        y = h.fullHeight,
        C = h.fullPreviewData,
        b = h.fullWidth;
      if (C && b != null && y != null) {
        l.endSuccess({ string: { downloadResult: "existing_thumbnail" } });
        return;
      }
      var v = i.streamingSidecar;
      if (
        o(
          "WAWebMediaPartialVideoSidecarGating",
        ).isPartialVideoSidecarCheckEnabled() &&
        g &&
        (v == null || v.byteLength === 0)
      ) {
        l.endFail("missing_streaming_sidecar", {
          string: { earlyExitReason: "missing_streaming_sidecar" },
        });
        return;
      }
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "media.downloadVideoThumbnail: start",
          ])),
      );
      try {
        l.addPoint("video_thumbnail_generation_start");
        var S = await _({
          msg: i,
          chat: t,
          downloadQpl: l,
          isAutomatic: a,
          isEncrypted: g,
        });
        (l.addPoint("video_thumbnail_generation_end"),
          l.addPoint("thumbnail_consolidation_start"));
        var R = await r("WAWebMediaOpaqueData").createFromBase64Jpeg(
            r("WAWebURLUtils").parseDataURL(S.url).data,
          ),
          L = r("nullthrows")(
            i.mediaObject,
            "mediaObject cannot be null for thumbnail download",
          ),
          E = {
            fullPreviewData: R,
            fullWidth: S.fullWidth,
            fullHeight: S.fullHeight,
          };
        (L.consolidate(E),
          l.addPoint("thumbnail_consolidation_end"),
          l.endSuccess(),
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "media.downloadVideoThumbnail: success",
              ])),
          ));
      } catch (e) {
        if (
          e instanceof o("WAWebDownloadManagerErrors").AutoDownloadDisabledError
        ) {
          l.endCancel(void 0, { string: { earlyExitReason: "aborted" } });
          return;
        }
        if (
          (l.endFailWithError("download_failed", r("getErrorSafe")(e).message),
          e instanceof o("WAWebImageUtils").BlackVideoThumbnailError)
        ) {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[downloadVideoThumbnail] black thumb, using blur fallback",
              ])),
          );
          return;
        }
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose(
                [
                  `media.downloadVideoThumbnail: error
`,
                  "",
                ],
                ["media.downloadVideoThumbnail: error\\n", ""],
              )),
            r("WAWebSerializeError")(e),
          )
          .verbose();
      }
    }
    l.downloadVideoThumbnail = f;
  },
  98,
);
