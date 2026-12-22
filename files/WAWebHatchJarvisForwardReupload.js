__d(
  "WAWebHatchJarvisForwardReupload",
  [
    "WACryptoSha256",
    "WALogger",
    "WAWebFetchRichResponseMediaBytes",
    "WAWebFileUtils",
    "WAWebHatchJarvisForwardMedia",
    "WAWebMediaGetUploadOriginForChat",
    "WAWebUnifiedResponseUtils",
    "WAWebUploadRichResponseForwardMedia",
    "WAWebWamEnumDownloadOriginType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e4,
      d = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, "Jarvis forward media failed: " + t) || this),
            (n.name = "HatchJarvisForwardError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    function m(e, t) {
      t === void 0 && (t = []);
      var n = new AbortController(),
        r = n.signal,
        o = null,
        a = null;
      return {
        required: function () {
          return (
            o != null ||
              (o = Promise.all(
                e.map(function (e) {
                  return f(e, r);
                }),
              )),
            o
          );
        },
        thumbnails: function () {
          return (
            a != null ||
              (a = t.map(function (e) {
                return f(e, r).catch(y);
              })),
            a
          );
        },
      };
    }
    function p(e) {
      return e.required();
    }
    async function _(t) {
      var n = t.chat,
        r = t.media;
      try {
        var a = r.required(),
          i = r.thumbnails(),
          l = await g(await a, n);
        return [].concat(l, await h(i, n));
      } catch (t) {
        var s = t instanceof d ? t : new d("upload_failed");
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[hatch-jarvis-forward] media reupload failed: ",
                  "",
                ])),
              s.reason,
            )
            .sendLogs("hatch-jarvis-forward-reupload-failed"),
          s
        );
      }
    }
    async function f(e, t) {
      var n,
        r = e.descriptor,
        a = e.ref,
        i = await o(
          "WAWebFetchRichResponseMediaBytes",
        ).fetchRichResponseMediaBytes(
          r,
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
            .CHAT_PERSONAL,
          t,
        );
      if (i == null) throw new d("missing_download");
      var l = await o("WAWebFileUtils").blobToArrayBuffer(i.blob),
        s = new Uint8Array(await o("WACryptoSha256").sha256(l)),
        u = (n = a.envelopeFilehash) != null ? n : r.filehash;
      if (u == null || !o("WAWebHatchJarvisForwardMedia").matchesHash(u, s))
        throw new d("source_hash");
      return { buffer: l, fileSha256: u, ref: a };
    }
    async function g(e, t) {
      if (e.length === 0) return [];
      var n = await b(e[0], t);
      return [n].concat(await g(e.slice(1), t));
    }
    async function h(e, t) {
      var n = new AbortController(),
        o = self.setTimeout(function () {
          return n.abort();
        }, c),
        a = new Promise(function (e) {
          return n.signal.addEventListener(
            "abort",
            function () {
              return e();
            },
            { once: !0 },
          );
        }),
        i = [],
        l = new Set(),
        s = e.map(async function (e, r) {
          var o = await e;
          (l.add(r),
            o != null &&
              !n.signal.aborted &&
              (i[r] = await b(o, t, n.signal).catch(function (e) {
                return n.signal.aborted ? C(e) : y(e);
              })));
        });
      return (
        await Promise.race([Promise.all(s), a]),
        self.clearTimeout(o),
        e.forEach(function (e, t) {
          l.has(t) || C(r("err")("Thumbnail download still pending"));
        }),
        n.abort(),
        i.filter(Boolean)
      );
    }
    function y(e) {
      var t = e instanceof d ? e.reason : "upload_failed";
      return (
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-jarvis-forward] thumbnail left out: ",
                "",
              ])),
            t,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-jarvis-forward-thumbnail-skipped"),
        null
      );
    }
    function C(e) {
      return (
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-jarvis-forward] thumbnail left out: thumbnail_deadline",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-jarvis-forward-thumbnail-deadline"),
        null
      );
    }
    async function b(e, t, n) {
      var a = e.buffer,
        i = e.fileSha256,
        l = e.ref,
        s;
      try {
        s = await o(
          "WAWebUploadRichResponseForwardMedia",
        ).uploadRichResponseForwardMedia({
          buffer: a,
          entryPoint: "HatchJarvisForward",
          fileSha256: i,
          mediaType: l.family,
          mimetype: l.mimeType,
          signal: n,
          uploadOrigin: r("WAWebMediaGetUploadOriginForChat")(t),
        });
      } catch (e) {
        throw new d(
          e instanceof
            o("WAWebUploadRichResponseForwardMedia")
              .RichResponseForwardUploadError
            ? e.reason
            : "upload_failed",
        );
      }
      return {
        id: await o("WAWebUnifiedResponseUtils").computeRichResponseMediaId(
          l.url,
        ),
        highResMedia: s,
        previewMedia: s,
      };
    }
    ((l.HatchJarvisForwardError = d),
      (l.createHatchJarvisForwardMedia = m),
      (l.downloadHatchJarvisForwardMedia = p),
      (l.prepareHatchJarvisForwardSend = _));
  },
  98,
);
