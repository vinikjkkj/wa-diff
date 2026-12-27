__d(
  "EditInvoicingAddressDialog.brands",
  [
    "fbt",
    "ix",
    "AdsPaymentsInfraTypedLogger",
    "BusinessAddressUtils",
    "BusinessFinancePermissionRole",
    "BusinessInfoBusinessVerificationStrings",
    "BusinessInfoMutateAddressModalWrapper.react",
    "BusinessModalContainer.brands.react",
    "GeoBaseText.react",
    "GeoLink.react",
    "GeoRadioList.react",
    "GeoRadioListItem.react",
    "GeoText.react",
    "Image.react",
    "geoMargin",
    "getCurrentBusinessUserHasBusinessAccountTask",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = e.useState;
    function m(e) {
      var t = e.address,
        n = e.addressList,
        a = e.businessID,
        i = e.description,
        l = e.financePerm,
        m = e.hqCountry,
        p = e.onCancelClick,
        _ = e.onPrimaryButtonClick,
        f = e.orgID,
        g = e.orgMasterBMID,
        h = e.title,
        y = d(t),
        C = y[0],
        b = y[1],
        v = d(n),
        S = v[0],
        R = v[1],
        L = d(!1),
        E = L[0],
        k = L[1];
      function I() {
        k(!0);
      }
      function T(e) {
        if (
          e !== null &&
          typeof e == "object" &&
          Object.prototype.hasOwnProperty.call(e, "id")
        ) {
          var t = (S || []).map(function (e) {
            return e;
          });
          (t.unshift(e), R(t), b(e));
        }
        k(!1);
      }
      var D = c.jsxs(r("BusinessModalContainer.brands.react"), {
          onCancelClick: p,
          onHide: p,
          onPrimaryButtonClick: function () {
            return _(r("nullthrows")(C));
          },
          primaryButtonLabel: s._(/*BTDS*/ ""),
          secondaryButtonLabel: s._(/*BTDS*/ ""),
          title: h,
          children: [
            c.jsx(r("GeoText.react"), {
              display: "block",
              xstyle: r("geoMargin").bottom12,
              children: i,
            }),
            g === a &&
            (l === r("BusinessFinancePermissionRole").FINANCE_EDITOR ||
              r("getCurrentBusinessUserHasBusinessAccountTask")(
                "388517145453246",
              ))
              ? c.jsx(r("GeoLink.react"), {
                  "data-testid": void 0,
                  onClick: I,
                  target: "_self",
                  children: c.jsxs("div", {
                    className: "x889kno xjkvuk6",
                    children: [
                      c.jsx(r("Image.react"), { src: u("378287") }),
                      c.jsx("span", {
                        className: "xcpk43y x16dsc37",
                        children: c.jsx(r("GeoBaseText.react"), {
                          color: "link",
                          size: "valueDescription",
                          children: s._(/*BTDS*/ ""),
                        }),
                      }),
                    ],
                  }),
                })
              : null,
            c.jsx(r("GeoRadioList.react"), {
              label: s._(/*BTDS*/ ""),
              onChange: b,
              value: C,
              children: (S || []).map(function (e) {
                return c.jsx(
                  r("GeoRadioListItem.react"),
                  {
                    description: o("BusinessAddressUtils").formatTaxID(e),
                    label: o("BusinessAddressUtils").formatSingleLineAddress(e),
                    value: e,
                  },
                  e.id,
                );
              }),
            }),
          ],
        }),
        x = c.jsx(r("BusinessInfoMutateAddressModalWrapper.react"), {
          business_id: a,
          hq_country: m,
          initialBusinessAddress: null,
          isFromAddressBook: !1,
          onHide: T,
          organization_id: f,
          title: o("BusinessInfoBusinessVerificationStrings")
            .BUSINESS_PROFILE_ADDRESS_ADD_HEADER,
        }),
        $ = new (r("AdsPaymentsInfraTypedLogger"))();
      return (
        $.setJobName("EditInvoicingAddressDialog-Client").setFbid(a),
        E
          ? $.setStepMsg("open switch address dialog")
          : $.setStepMsg("open add new address dialog"),
        $.log(),
        E ? x : D
      );
    }
    ((m.displayName = m.name + " [from " + i.id + "]"), (l.default = m));
  },
  226,
);
