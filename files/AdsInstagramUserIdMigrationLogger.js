__d(
  "AdsInstagramUserIdMigrationLogger",
  [
    "AdsALCustomEvent",
    "AdsIGIDParityLoggingGate",
    "AdsInstagramUserIdMigrationUtils",
    "ErrorNormalizeUtils",
    "FBLogger",
    "ODS",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["creative_unchanged", "creative_unavailable"],
      u = "igid_v2_migration",
      c = ["both_present", "v1_only", "v2_only", "both_absent"],
      d = 8;
    function m() {
      for (
        var e = p(), t = _(), n = 0;
        n < e.length && n < t.length && f(e[n]) === f(t[n]);
      )
        n++;
      var r = e.slice(n + 2);
      return n >= t.length || r.length === 0
        ? null
        : r
            .slice(0, d)
            .map(function (e) {
              var t;
              return (t = e.text) != null ? t : "";
            })
            .join("\n");
    }
    function p() {
      return r("ErrorNormalizeUtils").normalizeError(
        r("err")("igid_v2 write parity caller trace"),
      ).stackFrames;
    }
    function _() {
      return p();
    }
    function f(e) {
      var t, n, r, o;
      return (
        ((t = e.script) != null ? t : "") +
        ":" +
        String((n = e.line) != null ? n : "") +
        ":" +
        String((r = e.column) != null ? r : "") +
        ":" +
        ((o = e.text) != null ? o : "")
      );
    }
    function g(e, t) {
      var n = o("AdsInstagramUserIdMigrationUtils").hasIGIDV1(e),
        r = o("AdsInstagramUserIdMigrationUtils").isInstagramID(t);
      return n && r
        ? "both_present"
        : n
          ? "v1_only"
          : r
            ? "v2_only"
            : "both_absent";
    }
    function h(e) {
      return e === "creative" ? "creative" : "creative_object_story_spec";
    }
    function y(t, n, r, a) {
      (e || (e = o("ODS"))).bumpEntityKey(68, u, t + "." + h(n) + "." + r, a);
    }
    function C(e, t, n, r, a) {
      var i,
        l,
        s = g(r, a);
      if (
        (c.forEach(function (e) {
          return y(t, n, e, 0);
        }),
        y(t, n, s, 1),
        !(s === "both_present" || s === "both_absent"))
      ) {
        var u =
          ((i = {}),
          (i.adgroup_id = e.adgroupID),
          (i["igid_v2:field_path"] = n),
          (i["igid_v2:id_source"] = t),
          (i["igid_v2:verdict"] = s),
          i);
        (e.adAccountID != null && (u.ad_account_id = e.adAccountID),
          e.fragmentID != null && (u["igid_v2:fragment_id"] = e.fragmentID),
          o("AdsALCustomEvent").AdsALCustomEventLogger.log(
            "ig_user_id_v2_parity_spec",
            {
              bool: ((l = {}), (l["igid_v2:is_edit"] = e.isEdit), l),
              string: u,
            },
          ));
      }
    }
    function b(e, t, n) {
      (C(e, t, "creative", n.creativeV1, n.creativeV2),
        C(
          e,
          t,
          "creative.object_story_spec",
          n.objectStorySpecV1,
          n.objectStorySpecV2,
        ));
    }
    function v(t) {
      var n;
      if (o("AdsIGIDParityLoggingGate").isIGIDParityLoggingEnabled()) {
        t.sent != null && b(t, "sent_fragment", t.sent);
        var r =
          t.sent == null
            ? (n = t.sentMissingReason) != null
              ? n
              : "creative_unchanged"
            : null;
        (s.forEach(function (t) {
          return (e || (e = o("ODS"))).bumpEntityKey(
            68,
            u,
            "sent_fragment.coverage." + t,
            t === r ? 1 : 0,
          );
        }),
          t.published != null && b(t, "published_object", t.published));
      }
    }
    function S(e) {
      var t;
      if (o("AdsIGIDParityLoggingGate").isIGIDParityLoggingEnabled()) {
        var n = g(e.igidV1, e.igidV2);
        if (n === "v1_only") {
          var r =
              o("AdsInstagramUserIdMigrationUtils").isInstagramID(e.igidV1) &&
              o("AdsInstagramUserIdMigrationUtils").isInstagramID(
                e.previousIGIDV2,
              )
                ? "v2_cleared_on_write"
                : n,
            a = ((t = {}), (t["igid_v2:verdict"] = r), t);
          e.fieldPath != null && (a["igid_v2:field_path"] = e.fieldPath);
          var i = m();
          (i != null && (a["igid_v2:caller_trace"] = i),
            o("AdsALCustomEvent").AdsALCustomEventLogger.log(
              "ig_user_id_v2_parity_util",
              { string: a },
            ));
        }
      }
    }
    function R(e, t) {
      return e != null && typeof e == "object" && !Array.isArray(e)
        ? e[t]
        : void 0;
    }
    function L(e) {
      return typeof e == "string" ? e : typeof e == "number" ? String(e) : null;
    }
    function E(e) {
      if (!Array.isArray(e)) return [];
      var t = e.find(function (e) {
          return R(e, "field") === "creative";
        }),
        n = R(t, "new_value");
      if (typeof n == "string")
        try {
          n = JSON.parse(n);
        } catch (e) {
          return [];
        }
      var r = [];
      return (
        o("AdsInstagramUserIdMigrationUtils").isBlankIGIDV2(
          L(R(n, "instagram_user_id")),
        ) && r.push("creative"),
        o("AdsInstagramUserIdMigrationUtils").isBlankIGIDV2(
          L(R(R(n, "object_story_spec"), "instagram_user_id")),
        ) && r.push("creative.object_story_spec"),
        r
      );
    }
    function k(t, n) {
      var a, i;
      if (o("AdsIGIDParityLoggingGate").isIGIDParityLoggingEnabled()) {
        var l = E(t);
        l.length !== 0 &&
          (l.forEach(function (t) {
            return (e || (e = o("ODS"))).bumpEntityKey(
              68,
              u,
              "request." + h(t) + ".blank_v2",
              1,
            );
          }),
          r("FBLogger")("ads").warn(
            "[IGIDv2] An ad draft fragment (action %s, source %s) sends a blank instagram_user_id at %s. Send no V2 instead of an empty or 0 V2.",
            (a = n.action) != null ? a : "unknown",
            (i = n.source) != null ? i : "unknown",
            l.join(", "),
          ));
      }
    }
    ((l.isIGIDParityLoggingEnabled = o(
      "AdsIGIDParityLoggingGate",
    ).isIGIDParityLoggingEnabled),
      (l.getIGIDParityVerdict = g),
      (l.logIGIDSpecParity = v),
      (l.logIGIDWriteParity = S),
      (l.getBlankIGIDV2FieldPaths = E),
      (l.logBlankIGIDV2InFragmentValues = k));
  },
  98,
);
