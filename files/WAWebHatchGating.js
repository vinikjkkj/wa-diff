__d(
  "WAWebHatchGating",
  ["WAWebABProps", "WAWebHatchConnectInfoDecoder"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.primaryAiHatchIntegrationEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue("ai_hatch_integration_enabled")
      );
    }
    function s(e) {
      var t = e.primaryBookingCardsEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_booking_cards_enabled",
        )
      );
    }
    function u() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_commands_enabled",
      );
    }
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_video_upload_enabled",
      );
    }
    function d() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_document_upload_size_limit_mb",
      );
      return e * 1024 * 1024;
    }
    var m = 1;
    function p() {
      return Math.max(
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_media_upload_count_limit",
        ),
        m,
      );
    }
    function _() {
      var e = o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_connectors_supported_types",
        ),
        t = e
          .toLowerCase()
          .split(",")
          .map(function (e) {
            return e.trim();
          })
          .filter(function (e) {
            return o(
              "WAWebHatchConnectInfoDecoder",
            ).RUNNABLE_CONNECT_ACTION_TYPES.has(e);
          });
      return Array.from(new Set(t));
    }
    function f() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_integration_bot_profile",
      );
      if (e !== "")
        try {
          var t = JSON.parse(e);
          if (typeof t.name == "string") return t.name;
        } catch (e) {
          return "";
        }
      return "";
    }
    function g() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_integration_bot_profile",
      );
      if (e !== "")
        try {
          var t = JSON.parse(e);
          if (typeof t.profile_thumb == "string") return t.profile_thumb;
        } catch (e) {
          return "";
        }
      return "";
    }
    ((l.isHatchIntegrationEnabledForPrimaryFeature = e),
      (l.isHatchBookingCardsEnabledForPrimaryFeature = s),
      (l.isHatchCommandsEnabled = u),
      (l.isHatchVideoUploadEnabled = c),
      (l.getHatchDocumentUploadSizeLimitBytes = d),
      (l.getHatchMediaUploadCountLimit = p),
      (l.getHatchSupportedConnectActions = _),
      (l.getHatchBotName = f),
      (l.getHatchBotProfileThumb = g));
  },
  98,
);
