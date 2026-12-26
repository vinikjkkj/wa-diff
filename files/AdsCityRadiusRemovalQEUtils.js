__d(
  "AdsCityRadiusRemovalQEUtils",
  ["AdsCityRadiusRemovalSensitiveVertical", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("5542") === !0;
    }
    function s() {
      return r("qex")._("5543") === !0;
    }
    function u(t) {
      t && e();
    }
    function c(t, n) {
      var r = (t != null ? t : []).filter(function (e) {
        return e != null && typeof e.key == "string" && e.key !== "";
      });
      if (r.length !== 0) {
        var o = r.some(function (e) {
            return (e == null ? void 0 : e.radius) != null && e.radius > 0;
          }),
          a = d();
        if (!(!o && a && !g(n) && !b())) {
          var i = e();
          !a || (o && i) || (!f(n) && !o && C());
        }
      }
    }
    function d() {
      return r("gkx")("21239");
    }
    function m() {
      var e = r(
        "AdsCityRadiusRemovalSensitiveVertical",
      ).held_out_regulated_categories;
      return e != null ? e : [];
    }
    function p(e) {
      var t = m();
      return (e != null ? e : []).some(function (e) {
        return t.includes(e);
      });
    }
    function _(e) {
      return (
        r("AdsCityRadiusRemovalSensitiveVertical").is_held_out_of_ga === !0 ||
        p(e)
      );
    }
    function f(e) {
      return !_(e) && r("gkx")("1064");
    }
    function g(e) {
      return !_(e) && r("gkx")("11738");
    }
    function h() {
      return m().length > 0;
    }
    function y(e) {
      return e.length === 0
        ? null
        : e.every(p)
          ? Array.from(
              new Set(
                e.flatMap(function (e) {
                  return e != null ? e : [];
                }),
              ),
            )
          : [];
    }
    function C() {
      return r("gkx")("1071");
    }
    function b() {
      return r("gkx")("12189");
    }
    function v(e) {
      return f(e);
    }
    function S(e) {
      return g(e);
    }
    function R(e, t) {
      var n = e.filter(function (e) {
        return (
          e != null &&
          (e.key !== void 0
            ? typeof e.key == "string" && e.key !== ""
            : e.radius !== void 0)
        );
      });
      if (n.length === 0) return null;
      var r = n.some(function (e) {
        return (e == null ? void 0 : e.radius) != null && e.radius > 0;
      });
      return r && s()
        ? "has_radius"
        : d()
          ? g(t)
            ? r
              ? "has_radius"
              : "removed"
            : !r && b() && s()
              ? "upcoming"
              : null
          : !r && s()
            ? "removed"
            : null;
    }
    function L(e, t, n) {
      var r;
      return e !== !0
        ? null
        : R((r = t == null ? void 0 : t.cities) != null ? r : [], n);
    }
    ((l.isInCityRadiusRemovalQETreatment = e),
      (l.isInCityRadiusRemovalQETreatmentSilent = s),
      (l.exposeCityRadiusRemovalEncounter = u),
      (l.exposeCityRadiusRemovalGuidanceEncounter = c),
      (l.isCityRadiusRemovalHoldingOutRegulatedCategories = h),
      (l.combineCityRadiusRemovalRegulatedCategories = y),
      (l.isCityRadiusRemovalInEffect = v),
      (l.isCityRadiusRemovalInEffectSilent = S),
      (l.getCityRadiusRemovalGuidanceVariant = R),
      (l.getSavedAudienceCityRadiusRemovalGuidanceVariant = L));
  },
  98,
);
