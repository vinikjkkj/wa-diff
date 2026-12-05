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
    "WAWebEnvironment",
    "WAWebFileUtils",
    "WAWebHttpErrors",
    "WAWebInMemoryLottieStickerCache",
    "WAWebMediaBoundedUnzip",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaDataUtils",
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
      D = { THUMBNAIL: 1, LOW: 2, MID: 3, FULL: 4 },
      x = new WeakMap();
    function $(e) {
      e.getDownloadPromises().forEach(function (e) {
        var t;
        if (e != null) {
          var n = (t = x.get(e)) == null ? void 0 : t.abort;
          n != null && (x.delete(e), n());
        }
      });
    }
    async function P(e) {
      var t = e.chatWid,
        n = e.downloadOrigin,
        r = e.mediaBlob,
        a = e.mediaObject,
        i = e.mediaType,
        l = e.mimetype,
        s = e.rmrReason;
      if (!a.mediaBlob) {
        var u = await N({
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
          await w({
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
    async function N(t) {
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
          A(u, c),
          !1
        );
      }
    }
    async function M(e) {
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
          progressiveJpegOpts: H({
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
    async function w(e) {
      var t = e.chatWid,
        n = e.downloadEvenIfExpensive,
        a = e.downloadOrigin,
        i = e.downloadQplContext,
        l = e.experienceIds,
        L = e.isAutoDownload,
        E = e.isFinalRmrRetry,
        k = e.isVcardOverMmsDocument,
        D = e.isViewOnce,
        $ = e.mediaObject,
        P = e.mediaType,
        N = e.mimetype,
        F = e.mode,
        O = e.rmrData,
        B = e.rmrReason,
        W = e.shouldSequenceDownload,
        q = W === void 0 ? !1 : W,
        U = e.shouldThrow,
        V = e.signal,
        H = U === !0,
        G =
          i != null
            ? i
            : {
                qpl: o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
                  entryPoint: "MediaDownload",
                }),
                rmrRetryCount: 0,
              },
        K = G.qpl,
        Y = G.rmrRetryCount;
      if ((Y > 0 && K.addAnnotations({ bool: { hasRetry: !0 } }), $ == null)) {
        K.endFail("missing_media_object", {
          string: { earlyExitReason: "missing_media_object" },
        });
        return;
      }
      var J = $.filehash;
      if (r("isStringNullOrEmpty")(J)) {
        K.endFail("missing_filehash", {
          string: { earlyExitReason: "missing_filehash" },
        });
        return;
      }
      if (
        $.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
      ) {
        K.endFail("error_missing_download_stage", {
          string: { earlyExitReason: "error_missing_download_stage" },
        });
        return;
      }
      if (
        Q(P) &&
        $.downloadStage === o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED
      ) {
        K.endFail("sticker_unsupported_download_stage", {
          string: { earlyExitReason: "sticker_unsupported_download_stage" },
        });
        return;
      }
      var Z = L !== !0 || r("WAWebEnvironment").isWindows,
        ee = $.getDownloadPromise(P);
      if (ee) {
        K.addPoint("existing_download_promise");
        var te = x.get(ee);
        return (
          te && Z && (te.shouldStoreInMemory = !0),
          ee.then(
            function () {
              $.downloadStage === o("WAWebMediaTypes").DownloadStage.RESOLVED
                ? K.endSuccess({
                    string: { downloadResult: "existing_download_promise" },
                  })
                : K.endFail("existing_download_not_resolved", {
                    string: {
                      downloadResult: "existing_download_promise",
                      downloadStage: String($.downloadStage),
                    },
                  });
            },
            function (e) {
              throw (A(K, e), e);
            },
          )
        );
      }
      var ne = $.mediaBlob;
      if (ne) {
        K.addPoint("legacy_media_blob_validation_start");
        var re = await ne.validate().catch(function (e) {
          throw (A(K, e), e);
        });
        if (
          (K.addPoint("legacy_media_blob_validation_end", {
            bool: { isValid: re },
          }),
          re)
        ) {
          var oe = await X($, P, ne).catch(function (e) {
            throw (A(K, e), e);
          });
          if (!oe) {
            ($.clearBlob(),
              $.consolidate({
                downloadStage:
                  o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED,
              }),
              $.notifyMsgsAsync(),
              K.endFail("sticker_exceeds_limits", {
                string: { earlyExitReason: "sticker_exceeds_limits" },
              }));
            return;
          }
          ($.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
          }),
            K.endSuccess({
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
          J != null ? J : "none",
          $.msgs.length,
        ),
          $.clearBlob(),
          $.consolidate({
            downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
          }),
          $.notifyMsgsAsync(),
          K.endFail("invalid_legacy_media_blob", {
            string: { earlyExitReason: "invalid_legacy_media_blob" },
          }));
        return;
      }
      var ae = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(J);
      K.addPoint(
        ae == null
          ? "in_memory_media_blob_cache_miss"
          : "in_memory_media_blob_cache_hit",
      );
      var ie,
        le,
        se = new AbortController(),
        ue = {
          abort: function () {
            se.abort();
          },
          shouldStoreInMemory: Z,
        };
      return r("WARaceSignal")([se.signal, V].filter(Boolean), function (e) {
        var i,
          s = async function () {
            if ((($.lastDownloadFailureResult = null), ae)) le = ae;
            else {
              var i, s, m;
              if (
                ((ie = $.entries.getDownloadEntry(
                  o(
                    "WAWebMediaCryptoEligibilityUtils",
                  ).isMediaCryptoExpectedForMediaType(P),
                )),
                K.addPoint("download_entry_lookup", {
                  bool: { found: ie != null },
                }),
                !ie)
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
                    J != null ? J : "none",
                    $.msgs.length,
                    n,
                    B,
                  ),
                  n &&
                    o(
                      "WAWebMediaCryptoEligibilityUtils",
                    ).isRmrSupportedForMediaType(P))
                ) {
                  if (
                    (K.addPoint("missing_entry_rmr_start"),
                    await o("WAWebDownloadManager").downloadManager.rmr({
                      mediaObject: $,
                      signal: e,
                      rmrReason: B,
                      rmrData: O,
                    }),
                    K.addPoint("missing_entry_rmr_end"),
                    (ie = $.entries.getDownloadEntry(
                      o(
                        "WAWebMediaCryptoEligibilityUtils",
                      ).isMediaCryptoExpectedForMediaType(P),
                    )),
                    !ie)
                  ) {
                    if (P !== o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER)
                      throw new I();
                    K.endFail("sticker_entry_missing_after_rmr", {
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
                    ).isRmrSupportedForMediaType(P)
                  )
                    throw new (o(
                      "WAWebDownloadManagerErrors",
                    ).MediaNotOnPhone)();
                  ($.consolidate({
                    downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                  }),
                    K.endFail("download_entry_missing", {
                      string: { earlyExitReason: "download_entry_missing" },
                    }));
                  return;
                }
              ($.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.FETCHING,
              }),
                (ie = r("nullthrows")(ie)));
              var p = ie,
                _ = p.directPath,
                f = p.scanLengths,
                g = p.scansSidecar,
                h = p.staticUrl;
              if (
                ie instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
                ie.getEncfilehash() == null &&
                r("isStringNullOrEmpty")(_) &&
                r("isStringNullOrEmpty")(h)
              ) {
                var y;
                throw ((y = ie) == null || y.markWhetherOnServer(!1), new T());
              }
              if (r("justknobx")._("533")) {
                var C;
                if (
                  P === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_IMAGE &&
                  N != null &&
                  (C = N.toLowerCase()) != null &&
                  C.includes("svg")
                )
                  throw r("err")("Newsletter svg mimetype is not supported");
              }
              var b = await M({
                directPath: _,
                encFilehash: (i = ie) == null ? void 0 : i.getEncfilehash(),
                objFilehash: J,
                isFinalRmrRetry: E,
                mediaKey: (s = ie) == null ? void 0 : s.getMediaKey(),
                mediaKeyTimestamp:
                  (m = ie) == null ? void 0 : m.getMediaKeyTimestamp(),
                signal: e,
                staticUrl: h,
                mediaType: P,
                mediaObject: $,
                downloadOrigin: a,
                mode: F,
                scanLengths: f,
                mimetype: N,
                scansSidecar: g,
                isViewOnce: D,
                chatWid: t,
                shouldSequenceDownload: q,
                experienceIds: l,
                downloadQpl: K,
              });
              z(P) ? (le = await o("WAWebMediaLoad").transcode(b)) : (le = b);
            }
            if (
              Q(P) &&
              le.type !==
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType
            ) {
              var v = await (
                  await o(
                    "WAWebReceivedStickerWebpLimitsLoadable",
                  ).requireReceivedStickerWebpLimits()
                ).checkReceivedStickerBlob(le),
                S = v.soundSha256;
              $.consolidate({ stickerSoundSha256: S });
            }
            if (
              (le.type ===
                o("WAWebStickerMimeUtils").WhatsAppLottieStickerMimeType &&
                (await o(
                  "WAWebInMemoryLottieStickerCache",
                ).extractAndSetBothLottieJSONInMemoryCache(J, le),
                $.consolidate({
                  isLottie: !0,
                  stickerSoundSha256: Q(P) ? null : void 0,
                })),
              le.type === "text/vcard" && k === !0)
            )
              try {
                var R = await o("WAWebFileUtils").blobToText(le);
                if (R) {
                  var L = o("WAWebVcardParsingUtils").parseMultiVcard(R);
                  L.length > 0
                    ? $.consolidate({ parsedVcards: L })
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
              o("WAWebMediaDataUtils").shouldUseMediaCache(P) &&
              o(
                "WAWebMediaInMemoryBlobCache",
              ).InMemoryMediaBlobCache.canFitFile(le.size)
            )
              ue.shouldStoreInMemory &&
                (o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
                  J,
                  le,
                ),
                await o(
                  "WAWebMediaGatherAndSetMetadataNoOpaque",
                ).gatherAndSetMetadataNoOpaque($, le));
            else {
              var x = await r("WAWebMediaOpaqueData").createFromData(
                le,
                le.type,
              );
              await o("WAWebMediaDataUtils").attachBlobAndGatherAndSetMetadata(
                $,
                x,
              );
            }
            return (
              $.consolidate({
                downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
              }),
              $.clearDownloadPromise(P),
              $.resolveWhenConsolidated()
            );
          },
          W = s()
            .catch(async function (e) {
              if (
                (($.lastDownloadFailureResult = o(
                  "WAWebWamMediaMetricUtils",
                ).getMetricDownloadErrorResultType(r("getErrorSafe")(e))),
                ie == null ||
                  !j({
                    downloadEvenIfExpensive: n,
                    error: e,
                    isFinalRmrRetry: E,
                    mediaType: P,
                    mode: F,
                  }))
              )
                throw e;
              return (
                o("WALogger").WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[media-download] hash mismatch, requesting re-upload, type: ",
                      "",
                    ])),
                  P,
                ),
                ie.markWhetherOnServer(!1),
                K.addPoint("hash_mismatch_rmr_start"),
                await o("WAWebDownloadManager").downloadManager.rmr({
                  mediaObject: $,
                  signal: new AbortController().signal,
                  rmrReason: B,
                  rmrData: O,
                }),
                K.addPoint("hash_mismatch_rmr_end"),
                $.clearDownloadPromise(P),
                w({
                  mimetype: N,
                  mediaObject: $,
                  downloadEvenIfExpensive: !1,
                  mediaType: P,
                  rmrReason: B,
                  rmrData: O,
                  downloadOrigin: a,
                  isFinalRmrRetry: !0,
                  isVcardOverMmsDocument: k,
                  mode: F,
                  isAutoDownload: L,
                  chatWid: t,
                  experienceIds: l,
                  downloadQplContext: { qpl: K, rmrRetryCount: Y + 1 },
                })
              );
            })
            .catch(
              (i = o("WAFilteredCatch")).filteredCatch(
                o("WAWebMmsClientErrors").MediaNotFoundError,
                async function (e) {
                  if (!ie || (ie.markWhetherOnServer(!1), !n)) throw e;
                  return (
                    K.addPoint("media_not_found_rmr_start"),
                    await o("WAWebDownloadManager").downloadManager.rmr({
                      mediaObject: $,
                      signal: new AbortController().signal,
                      rmrReason: B,
                      rmrData: O,
                    }),
                    K.addPoint("media_not_found_rmr_end"),
                    $.clearDownloadPromise(P),
                    w({
                      mimetype: N,
                      mediaObject: $,
                      downloadEvenIfExpensive: !1,
                      mediaType: P,
                      rmrReason: B,
                      rmrData: O,
                      downloadOrigin: a,
                      isFinalRmrRetry: !0,
                      isVcardOverMmsDocument: k,
                      mode: F,
                      isAutoDownload: L,
                      chatWid: t,
                      experienceIds: l,
                      downloadQplContext: { qpl: K, rmrRetryCount: Y + 1 },
                    })
                  );
                },
              ),
            )
            .catch(
              i.filteredCatch(
                o("WAWebMediaLoadErrors").MediaUnsupportedError,
                function (e) {
                  if (
                    (A(K, e),
                    $.consolidate({
                      downloadStage:
                        o("WAWebMediaTypes").DownloadStage.ERROR_UNSUPPORTED,
                    }),
                    o("WALogger").WARN(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "downloadMedia: media unsupported error: ",
                          ", ",
                          ", ",
                          "",
                        ])),
                      e.name,
                      e.message,
                      N || "",
                    ),
                    e instanceof
                      o("WAWebReceivedStickerLimits")
                        .StickerExceedsLimitsError ||
                      o("WALogger")
                        .ERROR(
                          _ ||
                            (_ = babelHelpers.taggedTemplateLiteralLoose([
                              "Assertion failed!",
                            ])),
                        )
                        .catching(e)
                        .tags("non-sad")
                        .sendLogs("downloadMedia: media unsupported error:"),
                    H)
                  )
                    throw e;
                },
              ),
            )
            .catch(
              i.filteredCatch(
                o("WAWebDownloadManagerErrors").MediaNotOnPhone,
                function (e) {
                  if (
                    (A(K, e),
                    $.consolidate({
                      downloadStage:
                        o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                    }),
                    H)
                  )
                    throw e;
                },
              ),
            )
            .catch(
              i.filteredCatch([I, T], function (e) {
                if (
                  (A(K, e),
                  $.consolidate({
                    downloadStage:
                      o("WAWebMediaTypes").DownloadStage.ERROR_MISSING,
                  }),
                  !(
                    e === I && P === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER
                  ) &&
                    (o("WALogger").WARN(
                      f ||
                        (f = babelHelpers.taggedTemplateLiteralLoose([
                          "Unexpected download error: ",
                          "",
                        ])),
                      e.name,
                    ),
                    o("WALogger")
                      .ERROR(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "Assertion failed!",
                          ])),
                      )
                      .tags("non-sad")
                      .sendLogs("unexpected download error: " + e.name),
                    H))
                )
                  throw e;
              }),
            )
            .catch(
              i.filteredCatch(
                [
                  o("WAWebMediaFileErrors").MediaDecryptionError,
                  o("WAWebMediaFileErrors").MediaHashMismatch,
                ],
                function (e) {
                  A(K, e);
                  var t = $.progressiveStage;
                  if (
                    (se.abort(),
                    $.consolidate({
                      downloadStage:
                        o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                      progressiveStage: null,
                    }),
                    $.notifyMsgsAsync(),
                    $.delete("download_error"),
                    o(
                      "WAWebCryptoImageStreamer",
                    ).deleteFromInMemoryMediaBlobCache(J, t),
                    H)
                  )
                    throw e;
                },
              ),
            )
            .catch(
              i.filteredCatch(
                [o("WAWebHttpErrors").MmsDownloadFilehashMismatchError],
                function (e) {
                  A(K, e);
                  var t = $.progressiveStage;
                  (se.abort(), $.hashMismatchRetryCount++);
                  var n = 10,
                    r = $.hashMismatchRetryCount >= n;
                  if (
                    ($.consolidate({
                      downloadStage: r
                        ? o("WAWebMediaTypes").DownloadStage.ERROR_MISSING
                        : o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                      progressiveStage: null,
                    }),
                    $.notifyMsgsAsync(),
                    $.delete("download_error"),
                    o(
                      "WAWebCryptoImageStreamer",
                    ).deleteFromInMemoryMediaBlobCache(J, t),
                    H)
                  )
                    throw e;
                },
              ),
            )
            .catch(function (e) {
              if (
                (A(K, e),
                $.consolidate({
                  downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                }),
                e instanceof o("WAWebMediaLoadErrors").MediaLoadError)
              ) {
                if (
                  (o("WALogger").WARN(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "downloadMedia: media unsupported error: ",
                        ", ",
                        ", ",
                        "",
                      ])),
                    e.name,
                    e.message,
                    N || "",
                  ),
                  o("WALogger")
                    .ERROR(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "Assertion failed!",
                        ])),
                    )
                    .catching(e)
                    .tags("non-sad")
                    .sendLogs("downloadMedia: media load error:", {
                      sampling: 0,
                    }),
                  H)
                )
                  throw e;
                return;
              }
              if (
                e instanceof
                o("WAWebMediaLoadErrors").TranscodeBlobTooLargeError
              ) {
                if (
                  (o("WALogger").WARN(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "downloadMedia: error: ",
                        ", ",
                        "",
                      ])),
                    e.message,
                    N || "",
                  ),
                  o("WALogger")
                    .ERROR(
                      b ||
                        (b = babelHelpers.taggedTemplateLiteralLoose([
                          "Assertion failed!",
                        ])),
                    )
                    .catching(e)
                    .tags("non-sad")
                    .sendLogs("downloadMedia: transcode blob too large", {
                      sampling: 0,
                    }),
                  H)
                )
                  throw e;
                return;
              }
              if (
                e instanceof o("WAWebMediaLoadErrors").UnableToPlayVideoError
              ) {
                if (
                  (o("WALogger").WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "downloadMedia: error: ",
                        ", ",
                        "",
                      ])),
                    e.message,
                    N || "",
                  ),
                  o("WALogger")
                    .ERROR(
                      S ||
                        (S = babelHelpers.taggedTemplateLiteralLoose([
                          "Assertion failed!",
                        ])),
                    )
                    .catching(e)
                    .tags("non-sad")
                    .sendLogs("downloadMedia: unable to play video", {
                      sampling: 0,
                    }),
                  H)
                )
                  throw e;
                return;
              }
              if (e.name === o("WAAbortError").ABORT_ERROR) {
                if (H) throw e;
                return;
              }
              if (
                (o("WALogger").LOG(
                  R ||
                    (R = babelHelpers.taggedTemplateLiteralLoose([
                      "downloadMedia: error",
                    ])),
                ),
                H)
              )
                throw e;
            })
            .then(function () {
              K.isActive() && K.endSuccess();
            })
            .finally(function () {
              $.clearDownloadPromise(P);
            });
        return (x.set(W, ue), $.setDownloadPromise(W, P), W);
      }).catch(function (e) {
        throw (A(K, e), e);
      });
    }
    function A(e, t) {
      if (e.isActive()) {
        var n = r("getErrorSafe")(t);
        if (n.name === o("WAAbortError").ABORT_ERROR) {
          e.endCancel(void 0, { string: { earlyExitReason: "aborted" } });
          return;
        }
        e.endFailWithError("download_failed", n.message);
      }
    }
    function F(e) {
      return B(e, /animation\/animation.json$/);
    }
    function O(e) {
      return B(e, /animation\/animation_secondary.json$/);
    }
    function B(e, t) {
      var n = Object.keys(e).find(function (e) {
        return t.test(e);
      });
      return n != null ? e[n] : void 0;
    }
    async function W(e) {
      return o("WAWebMediaBoundedUnzip").unzipBlobWithLimits(
        e,
        o("WAWebMediaBoundedUnzip").LOTTIE_ZIP_LIMITS,
      );
    }
    async function q(e, t) {
      try {
        var n = new (o("WAWebStickerLatencyWamEvent").StickerLatencyWamEvent)({
            size: e.size,
            stickerLatencyAction: o("WAWebWamEnumStickerLatencyAction")
              .STICKER_LATENCY_ACTION.DECOMPRESSION,
          }),
          a = self.performance.now(),
          i = await W(e),
          l = F(i);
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
          var d = O(i);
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
    async function U(e) {
      var t = e.mediaObject,
        n = e.mediaType,
        a = e.mimetype,
        i = t.filehash;
      if (
        !r("isStringNullOrEmpty")(i) &&
        t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
        !(await G(t))
      ) {
        var l = o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.get(i),
          s = new AbortController();
        if (l) {
          t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
            t.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.EXISTS,
            });
          return;
        }
        var u = t.entries.getDownloadEntry(
          o(
            "WAWebMediaCryptoEligibilityUtils",
          ).isMediaCryptoExpectedForMediaType(n),
        );
        if (!u) {
          t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
            t.consolidate({
              downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
            });
          return;
        }
        if (!(u instanceof o("WAWebMediaEntry").UnencryptedMediaEntry)) {
          var c = u.getEncfilehash();
          if (
            r("isStringNullOrEmpty")(c) &&
            r("isStringNullOrEmpty")(u.directPath) &&
            r("isStringNullOrEmpty")(u.staticUrl)
          ) {
            (u.markWhetherOnServer(!1),
              t.downloadStage === o("WAWebMediaTypes").DownloadStage.INIT &&
                t.consolidate({
                  downloadStage: o("WAWebMediaTypes").DownloadStage.NEED_POKE,
                }));
            return;
          }
          try {
            (r("isStringNullOrEmpty")(u.staticUrl) &&
              !r("isStringNullOrEmpty")(c) &&
              (await o("WAWebDownloadManager").downloadManager.checkExistence({
                directPath: u.directPath,
                encFilehash: c,
                signal: s.signal,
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
            var d = r("getErrorSafe")(e);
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
    function V(e, t) {
      return !!(e && t && e.length >= 2 && e.length * 10 === t.byteLength);
    }
    function H(e) {
      var t = e.mediaObject,
        n = e.mimetype,
        a = e.scanLengths,
        i = e.scansSidecar,
        l = e.signal;
      if (!V(a, i)) return null;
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
    async function G(e) {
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
    function z(e) {
      return (
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.PTT ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_PTT ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_AUDIO
      );
    }
    function j(e) {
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
        K(n) &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_download_rmr_on_hash_mismatch_enabled",
        )
      );
    }
    function K(e) {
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
    function Q(e) {
      return (
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.STICKER ||
        e === o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_STICKER
      );
    }
    async function X(e, t, n) {
      if (!Q(t) || e.contentInfo.stickerSoundSha256 !== void 0) return !0;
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
      (l.cancelDownloadMedia = $),
      (l.manuallySetMedia = P),
      (l.downloadMedia = w),
      (l.getContentsOfLottieJSONFile = F),
      (l.extractBothLottieJSON = q),
      (l.checkExistence = U));
  },
  98,
);
