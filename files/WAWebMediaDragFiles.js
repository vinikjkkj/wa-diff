__d(
  "WAWebMediaDragFiles",
  [
    "fbt",
    "WALogger",
    "WAWebCreateFile",
    "WAWebDragAndDropGatingUtils",
    "WAWebFileUtils",
    "WAWebFilenameManager",
    "WAWebForwardDrag",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaOpaqueData",
    "WAWebMediaTypes",
    "WAWebMsgActionCanDownloadMsg",
    "WAWebMsgType",
    "WAWebODS",
    "WAWebOpenMediaMissingDialog",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWamEnumWebcRmrReasonCode",
    "cr:7565",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = new Map([
        [
          o("WAWebMsgType").MSG_TYPE.IMAGE,
          {
            capability: o("WAWebDragAndDropGatingUtils").DragAndDropCapability
              .DragToChat,
            mimePrefix: "image/",
          },
        ],
        [
          o("WAWebMsgType").MSG_TYPE.DOCUMENT,
          {
            capability: o("WAWebDragAndDropGatingUtils").DragAndDropCapability
              .DragFilesToChat,
            mimePrefix: null,
          },
        ],
        [
          o("WAWebMsgType").MSG_TYPE.VIDEO,
          {
            capability: o("WAWebDragAndDropGatingUtils").DragAndDropCapability
              .DragFilesToChat,
            mimePrefix: "video/",
          },
        ],
      ]);
    function p(e, t) {
      var n,
        r = m.get(e.type);
      return (
        r != null &&
        e.isGif !== !0 &&
        !I(e.type, (n = e.mediaData) == null ? void 0 : n.mimetype) &&
        o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
          r.capability,
          t,
        ) &&
        _(e)
      );
    }
    function _(e) {
      return (
        e.mediaData != null &&
        o("WAWebMsgActionCanDownloadMsg").canDownloadMsg(e, !0)
      );
    }
    function f(e) {
      var t;
      return (
        ((t = e.mediaData) == null ? void 0 : t.mediaStage) ===
          o("WAWebMediaTypes").MediaDataStage.RESOLVED || E(e.mediaData) != null
      );
    }
    function g(e) {
      return !m.has(e.type) || !_(e) ? null : L(e, E(e.mediaData));
    }
    function h(e) {
      return (
        o("WAWebForwardDrag").isForwardDrag(e) &&
        o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
          o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragToChat,
        )
      );
    }
    function y(e) {
      if (e == null || !h(e)) return null;
      r("WAWebODS").incr("web.drag_and_drop.drag_to_chat.drop");
      var t = o("WAWebForwardDrag").takeForwardDragMsgs(e);
      return Promise.all(t.map(C)).then(function (e) {
        var n = e
          .map(function (e) {
            var t = e.file;
            return t;
          })
          .filter(Boolean);
        if (n.length === t.length) return n;
        var r = t.filter(function (t, n) {
          return e[n].isUnreadable;
        });
        return (r.length > 0 && S(r), []);
      });
    }
    async function C(t) {
      if (!p(t)) return { file: null, isUnreadable: !1 };
      var n;
      try {
        n = await b(t);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "media drag: the dragged media could not be downloaded",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          { file: null, isUnreadable: !0 }
        );
      }
      if (n == null) return { file: null, isUnreadable: !0 };
      var a = L(t, n);
      return {
        file: a != null && !I(t.type, a.type) ? a : null,
        isUnreadable: !1,
      };
    }
    async function b(e) {
      var t = E(e.mediaData);
      if (t != null) return t;
      var n = await v(e);
      return n != null && k(e.type, n.type)
        ? n
        : (await e.downloadMedia({
            downloadEvenIfExpensive: !0,
            isUserInitiated: !0,
            rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
              .SEND_TO_CHAT,
          }),
          E(e.mediaData));
    }
    async function v(e) {
      try {
        var t,
          a,
          i = await (n("cr:7565") == null
            ? void 0
            : n("cr:7565").registerSavedMediaFileForDragOut(e));
        if (i == null) return null;
        var l = await window.fetch(i);
        return l.ok
          ? new Blob([await l.blob()], {
              type:
                (t = (a = e.mediaData) == null ? void 0 : a.mimetype) != null
                  ? t
                  : "",
            })
          : null;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "media drag: the file the native app saved could not be read",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function S(e) {
      var t = e.find(R);
      if (t != null) {
        r("WAWebOpenMediaMissingDialog")(t);
        return;
      }
      o("WAWebToastManager").ToastManager.open(
        d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    function R(e) {
      var t, n;
      return (
        ((t = e.mediaObject) == null ? void 0 : t.downloadStage) ===
          o("WAWebMediaTypes").DownloadStage.ERROR_MISSING ||
        ((n = e.mediaData) == null ? void 0 : n.mediaStage) ===
          o("WAWebMediaTypes").MediaDataStage.ERROR_MISSING
      );
    }
    function L(e, t) {
      return t != null && k(e.type, t.type)
        ? o("WAWebCreateFile").createFile(
            [t],
            o("WAWebFilenameManager").getDefaultName(e),
            { type: t.type },
          )
        : null;
    }
    function E(e) {
      if (e == null) return null;
      var t = e.filehash,
        n = e.mediaBlob;
      return n instanceof r("WAWebMediaOpaqueData")
        ? n.forceToBlob()
        : n instanceof Blob
          ? n
          : o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(t);
    }
    function k(e, t) {
      var n = m.get(e);
      return n == null
        ? !1
        : n.mimePrefix == null || t.startsWith(n.mimePrefix);
    }
    function I(e, t) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
        t != null &&
        o("WAWebFileUtils").typeFromMimetype(t) !==
          o("WAWebFileUtils").FILETYPE.DOCUMENT
      );
    }
    ((l.isDraggableMediaMsg = p),
      (l.canTakeMediaOut = _),
      (l.isMediaDownloaded = f),
      (l.getCachedMediaFile = g),
      (l.isMediaDrag = h),
      (l.takeMediaDragFiles = y));
  },
  226,
);
