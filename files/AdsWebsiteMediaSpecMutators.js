__d(
  "AdsWebsiteMediaSpecMutators",
  [
    "AdsAdgroupRecordAccessors",
    "AdsMetadataSpecBuilderMutators",
    "AdsMutators",
    "getWebsiteMediaScopeHadData",
    "immutable",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("AdsMutators").chain(
        r("AdsAdgroupRecordAccessors").creative.creative_sourcing_spec
          .website_media_spec.delete,
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.adex_had_data.set(
          !1,
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.creative_sourcing_spec.website_media_spec.adex_had_impression.set(
          !1,
        ),
      )(e);
    }
    function s(e) {
      return r("justknobx")._("7643")
        ? e
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.website_media_spec.adex_had_data.set(
            !0,
          )(e);
    }
    function u(e, t) {
      var n = t.actionType,
        a = t.enrollStatus,
        i = t.hadImpression,
        l = t.imageClusters,
        s = t.media,
        u = t.scope;
      return u == null
        ? o(
            "AdsMetadataSpecBuilderMutators",
          ).WebsiteMediaSpecBuilder.buildIneligibleSpec(
            e,
            "saveWebsiteMediaFromModal",
          )
        : u === "DATA_UNAVAILABLE"
          ? o(
              "AdsMetadataSpecBuilderMutators",
            ).WebsiteMediaSpecBuilder.buildDataUnavailable(
              e,
              "saveWebsiteMediaFromModal",
            )
          : u === "NEVER_FETCHED"
            ? o(
                "AdsMetadataSpecBuilderMutators",
              ).WebsiteMediaSpecBuilder.buildNeverFetchedSpec(
                e,
                "saveWebsiteMediaFromModal",
              )
            : r("getWebsiteMediaScopeHadData")(u) !== !0
              ? o(
                  "AdsMetadataSpecBuilderMutators",
                ).WebsiteMediaSpecBuilder.buildSpec__WITH_EXCEPTION(
                  e,
                  "A Creative setup save that knows neither media nor a crawl result keeps a persisted UNKNOWN scope (modal save UNKNOWN exception)",
                  {
                    hadImpression: i,
                    imageClusters: r("immutable").List(),
                    media: r("immutable").List(),
                    scope: u,
                    status: null,
                    type: null,
                  },
                  "saveWebsiteMediaFromModal",
                )
              : a === "OPT_IN" && s.isEmpty() && n != null && n !== "DEFAULT"
                ? o(
                    "AdsMetadataSpecBuilderMutators",
                  ).WebsiteMediaSpecBuilder.buildSpec__WITH_EXCEPTION(
                    e,
                    "An opt-in the advertiser saved in Creative setup with no media selected keeps OPT_IN with empty media (modal save R5 exception)",
                    {
                      hadImpression: i,
                      imageClusters: l != null ? l : r("immutable").List(),
                      media: s,
                      scope: u,
                      status: a,
                      type: n,
                    },
                    "saveWebsiteMediaFromModal",
                  )
                : o(
                    "AdsMetadataSpecBuilderMutators",
                  ).WebsiteMediaSpecBuilder.buildDataAvailableSpec(
                    o(
                      "AdsMetadataSpecBuilderMutators",
                    ).WebsiteMediaSpecBuilder.buildIneligibleSpec(
                      e,
                      "saveWebsiteMediaFromModal",
                    ),
                    {
                      hadImpression: i,
                      imageClusters: l,
                      media:
                        !s.isEmpty() || u === "TRANSIENT_DOWNLOAD_ERRORS"
                          ? s
                          : null,
                      status: a,
                      type: n,
                    },
                    "saveWebsiteMediaFromModal",
                  );
    }
    ((l.resetWebsiteMediaSpec = e),
      (l.markLegacyWebsiteMediaHadData = s),
      (l.saveWebsiteMediaFromModal = u));
  },
  98,
);
