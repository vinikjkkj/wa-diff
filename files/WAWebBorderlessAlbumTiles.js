__d(
  "WAWebBorderlessAlbumTiles",
  [
    "WAWebBorderlessAlbumTransfer",
    "WAWebBorderlessBubbleRouting",
    "WAWebBorderlessMediaParts",
    "WAWebBorderlessPipTracker",
    "WAWebCmd",
    "WAWebFrontendMsgGetters",
    "WAWebMediaDataGetters",
    "WAWebMediaOpaqueData",
    "WAWebMediaTransferStages",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebPipController",
    "react",
    "useWAWebABPropConfigValue",
    "useWAWebHdChildMsg",
    "useWAWebInMemoryMediaBlobCache",
    "useWAWebListener",
    "useWAWebMediaDataValues",
    "useWAWebMsgValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useEffect,
      d = s.useState,
      m = s.useSyncExternalStore;
    function p(e, t, n, r) {
      return (
        r === void 0 && (r = null),
        e == null ? null : r != null ? r : n ? "media_hd_pair" : _(t)
      );
    }
    function _(e) {
      for (var t of e) if (typeof t == "string") return t;
      return null;
    }
    function f(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        u,
        c,
        d = o("useWAWebHdChildMsg").useHdChildMsg(
          (n = (r = e[0]) == null ? void 0 : r.id) != null ? n : t,
        ),
        m = o("useWAWebHdChildMsg").useHdChildMsg(
          (a = (i = e[1]) == null ? void 0 : i.id) != null ? a : t,
        ),
        p = o("useWAWebHdChildMsg").useHdChildMsg(
          (l = (s = e[2]) == null ? void 0 : s.id) != null ? l : t,
        ),
        _ = o("useWAWebHdChildMsg").useHdChildMsg(
          (u = (c = e[3]) == null ? void 0 : c.id) != null ? u : t,
        );
      return d != null || m != null || p != null || _ != null;
    }
    function g(e) {
      var t = u(
          function (t) {
            var n = e.map(function (e) {
              var n = o("WAWebBorderlessAlbumTransfer").watchTransfer(e, t);
              return (
                e.on("change:type", t),
                function () {
                  (n(), e.off("change:type", t));
                }
              );
            });
            return function () {
              n.forEach(function (e) {
                return e();
              });
            };
          },
          [e],
        ),
        n =
          o("useWAWebABPropConfigValue").useABPropConfigValue(
            "web_album_group_cancel_retry_enabled",
          ) === !0;
      return m(t, function () {
        return h(e, n);
      });
    }
    function h(e, t) {
      return e.some(function (e) {
        return e.mediaData == null;
      })
        ? "missing_media"
        : o("WAWebBorderlessBubbleRouting").canDrawBorderlessAlbumMessage(e)
          ? o("WAWebBorderlessAlbumTransfer").getAlbumTransfer(e, t)
          : "not_drawable";
    }
    function y(e, t, n) {
      var r,
        a = t.allowBlurredVideo,
        i = t.isGrouped;
      n === void 0 && (n = !1);
      var l =
          (r = o("useWAWebMsgValues").useOptionalMsgValues(
            e == null ? void 0 : e.id,
            [
              o("WAWebMsgGetters").getType,
              o("WAWebFrontendMsgGetters").getMediaData,
            ],
          )) != null
            ? r
            : [null, null],
        s = l[0],
        u = l[1],
        c = o("useWAWebMediaDataValues").useOptionalMediaDataValues(u, [
          o("WAWebMediaDataGetters").getAccessibilityLabel,
          o("WAWebMediaDataGetters").getDuration,
          o("WAWebMediaDataGetters").getFullHeight,
          o("WAWebMediaDataGetters").getFullPreviewData,
          o("WAWebMediaDataGetters").getFullWidth,
          o("WAWebMediaDataGetters").getMediaStage,
          o("WAWebMediaDataGetters").getPreview,
        ]),
        d = b(s === o("WAWebMsgType").MSG_TYPE.IMAGE ? u : null),
        m = i && !n,
        p = v(m && s === o("WAWebMsgType").MSG_TYPE.VIDEO ? e : null),
        _ =
          o("useWAWebABPropConfigValue").useABPropConfigValue(
            "web_album_group_cancel_retry_enabled",
          ) === !0;
      if (s == null || c == null) return "album_not_ready";
      var f = c[0],
        g = c[1],
        h = c[2],
        y = c[3],
        R = c[4],
        L = c[5],
        E = c[6];
      if (C(s, h, R)) return "media_hd_pair";
      var I = {
        alt: f != null ? f : "",
        height: h != null ? h : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
        width: R != null ? R : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
      };
      return s === o("WAWebMsgType").MSG_TYPE.VIDEO
        ? S(I, {
            allowBlurredVideo: a,
            duration: g,
            fullPreviewData: y,
            hasAlbumControl: !i && _,
            isInPip: p,
            mediaStage: L,
            offersPip: m,
            preview: E,
          })
        : k(
            I,
            { cachedUrl: d, fullPreviewData: y, mediaStage: L, preview: E },
            _,
          );
    }
    function C(e, t, n) {
      return (
        t != null &&
        n != null &&
        o("WAWebBorderlessMediaParts").getIsHd(
          e === o("WAWebMsgType").MSG_TYPE.VIDEO ? "video" : "photo",
          t,
          n,
        )
      );
    }
    function b(e) {
      var t,
        n =
          (t = o("useWAWebMediaDataValues").useOptionalMediaDataValues(e, [
            o("WAWebMediaDataGetters").getFilehash,
          ])) != null
            ? t
            : [null],
        a = n[0];
      return r("useWAWebInMemoryMediaBlobCache")(a != null ? a : "");
    }
    function v(e) {
      var t,
        n = (t = e == null ? void 0 : e.id.toString()) != null ? t : "",
        a = d(null),
        i = a[0],
        l = a[1],
        s = e == null ? null : r("WAWebPipController");
      return (
        c(function () {
          o("WAWebBorderlessPipTracker").trackPipMessages();
        }, []),
        o("useWAWebListener").useListener(s, n + "_pip_did_open", function () {
          l({ id: n, isOpen: !0 });
        }),
        o("useWAWebListener").useListener(s, n + "_pip_did_close", function () {
          l({ id: n, isOpen: !1 });
        }),
        e == null
          ? !1
          : i != null && i.id === n
            ? i.isOpen
            : o("WAWebBorderlessPipTracker").isMsgIdInPip(n)
      );
    }
    function S(e, t) {
      var n = t.allowBlurredVideo,
        a = t.duration,
        i = t.fullPreviewData,
        l = t.hasAlbumControl,
        s = t.isInPip,
        u = t.mediaStage,
        c = t.offersPip,
        d = t.preview,
        m = o("WAWebBorderlessMediaParts").getVideoDurationStr("video", a);
      if (m == null) return "media_no_duration";
      if (c && (s || L.includes(u))) return "media_pip";
      if (!E.includes(u) && !(l && R(u))) return "album_not_ready";
      var p = o("WAWebBorderlessMediaParts").getPreviewUrl(
        "video",
        i,
        null,
        u,
        null,
      );
      return p != null
        ? babelHelpers.extends({}, e, { src: p, videoDuration: m })
        : !n || !(d instanceof r("WAWebMediaOpaqueData"))
          ? "album_not_ready"
          : babelHelpers.extends({}, e, {
              isPreview: !0,
              src: d.url(),
              videoDuration: m,
            });
    }
    function R(e) {
      return (
        e === o("WAWebMediaTypes").MediaDataStage.NEED_POKE ||
        o("WAWebMediaTransferStages").isDownloadingStage(e)
      );
    }
    var L = [
        o("WAWebMediaTypes").MediaDataStage.INIT,
        o("WAWebMediaTypes").MediaDataStage.RESOLVED,
      ],
      E = [
        o("WAWebMediaTypes").MediaDataStage.INIT,
        o("WAWebMediaTypes").MediaDataStage.EXISTS,
        o("WAWebMediaTypes").MediaDataStage.RESOLVED,
      ];
    function k(e, t, n) {
      var r = I(t);
      if (r != null) return babelHelpers.extends({}, e, { src: r });
      var a = t.fullPreviewData,
        i = t.mediaStage,
        l = t.preview,
        s = n
          ? o("WAWebBorderlessMediaParts").getMediaTransfer(i, !1, "photo")
          : null,
        u =
          s != null
            ? o("WAWebBorderlessMediaParts").getPreviewUrl(
                "photo",
                a,
                l,
                i,
                null,
              )
            : null;
      return u == null
        ? "album_not_ready"
        : babelHelpers.extends({}, e, {
            isPreview: (s == null ? void 0 : s.state) !== "failed",
            src: u,
          });
    }
    function I(e) {
      var t = e.cachedUrl,
        n = e.fullPreviewData,
        r = e.mediaStage,
        a = e.preview;
      return o("WAWebBorderlessMediaParts").READY_MEDIA_STAGES.includes(r)
        ? t != null
          ? t
          : o("WAWebBorderlessMediaParts").getPreviewUrl("photo", n, a, r, null)
        : null;
    }
    function T(e) {
      var t = [];
      for (var n of e) {
        if (typeof n == "string") return null;
        t.push(n);
      }
      return t;
    }
    var D = 4;
    function x(e, t) {
      c(
        function () {
          if (t) {
            var n = function (t, n) {
              n === o("WAWebMsgType").MSG_TYPE.REVOKED &&
                o("WAWebCmd").Cmd.refreshMessages();
            };
            return (
              e.forEach(function (e) {
                e.on("change:type", n);
              }),
              function () {
                e.forEach(function (e) {
                  e.off("change:type", n);
                });
              }
            );
          }
        },
        [t, e],
      );
    }
    function $(e, t, n) {
      var r,
        a = e.length > D && t === D - 1 ? e[0] : e[t],
        i = a != null ? o("WAWebMsgCollection").MsgCollection.get(a.id) : null;
      i != null &&
        ((o("WAWebMsgGetters").getType(i) ===
          o("WAWebMsgType").MSG_TYPE.VIDEO &&
          R((r = i.mediaData) == null ? void 0 : r.mediaStage)) ||
          o("WAWebCmd").Cmd.mediaViewerModal({
            getZoomNode: n,
            highlightedMsgIds: new Set(
              e.map(function (e) {
                return e.id.toString();
              }),
            ),
            msg: i,
          }));
    }
    ((l.getAlbumFallbackReason = p),
      (l.useAlbumHasHdPair = f),
      (l.useAlbumTransferState = g),
      (l.useAlbumTile = y),
      (l.useIsInPip = v),
      (l.getAlbumItems = T),
      (l.ALBUM_TILES = D),
      (l.useRegroupOnRevoke = x),
      (l.openAlbumAt = $));
  },
  98,
);
