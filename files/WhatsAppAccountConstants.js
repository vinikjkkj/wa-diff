__d(
  "WhatsAppAccountConstants",
  [
    "BizMsgPlatformUriBuilders",
    "CurrencyConstants",
    "Timezone",
    "XBusinessDirectSupportHomeControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      CONFIG_FETCHER_KEY: "ads_creation",
      DEFAULT_TIMEZONE_ID: o("Timezone").PST8PDT,
      DEFAULT_CURRENCY:
        r("CurrencyConstants").ISO_CURRENCY_UNITED_STATES_DOLLAR,
      EDIT_DIALOG_WIDTH: 600,
      REQUEST_CANCEL_DIALOG_WIDTH: 400,
      HELP_CENTER_CREATE_WABA_INTEGRITY_ENABLE:
        "/business/help/311431749591255",
      HELP_CENTER_LINE_OF_CREDIT: "/business/help/1684730811624773",
      HELP_CENTER_SETUP_MESSAGE: "/business/help/2055875911147364",
      HELP_CENTER_SETUP_MEDIA_MESSAGE: "/business/help/2055875911147364",
      HELP_CENTER_SETUP_PHONE: "/business/help/456220311516626",
      HELP_CENTER_SETUP_PHONE_INTEGRITY_ENABLE:
        "/business/help/345661936347544",
      HELP_CENTER_EDIT_VNAME: "/business/help/488382731731387",
      DEV_DOC_SHARE_LINE_OF_CREDIT_URI: new (o(
        "BizMsgPlatformUriBuilders",
      ).BizMsgPlatformDeveloperDocumentationUriBuilder)(
        "whatsapp/embedded-signup/manage-accounts/share-and-revoke-credit-lines",
      ).build(),
      BSP_SUPPORT_URI: function (t) {
        return r("XBusinessDirectSupportHomeControllerRouteBuilder")
          .buildUri({ business_id: t, call_site: "source_bm" })
          .setSubDomain("business");
      },
    };
    l.CONSTANTS = e;
  },
  98,
);
