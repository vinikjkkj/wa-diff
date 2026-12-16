__d(
  "WAWebMediaMmsV4Download",
  [
    "WAAbortError",
    "WABlobToArrayBuffer",
    "WACustomError",
    "WAFilteredCatch",
    "WALogger",
    "WARaceSignal",
    "WAThrottle",
    "WAWebABProps",
    "WAWebCryptoImageStreamer",
    "WAWebDownloadManager",
    "WAWebDownloadManagerErrors",
    "WAWebFileUtils",
    "WAWebHttpErrors",
    "WAWebInMemoryLottieStickerCache",
    "WAWebMediaBoundedUnzip",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaDataUtils",
    "WAWebMediaDownloadPromiseCache",
    "WAWebMediaDownloadPromiseState",
    "WAWebMediaEntry",
    "WAWebMediaFileErrors",
    "WAWebMediaGatherAndSetMetadataNoOpaque",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaLoad",
    "WAWebMediaLoadErrors",
    "WAWebMediaOpaqueData",
    "WAWebMediaSetSuspiciousContent",
    "WAWebMediaTypes",
    "WAWebMimeTypes",
    "WAWebMmsClientErrors",
    "WAWebMmsConst",
    "WAWebMmsMediaTypes",
    "WAWebODS",
    "WAWebReceivedStickerLimits",
    "WAWebReceivedStickerWebpLimitsLoadable",
    "WAWebStartMediaDownloadQpl",
    "WAWebStickerErrorWamEvent",
    "WAWebStickerLatencyWamEvent",
    "WAWebStickerMimeUtils",
    "WAWebStickerUtils",
    "WAWebVcardParsingUtils",
    "WAWebWamEnumStickerErrorType",
    "WAWebWamEnumStickerLatencyAction",
    "WAWebWamMediaMetricUtils",
    "WAWebWebcProgressiveImageWamEvent",
    "err",
    "getErrorSafe",
    "isStringNullOrEmpty",
    "justknobx",
    "nullthrows",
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
      I = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t != null ? t : "") || this),
            (n.name = "NoEntryAfterRMR"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      T = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t != null ? t : "") || this),
            (n.name = "MissingEncFilehash"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      D = { THUMBNAIL: 1, LOW: 2, MID: 3, FULL: 4 };
    function x(e) {
      o("WAWebMediaDownloadPromiseState").cancelDownloadPromises({
        mediaObject: e,
        retainConfig: r("justknobx")._("9128"),
      });
    }
    async function $(e) {
      var t = e.chatWid,
        n = e.downloadOrigin,
        r = e.mediaBlob,
        a = e.mediaObject,
        i = e.mediaType,
        l = e.mimetype,
        s = e.rmrReason;
      if (!a.mediaBlob) {
        var u = await P({
          downloadOrigin: n,
          mediaBlob: r,
          mediaObject: a,
          mediaType: i,
          mimetype: l,
        });
        !u ||
          a.mediaBlob ||
          (await o("WAWebMediaDataUtils").attachBlobAndGatherAndSetMetadata(
            a,
            r,
          ),
          await M({
            mimetype: l,
            mediaObject: a,
            downloadEvenIfExpensive: !1,
            mediaType: i,
            rmrReason: s,
            downloadOrigin: n,
            chatWid: t,
          }));
      }
    }
    async function P(t) {
      var n = t.downloadOrigin,
        a = t.mediaBlob,
        i = t.mediaObject,
        l = t.mediaType,
        s = t.mimetype,
        u = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "ManuallySetMedia",
        });
      try {
        return (
          await o("WAWebDownloadManager").screenDecryptedMedia({
            input: await o("WABlobToArrayBuffer").blobToArrayBuffer(
              a.forceToBlob(),
            ),
            type: l,
            mimetype: s,
            downloadOrigin: n,
            downloadQpl: u,
            onSuspiciousContent: function (t) {
              return o(
                "WAWebMediaSetSuspiciousContent",
              ).setSuspiciousContentOnMediaObject(i, t);
            },
          }),
          u.endSuccess(),
          !0
        );
      } catch (t) {
        var c = r("getErrorSafe")(t);
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-download] manually set media rejected: ",
                  " type=",
                  "",
                ])),
              c.name,
              l,
            )
            .tags("media", "security"),
          o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(u, c),
          !1
        );
      }
    }
    async function N(e) {
      var t,
        n,
        r = e.downloadQpl,
        a = e.mimetype,
        i = o("WAThrottle").throttle(function (t) {
          e.mediaObject.consolidate({ loadedSize: t.loaded });
        }, o("WAWebMmsConst").FILE_PROGRESS_THROTTLE_WAIT_MS),
        l = await o(
          "WAWebDownloadManager",
        ).downloadManager.downloadAndMaybeDecrypt({
          shouldSequenceDownload: e.shouldSequenceDownload,
          directPath: e.directPath,
          encFilehash: e.encFilehash,
          filehash: e.objFilehash,
          isFinalRmrRetry: e.isFinalRmrRetry,
          mediaKey: e.mediaKey,
          mediaKeyTimestamp: e.mediaKeyTimestamp,
          signal: e.signal,
          staticUrl: e.staticUrl,
          type: e.mediaType,
          mimetype: a,
          onDecryptStart: function () {
            e.mediaObject.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.PROCESSING,
            });
          },
          onProgress: i,
          onSuspiciousContent: function (n) {
            return o(
              "WAWebMediaSetSuspiciousContent",
            ).setSuspiciousContentOnMediaObject(e.mediaObject, n);
          },
          userDownloadAttemptCount: e.mediaObject.userDownloadAttemptCount,
          downloadOrigin: e.downloadOrigin,
          mode: e.mode,
          progressiveJpegOpts: V({
            scanLengths: e.scanLengths,
            scansSidecar: e.scansSidecar,
            mimetype: a,
            mediaObject: e.mediaObject,
            signal: e.signal,
          }),
          isViewOnce: e.isViewOnce,
          imageDimensions:
            e.mediaType === o("WAWebMmsMediaTypes").MEDIA_TYPES.IMAGE
              ? {
                  fileHeight:
                    (t = e.mediaObject.contentInfo.fullHeight) != null ? t : 0,
                  fileWidth:
                    (n = e.mediaObject.contentInfo.fullWidth) != null ? n : 0,
                }
              : void 0,
          chatWid: e.chatWid,
          downloadQpl: r,
          experienceIds: e.experienceIds,
        }),
        s =
          a != null && a !== ""
            ? a
            : o("WAWebMimeTypes").getMediaMimeType(
                e.mediaType,
                new Uint8Array(l),
              );
      return new Blob([l], { type: s });
    }
    function M(e) {
      return w(e);
    }
    async function w(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.callerSignals,
        i = n.shouldStoreInMemory,
        l = n.shouldThrowOnAbort,
        L = l === void 0 ? e.shouldThrow === !0 : l,
        E = e.chatWid,
        k = e.downloadEvenIfExpensive,
        D = e.downloadOrigin,
        x = e.downloadQplContext,
        $ = e.experienceIds,
        P = e.isAutoDownload,
        A = e.isFinalRmrRetry,
        F = e.isVcardOverMmsDocument,
        O = e.isViewOnce,
        B = e.mediaObject,
        W = e.mediaType,
        q = e.mimetype,
        U = e.mode,
        V = e.rmrData,
        H = e.rmrReason,
        j = e.shouldSequenceDownload,
        X = j === void 0 ? !1 : j,
        Y = e.shouldThrow,
        J = e.signal,
        Z = Y === !0,
        ee = r("justknobx")._("9128"),
        te =
          x != null
            ? x
            : {
                qpl: o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
                  entryPoint: "MediaDownload",
                }),
                rmrRetryCount: 0,
              },
        ne = te.qpl,
        re = te.rmrRetryCount;
      if (
        (re > 0 && ne.addAnnotations({ bool: { hasRetry: !0 } }), B == null)
      ) {
        ne.endFail("missing_media_object", {
          string: { earlyExitReason: "missing_media_object" },
        });
        return;
      }
      var oe = B.filehash;
      if (r("isStringNullOrEmpty")(oe)) {
        ne.endFail("missing_filehash", {
          string: { earlyExitReason: "missing_filehash" },
        });
        return;
      }
      if (
        B.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
      ) {
        ne.endFail("error_missing_download_stage", {
          string: { earlyExitReason: "error_missing_download_stage" },
        });
        return;
      }
      if (
        K(W) &&
        B.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED
      ) {
        ne.endFail("sticker_unsupported_download_stage", {
          string: { earlyExitReason: "sticker_unsupported_download_stage" },
        });
        return;
      }
      var ae = o("WAWebMediaDownloadPromiseState").getDownloadCachePreference({
          inheritedShouldStoreInMemory: i,
          isAutoDownload: P,
        }),
        ie = B.getDownloadPromise(W);
      if (ie)
        return (
          ne.addPoint("existing_download_promise"),
          o("WAWebMediaDownloadPromiseState").consumeExistingDownload({
            existingDownloadPromise: ie,
            existingDownloadConfig: o(
              "WAWebMediaDownloadPromiseState",
            ).getDownloadPromiseConfig(ie),
            downloadQpl: ne,
            mediaObject: B,
            mediaType: W,
            recoveryCancellationEnabled: ee,
            shouldStoreInMemory: ae,
            shouldThrow: Z,
            signal: J,
            retry: function (n) {
              var t = n.callerSignals,
                r = n.shouldStoreInMemory,
                o = n.signal;
              return w(
                babelHelpers.extends({}, e, {
                  signal: o,
                  downloadQplContext: { qpl: ne, rmrRetryCount: re },
                }),
                {
                  callerSignals: t,
                  shouldStoreInMemory: r,
                  shouldThrowOnAbort: !0,
                },
              );
            },
          })
        );
      var le = B.mediaBlob;
      if (le) {
        ne.addPoint("legacy_media_blob_validation_start");
        var se = await le.validate().catch(function (e) {
          throw (
            o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(ne, e),
            e
          );
        });
        if (
          (ne.addPoint("legacy_media_blob_validation_end", {
            bool: { isValid: se },
          }),
          se)
        ) {
          var ue = await Q(B, W, le).catch(function (e) {
            throw (
              o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                ne,
                e,
              ),
              e
            );
          });
          if (!ue) {
            (B.clearBlob(),
              B.consolidate({
                downloadStage:
                  o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED,
              }),
              B.notifyMsgsAsync(),
              ne.endFail("sticker_exceeds_limits", {
                string: { earlyExitReason: "sticker_exceeds_limits" },
              }));
            return;
          }
          (B.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
          }),
            ne.endSuccess({
              string: { downloadResult: "legacy_media_blob_hit" },
            }));
          return;
        }
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[media-download] blob invalid, clearing fh=",
              " msgs=",
              "",
            ])),
          oe != null ? oe : "none",
          B.msgs.length,
        ),
          B.clearBlob(),
          B.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
          }),
          B.notifyMsgsAsync(),
          ne.endFail("invalid_legacy_media_blob", {
            string: { earlyExitReason: "invalid_legacy_media_blob" },
          }));
        return;
      }
      var ce = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(oe);
      ne.addPoint(
        ce == null
          ? "in_memory_media_blob_cache_miss"
          : "in_memory_media_blob_cache_hit",
      );
      var de,
        me,
        pe = new AbortController(),
        _e = o("WAWebMediaDownloadPromiseState").createDownloadPromiseConfig({
          abortController: pe,
          callerSignals: a,
          providedSignal: J,
          recoveryCancellationEnabled: ee,
          shouldStoreInMemory: ae,
        });
      return r("WARaceSignal")([pe.signal, J].filter(Boolean), function (e) {
        var t,
          n = !1,
          i = null,
          l = async function () {
            if (((B.lastDownloadFailureResult = null), ce)) me = ce;
            else {
              var t, n, a;
              if (
                ((de = B.entries.getDownloadEntry(
                  o(
                    "WAWebMediaCryptoEligibilityUtils",
                  ).isMediaCryptoExpectedForMediaType(W),
                )),
                ne.addPoint("download_entry_lookup", {
                  bool: { found: de != null },
                }),
                !de)
              )
                if (
                  (o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[media-download] no blob/cache/entry fh=",
                        " msgs=",
                        " exp=",
                        " rmr=",
                        "",
                      ])),
                    oe != null ? oe : "none",
                    B.msgs.length,
                    k,
                    H,
                  ),
                  k &&
                    o(
                      "WAWebMediaCryptoEligibilityUtils",
                    ).isRmrSupportedForMediaType(W))
                ) {
                  if (
                    (ne.addPoint("missing_entry_rmr_start"),
                    await o("WAWebDownloadManager").downloadManager.rmr({
                      mediaObject: B,
                      signal: e,
                      rmrReason: H,
                      rmrData: V,
                    }),
                    ne.addPoint("missing_entry_rmr_end"),
                    (de = B.entries.getDownloadEntry(
                      o(
                        "WAWebMediaCryptoEligibilityUtils",
                      ).isMediaCryptoExpectedForMediaType(W),
                    )),
                    !de)
                  ) {
                    if (W !== o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
                      throw new I();
                    ne.endFail("sticker_entry_missing_after_rmr", {
                      string: {
                        earlyExitReason: "sticker_entry_missing_after_rmr",
                      },
                    });
                    return;
                  }
                } else {
                  if (
                    !o(
                      "WAWebMediaCryptoEligibilityUtils",
                    ).isRmrSupportedForMediaType(W)
                  )
                    throw new (o(
                      "WAWebDownloadManagerErrors",
                    ).MediaNotOnPhone)();
                  (B.consolidate({
                    downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                  }),
                    ne.endFail("download_entry_missing", {
                      string: { earlyExitReason: "download_entry_missing" },
                    }));
                  return;
                }
              (B.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.FETCHING,
              }),
                (de = r("nullthrows")(de)));
              var i = de,
                l = i.directPath,
                s = i.scanLengths,
                m = i.scansSidecar,
                p = i.staticUrl;
              if (
                de instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
                de.getEncfilehash() == null &&
                r("isStringNullOrEmpty")(l) &&
                r("isStringNullOrEmpty")(p)
              ) {
                var _;
                throw ((_ = de) == null || _.markWhetherOnServer(!1), new T());
              }
              if (r("justknobx")._("533")) {
                var f;
                if (
                  W === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_IMAGE &&
                  q != null &&
                  (f = q.toLowerCase()) != null &&
                  f.includes("svg")
                )
                  throw r("err")("Newsletter svg mimetype is not supported");
              }
              var g = await N({
                directPath: l,
                encFilehash: (t = de) == null ? void 0 : t.getEncfilehash(),
                objFilehash: oe,
                isFinalRmrRetry: A,
                mediaKey: (n = de) == null ? void 0 : n.getMediaKey(),
                mediaKeyTimestamp:
                  (a = de) == null ? void 0 : a.getMediaKeyTimestamp(),
                signal: e,
                staticUrl: p,
                mediaType: W,
                mediaObject: B,
                downloadOrigin: D,
                mode: U,
                scanLengths: s,
                mimetype: q,
                scansSidecar: m,
                isViewOnce: O,
                chatWid: E,
                shouldSequenceDownload: X,
                experienceIds: $,
                downloadQpl: ne,
              });
              G(W) ? (me = await o("WAWebMediaLoad").transcode(g)) : (me = g);
            }
            if (
              K(W) &&
              me.type !==
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType
            ) {
              var h = await (
                  await o(
                    "WAWebReceivedStickerWebpLimitsLoadable",
                  ).requireReceivedStickerWebpLimits()
                ).checkReceivedStickerBlob(me),
                y = h.soundSha256;
              B.consolidate({ stickerSoundSha256: y });
            }
            if (
              (me.type ===
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType &&
                (await o(
                  "WAWebInMemoryLottieStickerCache",
                ).extractAndSetBothLottieJSONInMemoryCache(oe, me),
                B.consolidate({
                  isLottie: !0,
                  stickerSoundSha256: K(W) ? null : void 0,
                })),
              me.type === "text/vcard" && F === !0)
            )
              try {
                var C = await o("WAWebFileUtils").blobToText(me);
                if (C) {
                  var b = o("WAWebVcardParsingUtils").parseMultiVcard(C);
                  b.length > 0
                    ? B.consolidate({ parsedVcards: b })
                    : o("WALogger")
                        .ERROR(
                          c ||
                            (c = babelHelpers.taggedTemplateLiteralLoose([
                              "Assertion failed!",
                            ])),
                        )
                        .tags("non-sad")
                        .sendLogs(
                          "vcard_over_mms:Failed to parse vcard over mms contents",
                        );
                }
              } catch (e) {
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "Failed to retrieve blob text contents",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .tags("non-sad")
                  .sendLogs("vcard_over_mms:blobToText failed with error");
              }
            if (
              o("WAWebMediaDataUtils").shouldUseMediaCache(W) &&
              o(
                "WAWebMediaInMemoryBlobCache",
              ).InMemoryMediaBlobCache.canFitFile(me.size)
            )
              _e.shouldStoreInMemory &&
                (o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                  oe,
                  me,
                ),
                await o(
                  "WAWebMediaGatherAndSetMetadataNoOpaque",
                ).gatherAndSetMetadataNoOpaque(B, me));
            else {
              var v = await r("WAWebMediaOpaqueData").createFromData(
                me,
                me.type,
              );
              await o("WAWebMediaDataUtils").attachBlobAndGatherAndSetMetadata(
                B,
                v,
              );
            }
            return (
              B.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
              }),
              o("WAWebMediaDownloadPromiseState").clearFinishedDownloadPromise({
                downloadPromiseConfig: _e,
                mediaObject: B,
                mediaType: W,
                recoveryCancellationEnabled: ee,
              }),
              B.resolveWhenConsolidated()
            );
          };
        function s(e) {
          if (e instanceof o("WAWebMediaLoadErrors").MediaLoadError) {
            (o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "downloadMedia: media unsupported error: ",
                  ", ",
                  ", ",
                  "",
                ])),
              e.name,
              e.message,
              q || "",
            ),
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "Assertion failed!",
                    ])),
                )
                .catching(e)
                .tags("non-sad")
                .sendLogs("downloadMedia: media load error:", { sampling: 0 }));
            return;
          }
          if (
            e instanceof o("WAWebMediaLoadErrors").TranscodeBlobTooLargeError
          ) {
            (o("WALogger").WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "downloadMedia: error: ",
                  ", ",
                  "",
                ])),
              e.message,
              q || "",
            ),
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "Assertion failed!",
                    ])),
                )
                .catching(e)
                .tags("non-sad")
                .sendLogs("downloadMedia: transcode blob too large", {
                  sampling: 0,
                }));
            return;
          }
          if (e instanceof o("WAWebMediaLoadErrors").UnableToPlayVideoError) {
            (o("WALogger").WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "downloadMedia: error: ",
                  ", ",
                  "",
                ])),
              e.message,
              q || "",
            ),
              o("WALogger")
                .ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "Assertion failed!",
                    ])),
                )
                .catching(e)
                .tags("non-sad")
                .sendLogs("downloadMedia: unable to play video", {
                  sampling: 0,
                }));
            return;
          }
          o("WALogger").LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "downloadMedia: error",
              ])),
          );
        }
        function x(e) {
          if (
            (ee && e === i) ||
            (o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(ne, e),
            B.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
            }),
            e.name !== o("WAAbortError").ABORT_ERROR && s(e),
            e.name === o("WAAbortError").ABORT_ERROR ? L : Z)
          )
            throw e;
        }
        function j() {
          ee && e.throwIfAborted();
        }
        function Q() {
          return ee ? e : new AbortController().signal;
        }
        function Y() {
          if (!ee) return J();
          (j(), (n = !0));
        }
        async function J() {
          try {
            j();
          } catch (e) {
            return x(r("getErrorSafe")(e));
          }
          B.clearDownloadPromise(W);
          var t = {
            mimetype: q,
            mediaObject: B,
            downloadEvenIfExpensive: !1,
            mediaType: W,
            rmrReason: H,
            rmrData: V,
            downloadOrigin: D,
            isFinalRmrRetry: !0,
            isVcardOverMmsDocument: F,
            mode: U,
            isAutoDownload: P,
            chatWid: E,
            experienceIds: $,
            downloadQplContext: { qpl: ne, rmrRetryCount: re + 1 },
          };
          return ee
            ? w(
                babelHelpers.extends({}, t, {
                  isViewOnce: O,
                  shouldSequenceDownload: X,
                  shouldThrow: Z,
                  signal: e,
                }),
                {
                  callerSignals: a,
                  shouldStoreInMemory: _e.shouldStoreInMemory,
                  shouldThrowOnAbort: L,
                },
              )
            : M(t);
        }
        var te = l()
          .catch(async function (e) {
            if (
              ((B.lastDownloadFailureResult = o(
                "WAWebWamMediaMetricUtils",
              ).getMetricDownloadErrorResultType(r("getErrorSafe")(e))),
              de == null ||
                !z({
                  downloadEvenIfExpensive: k,
                  error: e,
                  isFinalRmrRetry: A,
                  mediaType: W,
                  mode: U,
                }))
            )
              throw e;
            return (
              o("WALogger").WARN(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[media-download] hash mismatch, requesting re-upload, type: ",
                    "",
                  ])),
                W,
              ),
              de.markWhetherOnServer(!1),
              j(),
              ne.addPoint("hash_mismatch_rmr_start"),
              await o("WAWebDownloadManager").downloadManager.rmr({
                mediaObject: B,
                signal: Q(),
                rmrReason: H,
                rmrData: V,
              }),
              ne.addPoint("hash_mismatch_rmr_end"),
              Y()
            );
          })
          .catch(
            (t = o("WAFilteredCatch")).filteredCatch(
              o("WAWebMmsClientErrors").MediaNotFoundError,
              async function (e) {
                if (!de || (de.markWhetherOnServer(!1), !k)) throw e;
                return (
                  j(),
                  ne.addPoint("media_not_found_rmr_start"),
                  await o("WAWebDownloadManager").downloadManager.rmr({
                    mediaObject: B,
                    signal: Q(),
                    rmrReason: H,
                    rmrData: V,
                  }),
                  ne.addPoint("media_not_found_rmr_end"),
                  Y()
                );
              },
            ),
          )
          .catch(
            t.filteredCatch(
              o("WAWebMediaLoadErrors").MediaUnsupportedError,
              function (e) {
                if (
                  ((i = e),
                  o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                    ne,
                    e,
                  ),
                  B.consolidate({
                    downloadStage:
                      o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED,
                  }),
                  o("WALogger").WARN(
                    b ||
                      (b = babelHelpers.taggedTemplateLiteralLoose([
                        "downloadMedia: media unsupported error: ",
                        ", ",
                        ", ",
                        "",
                      ])),
                    e.name,
                    e.message,
                    q || "",
                  ),
                  e instanceof
                    o("WAWebReceivedStickerLimits").StickerExceedsLimitsError ||
                    o("WALogger")
                      .ERROR(
                        v ||
                          (v = babelHelpers.taggedTemplateLiteralLoose([
                            "Assertion failed!",
                          ])),
                      )
                      .catching(e)
                      .tags("non-sad")
                      .sendLogs("downloadMedia: media unsupported error:"),
                  Z)
                )
                  throw e;
              },
            ),
          )
          .catch(
            t.filteredCatch(
              o("WAWebDownloadManagerErrors").MediaNotOnPhone,
              function (e) {
                if (
                  ((i = e),
                  o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                    ne,
                    e,
                  ),
                  B.consolidate({
                    downloadStage:
                      o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                  }),
                  Z)
                )
                  throw e;
              },
            ),
          )
          .catch(
            t.filteredCatch([I, T], function (e) {
              if (
                ((i = e),
                o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                  ne,
                  e,
                ),
                B.consolidate({
                  downloadStage:
                    o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                }),
                !(
                  e === I && W === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER
                ) &&
                  (o("WALogger").WARN(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "Unexpected download error: ",
                        "",
                      ])),
                    e.name,
                  ),
                  o("WALogger")
                    .ERROR(
                      R ||
                        (R = babelHelpers.taggedTemplateLiteralLoose([
                          "Assertion failed!",
                        ])),
                    )
                    .tags("non-sad")
                    .sendLogs("unexpected download error: " + e.name),
                  Z))
              )
                throw e;
            }),
          )
          .catch(
            t.filteredCatch(
              [
                o("WAWebMediaFileErrors").MediaDecryptionError,
                o("WAWebMediaFileErrors").MediaHashMismatch,
              ],
              function (e) {
                var t, n, r;
                ((i = e),
                  o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                    ne,
                    e,
                  ));
                var a = Math.max(
                  (t =
                    (n = de) == null || (n = n.scanLengths) == null
                      ? void 0
                      : n.length) != null
                    ? t
                    : 0,
                  (r = B.progressiveStage) != null ? r : 0,
                );
                if (
                  (pe.abort(),
                  B.consolidate({
                    downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                    progressiveStage: null,
                  }),
                  B.notifyMsgsAsync(),
                  B.delete("download_error"),
                  o(
                    "WAWebCryptoImageStreamer",
                  ).deleteFromInMemoryMediaBlobCache(oe, a),
                  Z)
                )
                  throw e;
              },
            ),
          )
          .catch(
            t.filteredCatch(
              [o("WAWebHttpErrors").MmsDownloadFilehashMismatchError],
              function (e) {
                var t, n, r;
                ((i = e),
                  o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                    ne,
                    e,
                  ));
                var a = Math.max(
                  (t =
                    (n = de) == null || (n = n.scanLengths) == null
                      ? void 0
                      : n.length) != null
                    ? t
                    : 0,
                  (r = B.progressiveStage) != null ? r : 0,
                );
                (pe.abort(), B.hashMismatchRetryCount++);
                var l = 10,
                  s = B.hashMismatchRetryCount >= l;
                if (
                  (B.consolidate({
                    downloadStage: s
                      ? o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
                      : o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                    progressiveStage: null,
                  }),
                  B.notifyMsgsAsync(),
                  B.delete("download_error"),
                  o(
                    "WAWebCryptoImageStreamer",
                  ).deleteFromInMemoryMediaBlobCache(oe, a),
                  Z)
                )
                  throw e;
              },
            ),
          )
          .catch(x)
          .then(function () {
            if (n) return J();
            ne.isActive() && ne.endSuccess();
          })
          .finally(function () {
            ee
              ? o("WAWebMediaDownloadPromiseState").clearOwnedDownloadPromise({
                  mediaObject: B,
                  mediaType: W,
                  downloadPromise: te,
                })
              : B.clearDownloadPromise(W);
          });
        return (
          o("WAWebMediaDownloadPromiseState").rememberDownloadPromise({
            downloadPromise: te,
            downloadPromiseConfig: _e,
          }),
          B.setDownloadPromise(te, W),
          te
        );
      }).catch(function (e) {
        throw (
          o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(ne, e),
          e
        );
      });
    }
    function A(e) {
      return O(e, /animation\/animation.json$/);
    }
    function F(e) {
      return O(e, /animation\/animation_secondary.json$/);
    }
    function O(e, t) {
      var n = Object.keys(e).find(function (e) {
        return t.test(e);
      });
      return n != null ? e[n] : void 0;
    }
    async function B(e) {
      return o("WAWebMediaBoundedUnzip").unzipBlobWithLimits(
        e,
        o("WAWebMediaBoundedUnzip").LOTTIE_ZIP_LIMITS,
      );
    }
    async function W(e, t) {
      try {
        var n = new (o("WAWebStickerLatencyWamEvent").StickerLatencyWamEvent)({
            size: e.size,
            stickerLatencyAction: o("WAWebWamEnumStickerLatencyAction")
              .STICKER_LATENCY_ACTION.DECOMPRESSION,
          }),
          a = self.performance.now(),
          i = await B(e),
          l = A(i);
        if (!l) throw r("err")("animationContents missing");
        var s = new TextDecoder("utf-8").decode(l),
          u = await o("WAWebStickerUtils").isLottieStickerFirstParty(i, s);
        if (!u)
          throw (
            r("WAWebODS") == null ||
              r("WAWebODS").incr("web.stickers.lottie_sticker_not_first_party"),
            r("err")("Primary Lottie animation failed first-party verification")
          );
        ((n.stickerLatencyTtAction = Math.ceil(self.performance.now() - a)),
          n.commit());
        var c = null;
        try {
          var d = F(i);
          if (d) {
            var m = new TextDecoder("utf-8").decode(d),
              p = await o(
                "WAWebStickerUtils",
              ).isSecondaryLottieStickerFirstParty(i, m);
            p && (c = m);
          }
        } catch (e) {}
        return { primary: s, secondary: c };
      } catch (e) {
        return (
          new (o("WAWebStickerErrorWamEvent").StickerErrorWamEvent)({
            stickerErrorType: o("WAWebWamEnumStickerErrorType")
              .STICKER_ERROR_TYPE.DECOMPRESSION,
          }).commit(),
          o("WALogger")
            .ERROR(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to extract Lottie Sticker zip file",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("non-sad")
            .sendLogs(
              "lottie_sticker:Failed to extract Lottie Sticker zip file",
            ),
          { primary: null, secondary: null }
        );
      }
    }
    async function q(e) {
      var t = e.mediaObject,
        n = e.mediaType,
        a = t.filehash;
      if (
        !r("isStringNullOrEmpty")(a) &&
        t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
        !(await H(t))
      ) {
        var i = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(a),
          l = new AbortController();
        if (i) {
          t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
            t.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.EXISTS,
            });
          return;
        }
        var s = t.entries.getDownloadEntry(
          o(
            "WAWebMediaCryptoEligibilityUtils",
          ).isMediaCryptoExpectedForMediaType(n),
        );
        if (!s) {
          t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
            t.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
            });
          return;
        }
        if (!(s instanceof o("WAWebMediaEntry").UnencryptedMediaEntry)) {
          var u = s.getEncfilehash();
          if (
            r("isStringNullOrEmpty")(u) &&
            r("isStringNullOrEmpty")(s.directPath) &&
            r("isStringNullOrEmpty")(s.staticUrl)
          ) {
            (s.markWhetherOnServer(!1),
              t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
                t.consolidate({
                  downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                }));
            return;
          }
          try {
            (r("isStringNullOrEmpty")(s.staticUrl) &&
              !r("isStringNullOrEmpty")(u) &&
              (await o("WAWebDownloadManager").downloadManager.checkExistence({
                directPath: s.directPath,
                encFilehash: u,
                signal: l.signal,
                type: n,
              })),
              t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
                t.consolidate({
                  downloadStage: o("WAWebMediaTypes").DownloadStage.EXISTS,
                }));
          } catch (e) {
            t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
              t.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
              });
            var c = r("getErrorSafe")(e);
            o("WALogger").LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "checkExistence: error",
                ])),
            );
          }
        }
      }
    }
    function U(e, t) {
      return !!(e && t && e.length >= 2 && e.length * 10 === t.byteLength);
    }
    function V(e) {
      var t = e.mediaObject,
        n = e.mimetype,
        a = e.scanLengths,
        i = e.scansSidecar,
        l = e.signal;
      if (!U(a, i)) return null;
      var s = new (o(
        "WAWebWebcProgressiveImageWamEvent",
      ).WebcProgressiveImageWamEvent)({ webcFirstRenderScans: 0 });
      return {
        mimetype: n,
        scansSidecar: r("nullthrows")(i),
        scanLengths: r("nullthrows")(a),
        onProgressiveUpdate: function (n) {
          l.aborted ||
            (t.downloadStage !== o("WAWebMediaTypes").DownloadStage.RESOLVED &&
              (t.consolidate({
                downloadStage:
                  o("WAWebMediaTypes").DownloadStage.PROGRESSIVE_READY,
                progressiveStage: n,
              }),
              s.webcFirstRenderScans ||
                ((s.webcFirstRenderScans = n), s.markWebcFirstRenderT()),
              n >= D.MID && !s.webcMidQualityT && s.markWebcMidQualityT(),
              n === D.FULL &&
                !s.webcFullQualityT &&
                (s.markWebcFullQualityT(), s.commit())));
        },
      };
    }
    async function H(e) {
      if (!e.mediaBlob) return !1;
      var t = await e.mediaBlob.validate();
      return t
        ? (e.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
          }),
          !0)
        : (e.clearBlob(),
          e.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
          }),
          e.notifyMsgsAsync(),
          !1);
    }
    function G(e) {
      return (
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.PTT ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_PTT ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_AUDIO
      );
    }
    function z(e) {
      var t = e.downloadEvenIfExpensive,
        n = e.error,
        r = e.isFinalRmrRetry,
        a = e.mediaType,
        i = e.mode;
      return (
        t &&
        i === "manual" &&
        r !== !0 &&
        o("WAWebMediaCryptoEligibilityUtils").isRmrSupportedForMediaType(a) &&
        j(n) &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_download_rmr_on_hash_mismatch_enabled",
        )
      );
    }
    function j(e) {
      return e instanceof
        o("WAWebHttpErrors").MmsDownloadFilehashMismatchError ||
        e instanceof o("WAWebMediaFileErrors").MediaHashMismatch
        ? !0
        : e instanceof o("WAWebMediaFileErrors").MediaDecryptionError &&
            (e.message.includes(
              o("WAWebMediaFileErrors").HMAC_MISMATCH_ERROR,
            ) ||
              e.message.includes(
                o("WAWebMediaFileErrors").PLAINTEXT_HASH_MISMATCH_ERROR,
              ));
    }
    function K(e) {
      return (
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_STICKER
      );
    }
    async function Q(e, t, n) {
      if (!K(t) || e.contentInfo.stickerSoundSha256 !== void 0) return !0;
      var r = n.forceToBlob();
      if (r.type === o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType)
        return (e.consolidate({ stickerSoundSha256: null }), !0);
      try {
        var a = await (
            await o(
              "WAWebReceivedStickerWebpLimitsLoadable",
            ).requireReceivedStickerWebpLimits()
          ).checkReceivedStickerBlob(r),
          i = a.soundSha256;
        return (e.consolidate({ stickerSoundSha256: i }), !0);
      } catch (e) {
        if (
          e instanceof o("WAWebReceivedStickerLimits").StickerExceedsLimitsError
        )
          return (
            o("WALogger").WARN(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-download] in-memory sticker exceeds limits",
                ])),
            ),
            !1
          );
        throw e;
      }
    }
    ((l.NoEntryAfterRMR = I),
      (l.MissingEncFilehash = T),
      (l.cancelDownloadMedia = x),
      (l.manuallySetMedia = $),
      (l.downloadMedia = M),
      (l.getContentsOfLottieJSONFile = A),
      (l.extractBothLottieJSON = W),
      (l.checkExistence = q));
  },
  98,
);
