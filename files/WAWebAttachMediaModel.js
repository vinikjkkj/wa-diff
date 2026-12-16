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
      h = n("$InternalEnum").Mirrored([
        "Outline",
        "OutlineDone",
        "CropRotateCanvas",
      ]),
      y = n("$InternalEnum").Mirrored(["Standard", "HD"]),
      C = 1,
      b = 1e4;
    function v() {
      return String(C++);
    }
    var S = {
        string: {
          system_provenance_class: "none",
          system_provenance_outcome: "read_failed",
        },
      },
      R = {
        string: {
          system_provenance_class: "none",
          system_provenance_outcome: "failed",
        },
      },
      L = { provenance: null, systemProvenance: null },
      E = { kind: "no_source" },
      k = { kind: "oversize" },
      I = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.id = o("WAWebBaseModel").prop(v)),
            (e.file = o("WAWebBaseModel").prop()),
            (e.uiProcessed = o("WAWebBaseModel").prop(!1)),
            (e.fileOrigin = o("WAWebBaseModel").prop()),
            (e.isVcardOverMmsDocument = o("WAWebBaseModel").prop(!1)),
            (e.stickerMaker = o("WAWebBaseModel").prop(!1)),
            (e.supportedTypes = o("WAWebBaseModel").prop()),
            (e.quality = o("WAWebBaseModel").prop(y.Standard)),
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
            (e.isSwitchingQuality = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_8 = o("WAWebBaseModel").session()),
            (e.$AttachMediaImpl$p_9 = o("WAWebBaseModel").session(!1)),
            (e.$AttachMediaImpl$p_10 = o("WAWebBaseModel").session(!1)),
            (e.isEditedExportStale = o("WAWebBaseModel").session(!1)),
            (e.hasSetFromPrefs = o("WAWebBaseModel").prop(!1)),
            (e.$AttachMediaImpl$p_24 = r("WAMemoizeConcurrent")(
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
                this.processAttachment(e));
            else throw r("err")("cannot process non-promise file");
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
              (this.$AttachMediaImpl$p_11(1),
                (a = this.$AttachMediaImpl$p_4.enqueue(async function () {
                  i &&
                    n.set({
                      state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                        .PROCESSING,
                    });
                  try {
                    await n.$AttachMediaImpl$p_12(t);
                  } finally {
                    n.$AttachMediaImpl$p_11(-1);
                  }
                })));
            } else a = this.$AttachMediaImpl$p_12(t);
            var l =
              this.$AttachMediaImpl$p_6 != null &&
              o(
                "WAWebMediaGatingUtils",
              ).isMediaEditorKeepEditsOnQualitySwitchEnabled();
            this.$AttachMediaImpl$p_9 = l && r("justknobx")._("4491");
            var s = this.$AttachMediaImpl$p_10;
            ((this.$AttachMediaImpl$p_10 = !1),
              this.$AttachMediaImpl$p_9 && !s
                ? this.$AttachMediaImpl$p_13()
                : this.$AttachMediaImpl$p_14());
            var u = a.then(function () {
              var e = new Image();
              ((e.src = n.fullPreview),
                (e.onerror = function () {
                  n.processPromise === u &&
                    n.$AttachMediaImpl$p_15("image-error");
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
                        n.$AttachMediaImpl$p_15("prepare-error");
                        return;
                      }
                      ((n.$AttachMediaImpl$p_6 = e),
                        n.$AttachMediaImpl$p_16(i, e),
                        (n.isEditedExportStale = n.mediaEditorData.hasEdits()),
                        n.$AttachMediaImpl$p_17());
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
          (a.$AttachMediaImpl$p_13 = function () {
            ((this.isSwitchingQuality = !0), this.$AttachMediaImpl$p_18());
          }),
          (a.$AttachMediaImpl$p_18 = function () {
            var t = this;
            (self.clearTimeout(this.$AttachMediaImpl$p_8),
              (this.$AttachMediaImpl$p_8 = self.setTimeout(function () {
                t.collection != null &&
                  (t.isSwitchingQuality
                    ? t.$AttachMediaImpl$p_15("timeout")
                    : t.isEditedExportStale &&
                      (o("WALogger").LOG(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[AttachMediaModel] edited export still out of date after ",
                            " ms, sending the last one",
                          ])),
                        b,
                      ),
                      t.trigger("quality-switch-export-timed-out", t),
                      (t.isEditedExportStale = !1)));
              }, b)));
          }),
          (a.$AttachMediaImpl$p_17 = function () {
            ((this.isSwitchingQuality = !1),
              (this.$AttachMediaImpl$p_7 = this.quality),
              this.$AttachMediaImpl$p_9 &&
                this.isEditedExportStale &&
                this.$AttachMediaImpl$p_18());
          }),
          (a.$AttachMediaImpl$p_14 = function () {
            ((this.isSwitchingQuality = !1),
              self.clearTimeout(this.$AttachMediaImpl$p_8));
          }),
          (a.$AttachMediaImpl$p_15 = function (t) {
            if (this.isSwitchingQuality) {
              (o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[AttachMediaModel] quality switch failed: ",
                      "",
                    ])),
                  t,
                )
                .tags("media")
                .sendLogs("attach-media-quality-switch-failed"),
                this.trigger("quality-switch-failed", this),
                this.$AttachMediaImpl$p_14());
              var e = this.$AttachMediaImpl$p_7;
              (this.state !==
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR &&
                e != null &&
                e !== this.quality &&
                ((this.$AttachMediaImpl$p_10 = !0),
                this.updateQuality(e),
                (this.$AttachMediaImpl$p_10 = !1)),
                this.isEditedExportStale && this.$AttachMediaImpl$p_18());
            }
          }),
          (a.$AttachMediaImpl$p_11 = function (t) {
            ((this.$AttachMediaImpl$p_5 += t),
              (this.isWaitingToPrepare = this.$AttachMediaImpl$p_5 > 1));
          }),
          (a.$AttachMediaImpl$p_19 = function () {
            return this.$AttachMediaImpl$p_6 == null ||
              !this.mediaEditorData.hasEdits() ||
              !o(
                "WAWebMediaGatingUtils",
              ).isMediaEditorKeepEditsOnQualitySwitchEnabled()
              ? null
              : { editedFile: this.editedFile, preview: this.preview };
          }),
          (a.$AttachMediaImpl$p_16 = function (t, n) {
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
            (t != null && this.$AttachMediaImpl$p_20(t),
              (this.isEditedExportStale = !1));
          }),
          (a.updateIncompleteEditedExport = function (t) {
            this.$AttachMediaImpl$p_20(t);
          }),
          (a.$AttachMediaImpl$p_20 = function (t) {
            var e = window.URL.createObjectURL(t);
            (this.updateEditedFile(t),
              this.updatePreview(e),
              this.updateFullPreview(e));
          }),
          (a.cancelEnrichment = function () {
            var e;
            (e = this.$AttachMediaImpl$p_3) == null || e.abort();
          }),
          (a.$AttachMediaImpl$p_21 = function (t) {
            switch (t != null ? t : this.quality) {
              case y.Standard:
                return o("WAWebABProps").getABPropConfigValue(
                  "web_image_max_edge",
                );
              case y.HD:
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
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[AttachMediaModel] originalAttachment is null",
                        ])),
                    )
                    .tags("media")
                    .sendLogs("attach-media-update-quality-null-attachment"));
          }),
          (a.$AttachMediaImpl$p_22 = function (t) {
            return t == null || this.supportedTypes == null
              ? !0
              : this.supportedTypes.has(t);
          }),
          (a.$AttachMediaImpl$p_23 = async function (t) {
            var e = await this.$AttachMediaImpl$p_24({
                file: t,
                signal: new AbortController().signal,
              }),
              n = e.height,
              r = e.width;
            ((this.hdEligible = o("WAWebHDMediaUtils").isHdPhoto(n, r)),
              this.hdEligible &&
                (await this.$AttachMediaImpl$p_25(t, { height: n, width: r })));
          }),
          (a.$AttachMediaImpl$p_25 = async function (t, n) {
            var e = this,
              a = n.height,
              i = n.width,
              l = o("WAWebPREGatingUtils").isPREMediaUploadCacheEnabled(),
              s =
                r("gkx")("30856") &&
                o("WAWebABProps").getABPropConfigValue(
                  "web_sticky_hd_photo_setting_enabled",
                  { suppressExposure: !0 },
                ),
              u = async function (r) {
                var n = e.$AttachMediaImpl$p_21(r);
                if (!s) {
                  var l = await o("WAWebMediaDataUtils").getImageMetadata(t, {
                      maxDimension: n,
                    }),
                    u = l.height,
                    c = l.size,
                    d = l.width;
                  return { height: u, width: d, size: c };
                }
                var m = o("WAWebImageGeometry").boundHeightWidth(a, i, n);
                return {
                  height: Math.trunc(m.height),
                  width: Math.trunc(m.width),
                };
              },
              c = l ? this.quality : y.Standard,
              d = new Map([[c, await u(c)]]);
            (l || d.set(y.HD, await u(y.HD)), (this.metadataByQuality = d));
          }),
          (a.$AttachMediaImpl$p_12 = function (t) {
            var e = this,
              n;
            return t
              .then(async function (n) {
                var a;
                if (!e.$AttachMediaImpl$p_22(n.type))
                  throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)();
                (e.set(n),
                  n.preview != null && (e.previewBase64 = n.preview),
                  (e.originalFilename = n.filename));
                var i = {
                    maxDimension: e.$AttachMediaImpl$p_21(),
                    fileOrigin: e.fileOrigin,
                    signal:
                      (a = e.$AttachMediaImpl$p_3) == null ? void 0 : a.signal,
                  },
                  l = n.asSticker,
                  s = n.documentPageCount,
                  u = n.file,
                  m = n.filename,
                  p = n.gifAttribution,
                  _ = n.isGif,
                  f = n.isVcardOverMmsDocument,
                  g = n.stickerMaker;
                if (
                  (l === !0 || g === !0) &&
                  n.type === o("WAWebFileUtils").FILETYPE.VIDEO
                )
                  throw new (o("WAWebMediaFileErrors").InvalidMediaFileType)();
                (_ === !0
                  ? ((i.asGif = !0),
                    (i.gifAttribution = p != null ? p : void 0),
                    (i.accessibilityLabel = n.accessibilityLabel))
                  : n.type === o("WAWebFileUtils").FILETYPE.DOCUMENT
                    ? ((i.asDocument = !0),
                      (i.filename = m),
                      (i.isVcardOverMmsDocument = f),
                      (i.documentPageCount = s))
                    : n.type === o("WAWebFileUtils").FILETYPE.STICKER_PACK &&
                      (i.asStickerPack = !0),
                  e.type === o("WAWebMsgType").MSG_TYPE.VIDEO &&
                    ((i.setProgressPercentage = function (t) {
                      e.processingProgressPercentage = t;
                    }),
                    (i.setMediaPreview = function (t, n, r) {
                      var a = o("WABase64").encodeB64(t);
                      (e.updatePreview(a),
                        (e.previewBase64 = a),
                        (e.fullPreviewSize = { width: n, height: r }));
                      var i = new Blob([t], { type: "image/jpeg" }),
                        l = window.URL.createObjectURL(i);
                      e.updateFullPreview(l);
                    }),
                    (i.setMimeType = function (t) {
                      e.mimetype = t;
                    }),
                    (i.resetMediaPreview = function () {
                      (e.updatePreview(""),
                        (e.previewBase64 = ""),
                        e.updateFullPreview(""));
                    })),
                  (i.asSticker = l),
                  g === !0 &&
                    ((i.minDimension = o(
                      "WAWebStickerConstants",
                    ).STICKER_DIMENSION),
                    (i.transparency = !0)),
                  (i.precomputedFields = {
                    fullHeight: n.fullPreviewSize
                      ? n.fullPreviewSize.height
                      : void 0,
                    fullWidth: n.fullPreviewSize
                      ? n.fullPreviewSize.width
                      : void 0,
                    preview: n.preview,
                    duration: n.duration,
                  }));
                var h = r("WAWebMediaOpaqueData").createFromData(
                  u,
                  F(u, n.mimetype),
                );
                o("WALogger").LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "processAttachmentPromiseHelper before prepRawMedia",
                    ])),
                );
                var y = o("WAWebPrepRawMedia").prepRawMedia(h, i);
                e.set({ mediaPrep: y });
                var C = await y.waitForPrep(),
                  b = C.documentPreview,
                  v =
                    C.mediaBlob instanceof r("WAWebMediaOpaqueData")
                      ? o("WAWebCreateMediaBlobUrl").createMediaBlobUrl(
                          C.mediaBlob.forceToBlob(),
                        )
                      : o("WAWebCreateMediaBlobUrl").createMediaBlobUrl(
                          C.mediaBlob,
                        ),
                  S = {
                    file: C.mediaBlob,
                    fullPreview: v,
                    type: C.type,
                    filename: C.filename,
                    mimetype: C.mimetype,
                    originalMimetype: n.mimetype,
                    preview: C.preview,
                    previewBase64: C.preview,
                    state: o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                      .READY,
                    isGif: C.isGif,
                    fullPreviewSize: void 0,
                    documentPageCount: s,
                    isVcardOverMmsDocument: C.isVcardOverMmsDocument,
                    isPasswordProtected: C.isPasswordProtected,
                    editedFile: C.mediaBlob,
                    duration: C.duration,
                  };
                (o("isNonZeroNumber").isNonZeroNumber(C.fullWidth) &&
                  o("isNonZeroNumber").isNonZeroNumber(C.fullHeight) &&
                  (S.fullPreviewSize = {
                    height: C.fullHeight,
                    width: C.fullWidth,
                  }),
                  C.type === o("WAWebMsgType").MSG_TYPE.IMAGE &&
                    ((S.preview = v),
                    (e.originalAttachment = t),
                    C.isGif || (await e.$AttachMediaImpl$p_23(u))),
                  C.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
                    b &&
                    ((S.fullPreview = b.url),
                    (S.preview = b.thumbUrl),
                    (S.fullPreviewSize = { height: b.height, width: b.width }),
                    (S.documentPageCount = b.pdfPages)),
                  e.set(babelHelpers.extends({}, S, e.$AttachMediaImpl$p_19())),
                  o("WAWebAttachMediaGetters").getPreviewable(e) ||
                    o("WALogger")
                      .ERROR(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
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
                      !e.$AttachMediaImpl$p_22(
                        o("WAWebMsgType").MSG_TYPE.DOCUMENT,
                      )
                    )
                      throw n;
                    return e.$AttachMediaImpl$p_12(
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
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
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
                    this.$AttachMediaImpl$p_26(n),
                    (n.fileOrigin = this.fileOrigin),
                    this.$AttachMediaImpl$p_27({ chat: e, options: n }))
              : Promise.reject(r("err")("MediaPrep not available"));
          }),
          (a.$AttachMediaImpl$p_26 = function (t) {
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
            T({
              chat: t,
              fileOrigin: this.fileOrigin,
              isGif: this.isGif,
              options: n,
              source: this.provenanceSourceAttachment,
              type: this.type,
            });
          }),
          (a.$AttachMediaImpl$p_27 = function (t) {
            var e = t.chat,
              n = t.options;
            if (n.addEvenWhilePreparing !== !0)
              return (
                o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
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
    I.Proxy = "attachMedia";
    function T(e) {
      var t = e.chat,
        n = e.fileOrigin,
        r = e.isGif,
        o = e.options,
        a = e.source,
        i = e.type,
        l = D(t, o, i, r);
      l != null &&
        (o.provenanceDetectionPromise = l.isChannel
          ? N({
              fileOrigin: n,
              isGif: r,
              source: a,
              systemProvenanceOn: l.systemProvenance,
              type: i,
            })
          : x({ fileOrigin: n, isGif: r, source: a, type: i }));
    }
    function D(e, t, n, r) {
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
    async function x(e) {
      var t = e.fileOrigin,
        n = e.isGif,
        r = e.source,
        a = e.type;
      try {
        var i,
          l = await $({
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
          : L;
      } catch (e) {
        return L;
      }
    }
    async function $(e) {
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
          read: await P({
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
    async function P(e) {
      var t = e.allowlists,
        n = e.eventFlowFor,
        r = e.fileOrigin,
        a = e.logProvenanceDetails,
        i = e.onReadStart,
        l = e.onSourceSize,
        s = e.source,
        u = e.type;
      if (s == null) return E;
      var c = await s,
        d = c.file;
      l(o("WAWebMediaProvenanceSizeBucket").mediaProvenanceSizeBucket(d.size));
      var m = n == null ? void 0 : n(d),
        p =
          u === o("WAWebMsgType").MSG_TYPE.VIDEO
            ? o("WAWebFileUtils").FILETYPE.VIDEO
            : o("WAWebFileUtils").FILETYPE.IMAGE;
      if (d.size > o("WAWebMediaGatingUtils").getUploadLimit(p, r)) return k;
      i();
      var _ = await o("WAWebMediaWorkerProxy").detectAiProvenanceInWorker({
          allowlists: t(),
          eventFlow: m,
          hints: M(d),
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
    async function N(e) {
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
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[AttachMedia] ai provenance QPL end failed: ",
                    "",
                  ])),
                e,
              );
            }
          }
        };
      try {
        var c = await $({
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
        if (c.kind === "no_source") return L;
        if (c.kind === "oversize")
          return (
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[AttachMedia] skipping ai provenance detection: media over upload limit",
                ])),
            ),
            u(function (e) {
              return e.endCancel(void 0, {
                string: { cancel_reason: "oversize" },
              });
            }),
            L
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
                  a ? S : null,
                ),
              );
            }),
            L
          );
        var h = function (t) {
          return a ? w(t, m, p) : { string: babelHelpers.extends({}, t) };
        };
        return (
          m != null
            ? u(function (e) {
                return e.endSuccess(
                  h({
                    detection_result: "ai",
                    detection_source: m.c2pa != null ? "c2pa" : "iptc",
                  }),
                );
              })
            : u(function (e) {
                return e.endSuccess(h({ detection_result: "none" }));
              }),
          { provenance: m, systemProvenance: a && p != null ? p : null }
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[AttachMedia] ai provenance detection failed: ",
                "",
              ])),
            e,
          ),
          u(function (e) {
            return a
              ? e.endFailWithError("provenance_detection_error", "exception", R)
              : e.endFailWithError("provenance_detection_error", "exception");
          }),
          L
        );
      }
    }
    function M(e) {
      return e.type === "" ? [] : [e.type];
    }
    function w(e, t, n) {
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
    var A = o("WAWebBaseModel").defineModel(I);
    function F(e, t) {
      return e.type === "" &&
        t != null &&
        o("WAWebHeifFileType").isSupportedHeifMimeType(t)
        ? t
        : e.type;
    }
    ((l.MediaEditorAction = h),
      (l.MediaQuality = y),
      (l.nextAttachMediaId = v),
      (l.startAiProvenanceDetection = T),
      (l.AttachMedia = A));
  },
  98,
);
