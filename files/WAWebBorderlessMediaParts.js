__d(
  "WAWebBorderlessMediaParts",
  [
    "WALogger",
    "WAWebClock",
    "WAWebCmd",
    "WAWebHDMediaUtils",
    "WAWebL10nFilesize",
    "WAWebMediaOpaqueData",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgType",
    "WAWebNoop",
    "getErrorSafe",
    "isStringNullOrEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = {
        canPlay: !1,
        isPlaying: !1,
        isRequested: !1,
        pause: r("WAWebNoop"),
        play: r("WAWebNoop"),
        stop: r("WAWebNoop"),
      };
    function d(e, t) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? "photo"
        : t
          ? "gif"
          : "video";
    }
    function m(e, t) {
      return e === "video" && parseInt(t, 10)
        ? o("WAWebClock").Clock.durationStr(t)
        : null;
    }
    function p(e) {
      var t = e.durationStr,
        n = e.mediaKind,
        r = e.mediaStage,
        o = e.mediaTransfer,
        a = e.previewUrl;
      if (a == null) return "media_no_preview";
      var i = n === "video" ? _(t, r) : null;
      return i != null
        ? i
        : n !== "photo" && R.includes(r)
          ? "media_not_downloaded"
          : o == null && !L.includes(r)
            ? "media_not_ready"
            : null;
    }
    function _(e, t) {
      return e == null
        ? "media_no_duration"
        : t === o("WAWebMediaTypes").MediaDataStage.RESOLVED
          ? "media_pip"
          : null;
    }
    function f(e) {
      var t = e.accessibilityLabel,
        n = e.aspectRatio,
        r = e.fullHeight,
        o = e.fullWidth,
        a = e.src;
      return {
        alt: t != null ? t : "",
        height: r != null ? r : u,
        src: a,
        width: o != null ? o : Math.round(u * (n > 0 ? n : 1)),
      };
    }
    function g(e, t, n) {
      return e === "photo"
        ? o("WAWebHDMediaUtils").isHdPhoto(t, n)
        : e === "video"
          ? o("WAWebHDMediaUtils").isHdVideo(t, n)
          : e === "gif"
            ? !1
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function h(e) {
      var t = e.durationStr,
        n = e.handlers,
        o = e.image,
        a = e.isHd,
        i = e.mediaKind,
        l = e.player,
        s = e.transfer,
        u = { image: o, onPress: n.onPress, transfer: s != null ? s : void 0 };
      return i === "photo"
        ? babelHelpers.extends({}, u, { isHd: a, kind: "photo" })
        : i === "video"
          ? babelHelpers.extends({}, u, {
              isHd: a,
              kind: "video",
              onPlayVideo: n.onPlayVideo,
              videoDuration: r("nullthrows")(t),
            })
          : i === "gif"
            ? babelHelpers.extends({}, u, {
                kind: "gif",
                onPlay: n.onPlay,
                player: l,
              })
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    i,
                );
              })();
    }
    function y(e, t, n) {
      var r,
        a = n.loadedSize,
        i = n.size;
      if (e == null) return null;
      var l = t != null ? t : void 0,
        s =
          i != null && i > 0
            ? o("WAWebL10nFilesize").getL10nFilesize(i)
            : void 0;
      return e.state === "downloadable"
        ? { onPress: l, sizeLabel: s, state: "downloadable" }
        : e.state === "inProgress"
          ? {
              isUploading: e.isUploading,
              onPress: l,
              progress: (r = C(a, i)) != null ? r : void 0,
              state: "inProgress",
            }
          : e.state === "failed"
            ? { onPress: l, sizeLabel: s, state: "failed" }
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.state,
                );
              })();
    }
    function C(e, t) {
      return t == null || t <= 0 || e == null || e <= 0
        ? null
        : Math.min(1, e / t);
    }
    function b(e) {
      var t,
        n = e.gif,
        r = e.isMsgVisible,
        a = e.mediaKind,
        i = e.mediaTransfer,
        l = e.msg,
        s = n.canPlay && !n.isPlaying ? { onPlay: n.play } : {},
        u = function () {
          var e = o("WAWebMsgCollection").MsgCollection.get(l.id);
          e != null &&
            o("WAWebCmd").Cmd.mediaViewerModal(
              a === "photo" ? { getZoomNode: S(r), msg: e } : { msg: e },
            );
        };
      if (i != null) {
        var c = i.action,
          d =
            c == null
              ? void 0
              : function () {
                  I(l, c);
                };
        return babelHelpers.extends({}, s, {
          keyActivation: v(a, d, u),
          onPress: i.state === "downloadable" ? d : void 0,
          onTransferPress: d,
        });
      }
      var m = (t = s.onPlay) != null ? t : u,
        p = v(a, m, u);
      return n.isPlaying
        ? babelHelpers.extends({}, s, { keyActivation: p })
        : babelHelpers.extends({}, s, {
            keyActivation: p,
            onPlayVideo: a === "video" ? u : void 0,
            onPress: m,
          });
    }
    function v(e, t, n) {
      return e === "photo"
        ? null
        : e === "video"
          ? n
          : e === "gif"
            ? t != null
              ? t
              : null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function S(e) {
      return function (t) {
        var n = e == null ? void 0 : e(t);
        return n != null && typeof n != "boolean" && "getImgNode" in n
          ? n.getImgNode()
          : null;
      };
    }
    var R = [
        (s = o("WAWebMediaTypes")).MediaDataStage.INIT,
        s.MediaDataStage.EXISTS,
      ],
      L = [s.MediaDataStage.RESOLVED, s.MediaDataStage.PROGRESSIVE_READY];
    function E(e, t, n) {
      return e === o("WAWebMediaTypes").MediaDataStage.INIT ||
        e === o("WAWebMediaTypes").MediaDataStage.EXISTS ||
        e === o("WAWebMediaTypes").MediaDataStage.NEED_POKE
        ? { action: "download", isUploading: !1, state: "downloadable" }
        : e === o("WAWebMediaTypes").MediaDataStage.FETCHING
          ? { action: "cancelDownload", isUploading: !1, state: "inProgress" }
          : e === o("WAWebMediaTypes").MediaDataStage.DECRYPTING
            ? { action: null, isUploading: !1, state: "inProgress" }
            : e === o("WAWebMediaTypes").MediaDataStage.UPLOADING
              ? { action: "cancelUpload", isUploading: !0, state: "inProgress" }
              : e === o("WAWebMediaTypes").MediaDataStage.FINALIZING ||
                  e === o("WAWebMediaTypes").MediaDataStage.REUPLOADING
                ? { action: k(n, e), isUploading: !0, state: "inProgress" }
                : e === o("WAWebMediaTypes").MediaDataStage.PREPARING ||
                    e === o("WAWebMediaTypes").MediaDataStage.REMOTE_UPLOADING
                  ? { action: null, isUploading: !0, state: "inProgress" }
                  : e === o("WAWebMediaTypes").MediaDataStage.SENDING
                    ? t
                      ? null
                      : { action: null, isUploading: !0, state: "inProgress" }
                    : e === o("WAWebMediaTypes").MediaDataStage.NEED_UPLOAD
                      ? {
                          action: "resumeUpload",
                          isUploading: !1,
                          state: "failed",
                        }
                      : e ===
                          o("WAWebMediaTypes").MediaDataStage.REMOTE_NEED_UPLOAD
                        ? {
                            action: "resumeRemoteUpload",
                            isUploading: !1,
                            state: "failed",
                          }
                        : null;
    }
    function k(e, t) {
      return e === "photo"
        ? "cancelUpload"
        : e === "video"
          ? t === o("WAWebMediaTypes").MediaDataStage.FINALIZING
            ? "cancelUpload"
            : null
          : e === "gif"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function I(e, t) {
      var n = o("WAWebMsgCollection").MsgCollection.get(e.id);
      if (n != null)
        e: {
          if (t === "download") {
            n.forceDownloadMediaEvenIfExpensive().catch(
              T("borderless-media-download-failed"),
            );
            break e;
          }
          if (t === "cancelDownload") {
            n.cancelDownload();
            break e;
          }
          if (t === "cancelUpload") {
            n.cancelUpload();
            break e;
          }
          if (t === "resumeUpload") {
            n.resumeUpload().catch(T("borderless-media-resume-upload-failed"));
            break e;
          }
          if (t === "resumeRemoteUpload") {
            n.resumeRemoteUpload().catch(
              T("borderless-media-resume-remote-upload-failed"),
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
    }
    function T(t) {
      return function (n) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Borderless media transfer failed: ",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(n))
          .sendLogs(t);
      };
    }
    function D(e, t, n, a, i) {
      var l = t instanceof r("WAWebMediaOpaqueData") ? t.url() : null;
      return e === "video" || l != null
        ? l
        : n instanceof r("WAWebMediaOpaqueData")
          ? n.url()
          : e === "photo" &&
              a === o("WAWebMediaTypes").MediaDataStage.RESOLVED &&
              !r("isStringNullOrEmpty")(i)
            ? i
            : null;
    }
    ((l.MEDIA_RATIO_BASE = u),
      (l.NO_GIF_PLAYBACK = c),
      (l.getMediaKind = d),
      (l.getVideoDurationStr = m),
      (l.getMediaFallbackReason = p),
      (l.getMediaImage = f),
      (l.getIsHd = g),
      (l.getBorderlessMedia = h),
      (l.getTransfer = y),
      (l.getMediaHandlers = b),
      (l.READY_MEDIA_STAGES = L),
      (l.getMediaTransfer = E),
      (l.getPreviewUrl = D));
  },
  98,
);
