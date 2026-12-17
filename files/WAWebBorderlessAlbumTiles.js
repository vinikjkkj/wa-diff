__d(
  "WAWebBorderlessAlbumTiles",
  [
    "WAWebBorderlessMediaParts",
    "WAWebBorderlessPipTracker",
    "WAWebCmd",
    "WAWebFrontendMsgGetters",
    "WAWebMediaDataGetters",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebPipController",
    "react",
    "useWAWebHdChildMsg",
    "useWAWebInMemoryMediaBlobCache",
    "useWAWebListener",
    "useWAWebMediaDataValues",
    "useWAWebMsgValues",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useState;
    function d(e, t, n) {
      return e == null ? null : n ? "media_hd_pair" : m(t);
    }
    function m(e) {
      for (var t of e) if (typeof t == "string") return t;
      return null;
    }
    function p(e, t) {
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
    function _(e, t) {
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
        s = f(a === o("WAWebMsgType").MSG_TYPE.IMAGE ? i : null),
        u = g(e);
      if (a == null || l == null) return "album_not_ready";
      var c = l[0],
        d = l[1],
        m = l[2],
        p = l[3],
        _ = l[4],
        y = l[5],
        C = l[6],
        S = {
          alt: c != null ? c : "",
          height:
            m != null ? m : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
          width:
            _ != null ? _ : o("WAWebBorderlessMediaParts").MEDIA_RATIO_BASE,
        };
      return a === o("WAWebMsgType").MSG_TYPE.VIDEO
        ? h(S, {
            duration: d,
            fullPreviewData: p,
            isInPip: u,
            isUnderCount: t,
            mediaStage: y,
          })
        : b(
            S,
            v({ cachedUrl: s, fullPreviewData: p, mediaStage: y, preview: C }),
          );
    }
    function f(e) {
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
    function g(e) {
      var t,
        n = (t = e == null ? void 0 : e.id.toString()) != null ? t : "",
        a = c(null),
        i = a[0],
        l = a[1],
        s = e == null ? null : r("WAWebPipController");
      return (
        u(function () {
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
    function h(e, t) {
      var n = t.duration,
        r = t.fullPreviewData,
        a = t.isInPip,
        i = t.isUnderCount,
        l = t.mediaStage,
        s = o("WAWebBorderlessMediaParts").getVideoDurationStr("video", n);
      if (s == null) return "media_no_duration";
      if (!i && (a || y.includes(l))) return "media_pip";
      var u = o("WAWebBorderlessMediaParts").getPreviewUrl(
        "video",
        r,
        null,
        l,
        null,
      );
      return C.includes(l) && u != null
        ? babelHelpers.extends({}, e, { src: u, videoDuration: s })
        : "album_not_ready";
    }
    var y = [
        o("WAWebMediaTypes").MediaDataStage.INIT,
        o("WAWebMediaTypes").MediaDataStage.RESOLVED,
      ],
      C = [
        o("WAWebMediaTypes").MediaDataStage.INIT,
        o("WAWebMediaTypes").MediaDataStage.EXISTS,
        o("WAWebMediaTypes").MediaDataStage.RESOLVED,
      ];
    function b(e, t) {
      return t == null
        ? "album_not_ready"
        : babelHelpers.extends({}, e, { src: t });
    }
    function v(e) {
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
    function S(e) {
      var t = [];
      for (var n of e) {
        if (typeof n == "string") return null;
        t.push(n);
      }
      return t;
    }
    var R = 4;
    function L(e, t) {
      u(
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
    function E(e, t, n) {
      var r = e.length > R && t === R - 1 ? e[0] : e[t],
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
    ((l.getAlbumFallbackReason = d),
      (l.useAlbumHasHdPair = p),
      (l.useAlbumTile = _),
      (l.getAlbumItems = S),
      (l.ALBUM_TILES = R),
      (l.useRegroupOnRevoke = L),
      (l.openAlbumAt = E));
  },
  98,
);
