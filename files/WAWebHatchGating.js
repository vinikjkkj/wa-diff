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
    function c(e) {
      var t = e.primaryOrderCardsEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_order_cards_enabled",
        )
      );
    }
    function d(e) {
      var t = e.primaryPurchasePreapprovalCardEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_purchase_preapproval_card_enabled",
        )
      );
    }
    function m(e) {
      var t = e.primaryReservationCardEnabled;
      return (
        t &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_hitl_reservation_card_enabled",
        )
      );
    }
    function p(e, t) {
      return e === "delivery"
        ? c({
            primaryOrderCardsEnabled: t("ai_hatch_hitl_order_cards_enabled"),
          })
        : e === "flight"
          ? u({
              primaryFlightCardEnabled: t("ai_hatch_hitl_flight_card_enabled"),
            })
          : e === "order"
            ? c({
                primaryOrderCardsEnabled: t(
                  "ai_hatch_hitl_order_cards_enabled",
                ),
              })
            : e === "purchase_preapproval"
              ? d({
                  primaryPurchasePreapprovalCardEnabled: t(
                    "ai_hatch_hitl_purchase_preapproval_card_enabled",
                  ),
                })
              : e === "reservation"
                ? m({
                    primaryReservationCardEnabled: t(
                      "ai_hatch_hitl_reservation_card_enabled",
                    ),
                  })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function _() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_commands_enabled",
      );
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_video_upload_enabled",
      );
    }
    function g() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "ai_hatch_document_upload_size_limit_mb",
      );
      return e * 1024 * 1024;
    }
    var h = 1;
    function y() {
      return Math.max(
        o("WAWebABProps").getABPropConfigValue(
          "ai_hatch_media_upload_count_limit",
        ),
        h,
      );
    }
    function C() {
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
    function b() {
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
    function v() {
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
      (l.isHatchOrderCardsEnabledForPrimaryFeature = c),
      (l.isHatchPurchasePreapprovalCardEnabledForPrimaryFeature = d),
      (l.isHatchReservationCardEnabledForPrimaryFeature = m),
      (l.isHatchCardEnabledForPrimaryFeature = p),
      (l.isHatchCommandsEnabled = _),
      (l.isHatchVideoUploadEnabled = f),
      (l.getHatchDocumentUploadSizeLimitBytes = g),
      (l.getHatchMediaUploadCountLimit = y),
      (l.getHatchSupportedConnectActions = C),
      (l.getHatchBotName = b),
      (l.getHatchBotProfileThumb = v));
  },
  98,
);
