__d(
  "MAIBAPBCContextualSupportCardCopy",
  ["errorCode", "fbt"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e) {
      return e === 2446880
        ? { label: u._(/*BTDS*/ ""), response: u._(/*BTDS*/ "") }
        : e === 1443121
          ? { label: u._(/*BTDS*/ ""), response: u._(/*BTDS*/ "") }
          : e === 2061006
            ? { label: u._(/*BTDS*/ ""), response: u._(/*BTDS*/ "") }
            : null;
    }
    function c(t) {
      var n;
      return (n = e(t)) == null ? void 0 : n.label.toString();
    }
    ((l.getPBCContextualSupportCardCopy = e),
      (l.getPBCContextualSupportCardLabel = c));
  },
  226,
);
