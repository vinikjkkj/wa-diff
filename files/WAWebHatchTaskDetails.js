__d(
  "WAWebHatchTaskDetails",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.richExplanation) ||
        e.detailRows.length > 0 ||
        u(e) === "details"
      );
    }
    function s(e) {
      return o("WAWebHatchJsonReaders").isBlankText(e.cardTitle)
        ? e.permissionQuestion
        : e.cardTitle;
    }
    function u(e) {
      return e.requestPreview == null && e.requestPreviewText == null
        ? null
        : e.requestPresentation === "inline"
          ? "card"
          : "details";
    }
    function c(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.cardBrand) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.cardLast4) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.paymentMethodLabel)
      );
    }
    function d(e) {
      if (!o("WAWebHatchJsonReaders").isBlankText(e.merchantName))
        return e.merchantName.trim();
      if (o("WAWebHatchJsonReaders").isBlankText(e.merchantUrl)) return null;
      try {
        return o("WAWebHatchJsonReaders").trimToNull(
          new URL(e.merchantUrl).hostname,
        );
      } catch (e) {
        return null;
      }
    }
    ((l.hasHatchTaskDetails = e),
      (l.hatchApprovalHeadlineText = s),
      (l.hatchApprovalRequestPlacement = u),
      (l.hasHatchPaymentMethod = c),
      (l.hatchShopifyMerchantName = d));
  },
  98,
);
