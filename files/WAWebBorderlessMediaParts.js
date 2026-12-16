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
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = 1e3,
      d = {
        canPlay: !1,
        isPlaying: !1,
        isRequested: !1,
        pause: r("WAWebNoop"),
        play: r("WAWebNoop"),
        stop: r("WAWebNoop"),
      };
    function m(e, t) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? "photo"
        : t
          ? "gif"
          : "video";
    }
    function p(e, t) {
      return e === "video" && parseInt(t, 10)
        ? o("WAWebClock").Clock.durationStr(t)
        : null;
    }
    function _(e) {
      var t = e.durationStr,
        n = e.hasHdChild,
        r = e.mediaKind,
        o = e.mediaStage,
        a = e.mediaTransfer,
        i = e.previewUrl;
      if (i == null) return "media_no_preview";
      if (n) return "media_hd_pair";
      var l = r === "video" ? f(t, o) : null;
      return l != null
        ? l
        : r !== "photo" && L.includes(o)
          ? "media_not_downloaded"
          : a == null && !E.includes(o)
            ? "media_not_ready"
            : null;
    }
    function f(e, t) {
      return e == null
        ? "media_no_duration"
        : t === o("WAWebMediaTypes").MediaDataStage.RESOLVED
          ? "media_pip"
          : null;
    }
    function g(e) {
      var t = e.accessibilityLabel,
        n = e.aspectRatio,
        r = e.fullHeight,
        o = e.fullWidth,
        a = e.src;
      return {
        alt: t != null ? t : "",
        height: r != null ? r : c,
        src: a,
        width: o != null ? o : Math.round(c * (n > 0 ? n : 1)),
      };
    }
    function h(e, t, n) {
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
    function y(e) {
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
    function C(e, t, n) {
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
              progress: (r = b(a, i)) != null ? r : void 0,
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
    function b(e, t) {
      return t == null || t <= 0 || e == null || e <= 0
        ? null
        : Math.min(1, e / t);
    }
    function v(e) {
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
              a === "photo" ? { getZoomNode: R(r), msg: e } : { msg: e },
            );
        };
      if (i != null) {
        var c = i.action,
          d =
            c == null
              ? void 0
              : function () {
                  T(l, c);
                };
        return babelHelpers.extends({}, s, {
          keyActivation: S(a, d, u),
          onTransferPress: d,
        });
      }
      var m = (t = s.onPlay) != null ? t : u,
        p = S(a, m, u);
      return n.isPlaying
        ? babelHelpers.extends({}, s, { keyActivation: p })
        : babelHelpers.extends({}, s, {
            keyActivation: p,
            onPlayVideo: a === "video" ? u : void 0,
            onPress: m,
          });
    }
    function S(e, t, n) {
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
    function R(e) {
      return function (t) {
        var n = e == null ? void 0 : e(t);
        return n != null && typeof n != "boolean" && "getImgNode" in n
          ? n.getImgNode()
          : null;
      };
    }
    var L = [
        o("WAWebMediaTypes").MediaDataStage.INIT,
        o("WAWebMediaTypes").MediaDataStage.EXISTS,
      ],
      E = [
        o("WAWebMediaTypes").MediaDataStage.RESOLVED,
        o("WAWebMediaTypes").MediaDataStage.PROGRESSIVE_READY,
      ];
    function k(e, t, n) {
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
                ? { action: I(n, e), isUploading: !0, state: "inProgress" }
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
    function I(e, t) {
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
    function T(e, t) {
      var n = o("WAWebMsgCollection").MsgCollection.get(e.id);
      if (n != null)
        e: {
          if (t === "download") {
            n.forceDownloadMediaEvenIfExpensive().catch(
              D("borderless-media-download-failed"),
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
            n.resumeUpload().catch(D("borderless-media-resume-upload-failed"));
            break e;
          }
          if (t === "resumeRemoteUpload") {
            n.resumeRemoteUpload().catch(
              D("borderless-media-resume-remote-upload-failed"),
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
    }
    function D(t) {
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
    function x(e, t, n, a, i) {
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
    ((l.MEDIA_RATIO_BASE = c),
      (l.NO_GIF_PLAYBACK = d),
      (l.getMediaKind = m),
      (l.getVideoDurationStr = p),
      (l.getMediaFallbackReason = _),
      (l.getMediaImage = g),
      (l.getIsHd = h),
      (l.getBorderlessMedia = y),
      (l.getTransfer = C),
      (l.getMediaHandlers = v),
      (l.READY_MEDIA_STAGES = E),
      (l.getMediaTransfer = k),
      (l.getPreviewUrl = x));
  },
  98,
);
