__d(
  "AdsVideoUploadToastContentUtils",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      switch (e) {
        case "success":
          return s._(/*BTDS*/ "");
        case "error":
          return s._(/*BTDS*/ "");
      }
      return "";
    }
    function u(e) {
      switch (e) {
        case "success":
          return s._(/*BTDS*/ "");
        case "error":
          return s._(/*BTDS*/ "");
      }
      return null;
    }
    function c(e, t, n) {
      switch (e) {
        case "success":
          return s._(/*BTDS*/ "", [s._param("title", t)]);
        case "progress":
          return n === !0
            ? s._(/*BTDS*/ "", [s._param("title", t)])
            : s._(/*BTDS*/ "", [s._param("title", t)]);
        case "error":
          return s._(/*BTDS*/ "", [s._param("title", t)]);
      }
      return null;
    }
    ((l.getCTAButtonLabel = e),
      (l.getToastCardBody = u),
      (l.getToastCardHeader = c));
  },
  226,
);
