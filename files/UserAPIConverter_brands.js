__d(
  "UserAPIConverter.brands",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return { id: e.id + "", name: e.name || null, link: e.link || null };
    }
    function l(e, t) {
      var n = { user: e.id, handleError: t };
      return (
        e.role
          ? ((n.roles = [e.role]),
            e.ipRole && n.roles.push(e.ipRole),
            e.financeRole && n.roles.push(e.financeRole),
            e.developerRole && n.roles.push(e.developerRole),
            e.partnerCenterAdminRole && n.roles.push(e.partnerCenterAdminRole),
            e.partnerCenterAnalystRole &&
              n.roles.push(e.partnerCenterAnalystRole),
            e.partnerCenterEducationRole &&
              n.roles.push(e.partnerCenterEducationRole),
            e.partnerCenterMarketingRole &&
              n.roles.push(e.partnerCenterMarketingRole),
            e.partnerCenterOperationsRole &&
              n.roles.push(e.partnerCenterOperationsRole))
          : (n.status = e.status),
        n
      );
    }
    function s(e, t, n) {
      var r = { personaId: e, handleError: n },
        o = t.getNewFields();
      return (
        o.firstName && (r.first_name = o.firstName),
        o.lastName && (r.last_name = o.lastName),
        o.email && (r.email = o.email),
        o.expiryTime !== null && (r.expiry_time = o.expiryTime),
        o.pendingEmail
          ? (r.pending_email = o.pendingEmail)
          : o.pendingEmail === null && (r.clear_pending_email = !0),
        o.skipVerificationEmail &&
          (r.skip_verification_email = o.skipVerificationEmail),
        o.managePageInWWW !== null &&
          (r.manage_page_in_www = o.managePageInWWW),
        r
      );
    }
    ((i.fromAPI = e),
      (i.getDAOParamsForCreate = l),
      (i.getDAOParamsForUpdatePersona = s));
  },
  66,
);
