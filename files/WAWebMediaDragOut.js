__d(
  "WAWebMediaDragOut",
  [
    "WALogger",
    "WAWebDragAndDropGatingUtils",
    "WAWebDualUploadsPreferredMsg",
    "WAWebFilenameManager",
    "WAWebHarmfulFileWarningGate",
    "WAWebMediaDragFiles",
    "WAWebMediaStore",
    "WAWebMsgType",
    "WAWebUA",
    "WAWebWamEnumWebcRmrReasonCode",
    "cr:7565",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "DownloadURL",
      u = 6e4,
      c = 10 * 6e4,
      d = 9 * 6e4,
      m = "application/octet-stream",
      p = new Set(["library-ms", "lnk", "scf", "searchconnector-ms", "url"]),
      _ = null,
      f = null,
      g = new Set();
    function h(e) {
      return C(e) && T(e) != null;
    }
    function y(e) {
      var t = C(e) ? T(e) : null;
      return t == null ? [] : D(e, t);
    }
    function C(e) {
      return (
        (e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
          e.type === o("WAWebMsgType").MSG_TYPE.VIDEO) &&
        b() &&
        !v(o("WAWebFilenameManager").getDefaultName(e))
      );
    }
    function b() {
      return (
        o("WAWebUA").UA.isBlink &&
        (o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.WINDOWS ||
          o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC) &&
        (n("cr:7565") == null || n("cr:7565").canAllowDragOutDownload()) &&
        o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
          o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragFilesOut,
        )
      );
    }
    function v(e) {
      for (var t = e.length; t > 0 && (e[t - 1] === "." || e[t - 1] === " "); )
        t--;
      var n = e.slice(0, t),
        r = n.lastIndexOf(".");
      return r !== -1 && p.has(n.slice(r + 1).toLowerCase());
    }
    function S(e) {
      return C(e) ? E(e) : Promise.resolve();
    }
    function R(e) {
      return E(e);
    }
    function L(e) {
      return T(e) != null;
    }
    function E(t) {
      var n,
        a = (n = t.mediaData) == null ? void 0 : n.filehash;
      return a == null ||
        g.has(a) ||
        !o("WAWebMediaDragFiles").canTakeMediaOut(t) ||
        L(t)
        ? Promise.resolve()
        : (g.add(a),
          k(t, a)
            .catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "media drag-out: the stored media could not be read back",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            })
            .finally(function () {
              g.delete(a);
            }));
    }
    async function k(e, t) {
      var a;
      if (await o("WAWebMediaStore").LruMediaStore.has(t)) {
        await e.downloadMedia({
          downloadEvenIfExpensive: !1,
          isUserInitiated: !0,
          rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
            .DOCUMENT_DOWNLOAD,
        });
        return;
      }
      var i = r("justknobx")._("8497"),
        l = i
          ? n("cr:7565") == null ||
            (a = n("cr:7565").getMediaFileInfo(e)) == null
            ? void 0
            : a.target
          : null;
      if (!(i && l == null)) {
        var s = await (n("cr:7565") == null
          ? void 0
          : n("cr:7565").registerSavedMediaFileForDragOut(e));
        s != null && I(s, t, l);
      }
    }
    function I(e, t, n) {
      var r = { filehash: t, target: n, url: e };
      ((f = r),
        self.setTimeout(function () {
          f === r && (f = null);
        }, d));
    }
    function T(e) {
      var t,
        n,
        r = o("WAWebMediaDragFiles").getCachedMediaFile(e);
      if (r != null) return { type: "page", file: r };
      var a = f;
      return a != null &&
        a.filehash === ((t = e.mediaData) == null ? void 0 : t.filehash) &&
        o("WAWebMediaDragFiles").canTakeMediaOut(e)
        ? {
            type: "native",
            name: o("WAWebFilenameManager").getDefaultName(e),
            target:
              (n = a.target) != null
                ? n
                : o("WAWebDualUploadsPreferredMsg").getPreferredMediaMsg(e),
            url: a.url,
          }
        : null;
    }
    function D(e, t) {
      var n = t.type === "native" && t.target !== e ? [e, t.target] : [e];
      return n.filter(function (e) {
        return o("WAWebHarmfulFileWarningGate").needsHarmfulFileWarning(e);
      });
    }
    function x(e, t) {
      var n = C(t) ? T(t) : null;
      if (!(n == null || D(t, n).length > 0)) {
        P();
        var r = (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.type === "page" &&
              "file" in e
            ) {
              var t = e.file;
              return { name: t.name, url: $(t) };
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.type === "native" &&
              "name" in e &&
              "url" in e
            ) {
              var n = e.name,
                r = e.url;
              return { name: n, url: r };
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(n),
          o = r.name,
          a = r.url;
        e.setData(s, m + ":" + o + ":" + a);
      }
    }
    function $(e) {
      var t = window.URL.createObjectURL(e.slice(0, e.size, m));
      return (
        (_ = t),
        n("cr:7565") == null || n("cr:7565").allowDragOutDownload(t),
        self.setTimeout(function () {
          return window.URL.revokeObjectURL(t);
        }, c),
        t
      );
    }
    function P() {
      var e = _;
      e != null &&
        ((_ = null),
        self.setTimeout(function () {
          return window.URL.revokeObjectURL(e);
        }, u));
    }
    ((l.DOWNLOAD_URL_DRAG_TYPE = s),
      (l.DRAG_OUT_URL_LIFETIME_MS = u),
      (l.DRAG_OUT_URL_MAX_LIFETIME_MS = c),
      (l.NATIVE_DRAG_OUT_URL_LIFETIME_MS = d),
      (l.canDragMediaOut = h),
      (l.getUnacceptedDragOutMsgs = y),
      (l.isDragOutMedia = C),
      (l.isDragFilesOutAvailable = b),
      (l.prepareMediaDragOut = S),
      (l.prepareMediaDragToChat = R),
      (l.hasPreparedMediaFile = L),
      (l.addMediaDragOut = x),
      (l.endMediaDragOut = P));
  },
  98,
);
