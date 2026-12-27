__d(
  "BillingHubLegalEntitiesConstants",
  ["fbt", "ContentRefComet", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t) {
        var e = t.businessName;
        return s._(/*BTDS*/ "", [s._param("business name", e)]);
      },
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = function (t) {
        var e = t.id;
        return s._(/*BTDS*/ "", [s._param("legal entity ID", e)]);
      },
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ "");
    function T(e) {
      return s._(/*BTDS*/ "", [s._param("number of partners", e)]);
    }
    var D = 3,
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ "");
    function M(e) {
      return s._(/*BTDS*/ "", [s._param("number of addresses", e)]);
    }
    var w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ "");
    function B(e) {
      return s._(/*BTDS*/ "", [s._param("number of contacts", e)]);
    }
    var W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: o("ContentRefComet").get(
              "ABOUT_LEGAL_ENTITIES",
              "BILLING_HUB",
            ),
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      K = s._(/*BTDS*/ ""),
      Q = s._(/*BTDS*/ ""),
      X = s._(/*BTDS*/ "");
    function Y(e) {
      var t = e.creditLineName;
      return s._(/*BTDS*/ "", [s._param("credit line name", t)]);
    }
    function J(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    var Z = s._(/*BTDS*/ ""),
      ee = s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ ""),
      ne = s._(/*BTDS*/ ""),
      re = s._(/*BTDS*/ "");
    ((l.legalEntityItemDescription = c),
      (l.MAIN_COLUMN_LABEL = d),
      (l.TABLE_LABEL = m),
      (l.VERIFIED_LABEL = p),
      (l.STATUS_COLUMN_LABEL = _),
      (l.DETAILS_VIEW_HEADER = f),
      (l.LEGAL_ENTITIES_LINKED_AD_ACCOUNTS_HEADER = g),
      (l.legalEntityIDDescription = h),
      (l.BUSINESS_INFORMATION_LABEL = y),
      (l.LEGAL_ENTITY_NAME_LABEL = C),
      (l.WEBSITE_LABEL = b),
      (l.PHONE_LABEL = v),
      (l.LEGAL_ENTITY_PROFILE_NO_PHONE = S),
      (l.LEGAL_ENTITY_PROFILE_NO_WEBSITE = R),
      (l.LEGAL_ENTITY_NO_CNPJ_ID = L),
      (l.PARTNERS_LABEL = E),
      (l.PARTNERS_DESCRIPTION = k),
      (l.PARTNERS_PRIMARY_BUTTON_LABEL = I),
      (l.seeAllPartnersButtonLabel = T),
      (l.DEFAULT_TABLE_SIZE = D),
      (l.PARTNERS_TABLE_LABEL = x),
      (l.ADDRESS_DETAILS_LABEL = $),
      (l.ADDRESS_TYPES_LABEL = P),
      (l.ADDRESS_TAX_LABEL = N),
      (l.seeAllAddressesButtonLabel = M),
      (l.ADDRESSES_LABEL = w),
      (l.ADDRESSES_DESCRIPTION = A),
      (l.ADDRESSES_PRIMARY_BUTTON_LABEL = F),
      (l.ADDRESSES_TABLE_LABEL = O),
      (l.seeAllContactsButtonLabel = B),
      (l.CONTACTS_LABEL = W),
      (l.CONTACTS_DESCRIPTION = q),
      (l.CONTACTS_PRIMARY_BUTTON_LABEL = U),
      (l.CONTACTS_TABLE_LABEL = V),
      (l.EMPTY_STATE_DESCRIPTION = H),
      (l.EMPTY_STATE_HEADING = G),
      (l.HQ_ADDRESS_LABEL = z),
      (l.LEGAL_ENTITIES_DESCRIPTION = j),
      (l.MONTHLY_INVOICING_PILL_LABEL = K),
      (l.SEE_DETAILS_BUTTON_LABEL = Q),
      (l.HQ_ADDRESS_PREFIX = X),
      (l.creditLineDescription = Y),
      (l.attachedAccountCountLabel = J),
      (l.ATTACHED_ACCOUNT_COUNT_TOOLTIP = Z),
      (l.CONNECTED_AD_ACCOUNTS_HEADER = ee),
      (l.CONNECTED_AD_ACCOUNTS_DESCRIPTION = te),
      (l.SEE_ALL_AD_ACCOUNTS_BUTTON_LABEL = ne),
      (l.CONNECT_AD_ACCOUNTS_BUTTON_LABEL = re));
  },
  226,
);
