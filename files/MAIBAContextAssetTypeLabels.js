__d(
  "MAIBAContextAssetTypeLabels",
  ["AdsQuickCreateMAIBAContextChipsStrings"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        DATASET: (e = o("AdsQuickCreateMAIBAContextChipsStrings"))
          .getContextAssetTypeLabelDataset,
        CONVERSION_EVENT: e.getContextAssetTypeLabelConversionEvent,
        CUSTOM_AUDIENCE: e.getContextAssetTypeLabelCustomAudience,
        LOOKALIKE_AUDIENCE: e.getContextAssetTypeLabelLookalikeAudience,
        CATALOG: e.getContextAssetTypeLabelCatalog,
        PRODUCT_SET: e.getContextAssetTypeLabelProductSet,
        INSTANT_FORM: e.getContextAssetTypeLabelInstantForm,
        CAMPAIGN: e.getContextAssetTypeLabelCampaign,
        FACEBOOK_PAGE: e.getContextAssetTypeLabelFacebookPage,
        INSTAGRAM_ACCOUNT: e.getContextAssetTypeLabelInstagramAccount,
        WHATSAPP_ACCOUNT: e.getContextAssetTypeLabelWhatsappAccount,
        WHATSAPP_PHONE_NUMBER: e.getContextAssetTypeLabelWhatsappPhoneNumber,
        WEBSITE: e.getContextAssetTypeLabelWebsite,
      };
    function u(e, t) {
      return e === "WEBSITE" ? null : t;
    }
    ((l.MAIBA_CONTEXT_ASSET_TYPE_LABELS = s),
      (l.getMAIBAContextChipReferenceID = u));
  },
  98,
);
