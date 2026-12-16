__d(
  "WAWebMediaUploadWithBackoff",
  [
    "WAAbortError",
    "WABackoffDelay",
    "WAPromiseBackoffs",
    "WAWebMediaCancelUploadMsg",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaPrepHelpers",
    "WAWebMediaTypes",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("err")("upload failed: retryable, auto-retrying");
    function s(t, n) {
      var r = t.mediaObject,
        a = o("WAPromiseBackoffs").createTimer({
          algo: { type: "exponential", first: 1e3, base: 2 },
          max: 3e3,
          jitter: 0.5,
        });
      a();
      var i = new AbortController(),
        l = i.signal,
        s = o("WAWebMediaCancelUploadMsg").registerUploadRetry({
          controller: i,
          mediaObject: r,
          pairedMediaType: t.pairedMediaType,
        }),
        c = null;
      return o("WABackoffDelay")
        .backoff(
          {
            delay: function () {
              return ((s.backoffPhase = "retry_backoff"), a());
            },
            signal: l,
            retries: o("WAWebMediaPrepHelpers").MEDIA_UPLOAD_MAX_RETRIES,
          },
          async function (t, a) {
            var i, u;
            if (l.aborted) throw new (o("WAAbortError").AbortError)();
            s.backoffPhase = null;
            var d = (i = r == null ? void 0 : r.loadedSize) != null ? i : 0,
              m = await n(),
              p = (u = r == null ? void 0 : r.loadedSize) != null ? u : 0,
              _ = p > d;
            return !m.mediaResult.mediaEntry &&
              m.mediaResult.kind ===
                o("WAWebMediaMmsV4Upload").UploadMediaResultKind.ERROR &&
              (r == null ? void 0 : r.uploadStage) ===
                o("WAWebMediaTypes").UploadStage.NEED_UPLOAD &&
              _
              ? (a < o("WAWebMediaPrepHelpers").MEDIA_UPLOAD_MAX_RETRIES &&
                  (r == null ||
                    r.consolidate({
                      uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADING,
                    })),
                (c = m.mediaResult.error),
                t(e))
              : m;
          },
        )
        .catch(function (e) {
          return u({
            error: e,
            lastUploadError: c,
            mediaObject: r,
            msg: t,
            signal: l,
          });
        })
        .finally(function () {
          return o("WAWebMediaCancelUploadMsg").unregisterUploadRetry(r, i);
        });
    }
    function u(t) {
      var n = t.error,
        a = t.lastUploadError,
        i = t.mediaObject,
        l = t.msg,
        s = t.signal;
      if (!s.aborted || !(n instanceof o("WAAbortError").AbortError))
        throw (
          o("WAWebMediaPrepHelpers").recordMediaUploadFailure({
            error: n === e ? a : r("getErrorSafe")(n),
            msg: l,
          }),
          n
        );
      return (
        i == null ||
          i.consolidate({
            uploadStage: o("WAWebMediaTypes").UploadStage.NEED_UPLOAD,
          }),
        {
          body: l.body,
          mediaResult: {
            kind: o("WAWebMediaMmsV4Upload").UploadMediaResultKind.CANCELLATION,
          },
          mmsThumbnailData: null,
          fbid: null,
        }
      );
    }
    l.uploadMediaWithBackoff = s;
  },
  98,
);
