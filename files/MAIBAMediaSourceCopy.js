__d(
  "MAIBAMediaSourceCopy",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return String(s._(/*BTDS*/ ""));
    }
    function u() {
      return String(s._(/*BTDS*/ ""));
    }
    function c() {
      return String(s._(/*BTDS*/ ""));
    }
    function d(e, t) {
      switch (e) {
        case "recommend":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")),
          };
        case "website":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")),
          };
        case "upload":
          return {
            subtitle: String(s._(/*BTDS*/ "")),
            title: String(t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")),
          };
      }
    }
    ((l.getMediaSourceSectionHeading = e),
      (l.getPostDraftMediaSourceIntroduction = u),
      (l.getMediaSourceMenuHeading = c),
      (l.getMediaSourceOptionCopy = d));
  },
  226,
);
