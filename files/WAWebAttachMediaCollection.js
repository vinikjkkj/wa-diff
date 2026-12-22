__d(
  "WAWebAttachMediaCollection",
  [
    "fbt",
    "WAWebAttachMediaConstants",
    "WAWebAttachMediaGetters",
    "WAWebAttachMediaModel",
    "WAWebBaseCollection",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebFileUtils",
    "WAWebHatchGating",
    "WAWebHeifToJpeg",
    "WAWebL10nFilesize",
    "WAWebMediaEditorEnumsThemes",
    "WAWebMediaFileErrors",
    "WAWebMediaFileTooLargeError",
    "WAWebMediaGatingUtils",
    "WAWebMediaInputEvents",
    "WAWebMimeTypes",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebResolveSupportedMediaTypes",
    "WAWebServerPropConstants",
    "WAWebSingleSelection",
    "WAWebTPPdfViewerGatingUtils",
    "WAWebWamEnumMediaPickerOriginType",
    "WAWebWamMediaPickerStatsLogger",
    "err",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t(t) {
        var n,
          a = t.chatParticipantCount;
        return (
          (n = e.call(this) || this),
          (n.errorMsgs = null),
          (n.ignored = 0),
          (n.mediaPickerStatsLogger = new (o(
            "WAWebWamMediaPickerStatsLogger",
          ).MediaPickerStatsLogger)()),
          (n.selection = new (r("WAWebSingleSelection"))(
            [],
            function (e) {
              return e.id;
            },
            "prev",
          )),
          (n.isStickerMaker = !1),
          (n.$AttachMediaCollection$p_1 = null),
          (n.$AttachMediaCollection$p_2 = null),
          (n.$AttachMediaCollection$p_3 = !1),
          (n.$AttachMediaCollection$p_4 = function (e, t) {
            (t === "focus" || t === !1) && n.trigger("active-change");
          }),
          (n.$AttachMediaCollection$p_11 = function (e) {
            var t = n.$AttachMediaCollection$p_2;
            t == null ||
              e.quality !== t.quality ||
              !t.qualities.has(e) ||
              ((n.$AttachMediaCollection$p_2 = null),
              (n.$AttachMediaCollection$p_1 = t.qualityForAll),
              t.qualities.forEach(function (t, r) {
                r !== e &&
                  n.get(r.id) === r &&
                  r.quality !== t &&
                  r.updateQuality(t);
              }));
          }),
          (n.mediaPickerStatsLogger.chatRecipients = a),
          n.listenTo(n.selection, "all", n.$AttachMediaCollection$p_4),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.removeSingleton = function (t, n) {
          var e;
          t &&
            (n || this.mediaPickerStatsLogger.logDelete(t.id),
            t.url && window.URL.revokeObjectURL(t.url),
            (e = t.original) != null &&
              e.url &&
              window.URL.revokeObjectURL(t.original.url));
        }),
        (n.remove = function (n, r) {
          var t = this,
            a = e.prototype.remove.call(this, n, r);
          return (
            a.forEach(function (e) {
              (e != null &&
                o("WAWebAttachMediaGetters").clearAttachMediaGetterCacheFor(e),
                t.removeSingleton(e, r));
            }),
            this.selection.init(this.getPreviewableMedias(), !0),
            a
          );
        }),
        (n.releaseAttachMediaResources = function () {
          var e = this;
          this.forEach(function (t) {
            (o("WAWebAttachMediaGetters").clearAttachMediaGetterCacheFor(t),
              e.removeSingleton(t, { silent: !0 }),
              t.fullPreview && window.URL.revokeObjectURL(t.fullPreview));
          });
        }),
        (n.delete = function () {
          var t = this;
          (this.forEach(function (e) {
            return o("WAWebAttachMediaGetters").clearAttachMediaGetterCacheFor(
              e,
            );
          }),
            e.prototype.delete.call(this),
            this.forEach(function (e) {
              return t.removeSingleton(e);
            }),
            this.selection.init(this.getPreviewableMedias(), !0));
        }),
        (n.reorder = function (t, n) {
          return (
            this.reorderMutate(t, n),
            this.selection.init(this.getPreviewableMedias(), !0),
            this.getPreviewableMedias()
          );
        }),
        (n.replace = function (t, n) {
          var e = this.get(t);
          if (e) {
            var r = e.quality,
              a = e.supportedTypes,
              i = this.indexOf(e),
              l = e.caption,
              s = e.provenanceSourceAttachment;
            (this.remove(e, { silent: !0 }), e.delete());
            var u = new (o("WAWebAttachMediaModel").AttachMedia)({
              id: t,
              caption: l,
              file: this.$AttachMediaCollection$p_5(n, a, e.fileOrigin),
              quality: r,
              supportedTypes: a,
            });
            return (
              u.preserveProvenanceSourceAttachment(s),
              this.add(u, i >= 0 ? { at: i } : {}),
              u.processPromise
            );
          }
        }),
        (n.getValidMedias = function () {
          return this.filter(function (e) {
            return (
              e.state ===
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.READY ||
              e.state ===
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.PROCESSING
            );
          });
        }),
        (n.getPreviewableMedias = function () {
          return this.filter(function (e) {
            return o("WAWebAttachMediaGetters").getPreviewable(e);
          });
        }),
        (n.getActive = function () {
          return this.selection.getVal();
        }),
        (n.setActive = function (t) {
          this.selection.setVal(t);
        }),
        (n.unsetActive = function () {
          this.selection.unset();
        }),
        (n.setNextAsActive = function () {
          var e = this.selection.list.length - 1;
          return this.selection.index === -1 || this.selection.index === e
            ? this.selection.getVal()
            : (this.selection.setNext(), this.selection.getVal());
        }),
        (n.setPrevAsActive = function () {
          return this.selection.index === -1 || this.selection.index === 0
            ? this.selection.getVal()
            : (this.selection.setPrev(), this.selection.getVal());
        }),
        (n.processAttachmentsForChat = async function (t, n, r, a, i, l) {
          var e = o(
              "WAWebResolveSupportedMediaTypes",
            ).resolveSupportedMediaTypesForChat(r),
            s = this.getPreviewableMedias().length,
            u =
              a != null
                ? a
                : o(
                    "WAWebResolveSupportedMediaTypes",
                  ).resolveMaxNumberSelectableMedia(t.length + s, r.id),
            c = null;
          o("WAWebBotUtils").isHatchBot(r.id)
            ? (c = o("WAWebHatchGating").getHatchDocumentUploadSizeLimitBytes())
            : o("WAWebBotUtils").isMetaAiBot(r.id) &&
              (c = o("WAWebBotGating").getMetaAiDocumentUploadSizeLimitBytes());
          var d = o("WAWebBotUtils").isMetaAiBot(r.id)
              ? o("WAWebBotGating").getMetaAiVideoUploadSizeLimitBytes()
              : null,
            m = this.$AttachMediaCollection$p_6(
              t.length,
              l == null ? void 0 : l.shouldPreferHdOnFirstPreparation,
            ),
            p = await this.$AttachMediaCollection$p_7(
              t,
              n,
              e,
              {
                maxNumberSelectableMedia: u,
                docUploadLimit: c,
                videoUploadLimit: d,
                shouldPreferHdOnFirstPreparation: m,
              },
              i,
            );
          o("WAWebMediaInputEvents").emitMediaInputEvent({
            type: "attachments_processed",
            chat: r,
            mediaTypes: p.map(f),
            origin: n,
            tooLargeTypes: g(p),
          });
        }),
        (n.$AttachMediaCollection$p_6 = function (t, n) {
          return t === 1 &&
            this.getModelsArray().length === 0 &&
            this.$AttachMediaCollection$p_1 == null
            ? n
            : void 0;
        }),
        (n.processAttachments = async function (t, n, r, o, a, i, l) {
          await this.$AttachMediaCollection$p_7(
            t,
            n,
            r,
            {
              maxNumberSelectableMedia: o,
              docUploadLimit: i,
              videoUploadLimit: l,
            },
            a,
          );
        }),
        (n.$AttachMediaCollection$p_7 = async function (t, n, a, i, l) {
          var e = this,
            s = i.docUploadLimit,
            u = i.maxNumberSelectableMedia,
            d = i.shouldPreferHdOnFirstPreparation,
            m = i.videoUploadLimit,
            p = this.getPreviewableMedias().length,
            _ = t.length + p > u ? Math.max(u - p, 0) : t.length,
            f = t.length - _;
          _ === 0 ? f && this.trigger("max_upload_limit", f) : this.ignore(f);
          var g = t.slice(0, _).map(function (t) {
            var i = e.$AttachMediaCollection$p_5(t, a, n);
            (s != null &&
              (i = i.then(function (e) {
                if (
                  e.type === o("WAWebFileUtils").FILETYPE.DOCUMENT &&
                  e.file.size > s
                )
                  throw new (r("WAWebMediaFileTooLargeError"))(
                    "document",
                    s,
                    e.file.size,
                  );
                return e;
              })),
              m != null &&
                (i = i.then(function (e) {
                  if (
                    e.type === o("WAWebFileUtils").FILETYPE.VIDEO &&
                    e.file.size > m
                  )
                    throw new (r("WAWebMediaFileTooLargeError"))(
                      "video",
                      m,
                      e.file.size,
                    );
                  return e;
                })));
            var l = new (o("WAWebAttachMediaModel").AttachMedia)({
              id: o("WAWebAttachMediaModel").nextAttachMediaId(),
              file: i,
              fileOrigin: n,
              supportedTypes: a,
              shouldPreferHdOnFirstPreparation: d,
            });
            if ((c(l, t, i), !(t instanceof Promise))) {
              var u,
                p,
                _,
                f,
                g =
                  (u = t.filename) != null
                    ? u
                    : (p = t.file) == null
                      ? void 0
                      : p.name,
                h =
                  (_ = t.mimetype) != null
                    ? _
                    : (f = t.file) == null
                      ? void 0
                      : f.type;
              (g != null || h != null) && l.set({ filename: g, mimetype: h });
            }
            return l;
          });
          this.add(g);
          var h = this.$AttachMediaCollection$p_1;
          h != null &&
            g.forEach(function (t) {
              return e.$AttachMediaCollection$p_8(t, h);
            });
          var y = this.getActive();
          return (
            this.unsetActive(),
            g.forEach(function (t) {
              e.listenTo(
                t,
                o("WAWebAttachMediaGetters").PREVIEWABLE_ROOT_EVENTS,
                function () {
                  e.$AttachMediaCollection$p_9(g, y);
                },
              );
            }),
            Promise.all(t).then(function () {
              e.$AttachMediaCollection$p_9(g, y);
            }),
            await Promise.all(
              g.map(function (e) {
                return e.processPromise;
              }),
            ),
            l && l(),
            g.forEach(function (t) {
              return e.$AttachMediaCollection$p_10(t, n);
            }),
            this.$AttachMediaCollection$p_9(g, y),
            g
          );
        }),
        (n.$AttachMediaCollection$p_9 = function (t, n) {
          if (
            !this.getActive() &&
            !this.getModelsArray().some(function (e) {
              return (
                e.state ===
                  o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                    .PROCESSING &&
                !o("WAWebAttachMediaGetters").getPreviewable(e)
              );
            })
          ) {
            var e = t.find(function (e) {
              return o("WAWebAttachMediaGetters").getPreviewable(e);
            });
            (e || (e = n),
              this.selection.init(this.getPreviewableMedias()),
              e && this.setActive(e));
          }
        }),
        (n.$AttachMediaCollection$p_10 = function (t, n) {
          if (n != null) {
            var e = t.isGif ? "gif" : t.type;
            this.mediaPickerStatsLogger.logAdd(t.id, e, n);
          }
        }),
        (n.$AttachMediaCollection$p_5 = function (t, n, r) {
          return Promise.resolve(t).then(async function (e) {
            var t = await u(e, n, r);
            return (
              (t.filename == null || t.filename === "") &&
                (t.filename = t.file.name),
              (t.mimetype == null || t.mimetype === "") &&
                (t.mimetype = t.file.type),
              t.type ||
                (t.type = o("WAWebFileUtils").typeFromMimetype(t.file.type)),
              !t.type &&
                t.mimetype != null &&
                t.mimetype !== "" &&
                (t.type = o("WAWebFileUtils").typeFromMimetype(t.mimetype)),
              t
            );
          });
        }),
        (n.ignore = function (t) {
          t > 0 && (this.ignored += t);
        }),
        (n.uiProcessMsgs = function (t, n) {
          var e = [],
            a,
            i = 0,
            l = 0,
            u = 0,
            c = 0,
            d = null,
            m = 0,
            p = 0,
            f = 0,
            g = 0,
            h = 0,
            y = 0,
            C = 0,
            b = !1,
            v = o("WAWebL10nFilesize").getL10nFilesize(
              o("WAWebServerPropConstants").MAX_FILE_SIZE_BYTES,
            ),
            S = o("WAWebL10nFilesize").getL10nFilesize(
              o("WAWebServerPropConstants").VCARD_MAX_SIZE_KB * 1024,
            ),
            R = n === o("WAWebMediaEditorEnumsThemes").MediaTheme.STATUS,
            L = R
              ? o("WAWebWamEnumMediaPickerOriginType").MEDIA_PICKER_ORIGIN_TYPE
                  .STATUS_TAB_CAMERA_PHOTO_LIBRARY
              : null;
          if (
            (this.forEach(function (e) {
              if (
                !e.uiProcessed &&
                (!a &&
                  o("WAWebAttachMediaGetters").getPreviewable(e) &&
                  (a = e),
                e.state !==
                  o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE
                    .PROCESSING &&
                  ((e.uiProcessed = !0),
                  e.state ===
                    o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR))
              )
                if (e.exception instanceof r("WAWebMediaFileTooLargeError"))
                  switch (e.exception.mediaType) {
                    case o("WAWebFileUtils").FILETYPE.IMAGE:
                      i += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.VIDEO:
                      l += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.AUDIO:
                      u += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.DOCUMENT:
                      e.isVcardOverMmsDocument
                        ? (m += e.documentPageCount)
                        : ((c += 1), (d = e.exception.uploadLimit));
                      break;
                  }
                else if (
                  e.exception instanceof
                  o("WAWebMediaFileErrors").MediaFileEmpty
                )
                  switch (_(e)) {
                    case o("WAWebFileUtils").FILETYPE.IMAGE:
                      p += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.VIDEO:
                      f += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.AUDIO:
                      g += 1;
                      break;
                    case o("WAWebFileUtils").FILETYPE.DOCUMENT:
                      e.isVcardOverMmsDocument
                        ? (y += e.documentPageCount)
                        : (h += 1);
                      break;
                  }
                else
                  e.exception instanceof
                  o("WAWebMediaFileErrors").MediaFileFailedLoad
                    ? (b = !0)
                    : (C += 1);
            }),
            i > 0 &&
              e.push(
                s._(/*BTDS*/ "", [
                  s._plural(i, "number"),
                  s._param(
                    "maxSize",
                    o("WAWebL10nFilesize").getL10nFilesize(
                      o("WAWebMediaGatingUtils").getUploadLimit("image", L),
                    ),
                  ),
                ]),
              ),
            l > 0 &&
              e.push(
                s._(/*BTDS*/ "", [
                  s._plural(l, "number"),
                  s._param(
                    "maxSize",
                    o("WAWebL10nFilesize").getL10nFilesize(
                      o("WAWebMediaGatingUtils").getUploadLimit("video", L),
                    ),
                  ),
                ]),
              ),
            u > 0 &&
              e.push(
                s._(/*BTDS*/ "", [
                  s._plural(u, "number"),
                  s._plural(u),
                  s._param(
                    "maxSize",
                    o("WAWebL10nFilesize").getL10nFilesize(
                      o("WAWebMediaGatingUtils").getUploadLimit("audio", L),
                    ),
                  ),
                ]),
              ),
            c > 0)
          ) {
            var E = d != null ? o("WAWebL10nFilesize").getL10nFilesize(d) : v;
            e.push(
              s._(/*BTDS*/ "", [
                s._plural(c, "number"),
                s._plural(c),
                s._param("maxSize", E),
              ]),
            );
          }
          if (
            (m > 0 &&
              e.push(s._(/*BTDS*/ "", [s._plural(m), s._param("maxSize", S)])),
            p > 0 && e.push(s._(/*BTDS*/ "", [s._plural(p, "number")])),
            f > 0 &&
              e.push(s._(/*BTDS*/ "", [s._plural(f, "number"), s._plural(f)])),
            g > 0 &&
              e.push(s._(/*BTDS*/ "", [s._plural(g, "number"), s._plural(g)])),
            h > 0 &&
              e.push(s._(/*BTDS*/ "", [s._plural(h, "number"), s._plural(h)])),
            y > 0 &&
              e.push(s._(/*BTDS*/ "", [s._plural(y, "number"), s._plural(y)])),
            C > 0 && e.push(s._(/*BTDS*/ "", [s._plural(C, "number")])),
            b && ((e = []), e.push(s._(/*BTDS*/ ""))),
            e.length > 1)
          ) {
            e = [];
            var k = i + l + u + c,
              I = p + f + g + h,
              T = k + I + C;
            C === 0
              ? (k !== 0 &&
                  e.push(
                    s._(/*BTDS*/ "", [
                      s._plural(k, "number"),
                      s._param("maxSize", v),
                    ]),
                  ),
                I !== 0 && e.push(s._(/*BTDS*/ "", [s._plural(I, "number")])))
              : e.push(s._(/*BTDS*/ "", [s._plural(T, "number")]));
          }
          var D = e.join(" ");
          this.errorMsgs = D;
          var x = this.getPreviewableMedias().length;
          this.ignore(x - t);
          var $ = this.ignored;
          return (
            (this.ignored = 0),
            $ && this.trigger("max_upload_limit", $),
            C > 0 && this.trigger("files_not_supported"),
            { errorMsgs: D }
          );
        }),
        (n.canSendMedia = function (t) {
          if (t.isWaitingToPrepare) return !1;
          var e = p(t);
          return e != null &&
            o("WAWebMimeTypes").isPdfDocument(e) &&
            t.state !==
              o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.ERROR &&
            o("WAWebTPPdfViewerGatingUtils").isAsyncPdfSendEnabled()
            ? !0
            : t.state !==
                o("WAWebAttachMediaConstants").ATTACH_MEDIA_STATE.PROCESSING ||
                o("WAWebAttachMediaGetters").getPreviewable(t);
        }),
        (n.canSend = function () {
          var e = this;
          return this.getModelsArray().every(function (t) {
            return e.canSendMedia(t);
          });
        }),
        (n.isGettingPhotosReady = function () {
          return this.getModelsArray().some(m);
        }),
        (n.hasQualityForAll = function () {
          return this.$AttachMediaCollection$p_1 != null;
        }),
        (n.applyQualityToAll = function (t, n) {
          var e = this;
          (this.$AttachMediaCollection$p_3 ||
            ((this.$AttachMediaCollection$p_3 = !0),
            this.on("quality-switch-failed", this.$AttachMediaCollection$p_11)),
            (this.$AttachMediaCollection$p_2 = {
              quality: t,
              qualityForAll: this.$AttachMediaCollection$p_1,
              qualities: new Map(),
            }),
            (this.$AttachMediaCollection$p_1 = t),
            n != null &&
              (this.$AttachMediaCollection$p_2.qualities.set(n, n.quality),
              n.updateQuality(t)),
            this.getModelsArray().forEach(function (n) {
              return e.$AttachMediaCollection$p_8(n, t);
            }));
        }),
        (n.isStillToApplyQualityToAll = function (t, n) {
          return t.hdEligible && t.quality !== n && d(t);
        }),
        (n.$AttachMediaCollection$p_8 = function (t, n) {
          var e,
            r = this;
          if (((t.hasSetFromPrefs = !0), t.hdEligible)) {
            this.$AttachMediaCollection$p_12(t, n);
            return;
          }
          (e = t.processPromise) == null ||
            e.then(function () {
              var e = r.$AttachMediaCollection$p_1;
              e != null &&
                r.get(t.id) === t &&
                t.hdEligible &&
                r.$AttachMediaCollection$p_12(t, e);
            });
        }),
        (n.$AttachMediaCollection$p_12 = function (t, n) {
          if (!(t.quality === n || !d(t))) {
            var e = this.$AttachMediaCollection$p_2;
            (e != null && !e.qualities.has(t) && e.qualities.set(t, t.quality),
              t.updateQuality(n));
          }
        }),
        t
      );
    })(o("WAWebBaseCollection").BaseCollection);
    e.model = o("WAWebAttachMediaModel").AttachMedia;
    async function u(e, t, n) {
      if (e.type === o("WAWebFileUtils").FILETYPE.DOCUMENT) return e;
      var r = await o("WAWebHeifToJpeg").maybePrepareHeifAttachment({
        file: e.file,
        filename: e.filename,
        fileOrigin: n,
        preserveAlpha: e.stickerMaker === !0,
        supportsDocument:
          t == null || t.has(o("WAWebMsgType").MSG_TYPE.DOCUMENT),
      });
      return r == null
        ? e
        : babelHelpers.extends({}, e, {
            file: r.file,
            filename: r.file !== e.file ? r.file.name : e.filename,
            mimetype: r.mimetype,
            type: r.type,
          });
    }
    function c(e, t, n) {
      var o = Promise.all([t, n]).then(function (e) {
        var t = e[0],
          n = e[1];
        return n.file === t.file ? n : t;
      });
      (o.catch(r("WAWebNoop")), e.preserveProvenanceSourceAttachment(o));
    }
    function d(e) {
      return (
        !e.mediaEditorData.hasEdits() ||
        o(
          "WAWebMediaGatingUtils",
        ).isMediaEditorKeepEditsOnQualitySwitchEnabled()
      );
    }
    function m(e) {
      return (
        (e.isSwitchingQuality === !0 || e.isEditedExportStale === !0) &&
        r("justknobx")._("4491")
      );
    }
    function p(e) {
      if (e.mimetype != null && e.mimetype !== "") return e.mimetype;
      var t = e.file;
      return t instanceof File ? t.type : null;
    }
    function _(e) {
      var t = e.file;
      if (!(t instanceof Blob || t instanceof File))
        throw r("err")("expected file to be a Blob or File");
      return o("WAWebFileUtils").typeFromMimetype(t.type);
    }
    function f(e) {
      var t = e.exception;
      return t instanceof r("WAWebMediaFileTooLargeError")
        ? t.mediaType
        : e.type;
    }
    function g(e) {
      var t = [];
      for (var n of e) {
        var o = n.exception;
        o instanceof r("WAWebMediaFileTooLargeError") && t.push(o.mediaType);
      }
      return t;
    }
    l.default = e;
  },
  226,
);
