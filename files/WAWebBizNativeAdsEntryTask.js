__d(
  "WAWebBizNativeAdsEntryTask",
  ["WAWebBizNativeAdsBoostTarget", "WAWebBizNativeAdsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = u(e, o("WAWebBizNativeAdsBoostTarget").getBoostedProductId(n));
      return r == null ||
        !o("WAWebBizNativeAdsGatingUtils").nativeAdsManagementFirstEnabled()
        ? null
        : {
            arm: "management_first_nux",
            entryFlowID: t,
            entryPoint: e,
            initialTask: r,
          };
    }
    function s(e, t) {
      var n = u(e, o("WAWebBizNativeAdsBoostTarget").getBoostedProductId(t));
      return n == null
        ? {}
        : {
            management_first_enabled: o(
              "WAWebBizNativeAdsGatingUtils",
            ).nativeAdsManagementFirstEnabled(),
            requested_task: n.kind,
          };
    }
    function u(e, t) {
      e: return e === "whatsapp_smb_web_ad_creation_home_screen_icon" ||
        e === "whatsapp_smb_web_ad_creation_home_menu_item" ||
        e === "whatsapp_smb_web_business_tools_list_item"
        ? { kind: "manage" }
        : e === "whatsapp_smb_web_ad_creation_home_banner" ||
            e === "whatsapp_smb_web_business_tools_top_card"
          ? { kind: "create" }
          : e === "whatsapp_smb_web_catalog" ||
              e === "whatsapp_smb_web_catalog_product"
            ? t == null || t === ""
              ? null
              : { catalogProductId: t, kind: "create" }
            : null;
    }
    function c(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "manage"
        )
          return null;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "create"
        )
          return {};
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "resume" &&
          "draftId" in t
        ) {
          var n = t.draftId;
          return { draftId: n };
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "recreate" &&
          "boostId" in t
        ) {
          var r = t.boostId;
          return { boostId: r };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    ((l.getManagementFirstSessionRequest = e),
      (l.getManagementFirstReadoutFields = s),
      (l.getNativeAdsEntryTask = u),
      (l.getNativeAdsTaskPreparationOptions = c));
  },
  98,
);
