__d(
  "AdsPushModelStringConstants",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c() {
      return u.jsx("b", { children: s._(/*BTDS*/ "") });
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d() {
      return u.jsx("b", { children: s._(/*BTDS*/ "") });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = function () {
      return s._(/*BTDS*/ "", [s._param("related media string", c())]);
    };
    function p(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("number of opt in push ads", e),
        s._param("number of total push ads", t),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _() {
      return s._(/*BTDS*/ "");
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      return s._(/*BTDS*/ "");
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g() {
      return s._(/*BTDS*/ "");
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h() {
      return s._(/*BTDS*/ "");
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y() {
      return s._(/*BTDS*/ "");
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C() {
      return s._(/*BTDS*/ "");
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b() {
      return s._(/*BTDS*/ "");
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v() {
      return s._(/*BTDS*/ "");
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S() {
      return s._(/*BTDS*/ "", [
        s._param("related media string", c()),
        s._param("ad creative string", d()),
      ]);
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("source_ad_name", u.jsx("b", { children: e })),
        s._param("original_ad_link", t),
      ]);
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(t),
        s._param("Published items description", e),
        s._param("Push ads count", t),
      ]);
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
      return s._(/*BTDS*/ "");
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      return s._(/*BTDS*/ "", [s._param("conversion rate highlight", e)]);
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e) {
      return s._(/*BTDS*/ "", [s._param("recommended ads count", e)]);
    }
    ((x.displayName = x.name + " [from " + i.id + "]"),
      (l.getPushModelEntryTitle = m),
      (l.getPushModelEntryDescription = p),
      (l.getPushModelSelectAllCheckboxLabel = _),
      (l.getPushModelPopoverAdNameLabel = f),
      (l.getPushModelPopoverCampaignNameLabel = g),
      (l.getPushModelPopoverCampaignLabel = h),
      (l.getPushModelPopoverDestinationLabel = y),
      (l.getPushModelPopoverPrimaryLabel = C),
      (l.getPushModelPopoverHeadlineLabel = b),
      (l.getPushModelPopoverViewAdLabel = v),
      (l.getPushModelPopoverDescription = S),
      (l.getPushModelOriginalAdText = R),
      (l.getPushModelDestinationEditBannerDescription = L),
      (l.getPushModelPublishSuccessBody = E),
      (l.getPushModelPublishProgressLabel = k),
      (l.getPushModelGuidanceHeader = I),
      (l.getPushModelConversionRateHighlight = T),
      (l.getPushModelGuidanceDescription = D),
      (l.getPushModelGuidanceCTA = x));
  },
  226,
);
