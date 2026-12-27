__d(
  "BizKitSettingsIntegrityReviewStrings",
  ["fbt", "GeoLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ "");
    function p(e, t) {
      return s._(/*BTDS*/ "", [
        s._param(
          "link to people's tab",
          u.jsx(r("GeoLink.react"), {
            href: e.includes("latest")
              ? "https://business.facebook.com/latest/settings/business_users?business_id="
              : "https://business.facebook.com/settings/people?business_id=" +
                t,
            target: "_blank",
            children: "People",
          }),
        ),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e, t) {
      return s._(/*BTDS*/ "", [
        s._param(
          "link to ad account's tab",
          u.jsx(r("GeoLink.react"), {
            href: e.includes("latest")
              ? "https://business.facebook.com/latest/settings/ad_accounts?business_id="
              : "https://business.facebook.com/settings/ad-accounts?business_id=" +
                t,
            target: "_blank",
            children: "ad accounts",
          }),
        ),
      ]);
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e, t) {
      return s._(/*BTDS*/ "", [
        s._param(
          "link to people's tab",
          u.jsx(r("GeoLink.react"), {
            href: e.includes("latest")
              ? "https://business.facebook.com/latest/settings/business_users?business_id="
              : "https://business.facebook.com/settings/people?business_id=" +
                t,
            target: "_blank",
            children: "People",
          }),
        ),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      return e > 0
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "", [s._param("number of users", g(e))]);
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._param("number of users", g(e))]);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      return e > 0
        ? s._(/*BTDS*/ "", [s._param("number of users", g(e))])
        : s._(/*BTDS*/ "", [s._param("number of users", g(e))]);
    }
    function b(e) {
      return e > 0
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function v(e) {
      return e > 0
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function S(e) {
      return e > 0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function R(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      return e > 10
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "");
    }
    function E(e) {
      return e > 0
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : s._(/*BTDS*/ "");
    }
    function k(e) {
      return e > 0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    var I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ "");
    function U() {
      return s._(/*BTDS*/ "");
    }
    U.displayName = U.name + " [from " + i.id + "]";
    var V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ "");
    function G(e) {
      return s._(/*BTDS*/ "", [s._param("Ad Account Name", e)]);
    }
    G.displayName = G.name + " [from " + i.id + "]";
    var z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = s._(/*BTDS*/ ""),
      Q = s._(/*BTDS*/ ""),
      X = s._(/*BTDS*/ ""),
      Y = s._(/*BTDS*/ ""),
      J = s._(/*BTDS*/ ""),
      Z = s._(/*BTDS*/ ""),
      ee = s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ "");
    function ne(e) {
      return s._(/*BTDS*/ "", [s._param("Number of trusted users", e)]);
    }
    ne.displayName = ne.name + " [from " + i.id + "]";
    function re(e) {
      return s._(/*BTDS*/ "", [s._param("Number of trusted users", e)]);
    }
    re.displayName = re.name + " [from " + i.id + "]";
    function oe(e) {
      return s._(/*BTDS*/ "", [s._param("Number of trusted users", e)]);
    }
    oe.displayName = oe.name + " [from " + i.id + "]";
    var ae = s._(/*BTDS*/ ""),
      ie = s._(/*BTDS*/ "");
    function le(e, t, n, r, o, a) {
      var i = n === r ? "allocate" : "request";
      switch (i) {
        case "allocate":
          return o
            ? s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m0",
                  u.jsx("b", { children: s._(/*BTDS*/ "") }),
                ),
                s._implicitParam(
                  "=m2",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("owning business name", e),
                    ]),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m0",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("requestor user name", a),
                    ]),
                  }),
                ),
                s._implicitParam(
                  "=m2",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("owning business name", e),
                    ]),
                  }),
                ),
              ]);
        case "request":
          return o
            ? s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m0",
                  u.jsx("b", { children: s._(/*BTDS*/ "") }),
                ),
                s._implicitParam(
                  "=m2",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("receiving business name", t),
                    ]),
                  }),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m0",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("requestor user name", a),
                    ]),
                  }),
                ),
                s._implicitParam(
                  "=m2",
                  u.jsx("b", {
                    children: s._(/*BTDS*/ "", [
                      s._param("receiving business name", t),
                    ]),
                  }),
                ),
              ]);
        default:
          return s._(/*BTDS*/ "");
      }
    }
    var se = s._(/*BTDS*/ ""),
      ue = s._(/*BTDS*/ ""),
      ce = s._(/*BTDS*/ ""),
      de = s._(/*BTDS*/ ""),
      me = s._(/*BTDS*/ ""),
      pe = s._(/*BTDS*/ ""),
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = s._(/*BTDS*/ ""),
      he = s._(/*BTDS*/ ""),
      ye = s._(/*BTDS*/ ""),
      Ce = s._(/*BTDS*/ ""),
      be = s._(/*BTDS*/ ""),
      ve = s._(/*BTDS*/ ""),
      Se = s._(/*BTDS*/ ""),
      Re = s._(/*BTDS*/ ""),
      Le = s._(/*BTDS*/ ""),
      Ee = s._(/*BTDS*/ ""),
      ke = s._(/*BTDS*/ ""),
      Ie = s._(/*BTDS*/ ""),
      Te = s._(/*BTDS*/ "");
    function De(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("Requestor name", e),
        s._param("Last 4 digits bank account", t),
      ]);
    }
    De.displayName = De.name + " [from " + i.id + "]";
    var xe = s._(/*BTDS*/ ""),
      $e = s._(/*BTDS*/ ""),
      Pe = s._(/*BTDS*/ ""),
      Ne = s._(/*BTDS*/ ""),
      Me = s._(/*BTDS*/ ""),
      we = s._(/*BTDS*/ ""),
      Ae = s._(/*BTDS*/ ""),
      Fe = s._(/*BTDS*/ ""),
      Oe = s._(/*BTDS*/ ""),
      Be = s._(/*BTDS*/ ""),
      We = s._(/*BTDS*/ ""),
      qe = s._(/*BTDS*/ "");
    function Ue(e) {
      return s._(/*BTDS*/ "", [s._param("approver permission", e)]);
    }
    Ue.displayName = Ue.name + " [from " + i.id + "]";
    function Ve(e, t) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("Business name", e)]),
          }),
        ),
        s._implicitParam(
          "=m6",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("Enterprise name", t)]),
          }),
        ),
      ]);
    }
    Ve.displayName = Ve.name + " [from " + i.id + "]";
    function He(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("Enterprise name", t),
        s._param("Business name", e),
      ]);
    }
    He.displayName = He.name + " [from " + i.id + "]";
    function Ge(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [
              s._param("requestor name", n ? pe : e),
            ]),
          }),
        ),
        s._implicitParam(
          "=m4",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("enterprise name", t)]),
          }),
        ),
      ]);
    }
    Ge.displayName = Ge.name + " [from " + i.id + "]";
    function ze(e) {
      return s._(/*BTDS*/ "", [s._param("business to be claimed", e)]);
    }
    ze.displayName = ze.name + " [from " + i.id + "]";
    function je(e) {
      return s._(/*BTDS*/ "", [
        s._param("enterprise claiming the business", e),
      ]);
    }
    je.displayName = je.name + " [from " + i.id + "]";
    function Ke(e, t, n, r) {
      var o;
      return (
        (o = s._plural(n, "number")),
        s._(/*BTDS*/ "", [
          o,
          s._implicitParam(
            "=m0",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [
                o,
                s._param("requestor name", e ? pe : t),
              ]),
            }),
          ),
          s._implicitParam(
            "=m4",
            u.jsx("strong", { children: s._(/*BTDS*/ "", [o]) }),
          ),
          s._implicitParam(
            "=m7",
            u.jsx("strong", {
              children: s._(/*BTDS*/ "", [o, s._param("business", r)]),
            }),
          ),
        ])
      );
    }
    Ke.displayName = Ke.name + " [from " + i.id + "]";
    var Qe = s._(/*BTDS*/ "");
    function Xe(e) {
      return s._(/*BTDS*/ "", [s._param("Business manager ID", e)]);
    }
    Xe.displayName = Xe.name + " [from " + i.id + "]";
    function Ye(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "The first approver to the Business Claim request",
          u.jsx("strong", { children: e.actorName }),
        ),
        s._param(
          "The first approver email to the Business Claim request",
          u.jsx("strong", { children: e.actorEmail }),
        ),
        s._param("The business being claimed", e.businessName),
        s._param(
          "The organization that will claim the business",
          e.organizationName,
        ),
      ]);
    }
    Ye.displayName = Ye.name + " [from " + i.id + "]";
    function Je(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "organization_claiming_business",
          u.jsx("strong", { children: e }),
        ),
      ]);
    }
    Je.displayName = Je.name + " [from " + i.id + "]";
    function Ze(e) {
      return s._(/*BTDS*/ "", [s._param("requestor_name", e)]);
    }
    Ze.displayName = Ze.name + " [from " + i.id + "]";
    var et = s._(/*BTDS*/ ""),
      tt = s._(/*BTDS*/ ""),
      nt = s._(/*BTDS*/ ""),
      rt = s._(/*BTDS*/ ""),
      ot = s._(/*BTDS*/ ""),
      at = s._(/*BTDS*/ ""),
      it = s._(/*BTDS*/ ""),
      lt = s._(/*BTDS*/ "");
    function st(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [
              s._param("user who requested this review", e),
            ]),
          }),
        ),
        s._implicitParam(
          "=m3",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("trusted email domain", t)]),
          }),
        ),
        s._implicitParam(
          "=m6",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [
              s._param("business being acted on", n),
            ]),
          }),
        ),
      ]);
    }
    st.displayName = st.name + " [from " + i.id + "]";
    var ut = s._(/*BTDS*/ ""),
      ct = s._(/*BTDS*/ ""),
      dt = s._(/*BTDS*/ ""),
      mt = s._(/*BTDS*/ ""),
      pt = s._(/*BTDS*/ ""),
      _t = s._(/*BTDS*/ ""),
      ft = s._(/*BTDS*/ "");
    function gt(e) {
      return s._(/*BTDS*/ "", [s._param("business manager ID", e)]);
    }
    gt.displayName = gt.name + " [from " + i.id + "]";
    function ht(e) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [
              s._param("user who requested this review", e),
            ]),
          }),
        ),
        s._implicitParam(
          "=m3",
          u.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
      ]);
    }
    ht.displayName = ht.name + " [from " + i.id + "]";
    function yt(e, t, n, r) {
      var o;
      return n === 1
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m0",
              u.jsx("strong", {
                children: s._(/*BTDS*/ "", [
                  s._param("user making the request", r ? pe : e),
                ]),
              }),
            ),
            s._implicitParam(
              "=m4",
              u.jsx("strong", {
                children: s._(/*BTDS*/ "", [s._param("user name", t)]),
              }),
            ),
          ])
        : ((o = s._plural(n - 1, "number")),
          s._(/*BTDS*/ "", [
            o,
            s._implicitParam(
              "=m0",
              u.jsx("strong", {
                children: s._(/*BTDS*/ "", [
                  o,
                  s._param("user making the request", r ? pe : e),
                ]),
              }),
            ),
            s._implicitParam(
              "=m4",
              u.jsx("strong", {
                children: s._(/*BTDS*/ "", [o, s._param("user name", t)]),
              }),
            ),
            s._implicitParam(
              "=m7",
              u.jsx("strong", { children: s._(/*BTDS*/ "", [o]) }),
            ),
          ]));
    }
    function Ct(e) {
      return s._(/*BTDS*/ "", [s._param("user number", e)]);
    }
    Ct.displayName = Ct.name + " [from " + i.id + "]";
    function bt(e, t) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("user number", t)]),
          }),
        ),
        s._implicitParam(
          "=m5",
          u.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("business name", e)]),
          }),
        ),
      ]);
    }
    bt.displayName = bt.name + " [from " + i.id + "]";
    function vt() {
      return s._(/*BTDS*/ "");
    }
    vt.displayName = vt.name + " [from " + i.id + "]";
    function St(e) {
      return s._(/*BTDS*/ "", [s._param("invitee email", e)]);
    }
    St.displayName = St.name + " [from " + i.id + "]";
    function Rt(e) {
      return s._(/*BTDS*/ "", [s._param("invitee email", e)]);
    }
    Rt.displayName = Rt.name + " [from " + i.id + "]";
    function Lt(e) {
      return s._(/*BTDS*/ "", [s._param("Target User name", e)]);
    }
    Lt.displayName = Lt.name + " [from " + i.id + "]";
    function Et(e) {
      return s._(/*BTDS*/ "", [s._param("Target User name", e)]);
    }
    Et.displayName = Et.name + " [from " + i.id + "]";
    function kt(e) {
      return s._(/*BTDS*/ "", [s._param("invitee email", e)]);
    }
    kt.displayName = kt.name + " [from " + i.id + "]";
    function It(e) {
      return s._(/*BTDS*/ "", [s._param("invitee email", e)]);
    }
    It.displayName = It.name + " [from " + i.id + "]";
    function Tt(e) {
      return s._(/*BTDS*/ "", [s._param("target business user name", e)]);
    }
    Tt.displayName = Tt.name + " [from " + i.id + "]";
    function Dt(e) {
      return s._(/*BTDS*/ "", [s._param("target business user name", e)]);
    }
    Dt.displayName = Dt.name + " [from " + i.id + "]";
    var xt = s._(/*BTDS*/ ""),
      $t = s._(/*BTDS*/ ""),
      Pt = s._(/*BTDS*/ ""),
      Nt = s._(/*BTDS*/ ""),
      Mt = s._(/*BTDS*/ ""),
      wt = s._(/*BTDS*/ ""),
      At = s._(/*BTDS*/ ""),
      Ft = s._(/*BTDS*/ ""),
      Ot = s._(/*BTDS*/ ""),
      Bt = s._(/*BTDS*/ ""),
      Wt = s._(/*BTDS*/ ""),
      qt = s._(/*BTDS*/ ""),
      Ut = s._(/*BTDS*/ ""),
      Vt = s._(/*BTDS*/ ""),
      Ht = s._(/*BTDS*/ ""),
      Gt = s._(/*BTDS*/ ""),
      zt = s._(/*BTDS*/ ""),
      jt = s._(/*BTDS*/ ""),
      Kt = s._(/*BTDS*/ ""),
      Qt = s._(/*BTDS*/ ""),
      Xt = s._(/*BTDS*/ "");
    ((l.AD_ACCOUNT_SELECTOR_MODAL_TITLE = c),
      (l.AD_ACCOUNT_SELECTOR_MODAL_PLACEHOLDER = d),
      (l.AD_ACCOUNT_SELECTOR_MODAL_NO_RESULT = m),
      (l.getSecurityCenterManageUsersLink = p),
      (l.getSecurityCenterManageAccountsLink = _),
      (l.getSecurityCenterManageUserAccessLink = f),
      (l.getSecurityCenterManageUsersNumberDesc = g),
      (l.getSecurityCenterManageInactiveUsersNumberDesc = h),
      (l.getSecurityCenterManageNonTwofacUsersNumberDesc = y),
      (l.getSecurityCenterManagePublicEmailUsersNumberDesc = C),
      (l.getSecurityCenterManageOwnedAdAccountsNumberDesc = b),
      (l.getSecurityCenterManageSharedAdAccountsNumberDesc = v),
      (l.getSecurityCenterManageRiskyCreditLineNumberDesc = S),
      (l.getSecurityCenterManageMalwareCompromisedNumberDesc = R),
      (l.getSecurityCenterManageFullControlUsersNumberDesc = L),
      (l.getSecurityCenterManagePeerApprovalAdAccountsNumberDesc = E),
      (l.getSecurityCenterManageDomainProtectionDesc = k),
      (l.SECURITY_CENTER_SCORECARD_RESULT_MODAL_SUCCESS_DESC = I),
      (l.SECURITY_CENTER_SCORECARD_RESULT_MODAL_TITLE = T),
      (l.SECURITY_CENTER_SCORECARD_FAIL_RESULT_TEXT = D),
      (l.SECURITY_CENTER_SCORECARD_FAIL_RESULT_TITLE = x),
      (l.AD_ACCOUNT_DEFAULT_PEER_APPROVAL_OPTION_HEADING = $),
      (l.AD_ACCOUNT_PEER_APPROVAL_SELECT_PROTECTIONS_HEADING = P),
      (l.AD_ACCOUNT_PEER_APPROVAL_SELECT_PROTECTIONS_DESCRIPTION = N),
      (l.AD_ACCOUNT_DEFAULT_PEER_APPROVAL_OPTION_DESCRIPTION = M),
      (l.AD_ACCOUNT_OVER_BUDGET_PEER_APPROVAL_OPTION_HEADING = w),
      (l.AD_ACCOUNT_OVER_BUDGET_PEER_APPROVAL_OPTION_DESCRIPTION = A),
      (l.AD_ACCOUNT_ALL_ADS_PEER_APPROVAL_OPTION_HEADING = F),
      (l.AD_ACCOUNT_ALL_ADS_PEER_APPROVAL_OPTION_DESCRIPTION = O),
      (l.PA_AD_ACCOUNT_DAILY_BUDGET_OPTION_TITLE = B),
      (l.PA_AD_ACCOUNT_LIFETIME_BUDGET_OPTION_TITLE = W),
      (l.PA_AD_ACCOUNT_CHOOSE_APPROVERS_STEP_TITLE = q),
      (l.getAdApproversSelectorDescriptionText = U),
      (l.PA_AD_ACCOUNT_APPROVERS_SELECTOR_PLACEHOLDER = V),
      (l.PA_AD_ACCOUNT_APPROVERS_SUCCESS_TITLE = H),
      (l.getPeerApprovalAdAccountSuccessText = G),
      (l.PA_AD_ACCOUNT_APPROVERS_SUCCESS_SECONDARY_BUTTON_TEXT = z),
      (l.PA_AD_ACCOUNT_FAIL_RESULT_HEADING = j),
      (l.PA_AD_ACCOUNT_FAIL_RESULT_TEXT = K),
      (l.PA_AD_ACCOUNT_FAIL_RESULT_TRY_AGAIN_BUTTON = Q),
      (l.PEER_APPROVAL_MODAL_TITLE_AD_ACCOUNT = X),
      (l.PEER_APPROVAL_MODAL_DESCRIPTION_AD_ACCOUNT = Y),
      (l.PEER_APPROVAL_CARD_DESCRIPTION = J),
      (l.PEER_APPROVAL_CARD_SESSION_TITLE_ACCOUNT = Z),
      (l.PEER_APPROVAL_CARD_SESSION_DESCRIPTION_ACCOUNT = ee),
      (l.PEER_APPROVAL_CARD_DESCRIPTION_END = te),
      (l.getAccountOverBudgetSubtitle = ne),
      (l.getAccountAllAdsSubtitle = re),
      (l.getAccountDefaultSubtitle = oe),
      (l.PEER_APPROVAL_CARD_TITLE = ae),
      (l.REQUESTED_ON_MODAL_LABEL = ie),
      (l.getCreditPartitionSummaryDescription = le),
      (l.BUSINESS_CLAIM_CLAIMED_LABEL = se),
      (l.BUSINESS_CLAIM_REQUESTED_LABEL = ue),
      (l.BUSINESS_CLAIM_MODAL_TITLE = ce),
      (l.BUSINESS_CLAIM_WARNING_MODAL_TITLE = de),
      (l.BUSINESS_CLAIM_WARNING_REJECT_MODAL_TITLE = me),
      (l.YOU_LABEL = pe),
      (l.REVIEW_BUTTON_LABEL = _e),
      (l.MANAGE_BUTTON_LABEL = fe),
      (l.NAVIGATE_TO_BUSINESS_REQUESTS_REVIEW_ACCESS_TAB = ge),
      (l.PERMISSION_PENDING_ADMIN_REVIEW_CONFIRMATION_DIALOG_DESCRIPTION = he),
      (l.REMOVE_PENDING_ADMIN_REVIEW_CONFIRMATION_DIALOG_DESCRIPTION = ye),
      (l.BULK_REMOVE_PENDING_ADMINS_REVIEW_CONFIRMATION_DIALOG_DESCRIPTION =
        Ce),
      (l.PERMISSION_CHANGE_PENDING_ADMIN_REVIEW_GUIDANCE_CARD_DESCRIPTION = be),
      (l.ADMIN_REMOVAL_PENDING_ADMIN_REVIEW_GUIDANCE_CARD_DESCRIPTION = ve),
      (l.DONE_BUTTON_LABEL = Se),
      (l.REJECT_REVIEW_BUTTON_LABEL = Re),
      (l.APPROVE_REVIEW_BUTTON_LABEL = Le),
      (l.APPROVE_REVIEW_BUTTON_DISABLED_TEXT = Ee),
      (l.PENDING_REVIEW_BUTTON_DISABLED_TEXT = ke),
      (l.APPROVE_SECURE_BUSINESS_REFUND_ARE_YOU_SURE_BODY = Ie),
      (l.REJECT_SECURE_BUSINESS_REFUND_ARE_YOU_SURE_BODY = Te),
      (l.getUnifiedSecureBusinessRefundRequestDescription = De),
      (l.NEEDS_APPROVAL_TO_CHANGE_ROLE = xe),
      (l.NEEDS_APPROVAL_TO_REMOVE_ADMIN = $e),
      (l.APPROVE_ACCESS = Pe),
      (l.REJECT_ACCESS = Ne),
      (l.DONE = Me),
      (l.ALMOST_DONE_DIALOG_TITLE = we),
      (l.REQUESTED_BY_LABEL = Ae),
      (l.TO_BE_SHARED_WITH_LABEL = Fe),
      (l.ADMIN_REQUESTOR_DESCRIPTION = Oe),
      (l.APPROVE_ARE_YOU_SURE_WARNING = Be),
      (l.REJECT_ARE_YOU_SURE_WARNING = We),
      (l.SECOND_ADMIN_APPROVER_LABEL = qe),
      (l.getSensitiveActionReviewSentModalText = Ue),
      (l.getBodyForBusinessClaimReviewModal = Ve),
      (l.getBodyParagraph1ForBusinessClaimWarningRejectModal = He),
      (l.getBodyForBusinessClaimCard = Ge),
      (l.getDescriptionForBusinessClaimBusinessId = ze),
      (l.getDescriptionForBusinessClaimEnterpriseId = je),
      (l.getBulkRemoveUsersModalDescription = Ke),
      (l.MONTHLY_INVOICING_LABEL = Qe),
      (l.getBusinessManagerIDModalLabel = Xe),
      (l.getBusinessClaimReviewDescriptionPartOne = Ye),
      (l.getBusinessClaimReviewDescriptionPartTwo = Je),
      (l.getBusinessClaimReviewDescriptionPartThree = Ze),
      (l.ACTIVATE_TRUSTED_EMAIL_TITLE = et),
      (l.ACTIVATE_TRUSTED_EMAIL_DESCRIPTION = tt),
      (l.TRUSTED_EMAIL_INACTIVE_UNTIL_REVIEW = nt),
      (l.EMAIL_DOMAIN_LABEL = rt),
      (l.APPROVE_ACTIVATE_TRUSTED_EMAIL_ARE_YOU_SURE_TITLE = ot),
      (l.APPROVE_ACTIVATE_TRUSTED_EMAIL_ARE_YOU_SURE_BODY = at),
      (l.REJECT_ACTIVATE_TRUSTED_EMAIL_ARE_YOU_SURE_TITLE = it),
      (l.REJECT_ACTIVATE_TRUSTED_EMAIL_ARE_YOU_SURE_BODY = lt),
      (l.getActivateTrustedEmailReviewDescription = st),
      (l.DEACTIVATE_TRUSTED_EMAIL_SETTINGS_TITLE = ut),
      (l.DEACTIVATE_TRUSTED_EMAIL_SETTINGS_DESCRIPTION = ct),
      (l.TRUSTED_EMAIL_SETTINGS_ACTIVE_UNTIL_REVIEW = dt),
      (l.APPROVE_DEACTIVATE_TRUSTED_EMAIL_SETTINGS_ARE_YOU_SURE_TITLE = mt),
      (l.APPROVE_DEACTIVATE_TRUSTED_EMAIL_SETTINGS_ARE_YOU_SURE_BODY = pt),
      (l.REJECT_DEACTIVATE_TRUSTED_EMAIL_SETTINGS_ARE_YOU_SURE_TITLE = _t),
      (l.REJECT_DEACTIVATE_TRUSTED_EMAIL_SETTINGS_ARE_YOU_SURE_BODY = ft),
      (l.getBusinessEntityDescription = gt),
      (l.getDeactivateTrustedEmailSettingsReviewDescription = ht),
      (l.getBodyForBulkRemoveUsersCard = yt),
      (l.getTitleForBulkRemoveUsersWarningModal = Ct),
      (l.getBodyForBulkRemoveUsersWarningModal = bt),
      (l.getToastTextForBusinessClaimReviewRejectionSuccess = vt),
      (l.getToastTextForInvitationReviewRejectionSuccess = St),
      (l.getToastTextForInvitationReviewRejectionFailure = Rt),
      (l.getToastTextForPermissionChangeReviewRejectionSuccess = Lt),
      (l.getToastTextForPermissionChangeReviewRejectionFailure = Et),
      (l.getToastTextForInvitationReviewApprovalSuccess = kt),
      (l.getToastTextForInvitationReviewApprovalFailure = It),
      (l.getToastTextForPermissionChangeReviewApprovalSuccess = Tt),
      (l.getToastTextForPermissionChangeReviewApprovalFailure = Dt),
      (l.SOMETHING_WENT_WRONG = xt),
      (l.CANNOT_CREATE_ROLE_CHANGE_REVIEW_DESCRIPTION = $t),
      (l.CANNOT_CREATE_REMOVE_USER_REVIEW_DESCRIPTION = Pt),
      (l.CANNOT_CREATE_BULK_REMOVE_USERS_REVIEW_DESCRIPTION = Nt),
      (l.REMOVED_USER_LABEL = Mt),
      (l.GENERIC_VERIFICATION_REQUIRED_TEXT = wt),
      (l.VERIFY_EMAIL = At),
      (l.VERIFY = Ft),
      (l.CLOSE = Ot),
      (l.CONFIRM_EMAIL = Bt),
      (l.GENERIC_CONFIRMATION_HEADING = Wt),
      (l.INVITE_PENDING_GENERIC_CONFIRMATION_DIALOG_DESCRIPTION = qt),
      (l.REMOVAL_PENDING_EMAIL_CONFIRMATION_DIALOG_DESCRIPTION = Ut),
      (l.EMAIL_CONFIRMATION_LABEL = Vt),
      (l.GENERIC_CONFIRMATION_LABEL = Ht),
      (l.CANCEL_REQUEST_LABEL = Gt),
      (l.ROLE_CHANGE_PENDING_EMAIL_CONFIRMATION_DIALOG_DESCRIPTION = zt),
      (l.CANCEL_REQUEST_MODAL_HEADER = jt),
      (l.CANCEL_REQUEST_ERROR_DESC = Kt),
      (l.VERIFICATION_NEEDED_DIALOG_TITLE = Qt),
      (l.SESSION_VERIFICATION_MODAL_DESCRIPTION_FOR_EMAIL = Xt));
  },
  226,
);
