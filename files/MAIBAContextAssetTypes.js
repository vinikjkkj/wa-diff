__d(
  "MAIBAContextAssetTypes",
  [
    "AdsQuickCreateMAIBAContextChipsStrings",
    "MAIBAContextAssetTypeLabels",
    "meta-brand-code-outline-16",
    "meta-brand-facebook-filled-16",
    "meta-brand-folder-outline-16",
    "meta-brand-globe-outline-16",
    "meta-brand-instagram-filled-16",
    "meta-brand-lines-rectangle-outline-16",
    "meta-brand-shopping-bag-outline-16",
    "meta-brand-two-people-outline-16",
    "meta-brand-whatsapp-filled-16",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["business", "datasets", "audiences", "catalogs", "forms"],
      u = ["business", "datasets", "audiences", "catalogs_and_forms"];
    function c(e) {
      return e === "business"
        ? "business"
        : e === "datasets"
          ? "datasets"
          : e === "audiences"
            ? "audiences"
            : e === "catalogs" || e === "forms"
              ? "catalogs_and_forms"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    var d = 10,
      m = 6e3,
      p = 1e4,
      _ = 300 * 1e3,
      f = 5,
      g = 6e3,
      h = 1e4,
      y = 6e3,
      C = 1e4,
      b = 20,
      v = 3,
      S = {
        DATASET: {
          label: (e = o("MAIBAContextAssetTypeLabels"))
            .MAIBA_CONTEXT_ASSET_TYPE_LABELS.DATASET,
          icon: o("meta-brand-code-outline-16").metaBrandCodeOutline16,
          tab: "datasets",
        },
        CONVERSION_EVENT: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.CONVERSION_EVENT,
          icon: o("meta-brand-code-outline-16").metaBrandCodeOutline16,
          tab: "datasets",
        },
        CUSTOM_AUDIENCE: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.CUSTOM_AUDIENCE,
          icon: o("meta-brand-two-people-outline-16")
            .metaBrandTwoPeopleFriendsOutline16,
          tab: "audiences",
        },
        LOOKALIKE_AUDIENCE: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.LOOKALIKE_AUDIENCE,
          icon: o("meta-brand-two-people-outline-16")
            .metaBrandTwoPeopleFriendsOutline16,
          tab: "audiences",
        },
        CATALOG: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.CATALOG,
          icon: o("meta-brand-shopping-bag-outline-16")
            .metaBrandShoppingBagOutline16,
          tab: "catalogs",
        },
        PRODUCT_SET: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.PRODUCT_SET,
          icon: o("meta-brand-shopping-bag-outline-16")
            .metaBrandShoppingBagOutline16,
          tab: "catalogs",
        },
        INSTANT_FORM: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.INSTANT_FORM,
          icon: o("meta-brand-lines-rectangle-outline-16")
            .metaBrandLinesRectangleDocumentOutline16,
          tab: "forms",
        },
        CAMPAIGN: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.CAMPAIGN,
          icon: o("meta-brand-folder-outline-16")
            .metaBrandFolderCampaignTableOutline16,
          tab: null,
        },
        FACEBOOK_PAGE: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.FACEBOOK_PAGE,
          icon: o("meta-brand-facebook-filled-16").metaBrandFacebookFilled16,
          tab: "business",
        },
        INSTAGRAM_ACCOUNT: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.INSTAGRAM_ACCOUNT,
          icon: o("meta-brand-instagram-filled-16").metaBrandInstagramFilled16,
          tab: "business",
        },
        WHATSAPP_ACCOUNT: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.WHATSAPP_ACCOUNT,
          icon: o("meta-brand-whatsapp-filled-16").metaBrandWhatsappFilled16,
          tab: "business",
        },
        WHATSAPP_PHONE_NUMBER: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.WHATSAPP_PHONE_NUMBER,
          icon: o("meta-brand-whatsapp-filled-16").metaBrandWhatsappFilled16,
          tab: "business",
        },
        WEBSITE: {
          label: e.MAIBA_CONTEXT_ASSET_TYPE_LABELS.WEBSITE,
          icon: o("meta-brand-globe-outline-16")
            .metaBrandGlobeInternetOutline16,
          tab: "business",
        },
      },
      R = {
        DATASET: !0,
        CONVERSION_EVENT: !0,
        CUSTOM_AUDIENCE: !0,
        LOOKALIKE_AUDIENCE: !0,
        CATALOG: !0,
        PRODUCT_SET: !0,
        INSTANT_FORM: !0,
        CAMPAIGN: !0,
        FACEBOOK_PAGE: !0,
        INSTAGRAM_ACCOUNT: !0,
        WHATSAPP_ACCOUNT: !0,
        WHATSAPP_PHONE_NUMBER: !0,
        WEBSITE: !0,
      },
      L = R,
      E = {
        DATASET: [
          "dataset",
          "datasets",
          "pixel",
          "pixels",
          "data set",
          "data source",
        ],
        CONVERSION_EVENT: [
          "conversion event",
          "conversion events",
          "conversion",
          "conversions",
          "event",
          "events",
        ],
        CUSTOM_AUDIENCE: [
          "audience",
          "audiences",
          "custom audience",
          "custom audiences",
          "custom",
          "retargeting",
          "remarketing",
        ],
        LOOKALIKE_AUDIENCE: [
          "audience",
          "audiences",
          "lookalike",
          "lookalikes",
          "lookalike audience",
          "lookalike audiences",
          "lal",
        ],
        CATALOG: ["catalog", "catalogs", "catalogue", "catalogues", "products"],
        PRODUCT_SET: [
          "product set",
          "product sets",
          "products",
          "product",
          "catalog",
          "catalogs",
        ],
        INSTANT_FORM: [
          "form",
          "forms",
          "lead form",
          "lead forms",
          "instant form",
          "instant forms",
          "lead gen",
          "leadgen",
        ],
        CAMPAIGN: [],
        FACEBOOK_PAGE: [
          "page",
          "pages",
          "facebook",
          "facebook page",
          "fb",
          "fb page",
        ],
        INSTAGRAM_ACCOUNT: [
          "instagram",
          "instagram profile",
          "instagram profiles",
          "instagram account",
          "instagram accounts",
          "ig",
          "ig profile",
          "insta",
        ],
        WHATSAPP_ACCOUNT: [
          "whatsapp",
          "whatsapp account",
          "whatsapp accounts",
          "whats app",
          "wa",
        ],
        WHATSAPP_PHONE_NUMBER: [
          "whatsapp",
          "whatsapp number",
          "whatsapp numbers",
          "whatsapp phone number",
          "whatsapp phone numbers",
          "whats app",
          "wa",
          "phone",
          "phone number",
          "phone numbers",
          "number",
          "numbers",
        ],
        WEBSITE: [
          "website",
          "websites",
          "site",
          "url",
          "domain",
          "link",
          "web",
        ],
      },
      k = 4;
    function I(e) {
      var t = e.ownerBusinessName;
      return t == null || t === ""
        ? null
        : e.type === "DATASET" ||
            e.type === "FACEBOOK_PAGE" ||
            e.type === "INSTAGRAM_ACCOUNT" ||
            e.type === "CATALOG"
          ? t
          : null;
    }
    function T(e) {
      var t = e.detail,
        n = S[e.type].label(),
        r = I(e);
      return r != null
        ? e.type === "DATASET"
          ? o(
              "AdsQuickCreateMAIBAContextChipsStrings",
            ).getContextAssetDatasetSecondaryLine(e.id.slice(-k), r)
          : o(
              "AdsQuickCreateMAIBAContextChipsStrings",
            ).getContextAssetSecondaryLine(String(n), r)
        : t == null || e.type === "INSTAGRAM_ACCOUNT"
          ? n
          : o(
              "AdsQuickCreateMAIBAContextChipsStrings",
            ).getContextAssetSecondaryLine(String(n), t);
    }
    function D(e) {
      return e.type !== "DATASET" || I(e) == null
        ? null
        : o(
            "AdsQuickCreateMAIBAContextChipsStrings",
          ).getContextAssetDatasetIdTooltip(e.id);
    }
    function x(e) {
      var t = S[e.type].label();
      return o(
        "AdsQuickCreateMAIBAContextChipsStrings",
      ).getContextAssetAccessibleName(String(t), e.name);
    }
    function $(e) {
      var t = S,
        n = Object.hasOwn(t, e) ? t[e].tab : null;
      return n == null ? null : c(n);
    }
    function P(e) {
      var t = S;
      return Object.hasOwn(t, e) ? t[e].icon : null;
    }
    ((l.MAIBA_CONTEXT_TAB_ORDER = s),
      (l.MAIBA_CONTEXT_PICKER_TAB_ORDER = u),
      (l.getMAIBAContextPickerTabForRow = c),
      (l.MAIBA_CONTEXT_FIRST_PAGE_SIZE = d),
      (l.MAIBA_CONTEXT_FORMS_TIMEOUT_MS = m),
      (l.MAIBA_CONTEXT_FORMS_RETRY_MS = p),
      (l.MAIBA_CONTEXT_FORMS_STALE_MS = _),
      (l.MAIBA_CONTEXT_FORM_PAGES_MAX = f),
      (l.MAIBA_CONTEXT_WHATSAPP_NUMBERS_TIMEOUT_MS = g),
      (l.MAIBA_CONTEXT_WHATSAPP_NUMBERS_RETRY_MS = h),
      (l.MAIBA_CONTEXT_WEBSITES_TIMEOUT_MS = y),
      (l.MAIBA_CONTEXT_WEBSITES_RETRY_MS = C),
      (l.MAIBA_CONTEXT_WEBSITES_MAX = b),
      (l.MAIBA_CONTEXT_WEBSITES_FIRST_PAGE_MAX = v),
      (l.MAIBA_CONTEXT_ASSET_TYPE_META = S),
      (l.MAIBA_CONTEXT_CHIP_SENDABLE = L),
      (l.MAIBA_CONTEXT_TYPE_SYNONYMS = E),
      (l.getMAIBAContextAssetSecondaryLine = T),
      (l.getMAIBAContextAssetRowTooltip = D),
      (l.getMAIBAContextAssetAccessibleName = x),
      (l.getMAIBAContextPickerTabForAssetType = $),
      (l.getMAIBAContextAssetTypeIcon = P));
  },
  98,
);
