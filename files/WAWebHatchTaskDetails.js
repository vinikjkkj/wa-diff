__d(
  "WAWebHatchTaskDetails",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.richExplanation) ||
        e.detailRows.length > 0 ||
        d(e) === "details"
      );
    }
    function s(t) {
      return !o("WAWebHatchJsonReaders").isBlankText(u(t)) || e(t);
    }
    function u(e) {
      var t = e.scopeSummary.trim();
      return t !== "" && t !== e.purposeSummary.trim()
        ? e.scopeSummary
        : e.richExplanation;
    }
    function c(e) {
      return o("WAWebHatchJsonReaders").isBlankText(e.cardTitle)
        ? e.permissionQuestion
        : e.cardTitle;
    }
    function d(e) {
      return e.requestPreview == null && e.requestPreviewText == null
        ? null
        : e.requestPresentation === "inline"
          ? "card"
          : "details";
    }
    function m(e) {
      return (
        !o("WAWebHatchJsonReaders").isBlankText(e.cardBrand) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.cardLast4) ||
        !o("WAWebHatchJsonReaders").isBlankText(e.paymentMethodLabel)
      );
    }
    function p(e) {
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
      (l.hasHatchTaskDetailsSection = s),
      (l.hatchTaskSummary = u),
      (l.hatchApprovalHeadlineText = c),
      (l.hatchApprovalRequestPlacement = d),
      (l.hasHatchPaymentMethod = m),
      (l.hatchShopifyMerchantName = p));
  },
  98,
);
