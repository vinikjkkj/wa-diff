__d(
  "BusinessAddressUtils",
  [
    "fbt",
    "AddressTypeEnum",
    "AppConstants.brands",
    "BusinessManagerStrings",
    "CRMAddressValidationStatusType",
    "CountryConstants",
    "EUCountries",
    "MIAddressesConfigV2.experimental",
    "TaxIDUtils",
    "isEmpty",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = [
        "id",
        "street1",
        "street2",
        "street3",
        "street4",
        "city",
        "state",
        "country",
        "postal_code",
        "cnpj_tax_id",
        "validation_status",
        "registration_label",
        "registration_number",
        "vat_tax_id",
      ];
    function c(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "house_number_and_street",
          m(e.street1) + m(e.street2) + m(e.street3) + m(e.street4),
        ),
        s._param("city", m(e.city)),
        s._param("state", m(e.state)),
        s._param("country", e.country),
        s._param("postal_code", e.postal_code),
      ]);
    }
    function d() {
      return u.join(",");
    }
    function m(e) {
      return !e || e === "" ? "" : e + ", ";
    }
    function p(e) {
      if (!e.cnpj_tax_id && !e.registration_number && !e.vat_tax_id) return "";
      if (e.country in r("EUCountries")) return "VAT: " + e.vat_tax_id + "; ";
      switch (e.country) {
        case r("CountryConstants").BRAZIL:
          return (
            "CNPJ: " + o("TaxIDUtils").getFormattedCNPJ(e.cnpj_tax_id) + "; "
          );
        case r("CountryConstants").INDIA:
          return "GST: " + e.registration_number + "; ";
        default:
          if (e.registration_number) {
            var t = e.registration_label;
            return t != null
              ? t + ": " + e.registration_number
              : "Tax ID: " + e.registration_number;
          }
          return "";
      }
    }
    function _(t, n, o, a, i) {
      var l = n != null ? n : r("AppConstants.brands").LIABILITY_TYPE.NORMAL,
        s =
          l.toUpperCase() ===
          r("AppConstants.brands").LIABILITY_TYPE.SEQUENTIAL.toUpperCase()
            ? r("MIAddressesConfigV2.experimental").Sequential
            : r("MIAddressesConfigV2.experimental").Normal,
        u = s.has(t) ? s.get(t) : s.get("GLOBAL"),
        c =
          o !== r("AddressTypeEnum").BILLTO
            ? o === r("AddressTypeEnum").SOLDTO
              ? u == null
                ? void 0
                : u.SoldTo
              : u == null
                ? void 0
                : u.LiableTo
            : u == null
              ? void 0
              : u.BillTo,
        d = i,
        m = a;
      if (c == null)
        return {
          address: m,
          addressList: [],
          canConfigureAddress: !1,
          showAddress: !0,
        };
      var p = c.isAddressVisible,
        _ = c.canConfigureAddress;
      if (!_) d = [];
      else if (
        ((d = g(t, c.filterByCountry, c.filterByStatus, d)),
        d && !(e || (e = r("isEmpty")))(d))
      )
        if (!a) m = d[0];
        else {
          var f = a.id;
          ((m = d.find(function (e) {
            return e.id === f;
          })),
            m || ((m = a), (d = d.concat(a))));
        }
      return {
        address: m,
        addressList: d,
        canConfigureAddress: _,
        showAddress: p,
      };
    }
    function f(e, t, n) {
      var o =
          n !== null
            ? n == null
              ? void 0
              : n.soldToAddress
            : t == null
              ? void 0
              : t.soldToAddress,
        a =
          n !== null
            ? n == null
              ? void 0
              : n.billToAddress
            : t == null
              ? void 0
              : t.sendBillToAddress,
        i =
          n !== null
            ? n == null
              ? void 0
              : n.liableAddress
            : t == null
              ? void 0
              : t.liableAddress,
        l = t == null ? void 0 : t.soldToAddresses.data,
        s = t == null ? void 0 : t.sendBillToAddresses.data,
        u = t == null ? void 0 : t.liableAddresses.data,
        c = "";
      o && (c = o.country);
      var d = _(c, e, r("AddressTypeEnum").BILLTO, a, s != null ? s : []),
        m = _(c, e, r("AddressTypeEnum").SOLDTO, o, l != null ? l : []),
        p = _(c, e, r("AddressTypeEnum").LIABLE, i, u != null ? u : []);
      return { soldToAddresses: m, sendBillToAddresses: d, liableAddresses: p };
    }
    function g(t, n, o, a) {
      return (
        a &&
          !(e || (e = r("isEmpty")))(a) &&
          (o.length > 0 &&
            (a = a.filter(function (e) {
              return (
                o.indexOf(
                  r("CRMAddressValidationStatusType")[e.validation_status],
                ) !== -1
              );
            })),
          n &&
            (a = a.filter(function (e) {
              return e.country === t;
            }))),
        a
      );
    }
    function h(e, t) {
      var n = e !== !0 || t;
      return n
        ? {
            editDisabledMessage:
              e !== !0
                ? o("BusinessManagerStrings").ADDRESS_CANNOT_BE_EDITED_MESSAGE
                : o("BusinessManagerStrings")
                    .INVOICE_GROUP_ADDRESS_EDIT_DISABLE_MESSAGE,
            isEditDisabled: n,
          }
        : { editDisabledMessage: null, isEditDisabled: n };
    }
    function y(e) {
      var t = e !== !0;
      return t
        ? {
            editDisabledMessage:
              e !== !0
                ? o("BusinessManagerStrings").ADDRESS_CANNOT_BE_EDITED_MESSAGE
                : o("BusinessManagerStrings")
                    .INVOICE_GROUP_ADDRESS_EDIT_DISABLE_MESSAGE,
            isEditDisabled: t,
          }
        : { editDisabledMessage: null, isEditDisabled: t };
    }
    ((l.formatSingleLineAddress = c),
      (l.getAddressFields = d),
      (l.formatTaxID = p),
      (l.processAddressesForDisplay = _),
      (l.processIGAddressesForDisplay = f),
      (l.getAddressEditDisabledInfoForAdAccount = h),
      (l.getAddressEditDisabledInfoForInvoiceGroup = y));
  },
  226,
);
