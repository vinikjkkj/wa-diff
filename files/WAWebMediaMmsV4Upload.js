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
        m = e.isViewOnce,
        p = e.mediaKeyInfo,
        _ = e.mediaObject,
        f = e.mediaType,
        g = e.pairedMediaType,
        h = e.plaintext,
        y = e.signal,
        C = e.uploadEntry,
        b = e.uploadOrigin,
        v = o("WAWebStartMediaUploadQpl").startMediaUploadQpl({
          entryPoint: "MediaUpload",
          mediaType: f,
          byteLength: a.size,
        });
      if (
        (I(v, y, d),
        C instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
          C != null &&
          C.canReuseMediaKey() &&
          l &&
          (S(C.type, f) ||
            !o("WAWebABProps").getABPropConfigValue(
              "wa_web_media_fast_forward_same_key_type_enabled",
            )))
      )
        return (
          v.addAnnotations({
            string: { media_entry_dedupe_result: "fast-forward" },
          }),
          r("WAWebCreateMediaUploadMetrics")({
            type: f,
            uploadOrigin: b,
            fileOrigin: u,
            userUploadAttemptCount: 0,
            forwardedFromWeb: c,
            isViewOnce: m,
            pairedMediaType: g,
            uploadQpl: v,
          }).handleCheckExistingSuccess(),
          v.endSuccess(),
          C
        );
      var R;
      try {
        R = await s;
      } catch (e) {
        throw (
          v.endFailWithError(
            "early_upload_failed",
            e instanceof Error ? e.message : String(e),
          ),
          e
        );
      }
      if (R != null)
        return (
          v.addPoint("early_upload_success"),
          v.endSuccess(),
          _.entries.addEntry({
            deprecatedMms3Url: R.url,
            mediaKey: R.mediaKey,
            mediaKeyTimestamp: R.mediaKeyTimestamp,
            encFilehash: R.encFilehash,
            type: f,
            sidecar: R.sidecar,
            directPath: R.directPath,
            firstFrameSidecar: R.firstFrameSidecar,
            debugHint: "upload",
          })
        );
      var L = function () {
          _.consolidate({
            uploadStage: o("WAWebMediaTypes").UploadStage.FINALIZING,
          });
        },
        E = o("WAThrottle").throttle(function (e, t) {
          var n = e.loaded + t;
          Number.isFinite(n) && _.consolidate({ loadedSize: n });
        }, o("WAWebMmsConst").FILE_PROGRESS_THROTTLE_WAIT_MS),
        k = p ? p.key : C == null ? void 0 : C.getMediaKey(),
        T = p ? p.timestamp : C == null ? void 0 : C.getMediaKeyTimestamp(),
        D = await r("WAWebUploadManager").encryptAndUpload({
          blob: h != null ? h : a,
          mediaKey: k,
          mediaKeyTimestamp: T,
          type: f,
          signal: y,
          userUploadAttemptCount: _.userUploadAttemptCount,
          forwardedFromWeb: c,
          uploadOrigin: b,
          fileOrigin: u,
          onProgress: E,
          onFinalize: L,
          isViewOnce: m,
          pairedMediaType: g,
          isHdPhoto:
            f === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE &&
            o("WAWebHDMediaUtils").isHdPhoto(
              (t = _.contentInfo.fullHeight) != null ? t : 0,
              (n = _.contentInfo.fullWidth) != null ? n : 0,
            ),
          uploadQpl: v,
        }),
        x = D.directPath,
        $ = D.encFilehash,
        P = D.firstFrameSidecar,
        N = D.mediaKey,
        M = D.mediaKeyTimestamp,
        w = D.sidecar,
        A = D.url;
      return _.entries.addEntry({
        deprecatedMms3Url: A,
        mediaKey: N,
        mediaKeyTimestamp: M,
        encFilehash: $,
        type: f,
        sidecar: w,
        directPath: x,
        firstFrameSidecar: P,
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
        i = e.isViewOnce,
        l = e.mediaObject,
        s = e.mediaType,
        u = e.plaintext,
        c = e.signal,
        d = e.uploadOrigin,
        m = u != null ? u : await o("WAWebFileUtils").blobToArrayBuffer(t),
        p = await o("WAMediaCalculateFilehash").calculateFilehash(m),
        _ = await r("WAWebUploadManager").unencryptedUpload({
          file: m,
          isViewOnce: i,
          signal: c,
          type: s,
          uploadOrigin: d,
          fileOrigin: a,
          hash: p,
          token: await (n == null ? void 0 : n(p)),
          generateThumbnailOnServer: o(
            "WAWebMediaGatingUtils",
          ).isThumbnailGenerationOnServerEnabledForMediaType(s),
        });
      return l.entries.addUnencryptedEntry({
        directPath: _.directPath,
        debugHint: "upload",
        filehash: p,
        type: s,
        handle: _.handle,
        metadataUrl: _.metadataUrl,
        dashManifestUrl: _.dashManifestUrl,
        thumbnailDirectPath: _.thumbnailDirectPath,
        thumbnailSha256: _.thumbnailSha256,
        fbid: _.fbid,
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
        g = e.isViewOnce,
        h = e.mediaKeyInfo,
        y = e.mediaObject,
        b = e.mediaType,
        S = e.mimetype,
        R = e.originalMsgType,
        E = e.pairedMediaType,
        k = e.uploadEntry,
        I = e.uploadOrigin,
        T = h,
        D = y.getUploadPromise(b);
      if (D) return D;
      var x = new AbortController(),
        $ = x.signal,
        P = null,
        O = "source_acquisition",
        B = Promise.resolve()
          .then(function () {
            y.consolidate({
              uploadStage: o("WAWebMediaTypes").UploadStage.UPLOADING,
            });
          })
          .then(function () {
            return M({
              mediaObject: y,
              mimetype: S,
              mediaType: b,
              abortSignal: $,
              uploadOrigin: I,
              onSourceBytesUnavailable: function () {
                O = "source_bytes_unavailable";
              },
            });
          })
          .then(async function (e) {
            O = "preparation";
            var a = await w(y.filehash, b, e),
              l;
            if (
              (i &&
                (l =
                  k !== void 0
                    ? k
                    : L(
                        y.entries,
                        o(
                          "WAWebMediaCryptoEligibilityUtils",
                        ).isMediaCryptoExpectedForMediaType(b),
                        b,
                      )),
              l instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
                T &&
                l.mediaKey !== T.key)
            ) {
              var c,
                d,
                m = T;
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
              var h = !y.entries.entries.some(function (e) {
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
                  h,
                  C,
                  v,
                ),
                b === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
              )
                T = null;
              else
                throw (
                  (O = "media_key_invariant"),
                  r("err")(
                    "uploadEntry.mediaKey and mediaKeyInfo.mediaKey should be the same",
                  )
                );
            }
            O = "upload_stage";
            var S = await t({
              blob: e,
              plaintext: a,
              canEnableFastForward: i,
              forwardedFromWeb: f,
              mediaKeyInfo: T,
              mediaObject: y,
              mediaType: b,
              signal: $,
              getCancelOrigin: function () {
                return P;
              },
              uploadEntry: l,
              uploadOrigin: I,
              fileOrigin: _,
              isViewOnce: g,
              pairedMediaType: E,
              earlyUpload: p,
              calculateToken: n,
            });
            if (!S) throw r("err")("could not create media entry");
            if (
              ((O = "preparation"),
              (b === o("WAWebMmsMediaTypes").MEDIA_TYPES.PTT ||
                b === o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO) &&
                !o("WAWebMediaDataUtils").canPlayOgg())
            )
              if (o("WAWebMediaDataUtils").shouldUseMediaCache(b)) {
                var R = y.filehash;
                if (R != null && R !== "" && y.mediaBlob) {
                  var D = await o("WAWebMediaLoad").transcode(
                    y.mediaBlob.formData(),
                  );
                  o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                    R,
                    D,
                  );
                }
              } else
                y.mediaBlob &&
                  (await o(
                    "WAWebMediaDataUtils",
                  ).attachBlobAndGatherAndSetMetadata(y, y.mediaBlob));
            return (
              await A(y.filehash, b, a != null ? a : e),
              a != null && (await F(y, a)),
              S
            );
          })
          .then(function (e) {
            if ($.aborted) throw new (o("WAAbortError").AbortError)();
            return (
              y.consolidate({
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
                  N(b, P),
                  o(
                    "WAWebMediaUploadCancellationDiagnostics",
                  ).logPairedMediaUploadCancellation({
                    origin: P,
                    pairedMediaType: E,
                    phase: "upload",
                  }))
                : (o("WAWebPhotoSendPrepDiagnostics").logPhotoSendPrepFailure({
                    originalMsgType: R,
                    forwardedFromWeb: f,
                    pairedMediaType: E,
                    phase: O,
                    scope: l,
                    downloadStage: y.downloadStage,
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
            y.clearUploadPromise(b, B);
          })
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMediaLoadErrors").FileNotReadableError,
              function () {
                return (
                  y.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FILE_NOT_READABLE,
                  }),
                  { kind: v.ERROR }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebDownloadManagerErrors").MediaNotOnPhone,
              function () {
                return (
                  y.consolidate({
                    uploadStage: o("WAWebMediaTypes").UploadStage.ERROR_MISSING,
                  }),
                  { kind: v.ERROR }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MediaTooLargeError,
              function () {
                return (
                  y.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_TOO_LARGE,
                  }),
                  { kind: v.ERROR }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSForbiddenError,
              function () {
                return (
                  y.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_FORBIDDEN,
                  }),
                  { kind: v.ERROR }
                );
              },
            ),
          )
          .catch(
            o("WAFilteredCatch").filteredCatch(
              o("WAWebMmsClientErrors").MMSThrottleError,
              function () {
                return (
                  y.consolidate({
                    uploadStage:
                      o("WAWebMediaTypes").UploadStage.ERROR_THROTTLED,
                  }),
                  { kind: v.ERROR }
                );
              },
            ),
          )
          .catch(function (e) {
            return (
              y.consolidate({
                uploadStage: o("WAWebMediaTypes").UploadStage.NEED_UPLOAD,
              }),
              r("getErrorSafe")(e).name === o("WAAbortError").ABORT_ERROR
                ? { kind: v.CANCELLATION }
                : { kind: v.ERROR }
            );
          });
      return (
        C.set(B, function (e) {
          ((P = e), x.abort());
        }),
        y.setUploadPromise(B, b),
        B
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
