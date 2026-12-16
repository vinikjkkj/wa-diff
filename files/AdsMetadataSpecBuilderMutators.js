__d(
  "AdsMetadataSpecBuilderMutators",
  ["invariant", "AdsAdgroupRecordAccessors", "AdsMutators", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
          .website_media_spec.delete,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.scope.set(t),
      )(e);
    }
    function u(t) {
      return e(t, "DATA_UNAVAILABLE");
    }
    function c(t) {
      return e(t, "NEVER_FETCHED");
    }
    function d(e) {
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.creative_sourcing_spec.website_media_spec.delete(e);
    }
    function m(e) {
      var t;
      return (t = e.creative) == null || (t = t.creative_sourcing_spec) == null
        ? void 0
        : t.website_media_spec;
    }
    function p(e, t) {
      var n, a, i;
      t === void 0 && (t = {});
      var l = m(e),
        s = t.status,
        u = t.type;
      if (
        s == null &&
        ((s = l == null ? void 0 : l.enroll_status), s != null)
      ) {
        var c;
        u =
          u != null
            ? u
            : l == null || (c = l.action_metadata) == null
              ? void 0
              : c.type;
      }
      ((s = s != null ? s : "OPT_OUT"), (u = u != null ? u : "DEFAULT"));
      var d = (n = t.media) != null ? n : l == null ? void 0 : l.media,
        p =
          (a = t.imageClusters) != null
            ? a
            : l == null
              ? void 0
              : l.image_clusters,
        _ =
          (i = t.hadImpression) != null
            ? i
            : l == null
              ? void 0
              : l.adex_had_impression,
        f = s === "OPT_IN",
        g =
          f &&
          (d == null || d.isEmpty()) &&
          (t.media != null ||
            (l == null ? void 0 : l.scope) === "TRANSIENT_DOWNLOAD_ERRORS")
            ? "TRANSIENT_DOWNLOAD_ERRORS"
            : "HAS_DATA",
        h = f && g === "HAS_DATA";
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
          .website_media_spec.delete,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.scope.set(g),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.enroll_status.set(
          s,
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.action_metadata.type.set(
          u,
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.media.set(
          h && d != null ? d : r("immutable").List(),
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.image_clusters.set(
          h && p != null ? p : r("immutable").List(),
        ),
        _ != null
          ? r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.website_media_spec.adex_had_impression.set(
              _,
            )
          : function (e) {
              return e;
            },
      )(e);
    }
    function _(e, t, n) {
      t.trim() !== "" || s(0, 193790);
      var a = n.hadImpression,
        i = n.imageClusters,
        l = n.media,
        u = n.scope,
        c = n.status,
        d = n.type;
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
          .website_media_spec.delete,
        c != null
          ? r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.website_media_spec.enroll_status.set(
              c,
            )
          : function (e) {
              return e;
            },
        d != null
          ? r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.website_media_spec.action_metadata.type.set(
              d,
            )
          : function (e) {
              return e;
            },
        u != null
          ? r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.website_media_spec.scope.set(u)
          : function (e) {
              return e;
            },
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.media.set(l),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.image_clusters.set(
          i,
        ),
        a != null
          ? r(
              "AdsAdgroupRecordAccessors",
            ).creative.creative_sourcing_spec.website_media_spec.adex_had_impression.set(
              a,
            )
          : function (e) {
              return e;
            },
      )(e);
    }
    var f = {
      buildDataAvailableSpec: p,
      buildDataUnavailable: u,
      buildIneligibleSpec: d,
      buildNeverFetchedSpec: c,
      buildSpec__WITH_EXCEPTION: _,
    };
    l.WebsiteMediaSpecBuilder = f;
  },
  98,
);
