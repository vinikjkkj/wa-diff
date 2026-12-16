__d(
  "WAWebCustomerManagerImportedProfileFields",
  [
    "WAWebCustomerManagerImportDateParsingUtils",
    "WAWebCustomerManagerImportEmailWarnings",
    "WAWebCustomerManagerImportTemplateUtils",
    "WAWebCustomerProfileAcquisitionSourceNames",
    "WAWebLeadStageNames",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return {
        acquisitionSource: p(e),
        address: c(e, "address"),
        birthday: o(
          "WAWebCustomerManagerImportDateParsingUtils",
        ).readValidCustomerManagerImportDate(
          o(
            "WAWebCustomerManagerImportTemplateUtils",
          ).readCustomerManagerImportColumn(e, "birthday"),
          "birthday",
        ),
        email: d(e),
        leadStage: m(e),
        lastOrderDescription: c(e, "lastOrder"),
      };
    }
    var s =
      /^[\s\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]+|[\s\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]+$/g;
    function u(e) {
      return e.replace(s, "");
    }
    function c(e, t) {
      var n = o(
          "WAWebCustomerManagerImportTemplateUtils",
        ).readCustomerManagerImportColumn(e, t),
        r = n != null ? u(n) : null;
      return r != null && r !== "" ? r : null;
    }
    function d(e) {
      var t,
        n =
          (t = o("WAWebCustomerManagerImportEmailWarnings").readImportEmail(
            e,
          )) != null
            ? t
            : "";
      return o("WAWebCustomerManagerImportEmailWarnings").isValidImportEmail(n)
        ? n
        : "";
    }
    function m(e) {
      var t = o(
        "WAWebCustomerManagerImportTemplateUtils",
      ).readCustomerManagerImportColumn(e, "leadStage");
      return t != null
        ? o("WAWebLeadStageNames").getLeadStageFromName(t)
        : null;
    }
    function p(e) {
      var t = o(
        "WAWebCustomerManagerImportTemplateUtils",
      ).readCustomerManagerImportColumn(e, "acquisitionSource");
      return t != null
        ? o(
            "WAWebCustomerProfileAcquisitionSourceNames",
          ).getProfileAcquisitionSourceIdFromLabel(t)
        : null;
    }
    ((l.readImportedCustomerProfileFields = e),
      (l.stripEdgeMarksAndSpaces = u));
  },
  98,
);
