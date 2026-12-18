__d(
  "WAWebHeifToJpeg",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebABProps",
    "WAWebCanvasUtils",
    "WAWebCreateFile",
    "WAWebFileUtils",
    "WAWebHeifAttachment",
    "WAWebHeifGating",
    "WAWebImageGeometry",
    "WAWebMediaGatingUtils",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebPromiseQueue",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("JSResourceForInteraction")("WAWebHeifDecoder").__setRef(
        "WAWebHeifToJpeg",
      ),
      m = 8192,
      p = 6e4,
      _ = new (o("WAWebPromiseQueue").PromiseQueue)(),
      f = !1;
    async function g(t) {
      var n = t.file,
        r = t.filename,
        a = t.fileOrigin,
        i = t.preserveAlpha,
        l = t.supportsDocument,
        u = await o("WAWebHeifAttachment").classifyOriginalHeifAttachment({
          file: n,
          fileOrigin: a,
          supportsDocument: l,
        });
      if (u == null || !C(i)) return u;
      try {
        var c = await _.enqueue(function () {
          return b(n);
        });
        return c == null
          ? u
          : c.size >
              o("WAWebMediaGatingUtils").getUploadLimit(
                o("WAWebFileUtils").FILETYPE.IMAGE,
                a,
              )
            ? (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "HEIF JPEG exceeds the image upload limit; using original attachment",
                  ])),
              ),
              u)
            : {
                file: o("WAWebCreateFile").createFile(
                  [c],
                  h(r == null || r === "" ? n.name : r),
                  { type: "image/jpeg" },
                ),
                mimetype: "image/jpeg",
                type: o("WAWebFileUtils").FILETYPE.IMAGE,
              };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "HEIF conversion failed; using original attachment",
                ])),
            )
            .catching(y(e))
            .sendLogs("heif-to-jpeg-conversion-failed"),
          u
        );
      }
    }
    function h(e) {
      return /\.(hif|heic|heif)$/i.test(e)
        ? e.replace(/\.(hif|heic|heif)$/i, ".jpg")
        : e + ".jpg";
    }
    function y(e) {
      var t = r("getErrorSafe")(e).message,
        n = new Set([
          "HEIF conversion: timed out",
          "HEIF conversion: JPEG encoding failed",
          "HEIF conversion: no canvas context",
          "HEIF conversion: invalid image dimensions",
        ]);
      return r("err")(
        n.has(t) ? t : "HEIF conversion: decoder or canvas unavailable",
      );
    }
    function C(e) {
      return !e && o("WAWebHeifGating").isHeifToJpegConversionEnabled();
    }
    function b(e) {
      var t = new AbortController();
      return o("WAPromiseTimeout")
        .promiseTimeout(v(e, t.signal), p, "HEIF conversion: timed out")
        .finally(function () {
          return t.abort();
        });
    }
    async function v(e, t) {
      var n = await S(e, t);
      if (n == null) return null;
      try {
        return t.aborted ? null : await E(n);
      } finally {
        n.close();
      }
    }
    async function S(e, t) {
      try {
        return await createImageBitmap(e);
      } catch (e) {
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "Native HEIF decode failed; trying the OS WebCodecs decoder",
            ])),
        );
      }
      if (f || t.aborted) return null;
      var n = await R(t);
      if (t.aborted) return null;
      var r = await n.decodeHeif(e, t);
      return t.aborted ? (r == null || r.close(), null) : r;
    }
    async function R(e) {
      var t = d.load(),
        n = !1,
        r = function () {
          n || L(t);
        };
      e.addEventListener("abort", r);
      try {
        var o = await t;
        return ((n = !0), o);
      } catch (e) {
        throw (L(t), e);
      } finally {
        e.removeEventListener("abort", r);
      }
    }
    function L(e) {
      ((f = !0),
        e.then(function () {
          f = !1;
        }, r("WAWebNoop")));
    }
    async function E(e) {
      var t = I(e.width, e.height);
      if (t == null) return null;
      var n = o("WAWebCanvasUtils").createCanvas(t.width, t.height);
      try {
        var a = k(n);
        ((a.imageSmoothingQuality = "high"),
          a.drawImage(e, 0, 0, t.width, t.height),
          (a.globalCompositeOperation = "destination-over"),
          o("WAWebCanvasUtils").fillBackgroundWithGray(n));
        var i = await o("WAWebCanvasUtils")
          .canvasToBlob(n)
          .catch(o("WAWebNullFunc").returnNull);
        if ((i == null ? void 0 : i.type) !== "image/jpeg")
          throw r("err")("HEIF conversion: JPEG encoding failed");
        return i;
      } finally {
        ((n.width = 0), (n.height = 0));
      }
    }
    function k(e) {
      var t = e.getContext("2d");
      if (t == null) throw r("err")("HEIF conversion: no canvas context");
      return t;
    }
    function I(e, t) {
      if (
        !Number.isSafeInteger(e) ||
        !Number.isSafeInteger(t) ||
        e <= 0 ||
        t <= 0
      )
        throw r("err")("HEIF conversion: invalid image dimensions");
      if (e > m || t > m)
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "HEIF exceeds JPEG conversion dimensions; using original attachment",
              ])),
          ),
          null
        );
      var n = o("WAWebImageGeometry").boundHeightWidth(
        t,
        e,
        o("WAWebABProps").getABPropConfigValue("web_image_max_hd_edge"),
      );
      return { width: Math.round(n.width), height: Math.round(n.height) };
    }
    l.maybePrepareHeifAttachment = g;
  },
  98,
);
