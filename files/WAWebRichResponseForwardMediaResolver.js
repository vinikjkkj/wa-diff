__d(
  "WAWebRichResponseForwardMediaResolver",
  [
    "WACustomError",
    "WALogger",
    "WAMediaCalculateFilehash",
    "WAWebFetchFirstPartyMediaBytes",
    "WAWebFetchRichResponseMediaBytes",
    "WAWebFileUtils",
    "WAWebMimeTypeEssence",
    "WAWebRichResponseForwardMediaTypes",
    "WAWebUploadRichResponseForwardMedia",
    "WAWebWamEnumDownloadOriginType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set(["", "application/octet-stream"]),
      u = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t) || this),
            (n.name = "RichResponseForwardMediaError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    function c(t) {
      var n =
        t instanceof u
          ? t
          : new u(
              t instanceof
                o("WAWebUploadRichResponseForwardMedia")
                  .RichResponseForwardUploadError
                ? t.reason
                : "upload_failed",
            );
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "rich response forward: media reupload failed: ",
                "",
              ])),
            n.reason,
          )
          .sendLogs(
            n.reason === "download_failed"
              ? "rich-response-forward-media-download-failed"
              : n.reason === "invalid_upload_credentials"
                ? "rich-response-forward-media-invalid-upload-credentials"
                : n.reason === "stored_hash_mismatch"
                  ? "rich-response-forward-media-stored-hash-mismatch"
                  : n.reason === "unsupported_mimetype"
                    ? "rich-response-forward-media-unsupported-mimetype"
                    : n.reason === "upload_failed"
                      ? "rich-response-forward-media-upload-failed"
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              n.reason,
                          );
                        })(),
          ),
        n
      );
    }
    function d() {
      return { bytesBySource: new Map() };
    }
    async function m(e, t) {
      var n = t.mediaType,
        r = t.mimeType,
        a = t.url,
        i = "url:" + a,
        l = e.bytesBySource.get(i);
      l == null && ((l = p(a, n)), e.bytesBySource.set(i, l));
      var s = await l,
        c = s.buffer,
        d = s.fileSha256,
        m = s.mimetype,
        _ = o("WAWebMimeTypeEssence").getMimeTypeEssence(r),
        f = o("WAWebRichResponseForwardMediaTypes").isForwardableMediaMimetype(
          _,
          n,
        )
          ? _
          : m;
      if (f === "") throw new u("unsupported_mimetype");
      return { buffer: c, fileSha256: d, mimetype: f };
    }
    async function p(e, t) {
      var n;
      try {
        n = await o("WAWebFetchFirstPartyMediaBytes").fetchFirstPartyMediaBytes(
          e,
          new AbortController().signal,
        );
      } catch (e) {
        throw new u("download_failed");
      }
      if (n.buffer.byteLength === 0) throw new u("download_failed");
      var r = _(o("WAWebMimeTypeEssence").getMimeTypeEssence(n.contentType), t);
      if (r == null) throw new u("unsupported_mimetype");
      return {
        buffer: n.buffer,
        fileSha256: await o("WAMediaCalculateFilehash").calculateFilehash(
          n.buffer,
        ),
        mimetype: r,
      };
    }
    function _(e, t) {
      return s.has(e)
        ? ""
        : o("WAWebRichResponseForwardMediaTypes").isForwardableMediaMimetype(
              e,
              t,
            )
          ? e
          : null;
    }
    function f(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.origin === "bot_original" &&
          "items" in t
        ) {
          var n = t.items;
          return Promise.all(
            n.map(async function (t) {
              return { bytes: await m(e, t), item: t };
            }),
          );
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.origin === "forwarder_reupload" &&
          "reuploadedEntries" in t
        ) {
          var r = t.reuploadedEntries;
          return Promise.all(
            r.map(async function (t) {
              return { bytes: await g(e, t), item: t.item };
            }),
          );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    async function g(e, t) {
      var n = t.item,
        r = t.media,
        a = t.mimetype,
        i = o(
          "WAWebFetchRichResponseMediaBytes",
        ).toRichResponseMediaDownloadDescriptor(r, {
          mediaType: n.mediaType,
          mimetype: a,
        }),
        l = "reupload:" + JSON.stringify(i),
        s = e.bytesBySource.get(l);
      s == null &&
        ((s = h(i, { expectedSha256: r.fileSha256, mimetype: a })),
        e.bytesBySource.set(l, s),
        s.catch(function () {
          return e.bytesBySource.delete(l);
        }));
      var u = await s,
        c = u.buffer,
        d = u.fileSha256;
      return { buffer: c, fileSha256: d, mimetype: a };
    }
    async function h(e, t) {
      var n = t.expectedSha256,
        r = t.mimetype,
        a = await o(
          "WAWebFetchRichResponseMediaBytes",
        ).fetchRichResponseMediaBytes(
          e,
          o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
            .CHAT_PERSONAL,
          new AbortController().signal,
        );
      if (a == null) throw new u("download_failed");
      var i = await o("WAWebFileUtils").blobToArrayBuffer(a.blob);
      if (i.byteLength === 0) throw new u("download_failed");
      var l = await o("WAMediaCalculateFilehash").calculateFilehash(i);
      if (l !== n) throw new u("stored_hash_mismatch");
      return { buffer: i, fileSha256: l, mimetype: r };
    }
    ((l.RichResponseForwardMediaError = u),
      (l.reportRichResponseForwardMediaFailure = c),
      (l.createRichResponseForwardMediaCache = d),
      (l.resolveFirstPartyUrlBytes = m),
      (l.resolveRichResponseForwardMediaBytes = f));
  },
  98,
);
