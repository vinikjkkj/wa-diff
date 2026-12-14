__d(
  "WAWebMediaUploadMmsThumbnail",
  [
    "WAAbortError",
    "WACustomError",
    "WAPromiseRaceAbort",
    "WAPromiseTimeout",
    "WAWebCryptoCalculateFilehash",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaObject",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.fileOrigin,
        n = e.forwardedFromWeb,
        a = e.getMessageKeyHash,
        i = e.isViewOnce,
        l = e.mediaKeyInfo,
        s = e.mediaType,
        u = e.signal,
        c = e.thumbnail,
        d = e.timeout,
        m = e.uploadOrigin,
        p = new (o("WAWebMediaObject").MediaObject)();
      try {
        return d == null
          ? await f()
          : await o("WAPromiseTimeout").promiseTimeout(f(), d);
      } catch (e) {
        var _ = e;
        if (_ instanceof o("WACustomError").TimeoutError)
          return (
            o("WAWebMediaMmsV4Upload").cancelUploadMedia(p, "thumbnail"),
            { kind: o("WAWebMediaMmsV4Upload").UploadMediaResultKind.TIMEOUT }
          );
        throw _;
      }
      async function f() {
        try {
          var e = await r("WAPromiseRaceAbort")(
            o("WAWebCryptoCalculateFilehash").calculateFilehashFromBlob(c),
            u,
          );
          ((p.filehash = e), (p.mediaBlob = c));
          var d = o(
              "WAWebMediaCryptoEligibilityUtils",
            ).isMediaCryptoExpectedForMediaType(s)
              ? o("WAWebMediaMmsV4Upload").uploadMedia
              : o("WAWebMediaMmsV4Upload").uploadUnencryptedMedia,
            _ = await r("WAPromiseRaceAbort")(
              d({
                mimetype: "image/jpeg",
                mediaObject: p,
                mediaType: s,
                forwardedFromWeb: n,
                uploadOrigin: m,
                fileOrigin: t,
                mediaKeyInfo: l,
                isViewOnce: i,
                getMessageKeyHash: a,
              }),
              u,
            );
          return _.kind ===
            o("WAWebMediaMmsV4Upload").UploadMediaResultKind.SUCCESS
            ? babelHelpers.extends({}, _, { filehash: e })
            : { kind: _.kind, error: _.error };
        } catch (e) {
          var f = e;
          if (
            typeof f == "object" &&
            r("getErrorSafe")(e).name === o("WAAbortError").ABORT_ERROR
          )
            return (
              o("WAWebMediaMmsV4Upload").cancelUploadMedia(p, "thumbnail"),
              {
                kind: o("WAWebMediaMmsV4Upload").UploadMediaResultKind
                  .CANCELLATION,
              }
            );
        }
      }
    }
    l.default = e;
  },
  98,
);
