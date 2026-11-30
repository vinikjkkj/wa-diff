__d(
  "AdsCTXViewerNameTokens",
  ["fbt", "err", "fbs"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = Object.freeze({
        USER_FIRST_NAME: "user_first_name",
        USER_LAST_NAME: "user_last_name",
        USER_FULL_NAME: "user_full_name",
      }),
      u = [e.USER_FIRST_NAME, e.USER_LAST_NAME, e.USER_FULL_NAME];
    function c(e) {
      return "{{" + e + "}}";
    }
    function d(t) {
      switch (t) {
        case e.USER_FIRST_NAME:
          return r("fbs")._(/*BTDS*/ "");
        case e.USER_LAST_NAME:
          return r("fbs")._(/*BTDS*/ "");
        case e.USER_FULL_NAME:
          return r("fbs")._(/*BTDS*/ "");
        default:
          throw r("err")("Unlabelled CTX viewer-name token: %s", t);
      }
    }
    function m(t) {
      switch (t) {
        case e.USER_FIRST_NAME:
          return s._(/*BTDS*/ "");
        case e.USER_LAST_NAME:
          return s._(/*BTDS*/ "");
        case e.USER_FULL_NAME:
          return s._(/*BTDS*/ "");
        default:
          throw r("err")("Unlabelled CTX viewer-name token: %s", t);
      }
    }
    ((l.AdsCTXViewerNameToken = e),
      (l.ADS_CTX_VIEWER_NAME_TOKENS = u),
      (l.getAdsCTXViewerNameMacro = c),
      (l.getAdsCTXViewerNameChipLabel = d),
      (l.getAdsCTXViewerNameMenuLabel = m));
  },
  226,
);
