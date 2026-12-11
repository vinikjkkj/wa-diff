__d(
  "WAWebMmsClientMmsUpload",
  [
    "WALogger",
    "WAWebHttpErrors",
    "WAWebHttpExtendedFetch",
    "WAWebMmsClientErrors",
    "WAWebMmsClientFormatUploadUrl",
    "WAWebMmsClientMmsLogError",
    "WAWebMmsMediaTypes",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return JSON.parse(e.replace(/(\"fbid\"\s*:\s*)(\d+)/g, '$1"$2"'));
    }
    function c(e) {
      var t, n;
      if (e.direct_path == null || e.direct_path === "")
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing direct_path",
        );
      if (e.url == null || e.url === "")
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing url",
        );
      return {
        directPath: e.direct_path,
        url: e.url,
        handle: e.handle,
        thumbnailDirectPath:
          (t = e.thumbnail_info) == null ? void 0 : t.thumbnail_direct_path,
        thumbnailSha256:
          (n = e.thumbnail_info) == null ? void 0 : n.thumbnail_sha256,
        metadataUrl: e.metadata_url,
        dashManifestUrl: e.dash_manifest_url,
      };
    }
    function d(e) {
      if (e.ts == null)
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing ts (timestamp)",
        );
      if (e.meta_hmac == null)
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing meta_hmac",
        );
      if (e.fbid == null)
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing fbid",
        );
      return {
        directPath: "",
        url: "",
        ts: e.ts,
        metaHmac: e.meta_hmac,
        fbid: e.fbid,
      };
    }
    function m(e) {
      if (e.direct_path == null || e.direct_path === "")
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing direct_path",
        );
      if (e.url == null || e.url === "")
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing url",
        );
      if (e.fbid == null)
        throw new (o("WAWebHttpErrors").HttpInvalidResponseError)(
          "mmsUpload: missing fbid",
        );
      return { directPath: e.direct_path, url: e.url, fbid: e.fbid };
    }
    async function p(t) {
      var n = t.auth,
        a = t.byteRange,
        i = t.ciphertextHmac,
        l = t.encFilehash,
        p = t.generateThumbnailOnServer,
        _ = t.hostname,
        f = t.mediaId,
        g = t.onProgress,
        h = t.signal,
        y = t.type,
        C = r("WAWebMmsClientFormatUploadUrl")({
          auth: n,
          encFilehash: l,
          hostname: _,
          type: y,
          byteRange: a,
          mediaId: f,
          token: t.token,
          query: { server_thumb_gen: p === !0 ? 1 : void 0 },
        }),
        b = { encFilehash: l, type: y, url: C };
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose(["mmsUpload: start"])),
      );
      try {
        var v =
            y === o("WAWebMmsMediaTypes").MEDIA_TYPES.NATIVE_AD_IMAGE ||
            y === o("WAWebMmsMediaTypes").MEDIA_TYPES.NATIVE_AD_VIDEO
              ? m
              : y === o("WAWebMmsMediaTypes").MEDIA_TYPES.BIZ_COVER_PHOTO
                ? d
                : c,
          S = await o("WAWebHttpExtendedFetch")
            .extendedFetch(C, {
              method: "post",
              body: i,
              signal: h,
              onProgress: g,
            })
            .then(function (e) {
              if (!e.ok)
                switch (e.status) {
                  case 401:
                    throw new (o("WAWebMmsClientErrors").MMSUnauthorizedError)(
                      "mmsUpload",
                      { url: C },
                    );
                  case 413:
                    throw new (o("WAWebMmsClientErrors").MediaTooLargeError)(
                      "mmsUpload",
                      { url: C },
                    );
                  case 415:
                    throw new (o("WAWebMmsClientErrors").MediaInvalidError)(
                      "mmsUpload: hash mismatch",
                      { url: C },
                    );
                  case 507:
                    throw new (o("WAWebMmsClientErrors").MMSThrottleError)(
                      "mmsUpload",
                      { url: C },
                    );
                  default:
                    throw new (o("WAWebHttpErrors").HttpStatusCodeError)(
                      e.status,
                      "mmsUpload",
                      { url: C },
                    );
                }
              return e.text().then(u);
            })
            .then(v);
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "mmsUpload: success",
              ])),
          ),
          S
        );
      } catch (e) {
        throw (
          o("WAWebMmsClientMmsLogError").mmsLogError({
            debug: b,
            error: e,
            hasExpectedErrors: !1,
            source: "mmsUpload",
          }),
          e
        );
      }
    }
    l.default = p;
  },
  98,
);
