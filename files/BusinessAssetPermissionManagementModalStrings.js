__d(
  "BusinessAssetPermissionManagementModalStrings",
  ["fbt", "BusinessAssetTypeLabel$FbtEnum"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t, n, r, o, a, i) {
      return r === !0 && t === "WHATSAPP_BUSINESS_ACCOUNT" && a === !0
        ? c(o)
        : t === "WHATSAPP_BUSINESS_ACCOUNT" && a === !0
          ? d(n)
          : m(t, n, i);
    };
    function u(e) {
      var t = e.assetName,
        n = e.assetType,
        r = e.businessPresenceIdentifier,
        o = e.displayPhoneNumber;
      return {
        businessPresence: function () {
          return c(r);
        },
        fallback: function () {
          return m(n, t, o);
        },
        messaging: function () {
          return d(t);
        },
      };
    }
    function c(e) {
      return s._(/*BTDS*/ "", [s._param("asset name", e)]);
    }
    function d(e) {
      return s._(/*BTDS*/ "", [s._param("asset name", e)]);
    }
    function m(e, t, n) {
      return e === "WHATSAPP_ACCOUNT"
        ? s._(/*BTDS*/ "", [s._param("asset name", n != null ? n : t)])
        : s._(/*BTDS*/ "", [
            s._enum(e, r("BusinessAssetTypeLabel$FbtEnum")),
            s._param("asset name", t),
          ]);
    }
    var p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ "");
    ((l.getModalHeaderDescription = e),
      (l.getModalHeaderDescriptionBranches = u),
      (l.MODAL_HEADER_TITLE = p),
      (l.VIEW_HEADER_TITLE = _),
      (l.REMOVE_ACCESS_BUTTON_LABEL = f));
  },
  226,
);
