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
        r = e.isGif,
        a = e.isViewOnce,
        i = e.mediaBlob,
        l = e.mediaObject,
        s = e.mediaType,
        u = e.mimetype,
        c = e.msgType,
        d = e.rmrReason;
      if (!l.mediaBlob) {
        var m = await P({
          chatWid: t,
          downloadOrigin: n,
          isGif: r,
          isViewOnce: a,
          mediaBlob: i,
          mediaObject: l,
          mediaType: s,
          mimetype: u,
          msgType: c,
        });
        !m ||
          l.mediaBlob ||
          (await o("WAWebMediaDataUtils").attachBlobAndGatherAndSetMetadata(
            l,
            i,
          ),
          await M({
            mimetype: u,
            mediaObject: l,
            downloadEvenIfExpensive: !1,
            mediaType: s,
            rmrReason: d,
            downloadOrigin: n,
            chatWid: t,
          }));
      }
    }
    async function P(t) {
      var n = t.chatWid,
        a = t.downloadOrigin,
        i = t.isGif,
        l = t.isViewOnce,
        s = t.mediaBlob,
        u = t.mediaObject,
        c = t.mediaType,
        d = t.mimetype,
        m = t.msgType,
        p = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "ManuallySetMedia",
        });
      try {
        return (
          await o("WAWebDownloadManager").screenDecryptedMedia({
            input: await o("WABlobToArrayBuffer").blobToArrayBuffer(
              s.forceToBlob(),
            ),
            type: c,
            mimetype: d,
            downloadOrigin: a,
            chatWid: n,
            isGif: i,
            isViewOnce: l,
            msgType: m,
            downloadQpl: p,
            onSuspiciousContent: function (t) {
              return o(
                "WAWebMediaSetSuspiciousContent",
              ).setSuspiciousContentOnMediaObject(u, t);
            },
          }),
          p.endSuccess(),
          !0
        );
      } catch (t) {
        var _ = r("getErrorSafe")(t);
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-download] manually set media rejected: ",
                  " type=",
                  "",
                ])),
              _.name,
              c,
            )
            .tags("media", "security"),
          o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(p, _),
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
          isGif: e.isGif,
          isViewOnce: e.isViewOnce,
          msgType: e.msgType,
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
        F = e.isGif,
        O = e.isVcardOverMmsDocument,
        B = e.isViewOnce,
        W = e.mediaObject,
        q = e.mediaType,
        U = e.mimetype,
        V = e.mode,
        H = e.msgType,
        j = e.rmrData,
        X = e.rmrReason,
        Y = e.shouldSequenceDownload,
        J = Y === void 0 ? !1 : Y,
        Z = e.shouldThrow,
        ee = e.signal,
        te = Z === !0,
        ne = r("justknobx")._("9128"),
        re =
          x != null
            ? x
            : {
                qpl: o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
                  entryPoint: "MediaDownload",
                }),
                rmrRetryCount: 0,
              },
        oe = re.qpl,
        ae = re.rmrRetryCount;
      if (
        (ae > 0 && oe.addAnnotations({ bool: { hasRetry: !0 } }), W == null)
      ) {
        oe.endFail("missing_media_object", {
          string: { earlyExitReason: "missing_media_object" },
        });
        return;
      }
      var ie = W.filehash;
      if (r("isStringNullOrEmpty")(ie)) {
        oe.endFail("missing_filehash", {
          string: { earlyExitReason: "missing_filehash" },
        });
        return;
      }
      if (
        W.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
      ) {
        oe.endFail("error_missing_download_stage", {
          string: { earlyExitReason: "error_missing_download_stage" },
        });
        return;
      }
      if (
        K(q) &&
        W.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED
      ) {
        oe.endFail("sticker_unsupported_download_stage", {
          string: { earlyExitReason: "sticker_unsupported_download_stage" },
        });
        return;
      }
      var le = o("WAWebMediaDownloadPromiseState").getDownloadCachePreference({
          inheritedShouldStoreInMemory: i,
          isAutoDownload: P,
        }),
        se = W.getDownloadPromise(q);
      if (se) {
        oe.addPoint("existing_download_promise");
        var ue = o("WAWebMediaDownloadPromiseState").getDownloadPromiseConfig(
          se,
        );
        return (
          await o("WAWebMediaDownloadPromiseState").consumeExistingDownload({
            existingDownloadPromise: se,
            existingDownloadConfig: ue,
            downloadQpl: oe,
            mediaObject: W,
            mediaType: q,
            recoveryCancellationEnabled: ne,
            shouldStoreInMemory: le,
            shouldThrow: te,
            signal: ee,
            retry: function (n) {
              var t = n.callerSignals,
                r = n.shouldStoreInMemory,
                o = n.signal;
              return w(
                babelHelpers.extends({}, e, {
                  signal: o,
                  downloadQplContext: { qpl: oe, rmrRetryCount: ae },
                }),
                {
                  callerSignals: t,
                  shouldStoreInMemory: r,
                  shouldThrowOnAbort: !0,
                },
              );
            },
          }),
          (ue == null ? void 0 : ue.wasBlockedAutoDownload) === !0 &&
          V === "manual"
            ? M(e)
            : void 0
        );
      }
      var ce = W.mediaBlob;
      if (ce) {
        oe.addPoint("legacy_media_blob_validation_start");
        var de = await ce.validate().catch(function (e) {
          throw (
            o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(oe, e),
            e
          );
        });
        if (
          (oe.addPoint("legacy_media_blob_validation_end", {
            bool: { isValid: de },
          }),
          de)
        ) {
          var me = await Q(W, q, ce).catch(function (e) {
            throw (
              o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(
                oe,
                e,
              ),
              e
            );
          });
          if (!me) {
            (W.clearBlob(),
              W.consolidate({
                downloadStage:
                  o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED,
              }),
              W.notifyMsgsAsync(),
              oe.endFail("sticker_exceeds_limits", {
                string: { earlyExitReason: "sticker_exceeds_limits" },
              }));
            return;
          }
          (W.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
          }),
            oe.endSuccess({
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
          ie != null ? ie : "none",
          W.msgs.length,
        ),
          W.clearBlob(),
          W.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
          }),
          W.notifyMsgsAsync(),
          oe.endFail("invalid_legacy_media_blob", {
            string: { earlyExitReason: "invalid_legacy_media_blob" },
          }));
        return;
      }
      var pe = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(ie);
      oe.addPoint(
        pe == null
          ? "in_memory_media_blob_cache_miss"
          : "in_memory_media_blob_cache_hit",
      );
      var _e,
        fe,
        ge = new AbortController(),
        he = o("WAWebMediaDownloadPromiseState").createDownloadPromiseConfig({
          abortController: ge,
          callerSignals: a,
          providedSignal: ee,
          recoveryCancellationEnabled: ne,
          shouldStoreInMemory: le,
        });
      return r("WARaceSignal")([ge.signal, ee].filter(Boolean), function (e) {
        var t,
          n = !1,
          i = null,
          l = async function () {
            if (((W.lastDownloadFailureResult = null), pe)) fe = pe;
            else {
              var t, n, a;
              if (
                ((_e = W.entries.getDownloadEntry(
                  o(
                    "WAWebMediaCryptoEligibilityUtils",
                  ).isMediaCryptoExpectedForMediaType(q),
                )),
                oe.addPoint("download_entry_lookup", {
                  bool: { found: _e != null },
                }),
                !_e)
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
                    ie != null ? ie : "none",
                    W.msgs.length,
                    k,
                    X,
                  ),
                  k &&
                    o(
                      "WAWebMediaCryptoEligibilityUtils",
                    ).isRmrSupportedForMediaType(q))
                ) {
                  if (
                    (oe.addPoint("missing_entry_rmr_start"),
                    await o("WAWebDownloadManager").downloadManager.rmr({
                      mediaObject: W,
                      signal: e,
                      rmrReason: X,
                      rmrData: j,
                    }),
                    oe.addPoint("missing_entry_rmr_end"),
                    (_e = W.entries.getDownloadEntry(
                      o(
                        "WAWebMediaCryptoEligibilityUtils",
                      ).isMediaCryptoExpectedForMediaType(q),
                    )),
                    !_e)
                  ) {
                    if (q !== o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
                      throw new I();
                    oe.endFail("sticker_entry_missing_after_rmr", {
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
                    ).isRmrSupportedForMediaType(q)
                  )
                    throw new (o(
                      "WAWebDownloadManagerErrors",
                    ).MediaNotOnPhone)();
                  (W.consolidate({
                    downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                  }),
                    oe.endFail("download_entry_missing", {
                      string: { earlyExitReason: "download_entry_missing" },
                    }));
                  return;
                }
              (W.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.FETCHING,
              }),
                (_e = r("nullthrows")(_e)));
              var i = _e,
                l = i.directPath,
                s = i.scanLengths,
                m = i.scansSidecar,
                p = i.staticUrl;
              if (
                _e instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
                _e.getEncfilehash() == null &&
                r("isStringNullOrEmpty")(l) &&
                r("isStringNullOrEmpty")(p)
              ) {
                var _;
                throw ((_ = _e) == null || _.markWhetherOnServer(!1), new T());
              }
              if (r("justknobx")._("533")) {
                var f;
                if (
                  q === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_IMAGE &&
                  U != null &&
                  (f = U.toLowerCase()) != null &&
                  f.includes("svg")
                )
                  throw r("err")("Newsletter svg mimetype is not supported");
              }
              var g = await N({
                directPath: l,
                encFilehash: (t = _e) == null ? void 0 : t.getEncfilehash(),
                objFilehash: ie,
                isFinalRmrRetry: A,
                mediaKey: (n = _e) == null ? void 0 : n.getMediaKey(),
                mediaKeyTimestamp:
                  (a = _e) == null ? void 0 : a.getMediaKeyTimestamp(),
                signal: e,
                staticUrl: p,
                mediaType: q,
                mediaObject: W,
                downloadOrigin: D,
                mode: V,
                scanLengths: s,
                mimetype: U,
                scansSidecar: m,
                isGif: F,
                isViewOnce: B,
                msgType: H,
                chatWid: E,
                shouldSequenceDownload: J,
                experienceIds: $,
                downloadQpl: oe,
              });
              G(q) ? (fe = await o("WAWebMediaLoad").transcode(g)) : (fe = g);
            }
            if (
              K(q) &&
              fe.type !==
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType
            ) {
              var h = await (
                  await o(
                    "WAWebReceivedStickerWebpLimitsLoadable",
                  ).requireReceivedStickerWebpLimits()
                ).checkReceivedStickerBlob(fe),
                y = h.soundSha256;
              W.consolidate({ stickerSoundSha256: y });
            }
            if (
              (fe.type ===
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType &&
                (await o(
                  "WAWebInMemoryLottieStickerCache",
                ).extractAndSetBothLottieJSONInMemoryCache(ie, fe),
                W.consolidate({
                  isLottie: !0,
                  stickerSoundSha256: K(q) ? null : void 0,
                })),
              fe.type === "text/vcard" && O === !0)
            )
              try {
                var C = await o("WAWebFileUtils").blobToText(fe);
                if (C) {
                  var b = o("WAWebVcardParsingUtils").parseMultiVcard(C);
                  b.length > 0
                    ? W.consolidate({ parsedVcards: b })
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
              o("WAWebMediaDataUtils").shouldUseMediaCache(q) &&
              o(
                "WAWebMediaInMemoryBlobCache",
              ).InMemoryMediaBlobCache.canFitFile(fe.size)
            )
              he.shouldStoreInMemory &&
                (o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                  ie,
                  fe,
                ),
                await o(
                  "WAWebMediaGatherAndSetMetadataNoOpaque",
                ).gatherAndSetMetadataNoOpaque(W, fe));
            else {
              var v = await r("WAWebMediaOpaqueData").createFromData(
                fe,
                fe.type,
              );
              await o("WAWebMediaDataUtils").attachBlobAndGatherAndSetMetadata(
                W,
                v,
              );
            }
            return (
              W.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
              }),
              o("WAWebMediaDownloadPromiseState").clearFinishedDownloadPromise({
                downloadPromiseConfig: he,
                mediaObject: W,
                mediaType: q,
                recoveryCancellationEnabled: ne,
              }),
              W.resolveWhenConsolidated()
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
              U || "",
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
              U || "",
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
              U || "",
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
            (ne && e === i) ||
            (o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(oe, e),
            e instanceof
              o("WAWebDownloadManagerErrors").AutoDownloadDisabledError &&
              (he.wasBlockedAutoDownload = !0),
            W.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
            }),
            e.name !== o("WAAbortError").ABORT_ERROR && s(e),
            e.name === o("WAAbortError").ABORT_ERROR ? L : te)
          )
            throw e;
        }
        function Q() {
          ne && e.throwIfAborted();
        }
        function Y() {
          return ne ? e : new AbortController().signal;
        }
        function Z() {
          if (!ne) return ee();
          (Q(), (n = !0));
        }
        async function ee() {
          try {
            Q();
          } catch (e) {
            return x(r("getErrorSafe")(e));
          }
          W.clearDownloadPromise(q);
          var t = {
            mimetype: U,
            mediaObject: W,
            downloadEvenIfExpensive: !1,
            mediaType: q,
            rmrReason: X,
            rmrData: j,
            downloadOrigin: D,
            isFinalRmrRetry: !0,
            isVcardOverMmsDocument: O,
            mode: V,
            isAutoDownload: P,
            chatWid: E,
            isGif: F,
            msgType: H,
            experienceIds: $,
            downloadQplContext: { qpl: oe, rmrRetryCount: ae + 1 },
          };
          return ne
            ? w(
                babelHelpers.extends({}, t, {
                  isViewOnce: B,
                  shouldSequenceDownload: J,
                  shouldThrow: te,
                  signal: e,
                }),
                {
                  callerSignals: a,
                  shouldStoreInMemory: he.shouldStoreInMemory,
                  shouldThrowOnAbort: L,
                },
              )
            : M(t);
        }
        var re = l()
          .catch(async function (e) {
            if (
              ((W.lastDownloadFailureResult = o(
                "WAWebWamMediaMetricUtils",
              ).getMetricDownloadErrorResultType(r("getErrorSafe")(e))),
              _e == null ||
                !z({
                  downloadEvenIfExpensive: k,
                  error: e,
                  isFinalRmrRetry: A,
                  mediaType: q,
                  mode: V,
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
                q,
              ),
              _e.markWhetherOnServer(!1),
              Q(),
              oe.addPoint("hash_mismatch_rmr_start"),
              await o("WAWebDownloadManager").downloadManager.rmr({
                mediaObject: W,
                signal: Y(),
                rmrReason: X,
                rmrData: j,
              }),
              oe.addPoint("hash_mismatch_rmr_end"),
              Z()
            );
          })
          .catch(
            (t = o("WAFilteredCatch")).filteredCatch(
              o("WAWebMmsClientErrors").MediaNotFoundError,
              async function (e) {
                if (!_e || (_e.markWhetherOnServer(!1), !k)) throw e;
                return (
                  Q(),
                  oe.addPoint("media_not_found_rmr_start"),
                  await o("WAWebDownloadManager").downloadManager.rmr({
                    mediaObject: W,
                    signal: Y(),
                    rmrReason: X,
                    rmrData: j,
                  }),
                  oe.addPoint("media_not_found_rmr_end"),
                  Z()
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
                    oe,
                    e,
                  ),
                  W.consolidate({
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
                    U || "",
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
                  te)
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
                    oe,
                    e,
                  ),
                  W.consolidate({
                    downloadStage:
                      o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                  }),
                  te)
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
                  oe,
                  e,
                ),
                W.consolidate({
                  downloadStage:
                    o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                }),
                !(
                  e === I && q === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER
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
                  te))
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
                    oe,
                    e,
                  ));
                var a = Math.max(
                  (t =
                    (n = _e) == null || (n = n.scanLengths) == null
                      ? void 0
                      : n.length) != null
                    ? t
                    : 0,
                  (r = W.progressiveStage) != null ? r : 0,
                );
                if (
                  (ge.abort(),
                  W.consolidate({
                    downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                    progressiveStage: null,
                  }),
                  W.notifyMsgsAsync(),
                  W.delete("download_error"),
                  o(
                    "WAWebCryptoImageStreamer",
                  ).deleteFromInMemoryMediaBlobCache(ie, a),
                  te)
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
                    oe,
                    e,
                  ));
                var a = Math.max(
                  (t =
                    (n = _e) == null || (n = n.scanLengths) == null
                      ? void 0
                      : n.length) != null
                    ? t
                    : 0,
                  (r = W.progressiveStage) != null ? r : 0,
                );
                (ge.abort(), W.hashMismatchRetryCount++);
                var l = 10,
                  s = W.hashMismatchRetryCount >= l;
                if (
                  (W.consolidate({
                    downloadStage: s
                      ? o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
                      : o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                    progressiveStage: null,
                  }),
                  W.notifyMsgsAsync(),
                  W.delete("download_error"),
                  o(
                    "WAWebCryptoImageStreamer",
                  ).deleteFromInMemoryMediaBlobCache(ie, a),
                  te)
                )
                  throw e;
              },
            ),
          )
          .catch(x)
          .then(function () {
            if (n) return ee();
            oe.isActive() && oe.endSuccess();
          })
          .finally(function () {
            ne
              ? o("WAWebMediaDownloadPromiseState").clearOwnedDownloadPromise({
                  mediaObject: W,
                  mediaType: q,
                  downloadPromise: re,
                })
              : W.clearDownloadPromise(q);
          });
        return (
          o("WAWebMediaDownloadPromiseState").rememberDownloadPromise({
            downloadPromise: re,
            downloadPromiseConfig: he,
          }),
          W.setDownloadPromise(re, q),
          re
        );
      }).catch(function (e) {
        throw (
          o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(oe, e),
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
