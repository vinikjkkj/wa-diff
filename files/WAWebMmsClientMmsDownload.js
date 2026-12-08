__d(
  "WAWebMmsClientMmsDownload",
  [
    "WAAbortError",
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
    "WAWebNoop",
    "err",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["url"],
      s,
      u,
      c;
    async function d(e) {
      var t = e.ciphertextValidator,
        n = e.debug,
        r = e.debugString,
        a = e.maxBytes,
        i = e.onData,
        l = e.onHeadersReceived,
        d = e.onProgress,
        _ = e.signal,
        f = e.url;
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "mmsDownload: [",
            "] start",
          ])),
        r,
      );
      try {
        var g =
          a != null
            ? await p({
                maxBytes: a,
                onHeadersReceived: l,
                onProgress: d,
                signal: _,
                url: f,
              })
            : await m({
                onData: i,
                onHeadersReceived: l,
                onProgress: d,
                signal: _,
                url: f,
              });
        if (t && !(await t(g)))
          throw (
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "download hash mismatch error. downloaded size: ",
                  "",
                ])),
              g.byteLength,
            ),
            new (o("WAWebHttpErrors").MmsDownloadFilehashMismatchError)({
              url: f,
            })
          );
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "mmsDownload: [",
                "] success",
              ])),
            r,
          ),
          g
        );
      } catch (e) {
        throw (
          o("WAWebMmsClientMmsLogError").mmsLogError({
            debug: n,
            error: e,
            source: "mmsDownload",
          }),
          e instanceof TypeError
            ? new (o("WAWebHttpErrors").HttpNetworkError)(e.message)
            : e
        );
      }
    }
    async function m(t) {
      var n = t.url,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        a = await o("WAWebHttpExtendedFetch").extendedFetch(n, r);
      return (
        await R({ response: a, functionName: "mmsDownload", url: n }),
        a.arrayBuffer()
      );
    }
    async function p(e) {
      var t = e.maxBytes,
        n = e.onHeadersReceived,
        a = e.onProgress,
        i = e.signal,
        l = e.url;
      try {
        var s = await self.fetch(l, { signal: i });
        (s.ok || (await _({ maxBytes: t, response: s, url: l })),
          n == null || n(s.headers));
        var u = h(s.headers);
        if (u > t) {
          var c;
          throw (
            await ((c = s.body) == null ? void 0 : c.cancel()),
            new (o("WAWebMmsClientErrors").MediaTooLargeError)("mmsDownload", {
              url: l,
            })
          );
        }
        return await g({
          contentLength: u,
          maxBytes: t,
          onProgress: a,
          response: s,
          url: l,
        });
      } catch (e) {
        throw r("getErrorSafe")(e).name === o("WAAbortError").ABORT_ERROR
          ? new (o("WAAbortError").AbortError)()
          : e;
      }
    }
    async function _(e) {
      var t = e.maxBytes,
        n = e.response,
        o = e.url,
        a = !1;
      try {
        await R({
          response: n,
          functionName: "mmsDownload",
          url: o,
          readText: function () {
            return ((a = !0), f(n, t));
          },
        });
      } finally {
        if (!a) {
          var i;
          await ((i = n.body) == null
            ? void 0
            : i.cancel().catch(r("WAWebNoop")));
        }
      }
    }
    async function f(e, t) {
      var n,
        o = (n = e.body) == null ? void 0 : n.getReader();
      if (o == null) return "";
      if (h(e.headers) > t) return (await o.cancel().catch(r("WAWebNoop")), "");
      var a = new Uint8Array(t),
        i = 0,
        l = async function () {
          var e = await o.read(),
            n = e.done,
            s = e.value;
          if (!(n || s == null)) {
            var u = Math.min(s.byteLength, t - i);
            if ((a.set(s.subarray(0, u), i), (i += u), u < s.byteLength)) {
              await o.cancel().catch(r("WAWebNoop"));
              return;
            }
            return l();
          }
        };
      return (
        await l().catch(r("WAWebNoop")),
        new TextDecoder().decode(a.subarray(0, i))
      );
    }
    async function g(e) {
      var t,
        n = e.contentLength,
        r = e.maxBytes,
        a = e.onProgress,
        i = e.response,
        l = e.url,
        s = (t = i.body) == null ? void 0 : t.getReader();
      if (s == null) return new ArrayBuffer(0);
      var u = new Uint8Array(r),
        c = async function (t) {
          var e = await s.read(),
            i = e.done,
            d = e.value;
          if (i || d == null) return u.buffer.slice(0, t);
          var m = t + d.byteLength;
          if (m > r)
            throw (
              await s.cancel(),
              new (o("WAWebMmsClientErrors").MediaTooLargeError)(
                "mmsDownload",
                { url: l },
              )
            );
          return (
            u.set(d, t),
            a(
              new ProgressEvent("progress", {
                lengthComputable: n > 0,
                loaded: m,
                total: n,
              }),
            ),
            c(m)
          );
        };
      return c(0);
    }
    function h(e) {
      var t,
        n = parseInt(
          (t = e == null ? void 0 : e.get("content-length")) != null ? t : "",
          10,
        );
      return Number.isNaN(n) ? 0 : n;
    }
    function y(e) {
      var t = e.byteRange,
        n = e.debugString,
        r = e.directPath,
        o = e.downloadBucket,
        a = e.encFilehash,
        i = e.hostname,
        l = e.maxBytes,
        s = e.mode,
        u = e.onData,
        c = e.onHeadersReceived,
        m = e.onProgress,
        p = e.signal,
        _ = e.staticUrl,
        f = e.type,
        g = C({
          byteRange: t,
          directPath: r,
          downloadBucket: o,
          encFilehash: a,
          hostname: i,
          mode: s,
          staticUrl: _,
          type: f,
        });
      if (typeof g != "string") return g;
      var h = b({ byteRange: t, encFilehash: a, type: f });
      return h instanceof Promise
        ? h
        : d({
            url: g,
            signal: p,
            onHeadersReceived: c,
            onProgress: m,
            onData: u,
            ciphertextValidator: h,
            debugString: n,
            maxBytes: l,
            debug: { encFilehash: a, type: f, url: g },
          });
    }
    function C(e) {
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
    function b(e) {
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
    async function v(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.hostname,
        o = e.signal,
        a = e.type;
      await L({
        directPath: t,
        encFilehash: n,
        hostname: r,
        type: a,
        signal: o,
        functionName: "mmsCheckExistence",
      });
    }
    async function S(e) {
      var t = e.directPath,
        n = e.encFilehash,
        r = e.hostname,
        a = e.signal,
        i = e.type,
        l = await L({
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
    async function R(e) {
      var t = e.functionName,
        n = e.readText,
        r = e.response,
        a = e.url;
      if (!r.ok)
        e: {
          if (r.status === 401)
            throw new (o("WAWebMmsClientErrors").MMSUnauthorizedError)(t, {
              url: a,
            });
          if (r.status === 403) {
            var i = await (
              n != null
                ? n
                : function () {
                    return r.text();
                  }
            )();
            if (i.includes("URL signature expired"))
              throw new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                url: a,
                status: r.status,
              });
            var l = o("WAWebMmsCdnUrlValidationUtils").parseCdnUrlParams(a),
              s = l.expirationDate;
            throw s != null &&
              o("WATimeUtils").toDate(o("WATimeUtils").unixTime()) >= s
              ? new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                  url: a,
                  status: r.status,
                })
              : new (o("WAWebMmsClientErrors").MMSForbiddenError)(t, {
                  url: a,
                });
          }
          throw r.status === 404 || r.status === 410
            ? new (o("WAWebMmsClientErrors").MediaNotFoundError)(t, {
                url: a,
                status: r.status,
              })
            : r.status === 507
              ? new (o("WAWebMmsClientErrors").MMSThrottleError)(t, { url: a })
              : new (o("WAWebHttpErrors").HttpStatusCodeError)(r.status, t, {
                  url: a,
                });
        }
    }
    async function L(e) {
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
      return (await R({ response: c, functionName: a, url: u }), c);
    }
    ((l.mms4Download = y),
      (l.mmsCheckExistence = v),
      (l.mmsGetEncryptedMediaSize = S),
      (l.validateMmsResponse = R));
  },
  98,
);
