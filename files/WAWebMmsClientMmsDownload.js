__d(
  "WAWebMmsClientMmsDownload",
  [
    "WALogger",
    "WAMediaCalculateFilehash",
    "WATimeUtils",
    "WAWebHttpErrors",
    "WAWebHttpExtendedFetch",
    "WAWebMediaLoadErrors",
    "WAWebMediaUrlAllowlist",
    "WAWebMmsCdnUrlValidationUtils",
    "WAWebMmsClientErrors",
    "WAWebMmsClientFormatDownloadUrl",
    "WAWebMmsClientMmsLogError",
    "WAWebMmsMediaTypes",
    "err",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t) {
      var n = t.ciphertextValidator,
        r = t.debug,
        a = t.debugString,
        i = t.onData,
        l = t.onHeadersReceived,
        c = t.onProgress,
        d = t.signal,
        m = t.url;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "mmsDownload: [",
            "] start",
          ])),
        a,
      );
      try {
        var p = await o("WAWebHttpExtendedFetch").extendedFetch(m, {
          signal: d,
          onProgress: c,
          onData: i,
          onHeadersReceived: l,
        });
        await g({ response: p, functionName: "mmsDownload", url: m });
        var _ = await p.arrayBuffer();
        if (n && !(await n(_)))
          throw (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "download hash mismatch error. downloaded size: ",
                  "",
                ])),
              _.byteLength,
            ),
            new (o("WAWebHttpErrors").MmsDownloadFilehashMismatchError)({
              url: m,
            })
          );
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "mmsDownload: [",
                "] success",
              ])),
            a,
          ),
          _
        );
      } catch (e) {
        throw (
          o("WAWebMmsClientMmsLogError").mmsLogError({
            debug: r,
            error: e,
            source: "mmsDownload",
          }),
          e instanceof TypeError
            ? new (o("WAWebHttpErrors").HttpNetworkError)(e.message)
            : e
        );
      }
    }
    function d(e) {
      var t = e.byteRange,
        n = e.debugString,
        r = e.directPath,
        o = e.downloadBucket,
        a = e.encFilehash,
        i = e.hostname,
        l = e.mode,
        s = e.onData,
        u = e.onHeadersReceived,
        d = e.onProgress,
        _ = e.signal,
        f = e.staticUrl,
        g = e.type,
        h = m({
          byteRange: t,
          directPath: r,
          downloadBucket: o,
          encFilehash: a,
          hostname: i,
          mode: l,
          staticUrl: f,
          type: g,
        });
      if (typeof h != "string") return h;
      var y = p({ byteRange: t, encFilehash: a, type: g });
      return y instanceof Promise
        ? y
        : c({
            url: h,
            signal: _,
            onHeadersReceived: u,
            onProgress: d,
            onData: s,
            ciphertextValidator: y,
            debugString: n,
            debug: { encFilehash: a, type: g, url: h },
          });
    }
    function m(e) {
      var t = e.byteRange,
        n = e.directPath,
        a = e.downloadBucket,
        i = e.encFilehash,
        l = e.hostname,
        s = e.mode,
        u = e.staticUrl,
        c = e.type,
        d = o("WAWebMediaUrlAllowlist").allowlistedMediaUrl(u);
      if (d != null) return d;
      var m = {
        byteRange: t,
        downloadBucket: a,
        hostname: l,
        mode: s,
        type: c,
      };
      return r("isStringNullOrEmpty")(n)
        ? r("isStringNullOrEmpty")(i)
          ? Promise.reject(
              r("err")(
                r("isStringNullOrEmpty")(u)
                  ? "No staticUrl, directPath, or encFilehash available for download"
                  : "staticUrl rejected by the media CDN allow-list, and no directPath or encFilehash available for download",
              ),
            )
          : r("WAWebMmsClientFormatDownloadUrl")(
              babelHelpers.extends({}, m, { encFilehash: i }),
            )
        : r("WAWebMmsClientFormatDownloadUrl")(
            babelHelpers.extends({}, m, { directPath: n, encFilehash: i }),
          );
    }
    function p(e) {
      var t = e.byteRange,
        n = e.encFilehash,
        a = e.type;
      return n == null &&
        !t &&
        a !== o("WAWebMmsMediaTypes").MEDIA_TYPES.PRODUCT
        ? Promise.reject(
            r("err")(
              "expected encFilehash for ciphertext validation, media type: " +
                a,
            ),
          )
        : t || r("isStringNullOrEmpty")(n)
          ? null
          : async function (e) {
              return (
                (await o("WAMediaCalculateFilehash").calculateFilehash(e)) === n
              );
            };
    }
    async function _(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.hostname,
        o = e.signal,
        a = e.type;
      await h({
        directPath: t,
        encFilehash: n,
        hostname: r,
        type: a,
        signal: o,
        functionName: "mmsCheckExistence",
      });
    }
    async function f(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.hostname,
        a = e.signal,
        i = e.type,
        l = await h({
          directPath: t,
          encFilehash: n,
          hostname: r,
          type: i,
          signal: a,
          functionName: "mmsGetEncryptedMediaSize",
        }),
        s = l.headers.get("content-length");
      if (s == null || s === "")
        throw new (o("WAWebMediaLoadErrors").UnableToGetContentLengthError)();
      return parseInt(s, 10);
    }
    async function g(e) {
      var t = e.functionName,
        n = e.response,
        r = e.url;
      if (!n.ok)
        e: {
          if (n.status === 401)
            throw new (o("WAWebMmsClientErrors").MMSUnauthorizedError)(t, {
              url: r,
            });
          if (n.status === 403) {
            var a = await n.text();
            if (a.includes("URL signature expired"))
              throw new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                url: r,
                status: n.status,
              });
            var i = o("WAWebMmsCdnUrlValidationUtils").parseCdnUrlParams(r),
              l = i.expirationDate;
            throw l != null &&
              o("WATimeUtils").toDate(o("WATimeUtils").unixTime()) >= l
              ? new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                  url: r,
                  status: n.status,
                })
              : new (o("WAWebMmsClientErrors").MMSForbiddenError)(t, {
                  url: r,
                });
          }
          throw n.status === 404 || n.status === 410
            ? new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                url: r,
                status: n.status,
              })
            : n.status === 507
              ? new (o("WAWebMmsClientErrors").MMSThrottleError)(t, { url: r })
              : new (o("WAWebHttpErrors").HttpStatusCodeError)(n.status, t, {
                  url: r,
                });
        }
    }
    async function h(e) {
      var t = e.directPath,
        n = e.encFilehash,
        a = e.functionName,
        i = e.hostname,
        l = e.signal,
        s = e.type,
        u;
      if (t != null && t !== "")
        u = r("WAWebMmsClientFormatDownloadUrl")({
          directPath: t,
          encFilehash: n,
          hostname: i,
          type: s,
          mode: "auto",
        });
      else if (n != null && n !== "")
        u = r("WAWebMmsClientFormatDownloadUrl")({
          encFilehash: n,
          hostname: i,
          type: s,
          mode: "auto",
        });
      else
        throw r("err")(
          "No directPath or encFilehash available for HEAD request",
        );
      var c = await o("WAWebHttpExtendedFetch").extendedFetch(u, {
        method: "HEAD",
        signal: l,
      });
      return (await g({ response: c, functionName: a, url: u }), c);
    }
    ((l.mms4Download = d),
      (l.mmsCheckExistence = _),
      (l.mmsGetEncryptedMediaSize = f),
      (l.validateMmsResponse = g));
  },
  98,
);
