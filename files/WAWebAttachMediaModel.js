__d(
  "WAWebAttachMediaModel",
  [
    "$InternalEnum",
    "WABase64",
    "WAFilteredCatch",
    "WALogger",
    "WAMemoizeConcurrent",
    "WAWebABProps",
    "WAWebAttachMediaConstants",
    "WAWebAttachMediaGetters",
    "WAWebBaseModel",
    "WAWebChatGetters",
    "WAWebCreateMediaBlobUrl",
    "WAWebFileUtils",
    "WAWebHDMediaUtils",
    "WAWebHeifFileType",
    "WAWebImageGeometry",
    "WAWebMediaDataUtils",
    "WAWebMediaEditorData",
    "WAWebMediaFileErrors",
    "WAWebMediaFileTooLargeError",
    "WAWebMediaGatingUtils",
    "WAWebMediaLoad",
    "WAWebMediaOpaqueData",
    "WAWebMediaProvenanceGates",
    "WAWebMediaProvenanceQpl",
    "WAWebMediaProvenanceReadLogLoadable",
    "WAWebMediaProvenanceSizeBucket",
    "WAWebMediaProvenanceWriteGate",
    "WAWebMediaWorkerProxy",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebPREGatingUtils",
    "WAWebPrepRawMedia",
    "WAWebPromiseQueue",
    "WAWebStickerConstants",
    "WAWebSystemProvenanceGating",
    "err",
    "getErrorSafe",
    "gkx",
    "isNonZeroNumber",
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
      y = n("$InternalEnum").Mirrored([
        "Outline",
        "OutlineDone",
        "CropRotateCanvas",
      ]),
      C = n("$InternalEnum").Mirrored(["Standard", "HD"]),
      b = 1,
      v = 1e4;
    function S() {
      return String(b++);
    }
    var R = {
        string: {
          system_provenance_class: "none",
          system_provenance_outcome: "read_failed",
        },
      },
      L = {
        string: {
          system_provenance_class: "none",
          system_provenance_outcome: "failed",
        },
      },
      E = { provenance: null, systemProvenance: null },
      k = { kind: "no_source" },
      I = { kind: "oversize" },
      T = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.id = o("WAWebBaseModel").prop(S)),
            (e.file = o("WAWebBaseModel").prop()),
            (e.uiProcessed = o("WAWebBaseModel").prop(!1)),
            (e.fileOrigin = o("WAWebBaseModel").prop()),
            (e.isVcardOverMmsDocument = o("WAWebBaseModel").prop(!1)),
            (e.stickerMaker = o("WAWebBaseModel").prop(!1)),
            (e.supportedTypes = o("WAWebBaseModel").prop()),
            (e.quality = o("WAWebBaseModel").prop(C.Standard)),
            (e.shouldPreferHdOnFirstPreparation =
              o("WAWebBaseModel").session()),
            (e.originalAttachment = o("WAWebBaseModel").session()),
            (e.provenanceSourceAttachment = o("WAWebBaseModel").session()),
            (e.state = o("WAWebBaseModel").session()),
            (e.mediaPrep = o("WAWebBaseModel").session()),
            (e.mimetype = o("WAWebBaseModel").session()),
            (e.originalMimetype = o("WAWebBaseModel").session()),
            (e.processPromise = o("WAWebBaseModel").session()),
            (e.exception = o("WAWebBaseModel").session()),
            (e.caption = o("WAWebBaseModel").session()),
            (e.type = o("WAWebBaseModel").session(
              o("WAWebMsgType").MSG_TYPE.UNKNOWN,
            )),
            (e.hdEligible = o("WAWebBaseModel").session(!1)),
            (e.metadataByQuality = o("WAWebBaseModel").session()),
            (e.processingProgressPercentage = o("WAWebBaseModel").session(0)),
            (e.mediaEditorData = o("WAWebBaseModel").session()),
            (e.lastMediaEditorAction = o("WAWebBaseModel").session()),
            (e.editedFile = o("WAWebBaseModel").session()),
            (e.qrUrl = o("WAWebBaseModel").session(null)),
            (e.$AttachMediaImpl$p_1 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.$AttachMediaImpl$p_2 = o("WAWebBaseModel").session(function () {
              return [];
            })),
            (e.preview = o("WAWebBaseModel").session()),
            (e.previewBase64 = o("WAWebBaseModel").session()),
            (e.fullPreview = o("WAWebBaseModel").session()),
            (e.fullPreviewSize = o("WAWebBaseModel").session()),
            (e.filename = o("WAWebBaseModel").session()),
            (e.documentPageCount = o("WAWebBaseModel").session()),
            (e.isPasswordProtected = o("WAWebBaseModel").session(null)),
            (e.originalFilename = o("WAWebBaseModel").session()),
            (e.isGif = o("WAWebBaseModel").session()),
            (e.gifAttribution = o("WAWebBaseModel").session()),
            (e.duration = o("WAWebBaseModel").session()),
            (e.hasFilter = o("WAWebBaseModel").session(!1)),
            (e.isCropped = o("WAWebBaseModel").session(!1)),
            (e.isRotated = o("WAWebBaseModel").session(!1)),
            (e.isVideoManuallyTrimmed = o("WAWebBaseModel").session(!1)),
            (e.isVideoMuted = o("WAWebBaseModel").session(!1)),
            (e.isVideoTrimmed = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_3 = null),
            (e.$AttachMediaImpl$p_4 = o("WAWebBaseModel").session(function () {
              return new (o("WAWebPromiseQueue").PromiseQueue)();
            })),
            (e.$AttachMediaImpl$p_5 = o("WAWebBaseModel").session(0)),
            (e.isWaitingToPrepare = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_6 = o("WAWebBaseModel").session()),
            (e.$AttachMediaImpl$p_7 = o("WAWebBaseModel").session()),
            (e.$AttachMediaImpl$p_8 = o("WAWebBaseModel").session()),
            (e.$AttachMediaImpl$p_9 = o("WAWebBaseModel").session(!1)),
            (e.isSwitchingQuality = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_10 = o("WAWebBaseModel").session()),
            (e.$AttachMediaImpl$p_11 = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_12 = o("WAWebBaseModel").session(!1)),
            (e.isEditedExportStale = o("WAWebBaseModel").session(!1)),
            (e.hasSetFromPrefs = o("WAWebBaseModel").prop(!1)),
            (e.$AttachMediaImpl$p_16 = r("WAMemoizeConcurrent")(
              function () {
                return "original-photo-size";
              },
              async function (e) {
                var t = e.file,
                  n = window.URL.createObjectURL(t);
                try {
                  var r = await o("WAWebMediaLoad").loadImage(n);
                  return { height: r.naturalHeight, width: r.naturalWidth };
                } finally {
                  o("WAWebABProps").getABPropConfigValue(
                    "web_memlab_fixes_5",
                  ) && window.URL.revokeObjectURL(n);
                }
              },
            )),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.initialize = function () {
            t.prototype.initialize.call(this);
            var e = this.file;
            if (e instanceof Promise)
              ((this.originalAttachment = e),
                (this.provenanceSourceAttachment = e),
                (this.mediaEditorData = r("WAWebMediaEditorData").create()),
                this.processAttachment(this.$AttachMediaImpl$p_13(e)));
            else throw r("err")("cannot process non-promise file");
          }),
          (a.$AttachMediaImpl$p_13 = function (t) {
            var e;
            return ((e = this.shouldPreferHdOnFirstPreparation) == null
              ? void 0
              : e.call(this)) === !0 && !r("justknobx")._("1680")
              ? this.$AttachMediaImpl$p_14(t)
              : t;
          }),
          (a.$AttachMediaImpl$p_14 = async function (n) {
            var t,
              a = await n;
            if (!this.$AttachMediaImpl$p_15(a) || !r("gkx")("9129")) return a;
            var i = await this.$AttachMediaImpl$p_16({
              file: a.file,
              signal: new AbortController().signal,
            }).catch(function (t) {
              o("WALogger")
                .LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[AttachMediaModel] Initial HD check failed; using normal preparation",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            });
            return (
              (this.$AttachMediaImpl$p_8 = i),
              i != null &&
                o("WAWebHDMediaUtils").isHdPhoto(i.height, i.width) &&
                !this.hasSetFromPrefs &&
                ((t = this.shouldPreferHdOnFirstPreparation) == null
                  ? void 0
                  : t.call(this)) === !0 &&
                ((this.$AttachMediaImpl$p_9 = !0),
                this.set({ quality: C.HD, hasSetFromPrefs: !0 })),
              a
            );
          }),
          (a.$AttachMediaImpl$p_15 = function (t) {
            var e = t.asSticker,
              n = t.file,
              r = t.isGif,
              a = t.stickerMaker,
              i = t.type;
            return (
              i === o("WAWebFileUtils").FILETYPE.IMAGE &&
              this.$AttachMediaImpl$p_17(i) &&
              n.type === "image/jpeg" &&
              n.size > 0 &&
              n.size <=
                o("WAWebMediaGatingUtils").getUploadLimit(
                  o("WAWebFileUtils").FILETYPE.IMAGE,
                  this.fileOrigin,
                ) &&
              e !== !0 &&
              r !== !0 &&
              a !== !0
            );
          }),
          (a.processAttachment = function (t) {
            var e,
              n = this;
            ((this.state = o(
              "WAWebAttachMediaConstants",
            ).ATTACH_MEDIA_STATE.PROCESSING),
              (e = this.$AttachMediaImpl$p_3) == null || e.abort(),
              (this.$AttachMediaImpl$p_3 = new AbortController()));
            var a;
            if (r("justknobx")._("8598")) {
              var i = this.$AttachMediaImpl$p_5 > 0;
              (this.$AttachMediaImpl$p_18(1),
                (a = this.$AttachMediaImpl$p_4.enqueue(async function () {
                  i &&
                    n.set({
                      state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                        .PROCESSING,
                    });
                  try {
                    await n.$AttachMediaImpl$p_19(t);
                  } finally {
                    n.$AttachMediaImpl$p_18(-1);
                  }
                })));
            } else a = this.$AttachMediaImpl$p_19(t);
            var l =
              this.$AttachMediaImpl$p_6 != null &&
              o(
                "WAWebMediaGatingUtils",
              ).isMediaEditorKeepEditsOnQualitySwitchEnabled();
            this.$AttachMediaImpl$p_11 = l && r("justknobx")._("4491");
            var s = this.$AttachMediaImpl$p_12;
            ((this.$AttachMediaImpl$p_12 = !1),
              this.$AttachMediaImpl$p_11 && !s
                ? this.$AttachMediaImpl$p_20()
                : this.$AttachMediaImpl$p_21());
            var u = a.then(function () {
              var e = new Image();
              ((e.src = n.fullPreview),
                (e.onerror = function () {
                  n.processPromise === u &&
                    n.$AttachMediaImpl$p_22("image-error");
                }),
                (e.onload = function () {
                  if (n.processPromise === u) {
                    var t = {};
                    if (n.stickerMaker) {
                      t.fitToSquare = !0;
                      var a =
                        2 *
                        o("WAWebStickerConstants").STICKER_MAKER_IMAGE_PADDING;
                      t.scale = {
                        x: 1 - a / o("WAWebStickerConstants").STICKER_DIMENSION,
                        y: 1 - a / o("WAWebStickerConstants").STICKER_DIMENSION,
                      };
                    }
                    var i = n.$AttachMediaImpl$p_6;
                    if (i != null && l) {
                      if (
                        n.state ===
                        o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR
                      ) {
                        n.$AttachMediaImpl$p_22("prepare-error");
                        return;
                      }
                      ((n.$AttachMediaImpl$p_6 = e),
                        n.$AttachMediaImpl$p_23(i, e),
                        (n.isEditedExportStale = n.mediaEditorData.hasEdits()),
                        n.$AttachMediaImpl$p_24());
                      return;
                    }
                    ((n.$AttachMediaImpl$p_6 = e),
                      (n.$AttachMediaImpl$p_7 = n.quality),
                      (n.isEditedExportStale = !1),
                      (n.mediaEditorData = r("WAWebMediaEditorData")
                        .create(n.mediaEditorData.getId())
                        .setBackground(e, t)));
                  }
                }));
            });
            this.processPromise = u;
          }),
          (a.$AttachMediaImpl$p_20 = function () {
            ((this.isSwitchingQuality = !0), this.$AttachMediaImpl$p_25());
          }),
          (a.$AttachMediaImpl$p_25 = function () {
            var e = this;
            (self.clearTimeout(this.$AttachMediaImpl$p_10),
              (this.$AttachMediaImpl$p_10 = self.setTimeout(function () {
                e.collection != null &&
                  (e.isSwitchingQuality
                    ? e.$AttachMediaImpl$p_22("timeout")
                    : e.isEditedExportStale &&
                      (o("WALogger").LOG(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "[AttachMediaModel] edited export still out of date after ",
                            " ms, sending the last one",
                          ])),
                        v,
                      ),
                      e.trigger("quality-switch-export-timed-out", e),
                      (e.isEditedExportStale = !1)));
              }, v)));
          }),
          (a.$AttachMediaImpl$p_24 = function () {
            ((this.isSwitchingQuality = !1),
              (this.$AttachMediaImpl$p_7 = this.quality),
              this.$AttachMediaImpl$p_11 &&
                this.isEditedExportStale &&
                this.$AttachMediaImpl$p_25());
          }),
          (a.$AttachMediaImpl$p_21 = function () {
            ((this.isSwitchingQuality = !1),
              self.clearTimeout(this.$AttachMediaImpl$p_10));
          }),
          (a.$AttachMediaImpl$p_22 = function (t) {
            if (this.isSwitchingQuality) {
              (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[AttachMediaModel] quality switch failed: ",
                      "",
                    ])),
                  t,
                )
                .tags("media")
                .sendLogs("attach-media-quality-switch-failed"),
                this.trigger("quality-switch-failed", this),
                this.$AttachMediaImpl$p_21());
              var e = this.$AttachMediaImpl$p_7;
              (this.state !==
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR &&
                e != null &&
                e !== this.quality &&
                ((this.$AttachMediaImpl$p_12 = !0),
                this.updateQuality(e),
                (this.$AttachMediaImpl$p_12 = !1)),
                this.isEditedExportStale && this.$AttachMediaImpl$p_25());
            }
          }),
          (a.$AttachMediaImpl$p_18 = function (t) {
            ((this.$AttachMediaImpl$p_5 += t),
              (this.isWaitingToPrepare = this.$AttachMediaImpl$p_5 > 1));
          }),
          (a.$AttachMediaImpl$p_26 = function () {
            return this.$AttachMediaImpl$p_6 == null ||
              !this.mediaEditorData.hasEdits() ||
              !o(
                "WAWebMediaGatingUtils",
              ).isMediaEditorKeepEditsOnQualitySwitchEnabled()
              ? null
              : { editedFile: this.editedFile, preview: this.preview };
          }),
          (a.$AttachMediaImpl$p_23 = function (t, n) {
            var e = function (r) {
                var e;
                return ((e = r.getBackground()) == null
                  ? void 0
                  : e.getImage()) === t
                  ? r.swapBackgroundImage(n)
                  : r;
              },
              r = function (n) {
                var t = n[0],
                  r = n[1];
                return [e(t), r];
              };
            ((this.$AttachMediaImpl$p_1 = this.$AttachMediaImpl$p_1.map(r)),
              (this.$AttachMediaImpl$p_2 = this.$AttachMediaImpl$p_2.map(r)),
              (this.mediaEditorData = e(this.mediaEditorData)));
          }),
          (a.updateEditedExport = function (t) {
            (t != null && this.$AttachMediaImpl$p_27(t),
              (this.isEditedExportStale = !1));
          }),
          (a.updateIncompleteEditedExport = function (t) {
            this.$AttachMediaImpl$p_27(t);
          }),
          (a.$AttachMediaImpl$p_27 = function (t) {
            var e = window.URL.createObjectURL(t);
            (this.updateEditedFile(t),
              this.updatePreview(e),
              this.updateFullPreview(e));
          }),
          (a.cancelEnrichment = function () {
            var e;
            (e = this.$AttachMediaImpl$p_3) == null || e.abort();
          }),
          (a.$AttachMediaImpl$p_28 = function (t) {
            switch (t != null ? t : this.quality) {
              case C.Standard:
                return o("WAWebABProps").getABPropConfigValue(
                  "web_image_max_edge",
                );
              case C.HD:
                return o("WAWebABProps").getABPropConfigValue(
                  "web_image_max_hd_edge",
                );
            }
          }),
          (a.updateQuality = function (t) {
            ((this.quality = t),
              this.originalAttachment != null
                ? this.processAttachment(this.originalAttachment)
                : o("WALogger")
                    .ERROR(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[AttachMediaModel] originalAttachment is null",
                        ])),
                    )
                    .tags("media")
                    .sendLogs("attach-media-update-quality-null-attachment"));
          }),
          (a.$AttachMediaImpl$p_17 = function (t) {
            return t == null || this.supportedTypes == null
              ? !0
              : this.supportedTypes.has(t);
          }),
          (a.$AttachMediaImpl$p_29 = async function (t) {
            var e,
              n = t.attachmentPromise,
              r = t.file,
              a = t.isGif;
            if (((this.originalAttachment = n), a !== !0)) {
              var i = await ((e = this.$AttachMediaImpl$p_8) != null
                  ? e
                  : this.$AttachMediaImpl$p_16({
                      file: r,
                      signal: new AbortController().signal,
                    })),
                l = i.height,
                s = i.width;
              ((this.hdEligible = o("WAWebHDMediaUtils").isHdPhoto(l, s)),
                this.hdEligible &&
                  (await this.$AttachMediaImpl$p_30(r, {
                    height: l,
                    width: s,
                  })));
            }
          }),
          (a.$AttachMediaImpl$p_30 = async function (t, n) {
            var e = this,
              r = n.height,
              a = n.width,
              i = o("WAWebPREGatingUtils").isPREMediaUploadCacheEnabled(),
              l = o(
                "WAWebMediaGatingUtils",
              ).isPhotoQualityMenuWithoutSizeEstimatesEnabled(),
              s = async function (i) {
                var n = e.$AttachMediaImpl$p_28(i);
                if (l) {
                  var s = o("WAWebImageGeometry").boundHeightWidth(r, a, n);
                  return {
                    height: Math.trunc(s.height),
                    width: Math.trunc(s.width),
                  };
                }
                var u = await o("WAWebMediaDataUtils").getImageMetadata(t, {
                    maxDimension: n,
                  }),
                  c = u.height,
                  d = u.size,
                  m = u.width;
                return { height: c, width: m, size: d };
              },
              u = i ? this.quality : C.Standard,
              c = new Map([[u, await s(u)]]);
            (i || c.set(C.HD, await s(C.HD)), (this.metadataByQuality = c));
          }),
          (a.$AttachMediaImpl$p_31 = function (t) {
            if (!this.$AttachMediaImpl$p_17(t.type))
              throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)();
            (this.set(t),
              t.preview != null && (this.previewBase64 = t.preview),
              (this.originalFilename = t.filename));
          }),
          (a.$AttachMediaImpl$p_32 = function (t) {
            var e,
              n = this,
              r = {
                maxDimension: this.$AttachMediaImpl$p_28(),
                fileOrigin: this.fileOrigin,
                signal:
                  (e = this.$AttachMediaImpl$p_3) == null ? void 0 : e.signal,
              },
              a = t.asSticker,
              i = t.documentPageCount,
              l = t.filename,
              s = t.gifAttribution,
              u = t.isGif,
              c = t.isVcardOverMmsDocument,
              d = t.stickerMaker;
            if (
              (a === !0 || d === !0) &&
              t.type === o("WAWebFileUtils").FILETYPE.VIDEO
            )
              throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)();
            return (
              u === !0
                ? ((r.asGif = !0),
                  (r.gifAttribution = s != null ? s : void 0),
                  (r.accessibilityLabel = t.accessibilityLabel))
                : t.type === o("WAWebFileUtils").FILETYPE.DOCUMENT
                  ? ((r.asDocument = !0),
                    (r.filename = l),
                    (r.isVcardOverMmsDocument = c),
                    (r.documentPageCount = i))
                  : t.type === o("WAWebFileUtils").FILETYPE.STICKER_PACK &&
                    (r.asStickerPack = !0),
              this.type === o("WAWebMsgType").MSG_TYPE.VIDEO &&
                ((r.setProgressPercentage = function (e) {
                  n.processingProgressPercentage = e;
                }),
                (r.setMediaPreview = function (e, t, r) {
                  var a = o("WABase64").encodeB64(e);
                  (n.updatePreview(a),
                    (n.previewBase64 = a),
                    (n.fullPreviewSize = { width: t, height: r }));
                  var i = new Blob([e], { type: "image/jpeg" }),
                    l = window.URL.createObjectURL(i);
                  n.updateFullPreview(l);
                }),
                (r.setMimeType = function (e) {
                  n.mimetype = e;
                }),
                (r.resetMediaPreview = function () {
                  (n.updatePreview(""),
                    (n.previewBase64 = ""),
                    n.updateFullPreview(""));
                })),
              (r.asSticker = a),
              d === !0 &&
                ((r.minDimension = o(
                  "WAWebStickerConstants",
                ).STICKER_DIMENSION),
                (r.transparency = !0)),
              (r.precomputedFields = {
                fullHeight: t.fullPreviewSize
                  ? t.fullPreviewSize.height
                  : void 0,
                fullWidth: t.fullPreviewSize ? t.fullPreviewSize.width : void 0,
                preview: t.preview,
                duration: t.duration,
              }),
              r
            );
          }),
          (a.$AttachMediaImpl$p_19 = function (t) {
            var e = this,
              n;
            return t
              .then(async function (n) {
                e.$AttachMediaImpl$p_31(n);
                var a = e.$AttachMediaImpl$p_32(n),
                  i = n.documentPageCount,
                  l = n.file,
                  s = r("WAWebMediaOpaqueData").createFromData(
                    l,
                    B(l, n.mimetype),
                  );
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "processAttachmentPromiseHelper before prepRawMedia",
                    ])),
                );
                var u = o("WAWebPrepRawMedia").prepRawMedia(s, a);
                e.set({ mediaPrep: u });
                var c = await u.waitForPrep(),
                  p =
                    c.type === o("WAWebMsgType").MSG_TYPE.IMAGE &&
                    e.$AttachMediaImpl$p_9;
                if (p) {
                  if (
                    e.$AttachMediaImpl$p_33() ||
                    (await e.$AttachMediaImpl$p_29({
                      attachmentPromise: t,
                      file: l,
                      isGif: c.isGif,
                    }),
                    e.$AttachMediaImpl$p_33())
                  )
                    return e.$AttachMediaImpl$p_19(t);
                  e.$AttachMediaImpl$p_9 = !1;
                }
                var _ = c.documentPreview,
                  f =
                    c.mediaBlob instanceof r("WAWebMediaOpaqueData")
                      ? o("WAWebCreateMediaBlobUrl").createMediaBlobUrl(
                          c.mediaBlob.forceToBlob(),
                        )
                      : o("WAWebCreateMediaBlobUrl").createMediaBlobUrl(
                          c.mediaBlob,
                        ),
                  g = {
                    file: c.mediaBlob,
                    fullPreview: f,
                    type: c.type,
                    filename: c.filename,
                    mimetype: c.mimetype,
                    originalMimetype: n.mimetype,
                    preview:
                      c.type === o("WAWebMsgType").MSG_TYPE.IMAGE
                        ? f
                        : c.preview,
                    previewBase64: c.preview,
                    state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                      .READY,
                    isGif: c.isGif,
                    fullPreviewSize: O(c.fullWidth, c.fullHeight),
                    documentPageCount: i,
                    isVcardOverMmsDocument: c.isVcardOverMmsDocument,
                    isPasswordProtected: c.isPasswordProtected,
                    editedFile: c.mediaBlob,
                    duration: c.duration,
                  };
                (c.type === o("WAWebMsgType").MSG_TYPE.IMAGE &&
                  !p &&
                  (await e.$AttachMediaImpl$p_29({
                    attachmentPromise: t,
                    file: l,
                    isGif: c.isGif,
                  })),
                  c.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
                    _ &&
                    ((g.fullPreview = _.url),
                    (g.preview = _.thumbUrl),
                    (g.fullPreviewSize = { height: _.height, width: _.width }),
                    (g.documentPageCount = _.pdfPages)),
                  (e.$AttachMediaImpl$p_8 = void 0),
                  e.set(babelHelpers.extends({}, g, e.$AttachMediaImpl$p_26())),
                  o("WAWebAttachMediaGetters").getPreviewable(e) ||
                    o("WALogger")
                      .ERROR(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "Invariant violated, processed file is not previewable",
                          ])),
                      )
                      .sendLogs("AttachMedia processFile"));
              })
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  [
                    (n = o("WAWebMediaFileErrors")).InvalidMediaFileType,
                    n.InvalidImageFileType,
                  ],
                  function (n) {
                    if (
                      e.isGif ||
                      e.type === o("WAWebFileUtils").FILETYPE.DOCUMENT ||
                      !e.$AttachMediaImpl$p_17(
                        o("WAWebMsgType").MSG_TYPE.DOCUMENT,
                      )
                    )
                      throw n;
                    return e.$AttachMediaImpl$p_19(
                      t.then(function (e) {
                        return (
                          (e.type = o("WAWebFileUtils").FILETYPE.DOCUMENT),
                          e
                        );
                      }),
                    );
                  },
                ),
              )
              .catch(
                o("WAFilteredCatch").filteredCatch(
                  [
                    r("WAWebMediaFileTooLargeError"),
                    n.MediaFileFailedLoad,
                    n.MediaFileEmpty,
                  ],
                  function (t) {
                    return (
                      e.set({
                        exception: t,
                        state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                          .ERROR,
                      }),
                      e
                    );
                  },
                ),
              )
              .catch(function (t) {
                return (
                  o("WALogger").WARN(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[AttachMedia] unexpected err -> InvalidMediaFileType: ",
                        "",
                      ])),
                    t,
                  ),
                  e.set({
                    exception: new (o(
                      "WAWebMediaFileErrors",
                    ).InvalidMediaFileType)(),
                    state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                      .ERROR,
                  }),
                  e
                );
              });
          }),
          (a.$AttachMediaImpl$p_33 = function () {
            var e;
            return !this.$AttachMediaImpl$p_9 ||
              ((e = this.shouldPreferHdOnFirstPreparation) == null
                ? void 0
                : e.call(this)) === !0
              ? !1
              : ((this.$AttachMediaImpl$p_9 = !1),
                this.set({ quality: C.Standard, hasSetFromPrefs: !1 }),
                !0);
          }),
          (a.sendToChat = function (t) {
            var e = t.chat,
              n = t.options;
            return this.mediaPrep
              ? this.state ===
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR
                ? Promise.reject(this.exception)
                : this.state ===
                      o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                        .PROCESSING &&
                    (o("WAWebAttachMediaGetters").getPreviewable(this) !== !0 ||
                      n.addEvenWhilePreparing !== !0)
                  ? Promise.reject(r("err")("Media still processing"))
                  : (this.startProvenanceDetection(e, n),
                    this.$AttachMediaImpl$p_34(n),
                    (n.fileOrigin = this.fileOrigin),
                    this.$AttachMediaImpl$p_35({ chat: e, options: n }))
              : Promise.reject(r("err")("MediaPrep not available"));
          }),
          (a.$AttachMediaImpl$p_34 = function (t) {
            if (
              t.provenanceDetectionPromise != null &&
              o("WAWebAttachMediaGetters").getPreviewable(this) === !0 &&
              r("justknobx")._("9032")
            ) {
              var e;
              ((t.addEvenWhilePreparing = !0),
                (e = t.type) != null || (t.type = this.type));
            }
          }),
          (a.startProvenanceDetection = function (t, n) {
            D({
              chat: t,
              fileOrigin: this.fileOrigin,
              isGif: this.isGif,
              options: n,
              source: this.provenanceSourceAttachment,
              type: this.type,
            });
          }),
          (a.$AttachMediaImpl$p_35 = function (t) {
            var e = t.chat,
              n = t.options;
            if (n.addEvenWhilePreparing !== !0)
              return (
                o("WALogger").LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "AttachMedia:sendToChat: before sendToChat",
                    ])),
                ),
                this.mediaPrep.sendToChat({ chat: e, options: n })
              );
            var r = { mimetype: this.mimetype };
            switch (this.type) {
              case o("WAWebMsgType").MSG_TYPE.VIDEO:
                ((r.isGif = this.isGif),
                  (r.gifAttribution = this.gifAttribution));
              case o("WAWebMsgType").MSG_TYPE.IMAGE:
                ((r.width = this.fullPreviewSize.width),
                  (r.height = this.fullPreviewSize.height),
                  (r.body = this.previewBase64),
                  (n.placeholderProps = r));
                break;
              case o("WAWebMsgType").MSG_TYPE.DOCUMENT:
                ((r.pageCount = this.documentPageCount),
                  (r.filename = this.filename),
                  (r.body = this.previewBase64),
                  (n.placeholderProps = r));
                break;
              case o("WAWebMsgType").MSG_TYPE.AUDIO:
              case o("WAWebMsgType").MSG_TYPE.PTT:
              default:
                break;
            }
            return this.mediaPrep.sendToChat({ chat: e, options: n });
          }),
          (a.delete = function () {
            (this.fullPreview && window.URL.revokeObjectURL(this.fullPreview),
              t.prototype.delete.call(this),
              o("WAWebAttachMediaGetters").clearAttachMediaGetterCacheFor(
                this,
              ));
          }),
          (a.updateMediaEditorData = function (t, n) {
            return this.mediaEditorData === t
              ? this.mediaEditorData
              : (n.undoable &&
                  (this.$AttachMediaImpl$p_1.push([
                    this.mediaEditorData,
                    this.lastMediaEditorAction,
                  ]),
                  (this.lastMediaEditorAction = n.lastAction),
                  (this.$AttachMediaImpl$p_2 = [])),
                (this.mediaEditorData = t),
                this.mediaEditorData);
          }),
          (a.undoMediaEditorData = function (t) {
            t === void 0 && (t = !0);
            var e = this.$AttachMediaImpl$p_1.pop();
            if (e != null) {
              t &&
                this.$AttachMediaImpl$p_2.push([
                  this.mediaEditorData,
                  this.lastMediaEditorAction,
                ]);
              var n = e[0],
                r = e[1];
              ((this.mediaEditorData = n), (this.lastMediaEditorAction = r));
            }
          }),
          (a.redoMediaEditorData = function () {
            var e = this.$AttachMediaImpl$p_2.pop();
            if (e != null) {
              this.$AttachMediaImpl$p_1.push([
                this.mediaEditorData,
                this.lastMediaEditorAction,
              ]);
              var t = e[0],
                n = e[1];
              ((this.mediaEditorData = t), (this.lastMediaEditorAction = n));
            }
          }),
          (a.canUndoMediaEditorData = function () {
            return this.$AttachMediaImpl$p_1.length > 0;
          }),
          (a.canRedoMediaEditorData = function () {
            return this.$AttachMediaImpl$p_2.length > 0;
          }),
          (a.updateEditedFile = function (t) {
            this.editedFile = t;
          }),
          (a.preserveProvenanceSourceAttachment = function (t) {
            t != null && (this.provenanceSourceAttachment = t);
          }),
          (a.updatePreview = function (t) {
            (window.URL.revokeObjectURL(this.preview), (this.preview = t));
          }),
          (a.updateFullPreview = function (t) {
            (window.URL.revokeObjectURL(this.fullPreview),
              (this.fullPreview = t));
          }),
          (a.updateCaption = function (t) {
            this.caption = t;
          }),
          n
        );
      })(o("WAWebBaseModel").BaseModel);
    T.Proxy = "attachMedia";
    function D(e) {
      var t = e.chat,
        n = e.fileOrigin,
        r = e.isGif,
        o = e.options,
        a = e.source,
        i = e.type,
        l = x(t, o, i, r);
      l != null &&
        (o.provenanceDetectionPromise = l.isChannel
          ? M({
              fileOrigin: n,
              isGif: r,
              source: a,
              systemProvenanceOn: l.systemProvenance,
              type: i,
            })
          : $({ fileOrigin: n, isGif: r, source: a, type: i }));
    }
    function x(e, t, n, r) {
      if (
        n !== o("WAWebMsgType").MSG_TYPE.IMAGE &&
        n !== o("WAWebMsgType").MSG_TYPE.VIDEO
      )
        return null;
      var a = o("WAWebSystemProvenanceGating").systemProvenanceDestination({
          isNewsletter: o("WAWebChatGetters").getIsNewsletter(e),
          isNewsletterStatus: t.isNewsletterStatus === !0,
        }),
        i = o("WAWebMediaProvenanceGates").mediaProvenanceMediaType({
          isGif: r,
          isImage: n === o("WAWebMsgType").MSG_TYPE.IMAGE,
        });
      return a === "private"
        ? o("WAWebSystemProvenanceGating").isSystemProvenanceEnabledFor(a, i)
          ? { isChannel: !1, systemProvenance: !0 }
          : null
        : o("WAWebNewsletterGatingUtils").isChannelSGISenderEnabled()
          ? {
              isChannel: !0,
              systemProvenance: o(
                "WAWebSystemProvenanceGating",
              ).isSystemProvenanceEnabledFor(a, i),
            }
          : null;
    }
    async function $(e) {
      var t = e.fileOrigin,
        n = e.isGif,
        r = e.source,
        a = e.type;
      try {
        var i,
          l = await P({
            allowlists: function () {
              return o(
                "WAWebSystemProvenanceGating",
              ).systemProvenanceAllowlistsJson();
            },
            fileOrigin: t,
            isChannel: !1,
            isGif: n,
            logProvenanceDetails: !1,
            source: r,
            type: a,
          });
        return l.kind === "read"
          ? {
              provenance: null,
              systemProvenance: (i = l.systemProvenance) != null ? i : null,
            }
          : E;
      } catch (e) {
        return E;
      }
    }
    async function P(e) {
      var t = e.allowlists,
        n = e.eventFlowFor,
        r = e.fileOrigin,
        a = e.isChannel,
        i = e.isEligible,
        l = e.isGif,
        s = e.logProvenanceDetails,
        u = e.source,
        c = e.type,
        d = o("WAWebMediaProvenanceGates").mediaProvenanceMediaType({
          isGif: l,
          isImage: c === o("WAWebMsgType").MSG_TYPE.IMAGE,
        }),
        m = null,
        p = "unknown",
        _;
      try {
        _ = {
          ok: !0,
          read: await N({
            allowlists: t,
            eventFlowFor: n,
            fileOrigin: r,
            logProvenanceDetails: s,
            onReadStart: function () {
              m = self.performance.now();
            },
            onSourceSize: function (t) {
              p = t;
            },
            source: u,
            type: c,
          }),
        };
      } catch (e) {
        _ = { ok: !1, error: e };
      }
      var f = self.performance.now();
      if (
        (o("WAWebMediaProvenanceReadLogLoadable").logMediaProvenanceRead({
          endedAt: f,
          isChannel: a,
          isEligible: i,
          mediaType: d,
          result: _,
          sizeBucket: p,
          startedAt: m != null ? m : f,
        }),
        !_.ok)
      )
        throw _.error;
      return _.read;
    }
    async function N(e) {
      var t = e.allowlists,
        n = e.eventFlowFor,
        r = e.fileOrigin,
        a = e.logProvenanceDetails,
        i = e.onReadStart,
        l = e.onSourceSize,
        s = e.source,
        u = e.type;
      if (s == null) return k;
      var c = await s,
        d = c.file;
      l(o("WAWebMediaProvenanceSizeBucket").mediaProvenanceSizeBucket(d.size));
      var m = n == null ? void 0 : n(d),
        p =
          u === o("WAWebMsgType").MSG_TYPE.VIDEO
            ? o("WAWebFileUtils").FILETYPE.VIDEO
            : o("WAWebFileUtils").FILETYPE.IMAGE;
      if (d.size > o("WAWebMediaGatingUtils").getUploadLimit(p, r)) return I;
      i();
      var _ = await o("WAWebMediaWorkerProxy").detectAiProvenanceInWorker({
          allowlists: t(),
          eventFlow: m,
          hints: w(d),
          input: await o("WAWebFileUtils").blobToArrayBuffer(d),
          logProvenanceDetails: a,
        }),
        f = _.engineErrorCode,
        g = _.mediaFormat,
        h = _.provenance,
        y = _.systemProvenance;
      return {
        kind: "read",
        engineErrorCode: f,
        mediaFormat: g != null ? g : null,
        provenance: h,
        systemProvenance: y,
      };
    }
    async function M(e) {
      var t = e.fileOrigin,
        n = e.isGif,
        r = e.source,
        a = e.systemProvenanceOn,
        i = e.type,
        l = null,
        s = !1,
        u = function (t) {
          if (!(l == null || s)) {
            s = !0;
            try {
              t(l);
            } catch (e) {
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[AttachMedia] ai provenance QPL end failed: ",
                    "",
                  ])),
                e,
              );
            }
          }
        };
      try {
        var c = await P({
          allowlists: function () {
            return a
              ? o(
                  "WAWebSystemProvenanceGating",
                ).systemProvenanceAllowlistsJson()
              : null;
          },
          eventFlowFor: function (t) {
            var e = o("WAWebMediaProvenanceQpl").startProvenanceDetectionQpl(t);
            return (
              (l = e),
              {
                addAnnotations: function (n) {
                  return e.addAnnotations(n);
                },
                addPoint: function (n, r) {
                  return e.addPoint(n, r);
                },
                flowDetails: e.flowDetails,
              }
            );
          },
          fileOrigin: t,
          isChannel: !0,
          isEligible: function () {
            return a;
          },
          isGif: n,
          logProvenanceDetails: !0,
          source: r,
          type: i,
        });
        if (c.kind === "no_source") return E;
        if (c.kind === "oversize")
          return (
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[AttachMedia] skipping ai provenance detection: media over upload limit",
                ])),
            ),
            u(function (e) {
              return e.endCancel(void 0, {
                string: { cancel_reason: "oversize" },
              });
            }),
            E
          );
        var d = c.engineErrorCode,
          m = c.provenance,
          p = c.systemProvenance;
        if (d != null)
          return (
            u(function (e) {
              return e.endFailWithError(
                "provenance_engine_error",
                "engine_error",
                babelHelpers.extends(
                  { int: { engine_error_code: d } },
                  a ? R : null,
                ),
              );
            }),
            E
          );
        var _ = function (t) {
          return a ? A(t, m, p) : { string: babelHelpers.extends({}, t) };
        };
        return (
          m != null
            ? u(function (e) {
                return e.endSuccess(
                  _({
                    detection_result: "ai",
                    detection_source: m.c2pa != null ? "c2pa" : "iptc",
                  }),
                );
              })
            : u(function (e) {
                return e.endSuccess(_({ detection_result: "none" }));
              }),
          { provenance: m, systemProvenance: a && p != null ? p : null }
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[AttachMedia] ai provenance detection failed: ",
                "",
              ])),
            e,
          ),
          u(function (e) {
            return a
              ? e.endFailWithError("provenance_detection_error", "exception", L)
              : e.endFailWithError("provenance_detection_error", "exception");
          }),
          E
        );
      }
    }
    function w(e) {
      return e.type === "" ? [] : [e.type];
    }
    function A(e, t, n) {
      return {
        bool: {
          system_provenance_matches_legacy: o(
            "WAWebMediaProvenanceWriteGate",
          ).systemProvenanceMatchesLegacy(t, n),
        },
        string: babelHelpers.extends({}, e, {
          system_provenance_class: o(
            "WAWebMediaProvenanceWriteGate",
          ).systemProvenanceClass(n),
          system_provenance_outcome: n == null ? "no_provenance" : "resolved",
        }),
      };
    }
    var F = o("WAWebBaseModel").defineModel(T);
    function O(e, t) {
      if (
        o("isNonZeroNumber").isNonZeroNumber(e) &&
        o("isNonZeroNumber").isNonZeroNumber(t)
      )
        return { height: t, width: e };
    }
    function B(e, t) {
      return e.type === "" &&
        t != null &&
        o("WAWebHeifFileType").isSupportedHeifMimeType(t)
        ? t
        : e.type;
    }
    ((l.MediaEditorAction = y),
      (l.MediaQuality = C),
      (l.nextAttachMediaId = S),
      (l.startAiProvenanceDetection = D),
      (l.AttachMedia = F));
  },
  98,
);
