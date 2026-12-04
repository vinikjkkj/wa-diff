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
    function u(e) {
      var t = e.primaryFlightCardEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_flight_card_enabled",
        )
      );
    }
    function c(e, t) {
      return e === "flight"
        ? u({
            primaryFlightCardEnabled: t("ai_hatch_hitl_flight_card_enabled"),
          })
        : (function () {
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })();
    }
    function d() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_commands_enabled",
      );
    }
    function m() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_video_upload_enabled",
      );
    }
    function p() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_document_upload_size_limit_mb",
      );
      return e * 1024 * 1024;
    }
    var _ = 1;
    function f() {
      return Math.max(
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_media_upload_count_limit",
        ),
        _,
      );
    }
    function g() {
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
    function h() {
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
    function y() {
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
      (l.isHatchFlightCardEnabledForPrimaryFeature = u),
      (l.isHatchCardEnabledForPrimaryFeature = c),
      (l.isHatchCommandsEnabled = d),
      (l.isHatchVideoUploadEnabled = m),
      (l.getHatchDocumentUploadSizeLimitBytes = p),
      (l.getHatchMediaUploadCountLimit = f),
      (l.getHatchSupportedConnectActions = g),
      (l.getHatchBotName = h),
      (l.getHatchBotProfileThumb = y));
  },
  98,
);
