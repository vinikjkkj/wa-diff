__d(
  "AdsAppExperienceEnrollmentReplyUtils",
  ["areEqual"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function u(e) {
      var t = s(e).data_sources;
      return Array.isArray(t) ? t.map(s) : t == null ? [] : null;
    }
    function c(t, n, o, a) {
      if (a == null) return t;
      var i = u(t),
        l = u(n),
        c = u(o);
      if (i == null || l == null || c == null) return t;
      var d = [].concat(i),
        m = function (n) {
          var t = d.filter(function (e) {
              return e.feature_name === n;
            }),
            o = l.filter(function (e) {
              return e.feature_name === n;
            }),
            a = c.filter(function (e) {
              return e.feature_name === n;
            });
          if (t.length > 1 || o.length > 1 || a.length !== 1) return 0;
          var i = o[0],
            u = a[0],
            m = t[0];
          if (
            (e || (e = r("areEqual")))(i, u) ||
            !(e || (e = r("areEqual")))(
              s(m).enroll_status,
              s(i).enroll_status,
            ) ||
            !(e || (e = r("areEqual")))(
              s(m).action_metadata,
              s(i).action_metadata,
            )
          )
            return 0;
          var p = babelHelpers.extends({}, s(m), {
            feature_name: n,
            enroll_status: u.enroll_status,
          });
          u.action_metadata == null
            ? delete p.action_metadata
            : (p.action_metadata = u.action_metadata);
          var _ = d.findIndex(function (e) {
            return e.feature_name === n;
          });
          _ < 0 ? d.push(p) : (d[_] = p);
        },
        p;
      for (var _ of a) p = m(_);
      return (e || (e = r("areEqual")))(i, d)
        ? t
        : babelHelpers.extends({}, s(t), { data_sources: d });
    }
    function d(t, n, o) {
      if (
        (e || (e = r("areEqual")))(n, o) ||
        !(e || (e = r("areEqual")))(s(t).enroll_status, s(n).enroll_status) ||
        !(e || (e = r("areEqual")))(s(t).action_metadata, s(n).action_metadata)
      )
        return t;
      var a = babelHelpers.extends({}, s(t), {
        enroll_status: s(o).enroll_status,
      });
      return (
        s(o).action_metadata == null
          ? delete a.action_metadata
          : (a.action_metadata = s(o).action_metadata),
        a
      );
    }
    ((l.mergeAppExperienceReply = c), (l.mergeAppExperienceLeafReply = d));
  },
  98,
);
