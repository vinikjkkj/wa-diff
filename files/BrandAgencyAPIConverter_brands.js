__d(
  "BrandAgencyAPIConverter.brands",
  ["AdAccountIDConverter", "AppConstants.brands"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return {
        id: e.id + "",
        pagePermissions: u(e.page_permissions),
        adAccountPermissions: c(e.adaccount_permissions),
        productCatalogPermissions: s(e.productcatalog_permissions),
        applicationPermissions: d(e.application_permissions),
        sharedAudiencePermissions: m(e.shared_ca_count),
      };
    }
    function s(e) {
      return e
        ? e.map(function (e) {
            return {
              id: e.id + "",
              accessRequestedTime: e.access_requested_time,
              accessStatus: e.access_status,
              accessUpdatedTime: e.access_updated_time,
              permittedRoles: e.permitted_roles,
            };
          })
        : [];
    }
    function u(e) {
      return e
        ? e.map(function (e) {
            return {
              id: e.id + "",
              accessRequestedTime: e.access_requested_time,
              accessStatus: e.access_status,
              accessUpdatedTime: e.access_updated_time,
              permittedRoles: e.permitted_roles,
            };
          })
        : [];
    }
    function c(e) {
      return e
        ? e.map(function (e) {
            return {
              id: o("AdAccountIDConverter").toID(e.id),
              accessRequestedTime: e.access_requested_time,
              accessStatus: e.access_status,
              accessUpdatedTime: e.access_updated_time,
              permittedRoles: e.permitted_roles,
              permittedTasks: e.permitted_tasks,
            };
          })
        : [];
    }
    function d(e) {
      return e
        ? e.map(function (e) {
            return {
              id: e.id + "",
              accessStatus: r("AppConstants.brands").CLIENT_AGENCY_STATUS
                .CONFIRMED,
            };
          })
        : [];
    }
    function m(e) {
      return e == null || e === 0
        ? []
        : [
            {
              count: e,
              accessStatus: r("AppConstants.brands").CLIENT_AGENCY_STATUS
                .CONFIRMED,
            },
          ];
    }
    function p(e, t, n, r, o, a) {
      var i = { acting_brand_id: e, business: t, accountId: n, handleError: a };
      return (
        r && (i = babelHelpers.extends({}, i, { permitted_roles: r })),
        o && (i = babelHelpers.extends({}, i, { permitted_tasks: o })),
        i
      );
    }
    function _(e, t, n, r) {
      return { acting_brand_id: e, business: t, accountId: n, handleError: r };
    }
    function f(e, t, n, r, o, a) {
      var i = { acting_brand_id: e, business: t, pageId: n, handleError: a };
      return (
        r && (i = babelHelpers.extends({}, i, { permitted_roles: r })),
        o && (i = babelHelpers.extends({}, i, { permitted_tasks: o })),
        i
      );
    }
    function g(e, t, n, r) {
      return { acting_brand_id: e, business: t, pageId: n, handleError: r };
    }
    function h(e, t, n, r) {
      return { acting_brand_id: e, business: t, accountId: n, handleError: r };
    }
    function y(e, t, n, r) {
      return { acting_brand_id: e, business: t, pageId: n, handleError: r };
    }
    function C(e, t, n, r, o, a) {
      var i = {
        acting_brand_id: e,
        business: t,
        productCatalogId: n,
        handleError: a,
      };
      return (
        r && (i = babelHelpers.extends({}, i, { permitted_roles: r })),
        o && (i = babelHelpers.extends({}, i, { permitted_tasks: o })),
        i
      );
    }
    function b(e, t, n, r, o) {
      return {
        acting_brand_id: e,
        business: t,
        ownedDomainId: n,
        permitted_roles: r,
        handleError: o,
      };
    }
    function v(e, t, n, r) {
      return {
        acting_brand_id: e,
        business: t,
        productCatalogId: n,
        handleError: r,
      };
    }
    function S(e, t, n, r) {
      return {
        acting_brand_id: e,
        business: t,
        productCatalogId: n,
        handleError: r,
      };
    }
    ((l.fromAPI = e),
      (l.getDAOParamsForAcceptAdAccountPermRequest = p),
      (l.getDAOParamsForRejectAdAccountPermRequest = _),
      (l.getDAOParamsForAcceptPagePermRequest = f),
      (l.getDAOParamsForRejectPagePermRequest = g),
      (l.getDAOParamsForDeleteAdAccountPermission = h),
      (l.getDAOParamsForDeletePagePermission = y),
      (l.getDAOParamsForAcceptProductCatalogPermRequest = C),
      (l.getDAOParamsForAcceptOwnedDomainPermRequest = b),
      (l.getDAOParamsForRejectProductCatalogPermRequest = v),
      (l.getDAOParamsForDeleteProductCatalogPermission = S));
  },
  98,
);
