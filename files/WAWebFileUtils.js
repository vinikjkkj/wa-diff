__d(
  "WAWebFileUtils",
  [
    "WAWebBlobToArrayBuffer",
    "WAWebBoolFunc",
    "WAWebHeifGating",
    "WAWebMimeTypes",
    "WAWebMsgType",
    "err",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = Object.freeze({
      IMAGE: "image",
      VIDEO: "video",
      AUDIO: "audio",
      DOCUMENT: "document",
      STICKER: "sticker",
      STICKER_PACK: "sticker-pack",
    });
    function s(e) {
      var t = e.webkitSlice ? e.webkitSlice(0, 1) : e.slice(0, 1);
      return o("WAWebBlobToArrayBuffer")
        .blobToArrayBuffer(t)
        .then(function (e) {
          return e.byteLength === 1;
        })
        .catch(o("WAWebBoolFunc").returnFalse);
    }
    function u(e) {
      var t, n;
      return new Promise(function (o, a) {
        ((t = document.createElement("audio")),
          t.addEventListener("loadeddata", o),
          t.addEventListener("error", function () {
            a(r("err")("getAudioDuration: error loading audio"));
          }),
          (t.src = n = URL.createObjectURL(e)));
      })
        .then(function () {
          return ~~t.seekable.end(0);
        })
        .finally(function () {
          n && URL.revokeObjectURL(n);
        });
    }
    function c(t) {
      var n = t.split("/")[0];
      return n === e.IMAGE
        ? e.IMAGE
        : n === e.VIDEO
          ? e.VIDEO
          : n === e.AUDIO
            ? e.AUDIO
            : e.DOCUMENT;
    }
    function d(e) {
      var t = p(e),
        n = o("WAWebMimeTypes").isAllowedDocumentMimetype(g(t), e, !1);
      return n;
    }
    function m(e) {
      return e.replace(/\.+$/, "");
    }
    function p(e) {
      var t = m(e.trimRight()),
        n = t.split(".");
      return n.length > 1 ? n[n.length - 1].toLowerCase() : null;
    }
    async function _(e) {
      if (typeof e.text == "function") return e.text();
      var t = new FileReader();
      if (
        (await new Promise(function (n, o) {
          ((t.onload = n),
            (t.onerror = function (e) {
              o(r("err")("blobToText error: " + String(e)));
            }),
            (t.onabort = function (e) {
              o(r("err")("blobToText abort: " + String(e)));
            }),
            t.readAsText(e));
        }),
        t.result instanceof ArrayBuffer)
      ) {
        var n = new TypeError(
          "blobToText error: Invalid result type: ArrayBuffer",
        );
        throw (n.stack, n);
      }
      if (t.result == null) {
        var o = new TypeError("blobToText: Invalid result type: null");
        throw (o.stack, o);
      }
      return t.result;
    }
    function f(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT;
    }
    function g(e) {
      return e === "hif"
        ? o("WAWebHeifGating").isHeifSupported()
          ? "image/heif"
          : null
        : e == null || r("isStringNullOrEmpty")(e)
          ? null
          : o("WAWebMimeTypes").EXT_TO_MIME == null
            ? void 0
            : o("WAWebMimeTypes").EXT_TO_MIME[e];
    }
    ((l.blobToArrayBuffer = o("WAWebBlobToArrayBuffer").blobToArrayBuffer),
      (l.FILETYPE = e),
      (l.validateBlob = s),
      (l.getAudioDuration = u),
      (l.typeFromMimetype = c),
      (l.getMimeTypeForFilepath = d),
      (l.removeTrailingDots = m),
      (l.getFileExtension = p),
      (l.blobToText = _),
      (l.isDocument = f));
  },
  98,
);
