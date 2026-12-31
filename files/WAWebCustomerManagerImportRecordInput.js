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
    var e = /^\+?[\d\s().-]+$/;
    function s(e) {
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
        phoneNumber: u(e),
        profileWid: o("WAWebJidToWid").lidUserJidToUserLid(n),
        username: null,
      };
    }
    function u(e) {
      var t = e.verifiedPhoneJid;
      return t != null
        ? o("WAJids").phoneNumberFromJid(t)
        : o("WAWebContactImportFileProcessor").normalizePhoneNumber(e.phone);
    }
    function c(e) {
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
    function d(e, t) {
      return t == null || m(e, t) ? c(e) : t;
    }
    function m(t, n) {
      var r = o("WAWebContactImportFileProcessor").normalizePhoneNumber(n);
      return (
        r !== "" &&
        e.test(
          o(
            "WAWebCustomerManagerImportedProfileFields",
          ).stripEdgeMarksAndSpaces(n),
        ) &&
        (r ===
          o("WAWebContactImportFileProcessor").normalizePhoneNumber(t.phone) ||
          r === u(t))
      );
    }
    ((l.buildCustomerRecordInput = s),
      (l.getImportedInternationalPhoneNumber = u),
      (l.getImportedCustomerName = c),
      (l.getImportedProfileName = d),
      (l.isOwnPhoneNumber = m));
  },
  98,
);
