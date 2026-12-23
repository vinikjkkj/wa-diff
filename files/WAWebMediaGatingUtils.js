__d(
  "WAWebMediaGatingUtils",
  [
    "WAWebABProps",
    "WAWebBizAiAgentGating",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebHatchGating",
    "WAWebMediaAutoDownloadQuality.flow",
    "WAWebMediaAv1Support",
    "WAWebMediaHevcSupport",
    "WAWebMmsMediaTypes",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebServerPropConstants",
    "WAWebStateUtils",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumMediaPickerOriginType",
    "WAWebWid",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      if (t.isAiHub()) {
        var r = o("WAWebBizAiAgentGating").getBizAiHubMediaUploadCountLimit();
        if (r != null) return r;
      }
      if (o("WAWebBotUtils").isHatchBot(t))
        return o("WAWebHatchGating").getHatchMediaUploadCountLimit();
      var a = o("WAWebBotUtils").isBusinessAssistantBot(t);
      if (o("WAWebBotUtils").isMetaAiBot(t) || a) {
        var i = v(n);
        if (i != null) return i;
        if (a) return o("WAWebBotGating").getMetaAiImageSendLimit();
      }
      if (
        t.isNewsletter() &&
        !o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterMediaAlbumUploadEnabled() &&
        !o("WAWebNewsletterGatingUtils").isNewsletterAlbumsV2SenderEnabled()
      )
        return 1;
      var l = o("WAWebABProps").getABPropConfigValue(
        "media_picker_select_limit",
      );
      return e <= l
        ? l
        : o("WAWebABProps").getABPropConfigValue(
            "media_picker_select_limit_new",
          );
    }
    function s(e) {
      return (
        o("WAWebBotUtils").isMetaAiBot(e) ||
        o("WAWebBotUtils").isHatchBot(e) ||
        (e.isAiHub() &&
          o("WAWebBizAiAgentGating").getBizAiHubMediaUploadCountLimit() != null)
      );
    }
    function u(e, t) {
      if (e.isAiHub()) {
        var n = o("WAWebBizAiAgentGating").getBizAiHubMediaUploadCountLimit();
        return n == null || n > 1;
      }
      return o("WAWebBotUtils").isHatchBot(e)
        ? o("WAWebHatchGating").getHatchMediaUploadCountLimit() > 1
        : o("WAWebBotUtils").isMetaAiBot(e) ||
            o("WAWebBotUtils").isBusinessAssistantBot(e)
          ? S(t)
          : e.isNewsletter()
            ? t === "document"
              ? !0
              : o(
                  "WAWebNewsletterGatingUtils",
                ).isNewsletterMediaAlbumUploadEnabled() ||
                o(
                  "WAWebNewsletterGatingUtils",
                ).isNewsletterAlbumsV2SenderEnabled()
            : !0;
    }
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_album_v2_sender_enabled",
      );
    }
    function d() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_album_star_as_one_message_enabled",
      );
    }
    function m() {
      return r("gkx")("30856");
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_media_editor_quality_for_all_photos_enabled",
      );
    }
    function _() {
      return (
        r("justknobx")._("9234") &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_editor_quality_change_feedback_enabled",
        )
      );
    }
    function f() {
      return (
        r("justknobx")._("8741") &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_editor_keep_edits_on_quality_switch_enabled",
        )
      );
    }
    function g(e) {
      var t = e.hdMediaEnabled,
        n = e.hdMediaQualityChosen;
      return n
        ? t
        : o("WAWebABProps").getABPropConfigValue(
            "media_default_hd_upload_quality_enabled",
          );
    }
    function h(e) {
      return e * 1024 * 1024;
    }
    function y(e, t, n) {
      return t ===
        o("WAWebWamEnumMediaPickerOriginType").MEDIA_PICKER_ORIGIN_TYPE
          .STATUS_TAB_CAMERA_PHOTO_LIBRARY
        ? h(
            o("WAWebABProps").getABPropConfigValue(
              "default_status_media_limit_mb",
            ),
          )
        : e === "audio"
          ? h(o("WAWebABProps").getABPropConfigValue("default_audio_limit_mb"))
          : e === "document" || e === "sticker-pack"
            ? n === !0
              ? o("WAWebServerPropConstants").VCARD_MAX_SIZE_KB * 1024
              : o("WAWebServerPropConstants").MAX_FILE_SIZE_BYTES
            : e === "video"
              ? h(
                  o("WAWebABProps").getABPropConfigValue(
                    "default_video_limit_mb",
                  ),
                )
              : e === "image" || e === "sticker"
                ? h(
                    o("WAWebABProps").getABPropConfigValue(
                      "default_media_limit_mb",
                    ),
                  )
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function C(e) {
      var t,
        n = o("WAWebStateUtils").unproxy(e);
      return b({
        chatId: e.id,
        isBotChannel: (t = o("WAWebChatGetters")).getIsBotChannel(n),
        isBroadcast: t.getIsBroadcast(n),
        isMetaAiBot: t.getIsMetaAiBot(n),
        isNewsletter: t.getIsNewsletter(n),
      });
    }
    function b(e) {
      var t = e.chatId,
        n = e.isBotChannel,
        r = e.isBroadcast,
        a = e.isMetaAiBot,
        i = e.isNewsletter;
      if (i) {
        var l = new Set([
          o("WAWebMsgType").MSG_TYPE.IMAGE,
          o("WAWebMsgType").MSG_TYPE.VIDEO,
          o("WAWebMsgType").MSG_TYPE.STICKER,
        ]);
        return (
          o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterAudioFileSendingEnabled() &&
            l.add(o("WAWebMsgType").MSG_TYPE.AUDIO),
          l
        );
      }
      if (r)
        return new Set([
          o("WAWebMsgType").MSG_TYPE.IMAGE,
          o("WAWebMsgType").MSG_TYPE.VIDEO,
        ]);
      if (o("WAWebBotUtils").isBusinessAssistantBot(t)) {
        var s = new Set();
        return (
          o("WAWebBotGating").isBusinessAssistantImageInputEnabled() &&
            s.add(o("WAWebMsgType").MSG_TYPE.IMAGE),
          s
        );
      }
      if (a) return R();
      if (n) {
        var u = new Set([
          o("WAWebMsgType").MSG_TYPE.DOCUMENT,
          o("WAWebMsgType").MSG_TYPE.IMAGE,
        ]);
        return (
          (!o("WAWebBotUtils").isHatchBot(t) ||
            o("WAWebHatchGating").isHatchVideoUploadEnabled()) &&
            u.add(o("WAWebMsgType").MSG_TYPE.VIDEO),
          u.add(o("WAWebMsgType").MSG_TYPE.VCARD),
          u.add(o("WAWebMsgType").MSG_TYPE.MULTI_VCARD),
          u
        );
      }
      return o("WAWebMsgType").ALL_MSG_TYPES_SET;
    }
    function v(e) {
      return e === "document"
        ? o("WAWebBotGating").getMetaAiFileUploadCountLimit()
        : e === "image"
          ? o("WAWebBotGating").getMetaAiImageSendLimit()
          : e === "video"
            ? 1
            : null;
    }
    function S(e) {
      var t = v(e);
      return t != null && t > 1;
    }
    function R() {
      var e = new Set();
      return (
        o("WAWebBotGating").isMetaAiImageInputEnabled() &&
          e.add(o("WAWebMsgType").MSG_TYPE.IMAGE),
        o("WAWebBotGating").isMetaAiVideoInputEnabled() &&
          e.add(o("WAWebMsgType").MSG_TYPE.VIDEO),
        o("WAWebBotGating").isMetaAiDocUploadEnabled() &&
          e.add(o("WAWebMsgType").MSG_TYPE.DOCUMENT),
        e
      );
    }
    function L() {
      return typeof self.BigInt == "function";
    }
    function E(e) {
      var t = e.type.startsWith("video/");
      return t && L();
    }
    function k(e) {
      var t = o("WAWebMmsMediaTypes").msgToMediaType({
        type: e.type,
        isGif: e.isGif,
        interactiveHeader: e.interactiveHeader,
        isNewsletter: r("WAWebWid").isNewsletter(e.to),
      });
      return I(t);
    }
    function I(e) {
      switch (e) {
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_IMAGE:
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_VIDEO:
          return !0;
        default:
          return !1;
      }
    }
    function T() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_show_hd_photo");
    }
    function D() {
      return (
        !o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_kill_switch",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_consumption_enabled",
        )
      );
    }
    function x() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_send_hd_photo");
    }
    function $() {
      return r("justknobx")._("7000");
    }
    function P() {
      return r("justknobx")._("7422");
    }
    function N() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_show_hd_video");
    }
    function M() {
      return (
        o("WAWebMediaHevcSupport").browserSupportsHEVC() &&
        o("WAWebABProps").getABPropConfigValue("wa_web_show_hevc_video")
      );
    }
    function w() {
      return (
        o("WAWebMediaAv1Support").browserSupportsAV1() &&
        o("WAWebABProps").getABPropConfigValue("wa_web_show_av1_video")
      );
    }
    function A() {
      return (
        !o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_kill_switch",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_consumption_enabled",
        )
      );
    }
    function F() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "media_quality_auto_download_settings_enabled",
        ) && N()
      );
    }
    function O() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_hd_download_nux_enabled",
      );
    }
    function B() {
      var e = o("WAWebUserPrefsGeneral").resolveAutoDownloadMediaQuality();
      return e ===
        o("WAWebMediaAutoDownloadQuality.flow").MediaAutoDownloadQuality.AUTO &&
        !F()
        ? o("WAWebMediaAutoDownloadQuality.flow").MediaAutoDownloadQuality
            .STANDARD
        : e;
    }
    function W() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_hq_image_thumbnail_in_chat_scans",
      );
    }
    function q() {
      return o("WAWebABProps").getABPropConfigValue("disable_auto_download");
    }
    ((l.getMaxNumberSelectableMedia = e),
      (l.hasBotMediaSelectionLimit = s),
      (l.supportsMultipleUploads = u),
      (l.isAlbumV2SenderEnabled = c),
      (l.isAlbumStarAsOneMsgEnabled = d),
      (l.isPhotoQualityMenuWithoutSizeEstimatesEnabled = m),
      (l.isMediaEditorQualityForAllPhotosEnabled = p),
      (l.isMediaEditorQualityChangeFeedbackEnabled = _),
      (l.isMediaEditorKeepEditsOnQualitySwitchEnabled = f),
      (l.isMediaUploadHdEnabled = g),
      (l.getUploadLimit = y),
      (l.getSupportedMediaTypesForChat = C),
      (l.getSupportedMediaTypesForChatFor = b),
      (l.getMetaAiMaxNumberSelectableMedia = v),
      (l.metaAiSupportsMultipleUploads = S),
      (l.getSupportedMediaTypesForMetaAiChat = R),
      (l.shouldUseWasmMediaWorkerForFile = E),
      (l.isThumbnailGenerationForMsgOnServerEnabled = k),
      (l.isThumbnailGenerationOnServerEnabledForMediaType = I),
      (l.isHdImageDualUploadConsumptionEnabled = T),
      (l.isOriginalImageDualUploadConsumptionEnabled = D),
      (l.isHdImageDualUploadSendEnabled = x),
      (l.isHdMarkSweepEnabled = $),
      (l.isSaveRemoteHdVideoLegEnabled = P),
      (l.isHdVideoDualUploadConsumptionEnabled = N),
      (l.isHevcVideoDualUploadConsumptionEnabled = M),
      (l.isAv1VideoDualUploadConsumptionEnabled = w),
      (l.isOriginalVideoDualUploadConsumptionEnabled = A),
      (l.isMediaAutoDownloadQualityAutoEnabled = F),
      (l.isHdDownloadNuxEnabled = O),
      (l.resolveEffectiveAutoDownloadMediaQuality = B),
      (l.getHQImageThumbnailInChatScans = W),
      (l.isMediaAutoDownloadDisabled = q));
  },
  98,
);
