__d(
  "WAWebBizBroadcastProCreationStrings",
  ["fbt", "WAWebBizBroadcastProValidationUtils", "intlNumUtils"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return s._(/*BTDS*/ "", [
        s._param(
          "maximum character count",
          r("intlNumUtils").formatNumberWithThousandDelimiters(
            o("WAWebBizBroadcastProValidationUtils")
              .MAX_MESSAGE_BODY_CODEPOINTS,
          ),
          [
            0,
            o("WAWebBizBroadcastProValidationUtils")
              .MAX_MESSAGE_BODY_CODEPOINTS,
          ],
        ),
      ]);
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    ((l.getMessageBodyTooLongError = e),
      (l.getUnsupportedAttachmentDisabledReason = u),
      (l.getInvalidMaxBidDisabledReason = c));
  },
  226,
);
