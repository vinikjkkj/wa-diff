__d(
  "WAWebBorderlessAlbumTiles",
  [
    "WAWebBorderlessAlbumTransfer",
    "WAWebBorderlessBubbleRouting",
    "WAWebBorderlessMediaParts",
    "WAWebBorderlessPipTracker",
    "WAWebCmd",
    "WAWebDualUploadsPreferredMsg",
    "WAWebFrontendMsgGetters",
    "WAWebMediaDataGetters",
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
          ? o("WAWebBorderlessAlbumTransfer").isAlbumTransferPending(e, t) ||
            (t && y(e))
            ? "pending"
            : "done"
          : "not_drawable";
    }
    function y(e) {
      return e.slice(D).some(function (e) {
        return o("WAWebDualUploadsPreferredMsg").getHdChildMsg(e) != null;
      });
    }
    function C(e, t) {
      var n,
        r =
          (n = o("useWAWebMsgValues").useOptionalMsgValues(
            e == null ? void 0 : e.id,
            [
              o("WAWebMsgGetters").getType,
              o("WAWebFrontendMsgGetters").getMediaData,
            ],
          )) != null
            ? n
            : [null, null],
        a = r[0],
        i = r[1],
        l = o("useWAWebMediaDataValues").useOptionalMediaDataValues(i, [
          o("WAWebMediaDataGetters").getAccessibilityLabel,
          o("WAWebMediaDataGetters").getDuration,
          o("WAWebMediaDataGetters").getFullHeight,
          o("WAWebMediaDataGetters").getFullPreviewData,
          o("WAWebMediaDataGetters").getFullWidth,
          o("WAWebMediaDataGetters").getMediaStage,
          o("WAWebMediaDataGetters").getPreview,
        ]),
        s = v(a === o("WAWebMsgType").MSG_TYPE.IMAGE ? i : null),
        u = S(e);
      if (a == null || l == null) return "album_not_ready";
      var c = l[0],
        d = l[1],
        m = l[2],
        p = l[3],
        _ = l[4],
        f = l[5],
        g = l[6];
      if (b(a, m, _)) return "media_hd_pair";
      var h = {
        alt: c != null ? c : "",
        height: m != null ? m : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
        width: _ != null ? _ : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
      };
      return a === o("WAWebMsgType").MSG_TYPE.VIDEO
        ? R(h, {
            duration: d,
            fullPreviewData: p,
            isInPip: u,
            isUnderCount: t,
            mediaStage: f,
          })
        : k(
            h,
            I({ cachedUrl: s, fullPreviewData: p, mediaStage: f, preview: g }),
          );
    }
    function b(e, t, n) {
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
    function v(e) {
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
    function S(e) {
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
    function R(e, t) {
      var n = t.duration,
        r = t.fullPreviewData,
        a = t.isInPip,
        i = t.isUnderCount,
        l = t.mediaStage,
        s = o("WAWebBorderlessMediaParts").getVideoDurationStr("video", n);
      if (s == null) return "media_no_duration";
      if (!i && (a || L.includes(l))) return "media_pip";
      var u = o("WAWebBorderlessMediaParts").getPreviewUrl(
        "video",
        r,
        null,
        l,
        null,
      );
      return E.includes(l) && u != null
        ? babelHelpers.extends({}, e, { src: u, videoDuration: s })
        : "album_not_ready";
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
    function k(e, t) {
      return t == null
        ? "album_not_ready"
        : babelHelpers.extends({}, e, { src: t });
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
      var r = e.length > D && t === D - 1 ? e[0] : e[t],
        a = r != null ? o("WAWebMsgCollection").MsgCollection.get(r.id) : null;
      a != null &&
        o("WAWebCmd").Cmd.mediaViewerModal({
          getZoomNode: n,
          highlightedMsgIds: new Set(
            e.map(function (e) {
              return e.id.toString();
            }),
          ),
          msg: a,
        });
    }
    ((l.getAlbumFallbackReason = p),
      (l.useAlbumHasHdPair = f),
      (l.useAlbumTransferState = g),
      (l.useAlbumTile = C),
      (l.getAlbumItems = T),
      (l.ALBUM_TILES = D),
      (l.useRegroupOnRevoke = x),
      (l.openAlbumAt = $));
  },
  98,
);
