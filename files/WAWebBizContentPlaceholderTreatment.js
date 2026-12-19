__d(
  "WAWebBizContentPlaceholderTreatment",
  [
    "WAWebBizContentPlaceholderMsgData.flow",
    "WAWebBusinessHSMTypes",
    "WAWebEnvironment",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (
        e ===
          o("WAWebBizContentPlaceholderMsgData.flow").BizContentPlaceholderType
            .MASK_LINKED_DEVICES &&
        r("WAWebEnvironment").isWeb &&
        (t == null ? void 0 : t.toUpperCase()) ===
          o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.UTILITY &&
        r("gkx")("30983")
      );
    }
    l.shouldShowUtilityPlaceholder = e;
  },
  98,
);
