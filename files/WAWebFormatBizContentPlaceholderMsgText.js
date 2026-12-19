__d(
  "WAWebFormatBizContentPlaceholderMsgText",
  [
    "fbt",
    "WAWebBizContentPlaceholderMsgData.flow",
    "WAWebBizContentPlaceholderTreatment",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.msg,
        n = t.bizContentPlaceholderType;
      return n == null
        ? s._(/*BTDS*/ "")
        : o("WAWebBizContentPlaceholderTreatment").shouldShowUtilityPlaceholder(
              n,
              t.hsmTag,
            )
          ? s._(/*BTDS*/ "")
          : n ===
              o("WAWebBizContentPlaceholderMsgData.flow")
                .BizContentPlaceholderType.MASK_LINKED_DEVICES
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    l.default = e;
  },
  226,
);
