__d(
  "PageNameCheckerErrorMessages",
  ["fbt", "FDSLink.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = u.jsx(r("FDSLink.react"), {
        color_DEPRECATED: "highlight",
        href: "/help/1644118259243888",
        target: "_blank",
        children: c,
      });
    function m(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("character-limit", t),
      ]);
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("Learn More", d),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("character-limit", t),
      ]);
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("suggested_page_name", t),
        s._param("Learn More", d),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("Learn More", d),
      ]);
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      var t = s._(/*BTDS*/ ""),
        n = u.jsx(r("FDSLink.react"), {
          color_DEPRECATED: "highlight",
          href: "/help/1644118259243888",
          target: "_blank",
          children: t,
        });
      return s._(/*BTDS*/ "", [
        s._param("page-name", e),
        s._param("guideline-link", n),
      ]);
    }
    ((h.displayName = h.name + " [from " + i.id + "]"),
      (l.name_too_long = m),
      (l.name_contains_facebook = p),
      (l.name_too_many_words = _),
      (l.suggest_name = f),
      (l.suggest_name_with_unoffical_prefix = g),
      (l.generic_review_guidelines = h));
  },
  226,
);
