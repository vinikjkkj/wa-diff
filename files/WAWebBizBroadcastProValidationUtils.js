__d(
  "WAWebBizBroadcastProValidationUtils",
  ["fbt", "$InternalEnum", "WAUnicodeUtils", "WAWebMsgType"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 1024;
    function u(t) {
      return o("WAUnicodeUtils").numCodepoints(t) <= e;
    }
    var c = n("$InternalEnum").Mirrored(["VALID", "INVALID"]);
    function d(e) {
      return e == null
        ? !0
        : e.file != null &&
            (e.mediaType === o("WAWebMsgType").MSG_TYPE.IMAGE ||
              e.mediaType === o("WAWebMsgType").MSG_TYPE.VIDEO);
    }
    function m(e) {
      return e === ""
        ? { status: c.VALID }
        : e === "." || !/^\d*\.?\d*$/.test(e)
          ? { status: c.INVALID, errorMessage: s._(/*BTDS*/ "") }
          : { status: c.VALID };
    }
    function p(e, t) {
      return e != null && t != null && e > t;
    }
    ((l.MAX_MESSAGE_BODY_CODEPOINTS = e),
      (l.isMessageWithinBodyLimit = u),
      (l.ValidationStatus = c),
      (l.validateAttachmentData = d),
      (l.validateNumericInput = m),
      (l.isMaxBidOverCeiling = p));
  },
  226,
);
