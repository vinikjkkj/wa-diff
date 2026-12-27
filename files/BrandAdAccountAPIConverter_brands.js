__d(
  "BrandAdAccountAPIConverter.brands",
  ["AdAccountIDConverter", "AppConstants.brands", "AssetRole.brands"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return {
        id: e.account_id,
        name: e.name || e.account_id,
        currency: e.currency || null,
        business: e.business || null,
        endAdvertiser: e.end_advertiser || null,
        timezoneName: e.timezone_name
          ? e.timezone_name.replace("_", " ")
          : null,
        fundingSourceID: e.funding_source ? e.funding_source.toString() : null,
        invoicingEmails: e.invoicing_emails,
        assetType: r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        accountStatus:
          e.access_status ===
          r("AppConstants.brands").REQUESTED_ASSET_STATUS.PENDING
            ? r("AppConstants.brands").ACCOUNT_STATUS.ACTIVE
            : e.account_status || null,
        status: e.access_status,
        accessType: e.access_type,
        objectStatus: r("AppConstants.brands").OBJECT_STATUS.SYNCED,
        permittedRoles: o("AssetRole.brands").sortRoleKeys(
          r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
          e.permitted_roles || [],
        ),
        role: e.role,
      };
    }
    function s(e, t) {
      return {
        adaccount_id: o("AdAccountIDConverter").toActID(e),
        access_type: r("AppConstants.brands").ACCESS_TYPE.OWNER,
        handleError: t,
      };
    }
    function u(e, t) {
      return {
        name: e.name,
        currency: e.currency,
        timezone_id: e.timezoneID,
        end_advertiser:
          e.endAdvertiserID ||
          r("AppConstants.brands").ATTRIBUTION_TYPE.UNFOUND,
        media_agency: r("AppConstants.brands").ATTRIBUTION_TYPE.UNFOUND,
        partner: r("AppConstants.brands").ATTRIBUTION_TYPE.UNFOUND,
        funding_id: e.fundingID || null,
        po_number: e.poNumber || "",
        billing_address_id: e.sendBillToAddressID || null,
        sold_to_address_id: e.soldToAddressID || null,
        liable_address_id: e.liableAddressID || null,
        invoice_group_id: e.invoiceGroupID || null,
        invoicing_emails: e.invoicingEmails || [],
        handleError: t,
      };
    }
    function c(e, t) {
      return {
        adaccount_id: o("AdAccountIDConverter").toActID(e),
        handleError: t,
      };
    }
    function d(e, t, n) {
      return {
        brandID: t,
        adaccount_id: o("AdAccountIDConverter").toActID(e.id),
        handleError: n,
      };
    }
    ((l.fromAPI = e),
      (l.getDAOParamsForClaim = s),
      (l.getDAOParamsForCreate = u),
      (l.getDAOParamsForDeleteRequest = c),
      (l.getDAOParamsForDelete = d));
  },
  98,
);
