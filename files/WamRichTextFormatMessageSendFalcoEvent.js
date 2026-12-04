__d(
  "WamRichTextFormatMessageSendFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9119"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamRichTextFormatMessageSendFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamRichTextFormatMessageSendFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamRichTextFormatMessageSendFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamRichTextFormatMessageSendFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_rich_text_format_message_send",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
