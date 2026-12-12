__d(
  "WAWebCustomerManagerImportRecordInput",
  [
    "WAJids",
    "WAWebContactImportFileProcessor",
    "WAWebCustomerManagerImportTemplateUtils",
    "WAWebCustomerManagerImportedProfileFields",
    "WAWebJidToWid",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.lid;
      if (n == null)
        throw r("err")("Imported contact missing lid; cannot resolve chatJid");
      var a = o(
        "WAWebCustomerManagerImportedProfileFields",
      ).readImportedCustomerProfileFields(e);
      return {
        acquisitionSource: a.acquisitionSource,
        address: (t = a.address) != null ? t : "",
        birthday: a.birthday,
        chatJid: n,
        email: a.email,
        firstName: e.firstName,
        lastName: e.lastName,
        leadStage: a.leadStage,
        lastOrderDescription: a.lastOrderDescription,
        note: o(
          "WAWebCustomerManagerImportTemplateUtils",
        ).readCustomerManagerImportColumn(e, "note"),
        phoneNumber: s(e),
        profileWid: o("WAWebJidToWid").lidUserJidToUserLid(n),
        username: null,
      };
    }
    function s(e) {
      var t = e.verifiedPhoneJid;
      return t != null
        ? o("WAJids").phoneNumberFromJid(t)
        : o("WAWebContactImportFileProcessor").normalizePhoneNumber(e.phone);
    }
    function u(e) {
      var t, n;
      return e.isNamePhoneFallback === !0
        ? ""
        : (
            ((t = e.firstName) != null ? t : "") +
            " " +
            ((n = e.lastName) != null ? n : "")
          )
            .trim()
            .replace(/\s+/g, " ");
    }
    ((l.buildCustomerRecordInput = e),
      (l.getImportedInternationalPhoneNumber = s),
      (l.getImportedCustomerName = u));
  },
  98,
);
