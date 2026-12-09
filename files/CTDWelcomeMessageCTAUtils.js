__d(
  "CTDWelcomeMessageCTAUtils",
  ["CTDWelcomeMessageCTAFields", "CTWAAGMCTAOwnershipUtils", "setByPath"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = ["text_format", "message"],
        i = [].concat(a, ["automated_greeting_message_cta"]);
      (r("setByPath")(
        e,
        [].concat(a, [
          o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_OPTED_OUT_FIELD,
        ]),
        t === "none" || (t === "url" && (n == null || n.trim() === "")),
      ),
        r("setByPath")(
          e,
          [].concat(i, [
            o("CTWAAGMCTAOwnershipUtils").AGM_CTA_DEFAULT_SOURCE_FIELD,
          ]),
          null,
        ),
        r("setByPath")(
          e,
          [].concat(i, [
            o("CTWAAGMCTAOwnershipUtils").AGM_CTA_DEFAULT_URL_FIELD,
          ]),
          null,
        ),
        r("setByPath")(
          e,
          [].concat(i, [
            o("CTDWelcomeMessageCTAFields").CTD_WM_CTA_DEFAULT_PAGE_FIELD,
          ]),
          null,
        ),
        r("setByPath")(e, ["user_edit"], !0));
    }
    ((l.CTD_WM_CTA_DEFAULT_PAGE_FIELD = o(
      "CTDWelcomeMessageCTAFields",
    ).CTD_WM_CTA_DEFAULT_PAGE_FIELD),
      (l.CTD_WM_CTA_OPTED_OUT_FIELD = o(
        "CTDWelcomeMessageCTAFields",
      ).CTD_WM_CTA_OPTED_OUT_FIELD),
      (l.recordCTDWebsiteCTAManualChange = e));
  },
  98,
);
