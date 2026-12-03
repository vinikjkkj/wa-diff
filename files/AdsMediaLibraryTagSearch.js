__d(
  "AdsMediaLibraryTagSearch",
  [
    "AdsManagerRelayEnvironment",
    "AdsMediaLibraryTagSearchMediaQuery.graphql",
    "AdsMediaLibraryTagSearchSuggestionsQuery.graphql",
    "RelayHooks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u =
        e !== void 0
          ? e
          : (e = n("AdsMediaLibraryTagSearchSuggestionsQuery.graphql")),
      c =
        s !== void 0
          ? s
          : (s = n("AdsMediaLibraryTagSearchMediaQuery.graphql"));
    function d(e, t, n) {
      return o("RelayHooks")
        .fetchQuery(e, u, { adAccountID: t, text: n })
        .toPromise()
        .then(function (e) {
          var t, n;
          return (t =
            e == null ||
            (n = e.node) == null ||
            (n = n.paymentAccount) == null ||
            (n = n.ad_account) == null
              ? void 0
              : n.media_library_tag_suggestions) != null
            ? t
            : [];
        });
    }
    function m(e, t, n, a) {
      return (
        a === void 0 && (a = !1),
        o("RelayHooks")
          .fetchQuery(r("AdsManagerRelayEnvironment"), c, {
            adAccountID: e,
            includeInternalImages: a,
            mediaType: n,
            tags: t,
          })
          .toPromise()
          .then(function (e) {
            var t, n;
            return (
              (t =
                e == null ||
                (n = e.node) == null ||
                (n = n.paymentAccount) == null ||
                (n = n.ad_account) == null
                  ? void 0
                  : n.media_library_media_with_tags) != null
                ? t
                : []
            ).map(function (e) {
              return e.media_key;
            });
          })
      );
    }
    ((l.fetchMediaLibraryTagSuggestions = d),
      (l.fetchMediaLibraryKeysWithTags = m));
  },
  98,
);
