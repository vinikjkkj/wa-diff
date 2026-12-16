__d(
  "WAWebMediaUploadMediaWithPrep",
  [
    "invariant",
    "WALogger",
    "WAMediaCalculateFilehash",
    "WAWebABProps",
    "WAWebCanvasUtils",
    "WAWebCryptoRandomMediaKey",
    "WAWebImageUtils",
    "WAWebMediaConstants",
    "WAWebMediaEntry",
    "WAWebMediaGatingShouldClearUploadedBlobs",
    "WAWebMediaInMemoryKeyCache",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaPrepHelpers",
    "WAWebMediaUploadMmsThumbnail",
    "WAWebMmsMsgMediaType",
    "WAWebMsgType",
    "WAWebNullFunc",
    "WAWebPairedMediaTypeUtils",
    "WAWebURLUtils",
    "WAWebWamEnumUploadOriginType",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u, c, d;
    async function m(t, n, a) {
      var i,
        l,
        m,
        p,
        _ = t.mediaObject,
        f = t.type,
        g = o("WAWebPairedMediaTypeUtils").getPairedMediaTypeForMsgType({
          msgType: f,
          pairedMediaType: t.pairedMediaType,
        });
      (_ ||
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Assertion failed!",
              ])),
          )
          .sendLogs("media-fault: incorrect media object for created msg"),
        _ || s(0, 56330));
      var h = o("WAWebMmsMsgMediaType").getMsgMediaType(t),
        y,
        C = (i = n.canEnableFastForward) != null ? i : !0;
      C === !0 &&
        (y = o("WAWebMediaMmsV4Upload").getUploadEntryForMediaType(
          _.entries,
          n.isMediaCryptoExpectedForChat === !0,
          h,
        ));
      var b =
          y instanceof o("WAWebMediaEntry").EncryptedMediaEntry
            ? { key: y.mediaKey, timestamp: y.mediaKeyTimestamp }
            : r("WAWebCryptoRandomMediaKey")(),
        v = _.contentInfo,
        S = v.fullPreviewData,
        R = v.fullPreviewSize,
        L = t.safe(),
        E = o("WAWebMediaPrepHelpers").shouldUploadThumbnail(L),
        k = o("WAWebABProps").getABPropConfigValue(
          "wa_web_enable_status_hq_thumbnail",
        ),
        I = !1,
        T = !1;
      k
        ? ((I =
            (!S ||
              S.size() >
                o("WAWebMediaConstants").MICRO_THUMBNAIL_MAX_FILE_SIZE_BYTES) &&
            E),
          (T = L.type === o("WAWebMsgType").MSG_TYPE.STICKER_PACK && E))
        : ((I = !S && E), (T = E));
      var D = !R && E,
        x = t.body;
      if ((I || D || T) && _.contentInfo.preview)
        try {
          var $ = await o("WAWebImageUtils").base64ImageToCanvas(
              _.contentInfo.preview.url(),
            ),
            P = I
              ? o("WAWebABProps").getABPropConfigValue(
                  "web_pdf_thumbnail_size_in_bytes",
                )
              : o("WAWebMediaConstants").MICRO_THUMBNAIL_MAX_FILE_SIZE_BYTES,
            N = await o("WAWebCanvasUtils").generateMicroThumb($, P, {
              mimetype: "image/jpeg",
              maxAttempts: 10,
            });
          ((S = _.contentInfo.preview),
            (R = { width: N.width, height: N.height }),
            (x = r("WAWebURLUtils").parseDataURL(N.dataUrl).data));
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[media] microthumb generation failed, skipping: ",
                  "",
                ])),
              e,
            )
            .sendLogs("media-microthumb-generation-failed");
        }
      var M = S && R && E,
        w = S && M === !0 ? S : null,
        A = function (a) {
          var e;
          return w != null
            ? r("WAWebMediaUploadMmsThumbnail")({
                thumbnail: w,
                mediaKeyInfo: a,
                mediaType: r("nullthrows")(
                  o("WAWebMediaPrepHelpers").getMediaTypeForThumbnails(L),
                ),
                uploadOrigin:
                  (e = n.uploadOriginForChat) != null
                    ? e
                    : o("WAWebWamEnumUploadOriginType").UPLOAD_ORIGIN_TYPE
                        .UNKNOWN,
                fileOrigin: n.fileOrigin,
                forwardedFromWeb: !!t.forwardedFromWeb,
                isViewOnce: !!t.isViewOnce,
                getMessageKeyHash: function () {
                  var e;
                  return (e = t.wamMessageSendReporter) == null
                    ? void 0
                    : e.getMessageKeyHash();
                },
              })
            : Promise.resolve(null);
        },
        F = A(b),
        O = {
          mimetype: t.mimetype,
          originalMsgType: f,
          diagnosticScope: a,
          canEnableFastForward: n.canEnableFastForward,
          mediaObject: _,
          mediaType: h,
          forwardedFromWeb: !!t.forwardedFromWeb,
          uploadOrigin:
            (l = n.uploadOriginForChat) != null
              ? l
              : o("WAWebWamEnumUploadOriginType").UPLOAD_ORIGIN_TYPE.UNKNOWN,
          fileOrigin: n.fileOrigin,
          isViewOnce: !!t.isViewOnce,
          getMessageKeyHash: function () {
            var e;
            return (e = t.wamMessageSendReporter) == null
              ? void 0
              : e.getMessageKeyHash();
          },
          earlyUpload: n.earlyUpload,
        },
        B =
          n.isMediaCryptoExpectedForChat === !0
            ? o("WAWebMediaMmsV4Upload").uploadMedia(
                babelHelpers.extends({}, O, {
                  mediaKeyInfo: b,
                  pairedMediaType: g,
                  uploadEntry: y,
                }),
              )
            : o("WAWebMediaMmsV4Upload").uploadUnencryptedMedia(
                babelHelpers.extends({}, O, {
                  calculateToken: o("WAMediaCalculateFilehash")
                    .getRandomFilehash,
                }),
              ),
        W = _.filehash;
      W != null && o("WAWebMediaInMemoryKeyCache").MediaKeyCache.put(W, b);
      var q = await Promise.all([B, F]),
        U = q[0],
        V = q[1],
        H = V;
      r("WAWebMediaGatingShouldClearUploadedBlobs")(h) &&
        _.clearBlob({ reset: !0 });
      var G = U.mediaEntry;
      if (!G)
        return { mediaResult: U, mmsThumbnailData: null, body: x, fbid: null };
      W != null && o("WAWebMediaInMemoryKeyCache").MediaKeyCache.delete(W);
      var z = M;
      if (
        w != null &&
        G instanceof o("WAWebMediaEntry").EncryptedMediaEntry &&
        G.getMediaKey() !== b.key &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_thumbnail_key_match_enabled",
        )
      ) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[media] media key of the upload differs from the thumbnail's, uploading the thumbnail again, type: ",
                "",
              ])),
            h,
          )
          .sendLogs("media-thumbnail-key-mismatch");
        var j = await A({
          key: G.getMediaKey(),
          timestamp: G.getMediaKeyTimestamp(),
        }).catch(o("WAWebNullFunc").returnNull);
        (j == null ? void 0 : j.kind) ===
        o("WAWebMediaMmsV4Upload").UploadMediaResultKind.SUCCESS
          ? (H = j)
          : (o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[media] thumbnail re-upload failed, sending without it, type: ",
                    "",
                  ])),
                h,
              )
              .sendLogs("media-thumbnail-key-mismatch-reupload-failed"),
            (z = !1));
      }
      var K =
          (m = o("WAWebMediaPrepHelpers").maybeGetThumbnailData({
            uploadThumbnailResult: H,
            mediaResultEntry: G,
            uploadEncryptedThumbnail: z,
            mediaObject: _,
            fullPreviewSize: R,
            mediaType: h,
          })) != null
            ? m
            : {},
        Q =
          G instanceof o("WAWebMediaEntry").UnencryptedMediaEntry &&
          (p = G.fbid) != null
            ? p
            : null;
      return { mediaResult: U, mmsThumbnailData: K, body: x, fbid: Q };
    }
    l.uploadMediaWithPrep = m;
  },
  98,
);
