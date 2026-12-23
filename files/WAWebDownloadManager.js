__d(
  "WAWebDownloadManager",
  [
    "JSResourceForInteraction",
    "WAAsyncCache",
    "WAConcurrentPriorityPromiseQueue",
    "WALogger",
    "WAMemoizeConcurrent",
    "WAPromiseRaceAbort",
    "WAResultOrError",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebBackendErrors",
    "WAWebChatModelDerivedMethods",
    "WAWebCreateMediaDownloadMetrics",
    "WAWebCryptoCreateMediaKeys",
    "WAWebCryptoDecryptMedia",
    "WAWebCryptoDecryptMediaV2",
    "WAWebCryptoDecryptPartialMedia",
    "WAWebCryptoImageStreamer",
    "WAWebDownloadAndDecryptCache",
    "WAWebDownloadManagerErrors",
    "WAWebFrontendMsgGetters",
    "WAWebGetMediaDownloadByterange",
    "WAWebGetUserMediaErrors",
    "WAWebKaleidoscopeWasmFeatureSupport",
    "WAWebLazyLoadedRetriable",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaDebugString",
    "WAWebMediaFileErrors",
    "WAWebMediaGatingUtils",
    "WAWebMediaLoadErrors",
    "WAWebMediaObject",
    "WAWebMediaTypes",
    "WAWebMediaWorkerProxy",
    "WAWebMmsClient",
    "WAWebMmsClientErrors",
    "WAWebMmsMediaTypes",
    "WAWebNetworkType",
    "WAWebSerializeError",
    "WAWebSuspiciousContent",
    "WAWebValidateMediaFilehash",
    "WAWebWamEnumDownloadOriginType",
    "WAWebWamMsgUtils",
    "WAWebWebcMediaRmrWamEvent",
    "err",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebDownloadFormatCheckEvent")
          .__setRef("WAWebDownloadManager")
          .load();
      }, "WAWebDownloadFormatCheckEvent"),
      T = { PRELOAD_MMS_MEDIA: 1, PRELOAD_MMS_THUMBNAIL: 2 };
    function D(e) {
      switch (e) {
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.THUMBNAIL_DOCUMENT:
          return T.PRELOAD_MMS_THUMBNAIL;
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.HISTORY_SYNC:
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.VIDEO:
        default:
          return T.PRELOAD_MMS_MEDIA;
      }
    }
    var x = (function () {
      function e() {
        var e = this;
        ((this.preloader = new (r("WAConcurrentPriorityPromiseQueue"))(10, {
          thumbnail: 4,
          histSyncChunk: 3,
        })),
          (this.loadSequence = new (r("WAConcurrentPriorityPromiseQueue"))(
            50,
            { thumbnail: 5 },
            0,
          )),
          (this.$1 = o("WAAsyncCache").asyncCache(
            function (e) {
              return j(e);
            },
            new (o("WAWebDownloadAndDecryptCache").DownloadAndDecryptCache)(),
            function (t) {
              var n,
                r = t.downloadOrigin,
                a = t.downloadQpl,
                i = t.partialVideoOpts,
                l = (n = t.mimetype) != null ? n : "application/octet-stream",
                s = function () {
                  return z(t) &&
                    o("WAWebMediaGatingUtils").isMediaAutoDownloadDisabled()
                    ? Promise.reject(
                        new (o(
                          "WAWebDownloadManagerErrors",
                        ).AutoDownloadDisabledError)(),
                      )
                    : (a.addPoint("download_and_decrypt_start"),
                      $(t).then(function (e) {
                        return (
                          a.addPoint("download_and_decrypt_end", {
                            int: { byteLength: e.byteLength },
                          }),
                          i != null || !H({ downloadOrigin: r })
                            ? e
                            : O({
                                input: e,
                                type: t.type,
                                rawMimeType: l,
                                declaredMimeType: t.mimetype,
                                downloadOrigin: r,
                                chatWid: t.chatWid,
                                formatCheckSurface: t.formatCheckSurface,
                                formatCheckThumbnailOf:
                                  t.formatCheckThumbnailOf,
                                isGif: t.isGif,
                                isViewOnce: t.isViewOnce,
                                msgType: t.msgType,
                                signal: t.signal,
                                downloadQpl: a,
                                failClosed: !1,
                                onSuspiciousContent: t.onSuspiciousContent,
                              })
                        );
                      }));
                },
                u = {
                  priority: -D(t.type),
                  group:
                    t.type === o("WAWebMmsMediaTypes").MEDIA_TYPES.HISTORY_SYNC
                      ? "histSyncChunk"
                      : "thumbnail",
                  signal: t.signal,
                };
              return t.isPreload === !0
                ? e.preloader.enqueue(s, u)
                : t.shouldSequenceDownload === !0
                  ? e.loadSequence.enqueue(
                      s,
                      babelHelpers.extends({}, u, { group: "thumbnail" }),
                    )
                  : s();
            },
          )),
          (this.downloadAndMaybeDecrypt = async function (t) {
            var n,
              a = t.downloadOrigin,
              i = t.downloadQpl,
              l = t.partialVideoOpts,
              s = t.type,
              u = (n = t.mimetype) != null ? n : "application/octet-stream";
            i.addAnnotations({
              bool: { ksClassifyEnabled: !0, isPartialVideo: l != null },
              string: {
                mediaType: s,
                rawMimeType: u,
                downloadOrigin: a == null ? "unknown" : a.toString(),
              },
              int: {
                activeDownloadCount:
                  e.preloader.getRunningTasksCount() +
                  e.loadSequence.getRunningTasksCount(),
              },
            });
            var c = H({ downloadOrigin: a });
            c && V(s, u, t.isMimetypeAllowed);
            var d = await e.$2(t);
            if (c && l != null) {
              var m = o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES,
                p = await O({
                  input: d.slice(0),
                  type: s,
                  rawMimeType: u,
                  declaredMimeType: t.mimetype,
                  downloadOrigin: a,
                  chatWid: t.chatWid,
                  formatCheckSurface: t.formatCheckSurface,
                  isGif: t.isGif,
                  isViewOnce: t.isViewOnce,
                  msgType: t.msgType,
                  signal: t.signal,
                  downloadQpl: i,
                  failClosed: !0,
                  withStreamCheck: !0,
                  onSuspiciousContent: function (t) {
                    m = t;
                  },
                });
              if (m === o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES)
                throw r("err")("Kaleidoscope did not classify partial video");
              if (m !== o("WAWebSuspiciousContent").WAWebSuspiciousContent.NO)
                throw new (o("WAWebMediaFileErrors").InconclusivePartialVideo)(
                  "Kaleidoscope did not clear partial video",
                  s,
                  u,
                );
              return p;
            }
            return d;
          }),
          (this.$3 = r("WAMemoizeConcurrent")(function (e) {
            return e.mediaObject.filehash || "";
          }, N)),
          (this.rmr = function (t) {
            return r("justknobx")._("9128") ? e.$4(t) : e.$3(t);
          }),
          (this.checkExistence = r("WAMemoizeConcurrent")(function (e) {
            var t,
              n = (t = e.encFilehash) != null ? t : e.directPath;
            if (n == null)
              throw r("err")(
                "checkExistence requires encFilehash or directPath",
              );
            return n;
          }, M)));
      }
      var t = e.prototype;
      return (
        (t.$2 = async function (t) {
          try {
            return await this.$1(t);
          } catch (e) {
            if (
              e instanceof
                o("WAWebDownloadManagerErrors").AutoDownloadDisabledError &&
              !z(t)
            )
              return this.$2(t);
            throw e;
          }
        }),
        (t.$4 = async function (t) {
          t.signal.throwIfAborted();
          var e = this.$3(
            babelHelpers.extends({}, t, {
              signal: new AbortController().signal,
            }),
          );
          return r("WAPromiseRaceAbort")(e, t.signal);
        }),
        e
      );
    })();
    async function $(t) {
      var n = t.chatWid,
        a = t.directPath,
        i = t.downloadOrigin,
        l = t.downloadQpl,
        _ = t.encFilehash,
        f = t.experienceIds,
        g = t.filehash,
        h = t.imageDimensions,
        y = t.isViewOnce,
        C = t.maxBytes,
        b = t.mediaKey,
        v = t.mediaKeyTimestamp,
        S = t.mode,
        R = t.onDecryptStart,
        L = t.onProgress,
        E = t.partialVideoOpts,
        k = t.progressiveJpegOpts,
        I = t.staticUrl,
        T = t.type,
        D = t.userDownloadAttemptCount,
        x = o(
          "WAWebMediaCryptoEligibilityUtils",
        ).isMediaCryptoExpectedForMediaType(T);
      if (b == null && x)
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[DownloadManager] expected media key for media type ",
                  "",
                ])),
              T,
            )
            .tags("media")
            .sendLogs("missing-media-key-for-media-type-" + T),
          new (o("WAWebMediaFileErrors").MediaDecryptionError)(
            "decryptMedia: missing key for type " + T,
          )
        );
      if (_ == null && x) {
        if (T !== o("WAWebMmsMediaTypes").MEDIA_TYPES.PRODUCT)
          throw (
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[DownloadManager] expected encFilehash for media type ",
                    "",
                  ])),
                T,
              )
              .tags("media")
              .sendLogs("missing-encfilehash-for-media-type-" + T),
            new (o("WAWebMediaFileErrors").MediaDecryptionError)(
              "decryptMedia: missing encFilehash for type " + T,
            )
          );
        if (I == null && a == null)
          throw (
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[DownloadManager] product media missing encFilehash and directPath/staticUrl",
                  ])),
              )
              .tags("media")
              .sendLogs("missing-encfilehash-and-path-for-product"),
            new (o("WAWebMediaFileErrors").MediaDecryptionError)(
              "decryptMedia: missing encFilehash and directPath/staticUrl for type " +
                T,
            )
          );
      }
      var $ = k == null ? void 0 : k.scanCount,
        P =
          k != null &&
          (k.scanCount == null || k.scanCount === k.scanLengths.length),
        N = P ? null : $,
        M = await o(
          "WAWebCreateMediaDownloadMetrics",
        ).createMediaDownloadMetrics({
          directPath: a,
          downloadOrigin: i,
          type: T,
          userDownloadAttemptCount: D,
          isViewOnce: y,
          downloadMode: S,
          isPrefetch: k != null && !P,
          imageDimensions: h,
          chatWid: n,
          mediaKeyTimestamp: v,
          experienceIds: f,
        }),
        A = M.handleDownloadAndDecryptSuccess,
        F = M.handleDownloadAttemptError,
        O = M.handleDownloadAttemptSuccess,
        B = M.handleDownloadError,
        W = M.handleDownloadHostFound,
        q = M.handleDownloadSuccess,
        U = M.markDecryptionEnd,
        V = M.markDecryptionStart,
        H = M.markNetworkT,
        G = M.startNetworkT,
        z = t.signal || new AbortController().signal,
        j = o("WAWebMediaDebugString").getDebugString(g),
        K = { directPath: a, encFilehash: _, staticUrl: I, type: T };
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "downloadManager.download: [",
            "] start",
          ])),
        j,
      );
      try {
        var Q = w({
            progressiveJpegOpts: k,
            filehash: g,
            debugString: j,
            scanCount: N,
          }),
          X = function (t) {
            (F(t),
              Q != null &&
                (Q = w({
                  progressiveJpegOpts: k,
                  filehash: g,
                  debugString: j,
                  scanCount: N,
                })));
          },
          Y = r("WAWebGetMediaDownloadByterange")({
            partialVideoOpts: E,
            progressiveJpegOpts: k,
            scanCount: N,
          }),
          J =
            N == null && k
              ? function (e, t) {
                  var n;
                  (n = Q) == null || n.handleProgress(e.total, t);
                }
              : null,
          Z =
            x && b != null
              ? r("WAWebCryptoCreateMediaKeys")(T, b).then(function (e) {
                  var t;
                  return ((t = Q) == null || t.setCryptoKeys(e), e);
                })
              : Promise.resolve(null),
          ee = await Promise.all([
            Z,
            (async function () {
              G();
              try {
                return await r("WAWebMmsClient").download({
                  directPath: a,
                  filehash: x ? _ : g,
                  staticUrl: I,
                  type: T,
                  signal: z,
                  mode: S,
                  byteRange: Y,
                  onData: J,
                  onDownloadHostFound: W,
                  onDownloadAttemptSuccess: O,
                  onDownloadAttemptError: X,
                  debugString: j,
                  onProgress: L,
                  maxBytes: C,
                });
              } finally {
                H();
              }
            })(),
          ]),
          te = ee[0],
          ne = ee[1];
        q(ne.byteLength);
        var re = ne;
        if (te != null) {
          (R == null || R(),
            V(),
            l.addPoint("decrypt_start", { int: { dataSize: ne.byteLength } }),
            o("WAWebAppTracker").AppTracker.start(
              o("WAWebAppTracker").AppTrackerType.MediaProcessing,
            ));
          try {
            if (N != null && Y != null) {
              var oe,
                ae = Y.end - Y.start + 1,
                ie = await ((oe = Q) == null
                  ? void 0
                  : oe.handleProgress(ae, ne));
              if (ie == null)
                throw new (o("WAWebMediaFileErrors").MediaDecryptionError)(
                  "Partial PJPEG decryption returned no data (encryptedFileSize=" +
                    ae +
                    ", scanCount=" +
                    N +
                    ")",
                );
              re = ie;
            } else if (E)
              re = await o(
                "WAWebCryptoDecryptPartialMedia",
              ).decryptPartialMedia({
                mediaKeys: te,
                ciphertext: ne,
                sidecar: E.streamingSidecar,
              });
            else {
              var le =
                o("WAWebABProps").getABPropConfigValue(
                  "web_media_compute_in_worker_enabled",
                ) === !0;
              (l.addAnnotations({ string: { decrypt_path: le ? "v2" : "v1" } }),
                le
                  ? (re = await r("WAWebCryptoDecryptMediaV2")({
                      mediaKeys: te,
                      ciphertextHmac: ne,
                      downloadQpl: l,
                      expectedPlaintextHash: g,
                      debugString: j,
                    }))
                  : (re = await r("WAWebCryptoDecryptMedia")({
                      mediaKeys: te,
                      ciphertextHmac: ne,
                      expectedPlaintextHash: g,
                      debugString: j,
                    })));
            }
          } finally {
            o("WAWebAppTracker").AppTracker.stop(
              o("WAWebAppTracker").AppTrackerType.MediaProcessing,
            );
          }
          (l.addPoint("decrypt_end"), U());
        } else {
          var se = E == null && N == null;
          if (se) {
            var ue = await o("WAWebValidateMediaFilehash").validateFileash(
              re,
              g,
            );
            if (!ue) throw new (o("WAWebMediaFileErrors").MediaHashMismatch)();
          }
        }
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "downloadManager.download: [",
                "] success",
              ])),
            j,
          ),
          A(),
          re
        );
      } catch (e) {
        throw (
          e instanceof o("WAWebMmsClientErrors").MediaNotFoundError
            ? (B(e, !!t.isFinalRmrRetry),
              o("WALogger")
                .LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose(
                      [
                        "downloadManager.download: [",
                        `] expected error
`,
                        "",
                      ],
                      [
                        "downloadManager.download: [",
                        "] expected error\\n",
                        "",
                      ],
                    )),
                  j,
                  r("WAWebSerializeError")(e),
                )
                .verbose())
            : (B(r("getErrorSafe")(e), !0),
              o("WALogger")
                .WARN(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose(
                      [
                        "downloadManager.download: [",
                        `] error
`,
                        "",
                      ],
                      ["downloadManager.download: [", "] error\\n", ""],
                    )),
                  j,
                  r("WAWebSerializeError")(e),
                )
                .verbose()),
          e
        );
      }
    }
    var P = 6e4;
    async function N(e) {
      var t = e.mediaObject,
        n = o("WAWebMediaDebugString").getDebugString(t.filehash),
        a = { filehash: t.filehash, type: t.type };
      (o("WALogger").LOG(
        _ ||
          (_ = babelHelpers.taggedTemplateLiteralLoose([
            "downloadManager.rmr: [",
            "] start",
          ])),
        n,
      ),
        t.consolidate({
          downloadStage: o("WAWebMediaTypes").DownloadStage.REUPLOADING,
        }));
      var i = self.performance.now(),
        l = new (o("WAWebWebcMediaRmrWamEvent").WebcMediaRmrWamEvent)(
          babelHelpers.extends({}, e.rmrData, { webcRmrReason: e.rmrReason }),
        ),
        s = o("WAWebNetworkType").getEffectiveNetworkType();
      (s != null && (l.webcBrowserNetworkType = s),
        t.type &&
          (l.messageMediaType = o(
            "WAWebMediaObject",
          ).webMediaTypeToWamMediaType(t.type)),
        t.size != null && (l.webcMediaSize = t.size));
      function u(e) {
        var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
        (l.webcChatType == null &&
          t &&
          (l.webcChatType = o("WAWebChatModelDerivedMethods").getWebcChatTypeFn(
            t,
          )),
          l.webcMessageT == null && (l.webcMessageT = e.t),
          (l.messageMediaType = o("WAWebWamMsgUtils").getWamMediaType(e)));
      }
      var c = null;
      try {
        var d = t.rmr({ onMsgSelect: u });
        c = window.setTimeout(function () {
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "downloadManager.rmr: [",
                  "] RMR still pending after ",
                  "ms, type ",
                  "",
                ])),
              n,
              P,
              String(t.type),
            )
            .tags("non-sad")
            .sendLogs("media-rmr-slow");
        }, P);
        var m = await d;
        if (
          ((l.webcRmrStatusCode = m),
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "downloadManager.rmr: [",
                "] status ",
                "",
              ])),
            n,
            m,
          ),
          m === 404)
        )
          throw new (o("WAWebDownloadManagerErrors").MediaNotOnPhone)();
        if (m !== 200)
          throw new (o("WAWebBackendErrors").ServerStatusCodeError)(m);
      } catch (e) {
        if (
          ((l.webcMediaRmrError = !0),
          e instanceof
            o("WAWebGetUserMediaErrors")
              .RMRNotSupportedOnNewsletterMessagesError)
        )
          throw (
            e.mediaType ===
              o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_STICKER ||
            e.mediaType ===
              o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_STICKER_PACK
              ? t.consolidate({
                  downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
                })
              : o("WALogger")
                  .WARN(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose(
                        [
                          "downloadManager.rmr: [",
                          "] error RMRNotSupportedOnNewsletterMessagesError",
                          `
`,
                          "",
                        ],
                        [
                          "downloadManager.rmr: [",
                          "] error RMRNotSupportedOnNewsletterMessagesError",
                          "\\n",
                          "",
                        ],
                      )),
                    n,
                    e.message,
                    e.stack,
                  )
                  .verbose(),
            e
          );
        if (e instanceof o("WAWebDownloadManagerErrors").MediaNotOnPhone)
          throw (
            o("WALogger")
              .LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose(
                    [
                      "downloadManager.rmr: [",
                      `] error MediaNotOnPhone
`,
                      "",
                    ],
                    [
                      "downloadManager.rmr: [",
                      "] error MediaNotOnPhone\\n",
                      "",
                    ],
                  )),
                n,
                r("WAWebSerializeError")(e),
              )
              .verbose(),
            e
          );
        var p = r("getErrorSafe")(e);
        throw (
          o("WALogger")
            .WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose(
                  [
                    "downloadManager.rmr: [",
                    "] error ",
                    `
`,
                    "",
                  ],
                  ["downloadManager.rmr: [", "] error ", "\\n", ""],
                )),
              n,
              p.message,
              p.stack,
            )
            .verbose(),
          new (o("WAWebMediaLoadErrors").MediaNeedsReupload)()
        );
      } finally {
        (c != null && window.clearTimeout(c),
          (l.webcMediaRmrT = Math.ceil(self.performance.now() - i)),
          l.commit());
      }
    }
    async function M(e) {
      var t = e.directPath,
        n = e.encFilehash,
        o = e.signal,
        a = e.type;
      await r("WAWebMmsClient").checkExistence({
        directPath: t,
        encFilehash: n,
        type: a,
        signal: o || new AbortController().signal,
      });
    }
    function w(e) {
      var t = e.debugString,
        n = e.filehash,
        r = e.progressiveJpegOpts,
        a = e.scanCount;
      if (r == null) return null;
      var i =
          a == null ||
          o("WAWebMediaGatingUtils").getHQImageThumbnailInChatScans() === 0
            ? null
            : a,
        l = i == null ? r.scanLengths : r.scanLengths.slice(0, i),
        s =
          i == null
            ? r.scansSidecar
            : r.scansSidecar.slice(
                0,
                i * o("WAWebCryptoDecryptPartialMedia").HMAC_SIZE,
              );
      return new (o("WAWebCryptoImageStreamer").ImageStreamer)({
        scanLengths: l,
        scansSidecar: s,
        mimetype: r.mimetype,
        filehash: n,
        debugString: t,
        onProgressiveUpdate: r.onProgressiveUpdate,
      });
    }
    async function A(e) {
      var t = e.chatWid,
        n = e.downloadOrigin,
        r = e.downloadQpl,
        o = e.formatCheckSurface,
        a = e.input,
        i = e.isGif,
        l = e.isViewOnce,
        s = e.mimetype,
        u = e.msgType,
        c = e.onSuspiciousContent,
        d = e.type,
        m = e.withStreamCheck;
      if (!H({ downloadOrigin: n })) return a;
      var p = s != null ? s : "application/octet-stream";
      return (
        V(d, p),
        O({
          input: a,
          type: d,
          rawMimeType: p,
          declaredMimeType: s,
          downloadOrigin: n,
          chatWid: t,
          formatCheckSurface: o,
          isGif: i,
          isViewOnce: l,
          msgType: u,
          downloadQpl: r,
          failClosed: !0,
          onSuspiciousContent: c,
          withStreamCheck: m,
        })
      );
    }
    function F(e) {
      return H({ downloadOrigin: e });
    }
    async function O(e) {
      var t = e.chatWid,
        n = e.declaredMimeType,
        a = e.downloadOrigin,
        i = e.downloadQpl,
        l = e.failClosed,
        s = e.formatCheckSurface,
        u = e.formatCheckThumbnailOf,
        c = e.input,
        d = e.isGif,
        m = e.isViewOnce,
        p = e.msgType,
        _ = e.onSuspiciousContent,
        f = e.rawMimeType,
        g = e.signal,
        h = e.type,
        y = e.withStreamCheck;
      if (
        !(await o(
          "WAWebKaleidoscopeWasmFeatureSupport",
        ).checkKaleidoscopeWasmFeatureSupport())
      )
        return c;
      i.addPoint("kaleidoscope_classify_start");
      var C = c.byteLength,
        v = self.performance.now(),
        S = await o("WAWebMediaWorkerProxy")
          .kaleidoscopeClassifyInWorker({
            mediaType:
              o("WAWebMmsMediaTypes").mediaTypeToKaleidoscopeMediaType(h),
            rawMimeType: f,
            input: c,
            eventFlow: i,
            withStreamCheck: y,
          })
          .catch(function (e) {
            return {
              transferredBuffer: c,
              result: o("WAResultOrError").makeError({
                errorName: "worker-connection-runtime-error",
                errorMessage: r("getErrorSafe")(e).message,
              }),
              strictValidation: null,
            };
          });
      B(
        {
          chatWid: t,
          downloadOrigin: a,
          elapsedMs: self.performance.now() - v,
          fileSize: C,
          isGif: d,
          isViewOnce: m,
          mediaType: h,
          msgType: p,
          declaredMimeType: n,
          rawMimeType: f,
          result: S.result,
          strictValidation: S.strictValidation,
          surface: s,
          thumbnailOf: u,
          withStreamCheck: y,
        },
        g,
      );
      var R = S.result;
      if (R.success) {
        var L = R.value,
          E = L.mimetype,
          k = L.score;
        i.addPoint("kaleidoscope_classify_end", W(R.value));
        var I = q({ ksScore: k, ksMimeType: E, rawMimeType: f, mediaType: h });
        if (I === o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES)
          throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)(
            "Kaleidoscope dangerous score " + k + " for media type " + h,
            h,
            f,
          );
        _ == null || _(I);
      } else {
        var T;
        if (
          (o("WALogger").WARN(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "kaleidoscopeClassifiyInWorker failed. errorName: ",
                ", errorMessage: ",
                "",
              ])),
            R.error.errorName,
            R.error.errorMessage,
          ),
          i.addPoint(R.error.errorName, {
            string: {
              ksFailReason:
                (T = R.error.errorMessage) != null ? T : R.error.errorName,
            },
          }),
          i.addPoint("kaleidoscope_classify_fail"),
          l)
        )
          throw r("err")("kaleidoscope classify failed: " + R.error.errorName);
        U(h) &&
          (i.addPoint("kaleidoscope_classify_fail_warned"),
          _ == null ||
            _(o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES_KEEP));
      }
      return S.transferredBuffer;
    }
    function B(e, t) {
      (t == null ? void 0 : t.aborted) !== !0 &&
        I()
          .then(function (t) {
            var n = t.logDownloadFormatCheck;
            return n(e);
          })
          .catch(function (e) {
            o("WALogger").WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[download-manager] format-check event not logged: ",
                  "",
                ])),
              r("getErrorSafe")(e).message,
            );
          });
    }
    function W(e) {
      var t = e.componentFailover,
        n = e.componentMemoryBytes,
        r = e.engine,
        o = e.mimetype,
        a = e.reason,
        i = e.score,
        l = { ksMimeType: o },
        s = { ksReason: a, ksScore: i };
      return (
        r != null && (l.ksEngine = r),
        t != null && (l.ksComponentFailover = t),
        n != null && (s.ksComponentMemoryBytes = n),
        { string: l, int: s }
      );
    }
    function q(e) {
      var t = e.ksMimeType,
        n = e.ksScore,
        r = e.mediaType,
        a = e.rawMimeType;
      return n >= 90
        ? (o("WALogger")
            .WARN(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[DownloadManager] Kaleidoscope dangerous score ",
                  " for media type ",
                  " (detected ",
                  ", declared ",
                  ")",
                ])),
              n,
              r,
              t,
              a,
            )
            .tags("media", "security"),
          o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES)
        : n >= 80
          ? (o("WALogger").WARN(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "[DownloadManager] Kaleidoscope suspicious score ",
                  " for media type ",
                  " (detected ",
                  ", declared ",
                  ")",
                ])),
              n,
              r,
              t,
              a,
            ),
            o("WAWebSuspiciousContent").WAWebSuspiciousContent.YES_KEEP)
          : o("WAWebSuspiciousContent").WAWebSuspiciousContent.NO;
    }
    function U(e) {
      return (
        (e === o("WAWebMmsMediaTypes").MEDIA_TYPES.DOCUMENT ||
          e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_DOCUMENT) &&
        o("WAWebABProps").getABPropConfigValue(
          "document_format_verification_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "document_format_verification_enforcement_enabled",
        )
      );
    }
    function V(e, t, n) {
      var r = o("WAWebMmsMediaTypes").mediaTypeToMsgTypeSupportedByAllowlist(e),
        a = !1;
      if (r != null) {
        var i,
          l = o("WAWebMmsMediaTypes").getValidMimeTypes(r);
        l == null
          ? (o("WALogger")
              .WARN(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[DownloadManager] no mime type allowlist for msg type ",
                    " (media type ",
                    ")",
                  ])),
                r,
                e,
              )
              .tags("media")
              .sendLogs("no-mimetype-allowlist-for-msg-type-" + r),
            (a = !0))
          : ((i = n == null ? void 0 : n(t)) != null ? i : l.has(t)) ||
            (o("WALogger")
              .WARN(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "[DownloadManager] unexpected mimetype ",
                    " for media type ",
                    "",
                  ])),
                t,
                e,
              )
              .tags("media", "security")
              .sendLogs("unexpected-mimetype-for-media-type-" + e),
            (a = !0));
      } else
        t.toLowerCase() === "image/svg+xml" &&
          (o("WALogger")
            .WARN(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[DownloadManager] blocked SVG mimetype for media type ",
                  "",
                ])),
              e,
            )
            .tags("media", "security")
            .sendLogs("blocked-svg-mimetype"),
          (a = !0));
      if (a)
        throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)(
          "Unexpected mimetype " + t + " for media type " + e,
          e,
          t,
        );
    }
    function H(e) {
      var t = e.downloadOrigin;
      switch (t) {
        case o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
          .PROFILE_PICTURE:
        case o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
          .STATUS_ADS:
        case o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE
          .MESSAGE_HISTORY_SYNC:
        case o("WAWebWamEnumDownloadOriginType").DOWNLOAD_ORIGIN_TYPE.GDPR:
          return !1;
      }
      return !0;
    }
    var G = new x();
    function z(e) {
      return e.isAutomatic === !0 || e.mode === "auto";
    }
    function j(e) {
      var t = o("WAWebDownloadAndDecryptCache").getLRUStoreKey(e);
      return e.maxBytes != null ? t + "-max-" + e.maxBytes + "-bytes" : t;
    }
    ((l.screenDecryptedMedia = A),
      (l.isMediaScreenedForOrigin = F),
      (l.enforceKaleidoscopeScore = q),
      (l.downloadManager = G));
  },
  98,
);
