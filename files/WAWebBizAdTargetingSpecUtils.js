__d(
  "WAWebBizAdTargetingSpecUtils",
  ["fbt", "WAWebCompactMapString", "WAWebCountriesNativeCountryNames"],
  function (t, n, r, o, a, i, l, s) {
    var e = ", ",
      u = 1,
      c = 2;
    function d(e) {
      var t = r("WAWebCountriesNativeCountryNames")[e];
      return t != null ? t : e;
    }
    function m(t) {
      var n,
        r = t.name;
      if (r == null) return null;
      var o = [r],
        a = t.region;
      a != null && !r.includes(a) && o.push(a);
      var i =
        (n = t.country_name) != null
          ? n
          : t.country != null
            ? d(t.country)
            : null;
      return (i != null && !r.includes(i) && o.push(i), o.join(e));
    }
    function p(t) {
      var n,
        r = t.name;
      if (r == null) return null;
      var o = [r],
        a =
          (n = t.country_name) != null
            ? n
            : t.country != null
              ? d(t.country)
              : null;
      return (a != null && !r.includes(a) && o.push(a), o.join(e));
    }
    function _(e) {
      var t;
      return (t = e.name) != null ? t : e.key;
    }
    function f(t) {
      var n,
        r,
        o,
        a = [],
        i = (n = t.name) != null ? n : t.address_string;
      (i != null && a.push(i),
        t.primary_city != null && a.push(t.primary_city),
        t.region != null && a.push(t.region));
      var l =
        (r =
          (o = t.country_name) != null
            ? o
            : t.country_code != null
              ? d(t.country_code)
              : null) != null
          ? r
          : t.country != null
            ? d(t.country)
            : null;
      if ((l != null && a.push(l), a.length === 0)) return null;
      var s = a.join(e);
      if (t.radius != null) {
        var u = t.distance_unit === "mile" ? "mi" : "km";
        s += e + "+" + t.radius + " " + u;
      }
      return s;
    }
    function g(t) {
      var n = t.name;
      if (n == null) return null;
      var r = [n];
      return (
        t.region != null && r.push(t.region),
        t.country_name != null && r.push(t.country_name),
        r.join(e)
      );
    }
    function h(t) {
      var n = t.name;
      if (n == null) return null;
      var r = [n];
      return (
        t.region != null && r.push(t.region),
        t.country_name != null && r.push(t.country_name),
        r.join(e)
      );
    }
    function y(e) {
      return e === u ? s._(/*BTDS*/ "") : e === c ? s._(/*BTDS*/ "") : null;
    }
    function C(e, t, n) {
      t == null ||
        t.forEach(function (t) {
          var r = n(t);
          r != null && e.push(r);
        });
    }
    function b(t) {
      var n,
        r = t == null ? void 0 : t.geo_locations;
      if (r == null) return null;
      var o = [];
      return (
        C(o, r.cities, m),
        C(o, r.regions, p),
        (n = r.countries) == null ||
          n.forEach(function (e) {
            o.push(d(e));
          }),
        C(o, r.country_groups, _),
        C(o, r.custom_locations, f),
        C(o, r.zips, g),
        C(o, r.neighborhoods, h),
        o.length > 0 ? o.join(e) : null
      );
    }
    function v(t) {
      var n,
        o =
          t == null || (n = t.flexible_spec) == null || (n = n[0]) == null
            ? void 0
            : n.interests;
      if (o == null || o.length === 0) return null;
      var a = r("WAWebCompactMapString")(o, function (e) {
        return e.name;
      });
      return a.length > 0 ? a.join(e) : null;
    }
    ((l.GENDER_CODE_MALE = u),
      (l.GENDER_CODE_FEMALE = c),
      (l.getGenderLabel = y),
      (l.getLocationString = b),
      (l.getInterestsString = v));
  },
  226,
);
