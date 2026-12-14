__d(
  "WAWebBizNativeAdsEntryTask",
  ["WAWebBizNativeAdsBoostTarget", "WAWebBizNativeAdsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      return o("WAWebBizNativeAdsGatingUtils").nativeAdsManagementFirstEnabled()
        ? {
            arm: "management_first_nux",
            entryFlowID: t,
            entryPoint: e,
            initialTask: u(
              e,
              o("WAWebBizNativeAdsBoostTarget").getBoostedProductId(n),
            ),
          }
        : null;
    }
    function s(e, t) {
      return {
        management_first_enabled: o(
          "WAWebBizNativeAdsGatingUtils",
        ).nativeAdsManagementFirstEnabled(),
        requested_task: u(
          e,
          o("WAWebBizNativeAdsBoostTarget").getBoostedProductId(t),
        ).kind,
      };
    }
    function u(e, t) {
      e: return e === "whatsapp_smb_web_ad_creation_home_banner" ||
        e === "whatsapp_smb_web_business_tools_top_card" ||
        e === "whatsapp_smb_web_status" ||
        e === "whatsapp_smb_web_recreate_ad_manage_ads_ad_row_menu"
        ? { kind: "create" }
        : e === "whatsapp_smb_web_catalog" ||
            e === "whatsapp_smb_web_catalog_product"
          ? t == null || t === ""
            ? { kind: "create" }
            : { catalogProductId: t, kind: "create" }
          : { kind: "manage" };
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
