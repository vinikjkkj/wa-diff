__d(
  "WAWebMediaMmsV4Upload",
  [
    "WAAbortError",
    "WAFilteredCatch",
    "WAIsMediaKeyReusable",
    "WALogger",
    "WAMediaCalculateFilehash",
    "WAThrottle",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebCreateMediaUploadMetrics",
    "WAWebCryptoMediaTypeInfo",
    "WAWebDownloadManagerErrors",
    "WAWebEnvironment",
    "WAWebFileUtils",
    "WAWebHDMediaUtils",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaDataUtils",
    "WAWebMediaEntry",
    "WAWebMediaGatingUtils",
    "WAWebMediaGetDownloadOriginFromUploadOrigin",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaLoad",
    "WAWebMediaLoadErrors",
    "WAWebMediaMmsV4Download",
    "WAWebMediaOpaqueData",
    "WAWebMediaStore",
    "WAWebMediaStoreLruImpl",
    "WAWebMediaTypes",
    "WAWebMediaUploadCancellationDiagnostics",
    "WAWebMmsClientErrors",
    "WAWebMmsConst",
    "WAWebMmsMediaTypes",
    "WAWebNoop",
    "WAWebPhotoSendPrepDiagnostics",
    "WAWebStartMediaUploadQpl",
    "WAWebUploadManager",
    "WAWebUploadManagerBase",
    "WAWebWamEnumWebcRmrReasonCode",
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
      S = new WeakMap();
    function R(e, t) {
      e.getUploadPromises().forEach(function (e) {
        if (e != null) {
          var n = S.get(e);
          n != null && (S.delete(e), n(t));
        }
      });
    }
    var L = {
      SUCCESS: "success",
      CANCELLATION: "cancellation",
      ERROR: "error",
      TIMEOUT: "timeout",
    };
    function E(e, t) {
      var n = k(e);
      return n != null && n === k(t);
    }
    function k(t) {
      try {
        return o("WAWebCryptoMediaTypeInfo").getMediaTypeInfo(t);
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] no media key type for ",
                  "",
                ])),
              t,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("upload-media-key-type-unknown"),
          null
        );
      }
    }
    function I(e, t, n) {
      var r = e.getUploadEntry(t);
      if (!(r instanceof o("WAWebMediaEntry").EncryptedMediaEntry)) return r;
      var a = k(n);
      if (a == null || k(r.type) === a) return r;
      var i = e.getUploadEntryMatching(t, function (e) {
        return (
          e instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
          T(e) &&
          e.validateForDownloads() &&
          k(e.type) === a
        );
      });
      return i == null ||
        !o("WAWebABProps").getABPropConfigValue(
          "web_media_fast_forward_match_key_type_entry_enabled",
        )
        ? r
        : i;
    }
    function T(e) {
      return (
        e.directPath != null &&
        o("WATimeUtils").happenedWithin(
          o("WATimeUtils").castToUnixTime(e.mediaKeyTimestamp),
          o("WAIsMediaKeyReusable").MMS_MEDIA_KEY_TTL,
        )
      );
    }
    async function D(e) {
      var t,
        n,
        a = e.blob,
        i = e.canEnableFastForward,
        l = i === void 0 ? !0 : i,
        s = e.earlyUpload,
        u = e.fileOrigin,
        c = e.forwardedFromWeb,
        d = e.getCancelOrigin,
        m = e.getMessageKeyHash,
        p = e.isViewOnce,
        _ = e.markUploadReached,
        f = e.mediaKeyInfo,
        g = e.mediaObject,
        h = e.mediaType,
        y = e.pairedMediaType,
        C = e.plaintext,
        b = e.signal,
        v = e.uploadEntry,
        S = e.uploadOrigin;
      _();
      var R = o("WAWebStartMediaUploadQpl").startMediaUploadQpl({
        entryPoint: "MediaUpload",
        mediaType: h,
        byteLength: a.size,
      });
      if (
        (x(R, b, d),
        v instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
          v != null &&
          v.canReuseMediaKey() &&
          l &&
          (E(v.type, h) ||
            !o("WAWebABProps").getABPropConfigValue(
              "wa_web_media_fast_forward_same_key_type_enabled",
            )))
      )
        return (
          R.addAnnotations({
            string: { media_entry_dedupe_result: "fast-forward" },
          }),
          r("WAWebCreateMediaUploadMetrics")({
            type: h,
            uploadOrigin: S,
            fileOrigin: u,
            userUploadAttemptCount: 0,
            forwardedFromWeb: c,
            isViewOnce: p,
            getMessageKeyHash: m,
            pairedMediaType: y,
            uploadQpl: R,
          }).handleCheckExistingSuccess(),
          R.endSuccess(),
          v
        );
      var L;
      try {
        L = await s;
      } catch (e) {
        throw (
          R.endFailWithError(
            "early_upload_failed",
            e instanceof Error ? e.message : String(e),
          ),
          e
        );
      }
      if (L != null)
        return (
          R.addPoint("early_upload_success"),
          R.endSuccess(),
          g.entries.addEntry({
            deprecatedMms3Url: L.url,
            mediaKey: L.mediaKey,
            mediaKeyTimestamp: L.mediaKeyTimestamp,
            encFilehash: L.encFilehash,
            type: h,
            sidecar: L.sidecar,
            directPath: L.directPath,
            firstFrameSidecar: L.firstFrameSidecar,
            debugHint: "upload",
          })
        );
      var k = function () {
          g.consolidate({
            uploadStage: o("WAWebMediaTypes").UploadStage.FINALIZING,
          });
        },
        I = o("WAThrottle").throttle(function (e, t) {
          var n = e.loaded + t;
          Number.isFinite(n) && g.consolidate({ loadedSize: n });
        }, o("WAWebMmsConst").FILE_PROGRESS_THROTTLE_WAIT_MS),
        T = f ? f.key : v == null ? void 0 : v.getMediaKey(),
        D = f ? f.timestamp : v == null ? void 0 : v.getMediaKeyTimestamp(),
        $ = await r("WAWebUploadManager").encryptAndUpload({
          blob: C != null ? C : a,
          mediaKey: T,
          mediaKeyTimestamp: D,
          type: h,
          signal: b,
          userUploadAttemptCount: g.userUploadAttemptCount,
          forwardedFromWeb: c,
          uploadOrigin: S,
          fileOrigin: u,
          onProgress: I,
          onFinalize: k,
          isViewOnce: p,
          getMessageKeyHash: m,
          pairedMediaType: y,
          isHdPhoto:
            h === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE &&
            o("WAWebHDMediaUtils").isHdPhoto(
              (t = g.contentInfo.fullHeight) != null ? t : 0,
              (n = g.contentInfo.fullWidth) != null ? n : 0,
            ),
          uploadQpl: R,
        }),
        P = $.directPath,
        N = $.encFilehash,
        M = $.firstFrameSidecar,
        w = $.mediaKey,
        A = $.mediaKeyTimestamp,
        F = $.sidecar,
        O = $.url;
      return g.entries.addEntry({
        deprecatedMms3Url: O,
        mediaKey: w,
        mediaKeyTimestamp: A,
        encFilehash: N,
        type: h,
        sidecar: F,
        directPath: P,
        firstFrameSidecar: M,
        debugHint: "upload",
      });
    }
    function x(e, t, n) {
      var r = function () {
        var t;
        e.addAnnotations({
          string: { upload_cancel_origin: (t = n()) != null ? t : "unknown" },
        });
      };
      if (t.aborted) {
        r();
        return;
      }
      t.addEventListener("abort", r, { once: !0 });
    }
    async function $(e) {
      var t = e.blob,
        n = e.calculateToken,
        a = e.fileOrigin,
        i = e.getMessageKeyHash,
        l = e.isViewOnce,
        s = e.markUploadReached,
        u = e.mediaObject,
        c = e.mediaType,
        d = e.plaintext,
        m = e.signal,
        p = e.uploadOrigin,
        _ = d != null ? d : await o("WAWebFileUtils").blobToArrayBuffer(t),
        f = await o("WAMediaCalculateFilehash").calculateFilehash(_),
        g = await (n == null ? void 0 : n(f));
      s();
      var h = await r("WAWebUploadManager").unencryptedUpload({
        file: _,
        isViewOnce: l,
        signal: m,
        type: c,
        uploadOrigin: p,
        fileOrigin: a,
        hash: f,
        token: g,
        generateThumbnailOnServer: o(
          "WAWebMediaGatingUtils",
        ).isThumbnailGenerationOnServerEnabledForMediaType(c),
        getMessageKeyHash: i,
      });
      return u.entries.addUnencryptedEntry({
        directPath: h.directPath,
        debugHint: "upload",
        filehash: f,
        type: c,
        handle: h.handle,
        metadataUrl: h.metadataUrl,
        dashManifestUrl: h.dashManifestUrl,
        thumbnailDirectPath: h.thumbnailDirectPath,
        thumbnailSha256: h.thumbnailSha256,
        fbid: h.fbid,
      });
    }
    function P(e) {
      return M(e, D);
    }
    function N(e) {
      return M(e, $);
    }
    function M(e, t) {
      var n = e.calculateToken,
        a = e.canEnableFastForward,
        i = a === void 0 ? !0 : a,
        l = e.diagnosticScope,
        p = e.earlyUpload,
        _ = e.fileOrigin,
        f = e.forwardedFromWeb,
        g = e.getMessageKeyHash,
        h = e.isViewOnce,
        y = e.mediaKeyInfo,
        C = e.mediaObject,
        b = e.mediaType,
        v = e.mimetype,
        R = e.originalMsgType,
        E = e.pairedMediaType,
        k = e.uploadEntry,
        T = e.uploadOrigin,
        D = y,
        x = C.getUploadPromise(b);
      if (x)
        return (
          x.then(function (e) {
            e.kind === L.ERROR &&
              o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                originalMsgType: R,
                forwardedFromWeb: f,
                pairedMediaType: E,
                phase: "joined_upload",
                scope: l,
                downloadStage: C.downloadStage,
                error: e.error,
              });
          }, r("WAWebNoop")),
          x
        );
      var $ = new AbortController(),
        P = $.signal,
        N = null,
        M = "source_acquisition",
        A = !1,
        U = Promise.resolve()
          .then(function () {
            C.consolidate({
              uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADING,
            });
          })
          .then(function () {
            return O({
              mediaObject: C,
              mimetype: v,
              mediaType: b,
              abortSignal: P,
              uploadOrigin: T,
              onSourceBytesUnavailable: function () {
                M = "source_bytes_unavailable";
              },
            });
          })
          .then(async function (e) {
            M = "preparation";
            var a = await B(C.filehash, b, e),
              l;
            if (
              (i &&
                (l =
                  k !== void 0
                    ? k
                    : I(
                        C.entries,
                        o(
                          "WAWebMediaCryptoEligibilityUtils",
                        ).isMediaCryptoExpectedForMediaType(b),
                        b,
                      )),
              l instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
                D &&
                l.mediaKey !== D.key)
            ) {
              var c,
                d,
                m = D;
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "mediaKey mismatch, type: ",
                      "",
                    ])),
                  b,
                )
                .sendLogs("media-keys-not-the-same-" + b);
              var y = !C.entries.entries.some(function (e) {
                  return e.getMediaKey() === m.key;
                }),
                v = (c = l.mediaKey) == null ? void 0 : c.length,
                S = (d = m.key) == null ? void 0 : d.length;
              if (
                (o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[_uploadMediaAndManageErrors] isNew=",
                      " keyLen=",
                      "/",
                      "",
                    ])),
                  y,
                  v,
                  S,
                ),
                b === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
              )
                D = null;
              else
                throw (
                  (M = "media_key_invariant"),
                  r("err")(
                    "uploadEntry.mediaKey and mediaKeyInfo.mediaKey should be the same",
                  )
                );
            }
            M = "upload_stage";
            var R = await t({
              blob: e,
              plaintext: a,
              canEnableFastForward: i,
              forwardedFromWeb: f,
              mediaKeyInfo: D,
              mediaObject: C,
              mediaType: b,
              signal: P,
              getCancelOrigin: function () {
                return N;
              },
              markUploadReached: function () {
                A = !0;
              },
              uploadEntry: l,
              uploadOrigin: T,
              fileOrigin: _,
              isViewOnce: h,
              getMessageKeyHash: g,
              pairedMediaType: E,
              earlyUpload: p,
              calculateToken: n,
            });
            if (!R) throw r("err")("could not create media entry");
            if (
              ((M = "preparation"),
              (b === o("WAWebMmsMediaTypes").MEDIA_TYPES.PTT ||
                b === o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO) &&
                !o("WAWebMediaDataUtils").canPlayOgg())
            )
              if (o("WAWebMediaDataUtils").shouldUseMediaCache(b)) {
                var L = C.filehash;
                if (L != null && L !== "" && C.mediaBlob) {
                  var x = await o("WAWebMediaLoad").transcode(
                    C.mediaBlob.formData(),
                  );
                  o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                    L,
                    x,
                  );
                }
              } else
                C.mediaBlob &&
                  (await o(
                    "WAWebMediaDataUtils",
                  ).attachBlobAndGatherAndSetMetadata(C, C.mediaBlob));
            return (
              await W(C.filehash, b, a != null ? a : e),
              a != null && (await q(C, a)),
              R
            );
          })
          .then(function (e) {
            if (P.aborted) throw new (o("WAAbortError").AbortError)();
            return (
              C.consolidate({
                uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADED,
              }),
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MediaAlgo.uploadMedia: success",
                  ])),
              ),
              { kind: L.SUCCESS, mediaEntry: e }
            );
          })
          .catch(function (e) {
            var t = r("getErrorSafe")(e);
            throw (
              t.name === o("WAAbortError").ABORT_ERROR
                ? (o("WALogger").LOG(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "MediaAlgo.uploadMedia: canceled",
                      ])),
                  ),
                  F(b, N),
                  o(
                    "WAWebMediaUploadCancellationDiagnostics",
                  ).logPairedMediaUploadCancellation({
                    origin: N,
                    pairedMediaType: E,
                    phase: "upload",
                  }))
                : (o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                    originalMsgType: R,
                    forwardedFromWeb: f,
                    pairedMediaType: E,
                    phase: M,
                    scope: l,
                    downloadStage: C.downloadStage,
                    error: e,
                  }),
                  !A &&
                    !P.aborted &&
                    w({
                      error: t,
                      fileOrigin: _,
                      forwardedFromWeb: f,
                      getMessageKeyHash: g,
                      isViewOnce: h,
                      mediaObject: C,
                      mediaType: b,
                      pairedMediaType: E,
                      uploadOrigin: T,
                    }),
                  o("WALogger")
                    .WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "MediaAlgo.uploadMedia",
                        ])),
                    )
                    .catching(t)),
              e
            );
          })
          .finally(function () {
            C.clearUploadPromise(b, U);
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMediaLoadErrors").FileNotReadableError,
              function (e) {
                return (
                  C.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FILE_NOT_READABLE,
                  }),
                  { kind: L.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebDownloadManagerErrors").MediaNotOnPhone,
              function (e) {
                return (
                  C.consolidate({
                    uploadStage: o("WAWebMediaTypes").UploadStage.ERROR_MISSING,
                  }),
                  { kind: L.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MediaTooLargeError,
              function (e) {
                return (
                  C.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_TOO_LARGE,
                  }),
                  { kind: L.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSForbiddenError,
              function (e) {
                return (
                  C.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FORBIDDEN,
                  }),
                  { kind: L.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSThrottleError,
              function (e) {
                return (
                  C.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_THROTTLED,
                  }),
                  { kind: L.ERROR, error: e }
                );
              },
            ),
          )
          .catch(function (e) {
            C.consolidate({
              uploadStage: o("WAWebMediaTypes").UploadStage.NEED_UPLOAD,
            });
            var t = r("getErrorSafe")(e);
            return t.name === o("WAAbortError").ABORT_ERROR
              ? { kind: L.CANCELLATION }
              : { kind: L.ERROR, error: t };
          });
      return (
        S.set(U, function (e) {
          ((N = e), $.abort());
        }),
        C.setUploadPromise(U, b),
        U
      );
    }
    function w(e) {
      var t = e.error,
        n = e.fileOrigin,
        a = e.forwardedFromWeb,
        i = e.getMessageKeyHash,
        l = e.isViewOnce,
        s = e.mediaObject,
        u = e.mediaType,
        c = e.pairedMediaType,
        d = e.uploadOrigin;
      try {
        var m, _;
        r("WAWebCreateMediaUploadMetrics")({
          type: u,
          uploadOrigin: d,
          fileOrigin: n,
          userUploadAttemptCount: s.userUploadAttemptCount,
          forwardedFromWeb: a,
          isViewOnce: l,
          isHdPhoto:
            u === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE &&
            o("WAWebHDMediaUtils").isHdPhoto(
              (m = s.contentInfo.fullHeight) != null ? m : 0,
              (_ = s.contentInfo.fullWidth) != null ? _ : 0,
            ),
          getMessageKeyHash: i,
          pairedMediaType: c,
        }).handleUploadError(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "MediaAlgo.uploadMedia: failed to log the upload event",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    var A = {
      user: "media-upload-cancel-origin-user",
      media_object_delete: "media-upload-cancel-origin-media_object_delete",
      download_error: "media-upload-cancel-origin-download_error",
      thumbnail: "media-upload-cancel-origin-thumbnail",
      unknown: "media-upload-cancel-origin-unknown",
    };
    function F(e, t) {
      if (
        o("WAWebABProps").getABPropConfigValue(
          "web_media_fast_forward_match_key_type_entry_enabled",
        )
      ) {
        var n = t != null ? t : "unknown";
        o("WALogger")
          .LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[media-upload] upload cancelled, origin: ",
                ", type: ",
                "",
              ])),
            n,
            e,
          )
          .sendLogs(A[n], { sampling: 0.1 });
      }
    }
    async function O(e) {
      var t,
        n = e.abortSignal,
        a = e.chatWid,
        i = e.mediaObject,
        l = e.mediaType,
        s = e.mimetype,
        u = e.onSourceBytesUnavailable,
        c = e.uploadOrigin,
        d = V(i);
      if (d) return d;
      var m = (t = i.filehash) != null ? t : "none",
        p = i.entries.entries.length;
      if (
        (o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "getOrDownloadBlob: no blob fh=",
              " type=",
              " msgs=",
              " entries=",
              " dlStage=",
              "",
            ])),
          m,
          l,
          i.msgs.length,
          p,
          i.downloadStage,
        ),
        await o("WAWebMediaMmsV4Download").downloadMedia({
          mimetype: s,
          mediaObject: i,
          downloadEvenIfExpensive: !0,
          mediaType: l,
          signal: n,
          rmrReason: o("WAWebWamEnumWebcRmrReasonCode").WEBC_RMR_REASON_CODE
            .UPLOAD,
          downloadOrigin: o(
            "WAWebMediaGetDownloadOriginFromUploadOrigin",
          ).getDownloadOriginFromUploadOrigin(c),
          mode: "manual",
          chatWid: a,
        }),
        i.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_MISSING)
      )
        throw new (o("WAWebDownloadManagerErrors").MediaNotOnPhone)();
      var _ = V(i);
      if (_) return _;
      throw (
        u == null || u(),
        r("err")("can't upload media w/out mediaBlob after download")
      );
    }
    async function B(e, t, n) {
      if (
        !U(e, t) ||
        n.size > r("WAWebMediaStoreLruImpl").SINGLE_ITEM_SIZE_LIMIT_IN_BYTES ||
        o("WAWebUploadManagerBase").shouldStreamEncrypt(t, n)
      )
        return null;
      try {
        return await o("WAWebFileUtils").blobToArrayBuffer(n);
      } catch (e) {
        return null;
      }
    }
    async function W(e, t, n) {
      var a = n instanceof ArrayBuffer ? n.byteLength : n.size;
      if (
        !(
          e == null ||
          !U(e, t) ||
          a > r("WAWebMediaStoreLruImpl").SINGLE_ITEM_SIZE_LIMIT_IN_BYTES
        )
      ) {
        var i;
        try {
          i =
            n instanceof ArrayBuffer
              ? n
              : await o("WAWebFileUtils").blobToArrayBuffer(n);
        } catch (e) {
          o("WALogger")
            .LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] sent media no longer readable to file for reuse",
                ])),
            )
            .catching(r("getErrorSafe")(e));
          return;
        }
        try {
          await o("WAWebMediaStore").LruMediaStore.put(e, i);
        } catch (e) {
          if (e instanceof DOMException) {
            o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] browser refused to file the sent media for reuse: ",
                  "",
                ])),
              e.name,
            );
            return;
          }
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] could not file the sent media for reuse",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("upload-lru-store-write-failed");
        }
      }
    }
    async function q(e, t) {
      try {
        var n = e.mediaBlob;
        if (n == null || !(n.forceToBlob() instanceof File)) return;
        var a = await r("WAWebMediaOpaqueData").createFromData(t, n.type());
        e.consolidate({ mediaBlob: a });
        var i = e.filehash;
        (i != null &&
          o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(
            i,
          ) instanceof File &&
          o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.replace(
            i,
            a.forceToBlob(),
          ),
          a.autorelease());
      } catch (e) {
        o("WALogger")
          .WARN(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "[media-upload] could not keep the sent media in memory",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function U(e, t) {
      return e == null
        ? !1
        : (o("WAWebMediaDataUtils").shouldUseLruMediaStore(t) &&
            r("justknobx")._("2918")) ||
            r("WAWebEnvironment").isWindows;
    }
    function V(e) {
      var t = e.mediaBlob;
      if ((t == null ? void 0 : t.released) === !0) {
        var n,
          a =
            (n = t.lastReleaseTrace()) != null
              ? n
              : r("err")("OpaqueData:release trace missing");
        if (e.type === o("WAWebMediaTypes").TYPE.IMAGE) return G(e, a);
        H(e, a);
      }
      if (t) return t.formData();
      if (!(e.filehash == null || e.filehash === ""))
        return o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(
          e.filehash,
        );
    }
    function H(e, t) {
      var n;
      o("WALogger").WARN(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "[media-upload] the media blob was released while the media was still in use; type=",
            " msgs=",
            " released_by=",
            "",
          ])),
        String(e.type),
        e.msgs.length,
        (n = t.stack) != null ? n : String(t),
      );
    }
    function G(e, t) {
      var n = e.filehash,
        r =
          n == null || n === ""
            ? void 0
            : o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(n);
      return (
        o("WALogger")
          .WARN(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "[media-upload] the image blob was released while the media was still in use; cached=",
                " msgs=",
                "",
              ])),
            r != null,
            e.msgs.length,
          )
          .catching(t)
          .tags("non-sad")
          .sendLogs("media-upload-released-blob", { sampling: 0.01 }),
        e.clearBlob(),
        r
      );
    }
    ((l.cancelUploadMedia = R),
      (l.UploadMediaResultKind = L),
      (l.getUploadEntryForMediaType = I),
      (l.uploadMedia = P),
      (l.uploadUnencryptedMedia = N),
      (l.getOrDownloadBlob = O),
      (l.getBlobFromMediaObject = V));
  },
  98,
);
