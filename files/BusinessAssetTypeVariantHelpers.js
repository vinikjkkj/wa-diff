__d(
  "BusinessAssetTypeVariantHelpers",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case "PAGE":
          return ["PROFILE_PLUS_DELEGATE_PAGE", "LEGACY_PAGE"];
        case "WHATSAPP_BUSINESS_ACCOUNT":
          return [
            "WHATS_APP_ENTERPRISE",
            "WHATS_APP_SMB",
            "WHATS_APP_IN_INBOX",
            "WHATS_APP_BUSINESS_PRESENCE",
            "WHATS_APP_MESSAGING_ACCOUNT",
            "WHATS_APP_UNSPLIT_ACCOUNT",
          ];
        case "WHATSAPP_BUSINESS_PRESENCE":
          return ["WHATS_APP_BUSINESS_PRESENCE"];
        case "SELLER_PROFILE":
          return ["COMMERCE_ACCOUNT_ONSITE", "COMMERCE_ACCOUNT_OFFSITE"];
        default:
          return [];
      }
    }
    function s(t) {
      var n = e(t);
      return n.length === 0
        ? [{ assetType: t, assetTypeVariant: null }]
        : n.map(function (e) {
            return { assetType: t, assetTypeVariant: e };
          });
    }
    var u = new Set([
      "WHATS_APP_BUSINESS_PRESENCE",
      "WHATS_APP_MESSAGING_ACCOUNT",
      "WHATS_APP_UNSPLIT_ACCOUNT",
    ]);
    function c(e, t) {
      return (
        t === void 0 && (t = !1),
        e
          .flatMap(s)
          .filter(function (e) {
            return e.assetType === "PAGE"
              ? e.assetTypeVariant === "PROFILE_PLUS_DELEGATE_PAGE"
              : !0;
          })
          .filter(function (e) {
            if (e.assetType !== "WHATSAPP_BUSINESS_ACCOUNT") return !0;
            var n = e.assetTypeVariant;
            return t
              ? n === "WHATS_APP_MESSAGING_ACCOUNT" ||
                  n === "WHATS_APP_UNSPLIT_ACCOUNT"
              : n === "WHATS_APP_IN_INBOX";
          })
      );
    }
    function d(e, t) {
      return e === "WHATSAPP_BUSINESS_PRESENCE"
        ? null
        : e !== "WHATSAPP_BUSINESS_ACCOUNT" || (t != null && u.has(t))
          ? t
          : null;
    }
    ((l.getAssetTypeVariantsForAssetType = e),
      (l.getAssetTypeWithVariantsPermutations = s),
      (l.getBizKitSettingsAssetTypeWithVariantsPermutations = c),
      (l.getBulkAssignAssetVariantToFilter = d));
  },
  98,
);
