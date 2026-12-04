__d(
  "WAWebBizBroadcastHomeCreateFromStrings",
  ["fbt", "intlNumUtils"],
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
      return s._(/*BTDS*/ "", [s._param("media section title", e)]);
    }
    function m() {
      return s._(/*BTDS*/ "");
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
    function g(e) {
      return s._(/*BTDS*/ "", [
        s._param("position", o("intlNumUtils").formatNumber(e)),
      ]);
    }
    function h(e) {
      return s._(/*BTDS*/ "", [
        s._param("position", o("intlNumUtils").formatNumber(e)),
      ]);
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    function b() {
      return s._(/*BTDS*/ "");
    }
    function v(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("position", o("intlNumUtils").formatNumber(e)),
        s._param("total number of images", o("intlNumUtils").formatNumber(t)),
      ]);
    }
    function S() {
      return s._(/*BTDS*/ "");
    }
    ((l.getConnectedAccountsMediaTitle = e),
      (l.getWhatsAppMediaTitle = u),
      (l.getSeeAllMediaLabel = c),
      (l.getSeeAllMediaAriaLabel = d),
      (l.getLoadingMediaLabel = m),
      (l.getMediaLoadErrorLabel = p),
      (l.getNoPostPhotosLabel = _),
      (l.getMoreMediaLoadErrorLabel = f),
      (l.getMediaTileLabel = g),
      (l.getMediaPostTileLabel = h),
      (l.getChoosePostPhotoTitle = y),
      (l.getPreviousPostPhotoLabel = C),
      (l.getNextPostPhotoLabel = b),
      (l.getPostPhotoPositionLabel = v),
      (l.getUsePostPhotoLabel = S));
  },
  226,
);
