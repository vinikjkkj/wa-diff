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
        var i = b(n);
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
          ? v(t)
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
      return o("WAWebABProps").getABPropConfigValue(
        "web_sticky_hd_photo_setting_enabled",
      );
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_media_editor_quality_for_all_photos_enabled",
      );
    }
    function _() {
      return (
        r("justknobx")._("8741") &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_media_editor_keep_edits_on_quality_switch_enabled",
        )
      );
    }
    function f(e) {
      var t = e.hdMediaEnabled,
        n = e.hdMediaQualityChosen;
      return n
        ? t
        : o("WAWebABProps").getABPropConfigValue(
            "media_default_hd_upload_quality_enabled",
          );
    }
    function g(e) {
      return e * 1024 * 1024;
    }
    function h(e, t, n) {
      return t ===
        o("WAWebWamEnumMediaPickerOriginType").MEDIA_PICKER_ORIGIN_TYPE
          .STATUS_TAB_CAMERA_PHOTO_LIBRARY
        ? g(
            o("WAWebABProps").getABPropConfigValue(
              "default_status_media_limit_mb",
            ),
          )
        : e === "audio"
          ? g(o("WAWebABProps").getABPropConfigValue("default_audio_limit_mb"))
          : e === "document" || e === "sticker-pack"
            ? n === !0
              ? o("WAWebServerPropConstants").VCARD_MAX_SIZE_KB * 1024
              : o("WAWebServerPropConstants").MAX_FILE_SIZE_BYTES
            : e === "video"
              ? g(
                  o("WAWebABProps").getABPropConfigValue(
                    "default_video_limit_mb",
                  ),
                )
              : e === "image" || e === "sticker"
                ? g(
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
    function y(e) {
      var t,
        n = o("WAWebStateUtils").unproxy(e);
      return C({
        chatId: e.id,
        isBotChannel: (t = o("WAWebChatGetters")).getIsBotChannel(n),
        isBroadcast: t.getIsBroadcast(n),
        isMetaAiBot: t.getIsMetaAiBot(n),
        isNewsletter: t.getIsNewsletter(n),
      });
    }
    function C(e) {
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
      if (a) return S();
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
    function b(e) {
      return e === "document"
        ? o("WAWebBotGating").getMetaAiFileUploadCountLimit()
        : e === "image"
          ? o("WAWebBotGating").getMetaAiImageSendLimit()
          : e === "video"
            ? 1
            : null;
    }
    function v(e) {
      var t = b(e);
      return t != null && t > 1;
    }
    function S() {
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
    function R() {
      return typeof self.BigInt == "function";
    }
    function L(e) {
      var t = e.type.startsWith("video/");
      return t && R();
    }
    function E(e) {
      var t = o("WAWebMmsMediaTypes").msgToMediaType({
        type: e.type,
        isGif: e.isGif,
        interactiveHeader: e.interactiveHeader,
        isNewsletter: r("WAWebWid").isNewsletter(e.to),
      });
      return k(t);
    }
    function k(e) {
      switch (e) {
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_IMAGE:
        case o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_VIDEO:
          return !0;
        default:
          return !1;
      }
    }
    function I() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_show_hd_photo");
    }
    function T() {
      return (
        !o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_kill_switch",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_consumption_enabled",
        )
      );
    }
    function D() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_send_hd_photo");
    }
    function x() {
      return r("justknobx")._("7000");
    }
    function $() {
      return r("justknobx")._("7422");
    }
    function P() {
      return o("WAWebABProps").getABPropConfigValue("wa_web_show_hd_video");
    }
    function N() {
      return (
        o("WAWebMediaHevcSupport").browserSupportsHEVC() &&
        o("WAWebABProps").getABPropConfigValue("wa_web_show_hevc_video")
      );
    }
    function M() {
      return (
        o("WAWebMediaAv1Support").browserSupportsAV1() &&
        o("WAWebABProps").getABPropConfigValue("wa_web_show_av1_video")
      );
    }
    function w() {
      return (
        !o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_kill_switch",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "aura_original_quality_media_consumption_enabled",
        )
      );
    }
    function A() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "media_quality_auto_download_settings_enabled",
        ) && P()
      );
    }
    function F() {
      var e = o("WAWebUserPrefsGeneral").resolveAutoDownloadMediaQuality();
      return e ===
        o("WAWebMediaAutoDownloadQuality.flow").MediaAutoDownloadQuality.AUTO &&
        !A()
        ? o("WAWebMediaAutoDownloadQuality.flow").MediaAutoDownloadQuality
            .STANDARD
        : e;
    }
    function O() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_hq_image_thumbnail_in_chat_scans",
      );
    }
    ((l.getMaxNumberSelectableMedia = e),
      (l.hasBotMediaSelectionLimit = s),
      (l.supportsMultipleUploads = u),
      (l.isAlbumV2SenderEnabled = c),
      (l.isAlbumStarAsOneMsgEnabled = d),
      (l.isStickyHQPhotoSettingEnabled = m),
      (l.isMediaEditorQualityForAllPhotosEnabled = p),
      (l.isMediaEditorKeepEditsOnQualitySwitchEnabled = _),
      (l.isMediaUploadHdEnabled = f),
      (l.getUploadLimit = h),
      (l.getSupportedMediaTypesForChat = y),
      (l.getSupportedMediaTypesForChatFor = C),
      (l.getMetaAiMaxNumberSelectableMedia = b),
      (l.metaAiSupportsMultipleUploads = v),
      (l.getSupportedMediaTypesForMetaAiChat = S),
      (l.shouldUseWasmMediaWorkerForFile = L),
      (l.isThumbnailGenerationForMsgOnServerEnabled = E),
      (l.isThumbnailGenerationOnServerEnabledForMediaType = k),
      (l.isHdImageDualUploadConsumptionEnabled = I),
      (l.isOriginalImageDualUploadConsumptionEnabled = T),
      (l.isHdImageDualUploadSendEnabled = D),
      (l.isHdMarkSweepEnabled = x),
      (l.isSaveRemoteHdVideoLegEnabled = $),
      (l.isHdVideoDualUploadConsumptionEnabled = P),
      (l.isHevcVideoDualUploadConsumptionEnabled = N),
      (l.isAv1VideoDualUploadConsumptionEnabled = M),
      (l.isOriginalVideoDualUploadConsumptionEnabled = w),
      (l.isMediaAutoDownloadQualityAutoEnabled = A),
      (l.resolveEffectiveAutoDownloadMediaQuality = F),
      (l.getHQImageThumbnailInChatScans = O));
  },
  98,
);
