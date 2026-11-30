__d(
  "adsManagerGetAdObjectsNameFromObjectType",
  ["fbt", "AdFLEXConfig", "AdsObjectTypes", "FBLogger"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n) {
      n === void 0 && (n = {});
      var o = n,
        a = o.capitalize,
        i = a === void 0 ? !0 : a,
        l = o.tool,
        c =
          l != null
            ? r("AdFLEXConfig") == null
              ? void 0
              : r("AdFLEXConfig").getForTool(l)
            : r("AdFLEXConfig") == null
              ? void 0
              : r("AdFLEXConfig").get(),
        d =
          c == null || c.getObjectName == null
            ? void 0
            : c.getObjectName(e, t, n);
      if (d != null) return d;
      var m = !i;
      switch (e) {
        case r("AdsObjectTypes").ACCOUNT:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        case r("AdsObjectTypes").OPPORTUNITIES:
          return (
            r("FBLogger")("nes").warn(
              "Opportunites should not be used as ad object types",
            ),
            m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")
          );
        case r("AdsObjectTypes").PRIVACY_INFO_CENTER:
          return m ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        case r("AdsObjectTypes").CAMPAIGN:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        case r("AdsObjectTypes").CREATIVE:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        case r("AdsObjectTypes").ADGROUP:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        case r("AdsObjectTypes").AUDIENCE:
          return u(t, m, {
            pluralCapitalized: s._(/*BTDS*/ ""),
            pluralLowercase: s._(/*BTDS*/ ""),
            singularCapitalized: s._(/*BTDS*/ ""),
            singularLowercase: s._(/*BTDS*/ ""),
          });
        default:
          throw r("FBLogger")("ads").mustfixThrow("Invalid Object Type: %s", e);
      }
    }
    function u(e, t, n) {
      return e !== 1
        ? t
          ? n.pluralLowercase
          : n.pluralCapitalized
        : t
          ? n.singularLowercase
          : n.singularCapitalized;
    }
    l.default = e;
  },
  226,
);
