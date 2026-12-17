__d(
  "AdsMetadataSpecBuilderMutators",
  ["invariant", "AdsAdgroupRecordAccessors", "AdsMutators", "ODS", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = "scj_metadata_spec_builder_js",
      c = "website_media_spec";
    function d(e) {
      var t;
      return (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
        ? void 0
        : t.website_media_spec;
    }
    function m(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l = d(e);
      return l == null
        ? "no_spec.no_status.no_type.no_media"
        : [
            String((t = l.scope) != null ? t : "no_scope").toLowerCase(),
            String(
              (n = l.enroll_status) != null ? n : "no_status",
            ).toLowerCase(),
            String(
              (r = (o = l.action_metadata) == null ? void 0 : o.type) != null
                ? r
                : "no_type",
            ).toLowerCase(),
            ((a = (i = l.media) == null ? void 0 : i.size) != null ? a : 0) > 0
              ? "media"
              : "no_media",
          ].join(".");
    }
    function p(e) {
      var t,
        n,
        r,
        o = d(e);
      if (o == null) return !0;
      var a = o.enroll_status,
        i = (t = o.action_metadata) == null ? void 0 : t.type,
        l = ((n = (r = o.media) == null ? void 0 : r.size) != null ? n : 0) > 0,
        s = o.scope;
      return s === "DATA_UNAVAILABLE" || s === "NEVER_FETCHED"
        ? a == null && i == null && !l
        : s === "HAS_DATA"
          ? a == null || i == null
            ? !1
            : a === "OPT_IN"
              ? !0
              : !l && i !== "BACKFILL" && i !== "DUPLICATION_UPGRADE"
          : s === "TRANSIENT_DOWNLOAD_ERRORS"
            ? a === "OPT_IN" && i != null && !l
            : !1;
    }
    function _(t, n, r, a) {
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          6304,
          u,
          [
            c,
            t,
            a != null ? a : "unknown_writer",
            "before",
            m(n),
            "after",
            m(r),
            p(r) ? "valid" : "invalid",
          ].join("."),
        ),
        r
      );
    }
    function f(e, t) {
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
          .website_media_spec.delete,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.scope.set(t),
      )(e);
    }
    function g(e, t) {
      return _("buildDataUnavailable", e, f(e, "DATA_UNAVAILABLE"), t);
    }
    function h(e, t) {
      return _("buildNeverFetchedSpec", e, f(e, "NEVER_FETCHED"), t);
    }
    function y(e, t) {
      return _(
        "buildIneligibleSpec",
        e,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.delete(e),
        t,
      );
    }
    function C(e, t, n) {
      var a, i, l;
      t === void 0 && (t = {});
      var s = d(e),
        u = t.status,
        c = t.type;
      if (
        u == null &&
        ((u = s == null ? void 0 : s.enroll_status), u != null)
      ) {
        var m;
        c =
          c != null
            ? c
            : s == null || (m = s.action_metadata) == null
              ? void 0
              : m.type;
      }
      ((u = u != null ? u : "OPT_OUT"), (c = c != null ? c : "DEFAULT"));
      var p = (a = t.media) != null ? a : s == null ? void 0 : s.media,
        f =
          (i = t.imageClusters) != null
            ? i
            : s == null
              ? void 0
              : s.image_clusters,
        g =
          (l = t.hadImpression) != null
            ? l
            : s == null
              ? void 0
              : s.adex_had_impression,
        h = u === "OPT_IN",
        y =
          h &&
          (p == null || p.isEmpty()) &&
          (t.media != null ||
            (s == null ? void 0 : s.scope) === "TRANSIENT_DOWNLOAD_ERRORS")
            ? "TRANSIENT_DOWNLOAD_ERRORS"
            : "HAS_DATA",
        C = h && y === "HAS_DATA",
        b = o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
            .website_media_spec.delete,
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.scope.set(y),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.enroll_status.set(
            u,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.action_metadata.type.set(
            c,
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.media.set(
            C && p != null ? p : r("immutable").List(),
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.image_clusters.set(
            C && f != null ? f : r("immutable").List(),
          ),
          g != null
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.creative_sourcing_spec.website_media_spec.adex_had_impression.set(
                g,
              )
            : function (e) {
                return e;
              },
        )(e);
      return _("buildDataAvailableSpec", e, b, n);
    }
    function b(e, t, n, a) {
      t.trim() !== "" || s(0, 193790);
      var i = n.hadImpression,
        l = n.imageClusters,
        u = n.media,
        c = n.scope,
        d = n.status,
        m = n.type,
        p = o("AdsMutators").chain(
          r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
            .website_media_spec.delete,
          d != null
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.creative_sourcing_spec.website_media_spec.enroll_status.set(
                d,
              )
            : function (e) {
                return e;
              },
          m != null
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.creative_sourcing_spec.website_media_spec.action_metadata.type.set(
                m,
              )
            : function (e) {
                return e;
              },
          c != null
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.creative_sourcing_spec.website_media_spec.scope.set(c)
            : function (e) {
                return e;
              },
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.media.set(u),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.image_clusters.set(
            l,
          ),
          i != null
            ? r(
                "AdsAdgroupRecordAccessors",
              ).creative.creative_sourcing_spec.website_media_spec.adex_had_impression.set(
                i,
              )
            : function (e) {
                return e;
              },
        )(e);
      return _("buildSpec__WITH_EXCEPTION", e, p, a);
    }
    var v = {
      buildDataAvailableSpec: C,
      buildDataUnavailable: g,
      buildIneligibleSpec: y,
      buildNeverFetchedSpec: h,
      buildSpec__WITH_EXCEPTION: b,
    };
    l.WebsiteMediaSpecBuilder = v;
  },
  98,
);
