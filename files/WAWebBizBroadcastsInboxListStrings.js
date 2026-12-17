__d(
  "WAWebBizBroadcastsInboxListStrings",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function c(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(e, "number"),
        s._param("last send date", t),
      ]);
    }
    function d() {
      return s._(/*BTDS*/ "");
    }
    ((l.getInboxListsHeading = e),
      (l.getInboxListsToggleLabel = u),
      (l.getInboxListLastSentLabel = c),
      (l.getInboxListMinimumRecipientsReason = d));
  },
  226,
);
