__d(
  "AdsPersonalSettingsAdAccountMessagingControlsSubscriberPoolSelectorUtils",
  ["fbt", "GeoSelectorItem.react", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t, n) {
        var e = t === 0 && n === 0,
          r = t.toLocaleString(),
          o = n.toLocaleString();
        return e ? "" + o : r + " - " + o;
      },
      d = function (t, n, r, o, a) {
        return o != null && (a || r)
          ? s._(/*BTDS*/ "", [
              s._param("Customer base size range", c(t, n)),
              s._param("Owner business name", o),
            ])
          : s._(/*BTDS*/ "", [s._param("Customer base size range", c(t, n))]);
      };
    function m(e, t, n) {
      var o;
      n === void 0 && (n = !1);
      var a = e.id;
      if (a == null || e.name == null) return null;
      var i = (o = e.name) != null ? o : "",
        l = e.lower_bound,
        c = e.upper_bound,
        m = e.owning_business_id,
        p = t != null && m != null && String(t) !== String(m);
      return u.jsx(
        r("GeoSelectorItem.react"),
        {
          "data-testid": void 0,
          description: d(l, c, p, e.owning_business_name, n),
          label: s._(/*BTDS*/ "", [
            s._param(
              "WhatsApp Phone Number",
              i + " (" + (a != null ? a : "") + ")",
            ),
          ]),
          value: a,
        },
        a,
      );
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.getSubscriberPoolSelectorItem = m));
  },
  226,
);
