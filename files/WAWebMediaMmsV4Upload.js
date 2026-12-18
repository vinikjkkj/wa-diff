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
      C = new WeakMap();
    function b(e, t) {
      e.getUploadPromises().forEach(function (e) {
        if (e != null) {
          var n = C.get(e);
          n != null && (C.delete(e), n(t));
        }
      });
    }
    var v = {
      SUCCESS: "success",
      CANCELLATION: "cancellation",
      ERROR: "error",
      TIMEOUT: "timeout",
    };
    function S(e, t) {
      var n = R(e);
      return n != null && n === R(t);
    }
    function R(t) {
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
    function L(e, t, n) {
      var r = e.getUploadEntry(t);
      if (!(r instanceof o("WAWebMediaEntry").EncryptedMediaEntry)) return r;
      var a = R(n);
      if (a == null || R(r.type) === a) return r;
      var i = e.getUploadEntryMatching(t, function (e) {
        return (
          e instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
          E(e) &&
          e.validateForDownloads() &&
          R(e.type) === a
        );
      });
      return i == null ||
        !o("WAWebABProps").getABPropConfigValue(
          "web_media_fast_forward_match_key_type_entry_enabled",
        )
        ? r
        : i;
    }
    function E(e) {
      return (
        e.directPath != null &&
        o("WATimeUtils").happenedWithin(
          o("WATimeUtils").castToUnixTime(e.mediaKeyTimestamp),
          o("WAIsMediaKeyReusable").MMS_MEDIA_KEY_TTL,
        )
      );
    }
    async function k(e) {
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
        _ = e.mediaKeyInfo,
        f = e.mediaObject,
        g = e.mediaType,
        h = e.pairedMediaType,
        y = e.plaintext,
        C = e.signal,
        b = e.uploadEntry,
        v = e.uploadOrigin,
        R = o("WAWebStartMediaUploadQpl").startMediaUploadQpl({
          entryPoint: "MediaUpload",
          mediaType: g,
          byteLength: a.size,
        });
      if (
        (I(R, C, d),
        b instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
          b != null &&
          b.canReuseMediaKey() &&
          l &&
          (S(b.type, g) ||
            !o("WAWebABProps").getABPropConfigValue(
              "wa_web_media_fast_forward_same_key_type_enabled",
            )))
      )
        return (
          R.addAnnotations({
            string: { media_entry_dedupe_result: "fast-forward" },
          }),
          r("WAWebCreateMediaUploadMetrics")({
            type: g,
            uploadOrigin: v,
            fileOrigin: u,
            userUploadAttemptCount: 0,
            forwardedFromWeb: c,
            isViewOnce: p,
            getMessageKeyHash: m,
            pairedMediaType: h,
            uploadQpl: R,
          }).handleCheckExistingSuccess(),
          R.endSuccess(),
          b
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
          f.entries.addEntry({
            deprecatedMms3Url: L.url,
            mediaKey: L.mediaKey,
            mediaKeyTimestamp: L.mediaKeyTimestamp,
            encFilehash: L.encFilehash,
            type: g,
            sidecar: L.sidecar,
            directPath: L.directPath,
            firstFrameSidecar: L.firstFrameSidecar,
            debugHint: "upload",
          })
        );
      var E = function () {
          f.consolidate({
            uploadStage: o("WAWebMediaTypes").UploadStage.FINALIZING,
          });
        },
        k = o("WAThrottle").throttle(function (e, t) {
          var n = e.loaded + t;
          Number.isFinite(n) && f.consolidate({ loadedSize: n });
        }, o("WAWebMmsConst").FILE_PROGRESS_THROTTLE_WAIT_MS),
        T = _ ? _.key : b == null ? void 0 : b.getMediaKey(),
        D = _ ? _.timestamp : b == null ? void 0 : b.getMediaKeyTimestamp(),
        x = await r("WAWebUploadManager").encryptAndUpload({
          blob: y != null ? y : a,
          mediaKey: T,
          mediaKeyTimestamp: D,
          type: g,
          signal: C,
          userUploadAttemptCount: f.userUploadAttemptCount,
          forwardedFromWeb: c,
          uploadOrigin: v,
          fileOrigin: u,
          onProgress: k,
          onFinalize: E,
          isViewOnce: p,
          getMessageKeyHash: m,
          pairedMediaType: h,
          isHdPhoto:
            g === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE &&
            o("WAWebHDMediaUtils").isHdPhoto(
              (t = f.contentInfo.fullHeight) != null ? t : 0,
              (n = f.contentInfo.fullWidth) != null ? n : 0,
            ),
          uploadQpl: R,
        }),
        $ = x.directPath,
        P = x.encFilehash,
        N = x.firstFrameSidecar,
        M = x.mediaKey,
        w = x.mediaKeyTimestamp,
        A = x.sidecar,
        F = x.url;
      return f.entries.addEntry({
        deprecatedMms3Url: F,
        mediaKey: M,
        mediaKeyTimestamp: w,
        encFilehash: P,
        type: g,
        sidecar: A,
        directPath: $,
        firstFrameSidecar: N,
        debugHint: "upload",
      });
    }
    function I(e, t, n) {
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
    async function T(e) {
      var t = e.blob,
        n = e.calculateToken,
        a = e.fileOrigin,
        i = e.getMessageKeyHash,
        l = e.isViewOnce,
        s = e.mediaObject,
        u = e.mediaType,
        c = e.plaintext,
        d = e.signal,
        m = e.uploadOrigin,
        p = c != null ? c : await o("WAWebFileUtils").blobToArrayBuffer(t),
        _ = await o("WAMediaCalculateFilehash").calculateFilehash(p),
        f = await r("WAWebUploadManager").unencryptedUpload({
          file: p,
          isViewOnce: l,
          signal: d,
          type: u,
          uploadOrigin: m,
          fileOrigin: a,
          hash: _,
          token: await (n == null ? void 0 : n(_)),
          generateThumbnailOnServer: o(
            "WAWebMediaGatingUtils",
          ).isThumbnailGenerationOnServerEnabledForMediaType(u),
          getMessageKeyHash: i,
        });
      return s.entries.addUnencryptedEntry({
        directPath: f.directPath,
        debugHint: "upload",
        filehash: _,
        type: u,
        handle: f.handle,
        metadataUrl: f.metadataUrl,
        dashManifestUrl: f.dashManifestUrl,
        thumbnailDirectPath: f.thumbnailDirectPath,
        thumbnailSha256: f.thumbnailSha256,
        fbid: f.fbid,
      });
    }
    function D(e) {
      return $(e, k);
    }
    function x(e) {
      return $(e, T);
    }
    function $(e, t) {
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
        b = e.mediaObject,
        S = e.mediaType,
        R = e.mimetype,
        E = e.originalMsgType,
        k = e.pairedMediaType,
        I = e.uploadEntry,
        T = e.uploadOrigin,
        D = y,
        x = b.getUploadPromise(S);
      if (x)
        return (
          x.then(function (e) {
            e.kind === v.ERROR &&
              o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                originalMsgType: E,
                forwardedFromWeb: f,
                pairedMediaType: k,
                phase: "joined_upload",
                scope: l,
                downloadStage: b.downloadStage,
                error: e.error,
              });
          }, r("WAWebNoop")),
          x
        );
      var $ = new AbortController(),
        P = $.signal,
        O = null,
        B = "source_acquisition",
        W = Promise.resolve()
          .then(function () {
            b.consolidate({
              uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADING,
            });
          })
          .then(function () {
            return M({
              mediaObject: b,
              mimetype: R,
              mediaType: S,
              abortSignal: P,
              uploadOrigin: T,
              onSourceBytesUnavailable: function () {
                B = "source_bytes_unavailable";
              },
            });
          })
          .then(async function (e) {
            B = "preparation";
            var a = await w(b.filehash, S, e),
              l;
            if (
              (i &&
                (l =
                  I !== void 0
                    ? I
                    : L(
                        b.entries,
                        o(
                          "WAWebMediaCryptoEligibilityUtils",
                        ).isMediaCryptoExpectedForMediaType(S),
                        S,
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
                  S,
                )
                .sendLogs("media-keys-not-the-same-" + S);
              var y = !b.entries.entries.some(function (e) {
                  return e.getMediaKey() === m.key;
                }),
                C = (c = l.mediaKey) == null ? void 0 : c.length,
                v = (d = m.key) == null ? void 0 : d.length;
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
                  C,
                  v,
                ),
                S === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
              )
                D = null;
              else
                throw (
                  (B = "media_key_invariant"),
                  r("err")(
                    "uploadEntry.mediaKey and mediaKeyInfo.mediaKey should be the same",
                  )
                );
            }
            B = "upload_stage";
            var R = await t({
              blob: e,
              plaintext: a,
              canEnableFastForward: i,
              forwardedFromWeb: f,
              mediaKeyInfo: D,
              mediaObject: b,
              mediaType: S,
              signal: P,
              getCancelOrigin: function () {
                return O;
              },
              uploadEntry: l,
              uploadOrigin: T,
              fileOrigin: _,
              isViewOnce: h,
              getMessageKeyHash: g,
              pairedMediaType: k,
              earlyUpload: p,
              calculateToken: n,
            });
            if (!R) throw r("err")("could not create media entry");
            if (
              ((B = "preparation"),
              (S === o("WAWebMmsMediaTypes").MEDIA_TYPES.PTT ||
                S === o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO) &&
                !o("WAWebMediaDataUtils").canPlayOgg())
            )
              if (o("WAWebMediaDataUtils").shouldUseMediaCache(S)) {
                var E = b.filehash;
                if (E != null && E !== "" && b.mediaBlob) {
                  var x = await o("WAWebMediaLoad").transcode(
                    b.mediaBlob.formData(),
                  );
                  o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                    E,
                    x,
                  );
                }
              } else
                b.mediaBlob &&
                  (await o(
                    "WAWebMediaDataUtils",
                  ).attachBlobAndGatherAndSetMetadata(b, b.mediaBlob));
            return (
              await A(b.filehash, S, a != null ? a : e),
              a != null && (await F(b, a)),
              R
            );
          })
          .then(function (e) {
            if (P.aborted) throw new (o("WAAbortError").AbortError)();
            return (
              b.consolidate({
                uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADED,
              }),
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "MediaAlgo.uploadMedia: success",
                  ])),
              ),
              { kind: v.SUCCESS, mediaEntry: e }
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
                  N(S, O),
                  o(
                    "WAWebMediaUploadCancellationDiagnostics",
                  ).logPairedMediaUploadCancellation({
                    origin: O,
                    pairedMediaType: k,
                    phase: "upload",
                  }))
                : (o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                    originalMsgType: E,
                    forwardedFromWeb: f,
                    pairedMediaType: k,
                    phase: B,
                    scope: l,
                    downloadStage: b.downloadStage,
                    error: e,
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
            b.clearUploadPromise(S, W);
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMediaLoadErrors").FileNotReadableError,
              function (e) {
                return (
                  b.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FILE_NOT_READABLE,
                  }),
                  { kind: v.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebDownloadManagerErrors").MediaNotOnPhone,
              function (e) {
                return (
                  b.consolidate({
                    uploadStage: o("WAWebMediaTypes").UploadStage.ERROR_MISSING,
                  }),
                  { kind: v.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MediaTooLargeError,
              function (e) {
                return (
                  b.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_TOO_LARGE,
                  }),
                  { kind: v.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSForbiddenError,
              function (e) {
                return (
                  b.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FORBIDDEN,
                  }),
                  { kind: v.ERROR, error: e }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSThrottleError,
              function (e) {
                return (
                  b.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_THROTTLED,
                  }),
                  { kind: v.ERROR, error: e }
                );
              },
            ),
          )
          .catch(function (e) {
            b.consolidate({
              uploadStage: o("WAWebMediaTypes").UploadStage.NEED_UPLOAD,
            });
            var t = r("getErrorSafe")(e);
            return t.name === o("WAAbortError").ABORT_ERROR
              ? { kind: v.CANCELLATION }
              : { kind: v.ERROR, error: t };
          });
      return (
        C.set(W, function (e) {
          ((O = e), $.abort());
        }),
        b.setUploadPromise(W, S),
        W
      );
    }
    var P = {
      user: "media-upload-cancel-origin-user",
      media_object_delete: "media-upload-cancel-origin-media_object_delete",
      download_error: "media-upload-cancel-origin-download_error",
      thumbnail: "media-upload-cancel-origin-thumbnail",
      unknown: "media-upload-cancel-origin-unknown",
    };
    function N(e, t) {
      if (
        o("WAWebABProps").getABPropConfigValue(
          "web_media_fast_forward_match_key_type_entry_enabled",
        )
      ) {
        var n = t != null ? t : "unknown";
        o("WALogger")
          .LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[media-upload] upload cancelled, origin: ",
                ", type: ",
                "",
              ])),
            n,
            e,
          )
          .sendLogs(P[n], { sampling: 0.1 });
      }
    }
    async function M(e) {
      var t,
        n = e.abortSignal,
        a = e.chatWid,
        i = e.mediaObject,
        l = e.mediaType,
        s = e.mimetype,
        u = e.onSourceBytesUnavailable,
        c = e.uploadOrigin,
        d = B(i);
      if (d) return d;
      var m = (t = i.filehash) != null ? t : "none",
        p = i.entries.entries.length;
      if (
        (o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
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
      var f = B(i);
      if (f) return f;
      throw (
        u == null || u(),
        r("err")("can't upload media w/out mediaBlob after download")
      );
    }
    async function w(e, t, n) {
      if (
        !O(e, t) ||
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
    async function A(e, t, n) {
      var a = n instanceof ArrayBuffer ? n.byteLength : n.size;
      if (
        !(
          e == null ||
          !O(e, t) ||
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
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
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
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] browser refused to file the sent media for reuse: ",
                  "",
                ])),
              e.name,
            );
            return;
          }
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-upload] could not file the sent media for reuse",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("upload-lru-store-write-failed");
        }
      }
    }
    async function F(e, t) {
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
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[media-upload] could not keep the sent media in memory",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function O(e, t) {
      return e == null
        ? !1
        : (o("WAWebMediaDataUtils").shouldUseLruMediaStore(t) &&
            r("justknobx")._("2918")) ||
            r("WAWebEnvironment").isWindows;
    }
    function B(e) {
      var t = e.mediaBlob;
      if (t) return t.formData();
      if (!(e.filehash == null || e.filehash === ""))
        return o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(
          e.filehash,
        );
    }
    ((l.cancelUploadMedia = b),
      (l.UploadMediaResultKind = v),
      (l.getUploadEntryForMediaType = L),
      (l.uploadMedia = D),
      (l.uploadUnencryptedMedia = x),
      (l.getOrDownloadBlob = M),
      (l.getBlobFromMediaObject = B));
  },
  98,
);
