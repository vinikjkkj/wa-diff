__d(
  "AdsUserSettingsProductsCooldownShadowLogger",
  ["ODS", "URI", "requireWeak"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "pe_products_cooldown_overlay_shadow";
    function c(e) {
      (s || (s = o("ODS"))).bumpEntityKey(7720, u, e);
    }
    var d = new Set();
    function m() {
      var t,
        n = (e || (e = r("URI"))).getRequestURI().getQueryData(),
        o = (t = n.adgroup_id) != null ? t : n.selected_ad_ids;
      return typeof o == "string" && /^\d+$/.test(o) ? o : null;
    }
    function p(e, t) {
      try {
        var n = m(),
          o = e + "." + t + "." + (n != null ? n : "");
        if (d.has(o)) return;
        (d.add(o),
          r("requireWeak")("AdsALCustomEvent", function (r) {
            var o = r.AdsALCustomEventLogger;
            try {
              o.log("pe_cooldown_shadow__comparison", {
                bool: { "pe_cooldown_shadow:differs": t !== "with_writes" },
                string: babelHelpers.extends(
                  {},
                  n != null ? { adgroup_id: n } : null,
                  {
                    "pe_cooldown_shadow:kind": t,
                    "pe_cooldown_shadow:site": e,
                  },
                ),
              });
            } catch (e) {}
          }));
      } catch (e) {}
    }
    function _() {
      d.clear();
    }
    function f(e, t) {
      try {
        t();
      } catch (t) {
        try {
          c(e + ".error");
        } catch (e) {}
      }
    }
    function g(e, t, n, r, o) {
      (c(e + ".total"),
        o && (c(e + ".total_with_writes"), p(e, "with_writes")));
      var a = new Set();
      (n.forEach(function (e, n) {
        var o = t.get(n);
        o == null
          ? a.add("new_keeps_stamp")
          : o !== e &&
            a.add(
              r.get(n) === e
                ? "new_changes_stamp_own_write"
                : "new_changes_stamp_unexplained",
            );
      }),
        t.forEach(function (e, t) {
          n.has(t) ||
            a.add(
              r.has(t) && r.get(t) == null
                ? "new_drops_stamp_own_clear"
                : "new_drops_stamp_unexplained",
            );
        }),
        a.size !== 0 &&
          (c(e + ".differs"),
          a.forEach(function (t) {
            (c(e + "." + t), p(e, t));
          })));
    }
    ((l.resetProductsCooldownShadowEventsForTesting = _),
      (l.runProductsCooldownShadow = f),
      (l.logProductsCooldownShadowDelta = g));
  },
  98,
);
