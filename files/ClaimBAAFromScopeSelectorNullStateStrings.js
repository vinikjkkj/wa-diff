__d(
  "ClaimBAAFromScopeSelectorNullStateStrings",
  ["fbt", "ClaimBAAFromScopeSelectorNullStateUtils", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ "");
    function p(e) {
      if (e <= o("ClaimBAAFromScopeSelectorNullStateUtils").ASSETS_CAP_NUMBER) {
        var t;
        return (
          (t = s._plural(e, "number")),
          s._(/*BTDS*/ "", [
            t,
            s._implicitParam(
              "=m0",
              u.jsx("strong", { children: s._(/*BTDS*/ "", [t]) }),
            ),
          ])
        );
      }
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m0",
          u.jsx("strong", { children: s._(/*BTDS*/ "") }),
        ),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ "");
    function S() {
      return s._(/*BTDS*/ "");
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L() {
      return s._(/*BTDS*/ "");
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E() {
      return s._(/*BTDS*/ "");
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k() {
      return s._(/*BTDS*/ "");
    }
    k.displayName = k.name + " [from " + i.id + "]";
    var I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("adAccountID", t),
          s._param("businessName", n),
        ]);
      },
      A = s._(/*BTDS*/ ""),
      F = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("adAccountID", t),
          s._param("businessName", n),
        ]);
      },
      O = s._(/*BTDS*/ ""),
      B = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("adAccountID", t),
          s._param("businessName", n),
        ]);
      },
      W = s._(/*BTDS*/ ""),
      q = function (t) {
        return s._(/*BTDS*/ "", [s._param("adAccountID", t)]);
      },
      U = s._(/*BTDS*/ ""),
      V = function (t) {
        return s._(/*BTDS*/ "", [s._param("adAccountID", t)]);
      },
      H = s._(/*BTDS*/ ""),
      G = function (t, n) {
        return t === 1
          ? s._(/*BTDS*/ "", [s._param("businessName", n)])
          : s._(/*BTDS*/ "", [
              s._plural(t, "number"),
              s._param("businessName", n),
            ]);
      };
    ((l.ADD_AD_ACCOUNT_LABEL = c),
      (l.ADD_AD_ACCOUNT_SHORTER_LABEL = d),
      (l.MANAGE_ACCESS_LABEL = m),
      (l.MANAGE_ACCESS_DESCRIPTION = p),
      (l.CREATE_NEW_AD_ACCOUNT_LABEL = _),
      (l.CREATE_NEW_AD_ACCOUNT_DESCRIPTION = f),
      (l.ADD_EXISTING_AD_ACCOUNT_LABEL = g),
      (l.ADD_EXISTING_AD_ACCOUNT_DESCRIPTION = h),
      (l.REQUEST_AD_ACCOUNT_ACCESS_LABEL = y),
      (l.REQUEST_AD_ACCOUNT_ACCESS_DESCRIPTION = C),
      (l.PARTIAL_ACCESS_DESCRIPTION = b),
      (l.PARTIAL_ACCESS_TITLE = v),
      (l.CLAIM_BAA_FROM_NULL_STATE_DESCRIPTION = S),
      (l.REQUEST_ACCESS_FROM_NULL_STATE_DESCRIPTION = R),
      (l.REQUEST_ACCESS_FROM_NULL_STATE_LABEL = L),
      (l.BP_PEOPLE_LIST_MODAL_HEADER = E),
      (l.BP_PEOPLE_LIST_MODAL_DESCRIPTION = k),
      (l.REQUEST_AD_ACCOUNT_ACCESS_DISABLE_MESSAGE = I),
      (l.CREATE_AD_ACCOUNT_DETAILS_MODAL_CTA_DISABLE_TEXT = T),
      (l.CREATE_AD_ACCOUNT_CONFIRM_MODAL_CTA_DISABLE_TEXT = D),
      (l.CLAIM_AD_ACCOUNT_SELECT_MODAL_CTA_DISABLE_TEXT = x),
      (l.CLAIM_AD_ACCOUNT_CONFIRM_MODAL_CTA_DISABLE_TEXT = $),
      (l.REQUEST_AD_ACCOUNT_SELECT_AD_ACCOUNT_MODAL_CTA_DISABLE_TEXT = P),
      (l.REQUEST_AD_ACCOUNT_SELECT_ROLE_MODAL_CTA_DISABLE_TEXT = N),
      (l.CREATE_AD_ACCOUNT_SUCCESS_HEADER = M),
      (l.CREATE_AD_ACCOUNT_SUCCESS_DESCRIPTION = w),
      (l.CLAIM_OWNED_AD_ACCOUNT_SUCCESS_HEADER = A),
      (l.CLAIM_OWNED_AD_ACCOUNT_SUCCESS_DESCRIPTION = F),
      (l.CLAIM_OTHERS_AD_ACCOUNT_SUCCESS_HEADER = O),
      (l.CLAIM_OTHERS_AD_ACCOUNT_SUCCESS_DESCRIPTION = B),
      (l.REQUEST_OWNED_AD_ACCOUNT_SUCCESS_HEADER = W),
      (l.REQUEST_OWNED_AD_ACCOUNT_SUCCESS_DESCRIPTION = q),
      (l.REQUEST_OTHERS_AD_ACCOUNT_SUCCESS_HEADER = U),
      (l.REQUEST_OTHERS_AD_ACCOUNT_SUCCESS_DESCRIPTION = V),
      (l.ASSIGN_AD_ACCOUNT_SUCCESS_HEADER = H),
      (l.ASSIGN_AD_ACCOUNT_SUCCESS_DESCRIPTION = G));
  },
  226,
);
