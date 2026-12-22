__d(
  "WAWebUploadRichResponseForwardMedia",
  [
    "WAWebRichResponseMediaCredentials",
    "WAWebStartMediaUploadQpl",
    "WAWebUploadManager",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = 1e3,
      u = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t) || this),
            (n.name = "RichResponseForwardUploadError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    async function c(t) {
      var n = t.buffer,
        a = t.entryPoint,
        i = t.fileSha256,
        l = t.mediaType,
        s = t.mimetype,
        c = t.signal,
        m = t.uploadOrigin;
      if ((c == null ? void 0 : c.aborted) === !0) throw new u("upload_failed");
      var p = new AbortController();
      c == null ||
        c.addEventListener(
          "abort",
          function () {
            return p.abort();
          },
          { once: !0 },
        );
      var _ = self.setTimeout(function () {
          return p.abort();
        }, e),
        f;
      try {
        f = await r("WAWebUploadManager").encryptAndUpload({
          blob: n,
          mediaKey: null,
          mediaKeyTimestamp: null,
          type: l,
          signal: p.signal,
          userUploadAttemptCount: 0,
          forwardedFromWeb: !0,
          uploadOrigin: m,
          fileOrigin: null,
          isViewOnce: !1,
          uploadQpl: o("WAWebStartMediaUploadQpl").startMediaUploadQpl({
            entryPoint: a,
            mediaType: l,
            byteLength: n.byteLength,
          }),
        });
      } catch (e) {
        throw new u("upload_failed");
      } finally {
        self.clearTimeout(_);
      }
      return d(f, i, s);
    }
    function d(e, t, n) {
      var r = {
        directPath: e.directPath,
        fileEncSha256: e.encFilehash,
        fileSha256: t,
        mediaKey: e.mediaKey,
        mediaKeyTimestamp: e.mediaKeyTimestamp * s,
        mimetype: n,
      };
      if (!o("WAWebRichResponseMediaCredentials").hasValidUploadCredentials(r))
        throw new u("invalid_upload_credentials");
      return r;
    }
    ((l.RichResponseForwardUploadError = u),
      (l.uploadRichResponseForwardMedia = c));
  },
  98,
);
