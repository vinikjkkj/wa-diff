__d(
  "WAWebBizBroadcastsInboxListStrings",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function m(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(e, "number"),
        s._param("last send date", t),
      ]);
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f() {
      return s._(/*BTDS*/ "");
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    ((l.getInboxListsHeading = e),
      (l.getInboxListsLoadingMessage = u),
      (l.getInboxListsLoadFailedMessage = c),
      (l.getInboxListsToggleLabel = d),
      (l.getInboxListLastSentLabel = m),
      (l.getInboxListUnavailableReason = p),
      (l.getInboxListMinimumRecipientsReason = _),
      (l.getInboxListAudienceRosterChangedNotice = f),
      (l.getInboxListAudienceSaveError = g));
  },
  226,
);
