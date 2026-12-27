__d(
  "AdsPageMissingPagesContainerEntrypoint",
  ["AdsPageMissingPagesContainerQuery$Parameters", "JSResourceForInteraction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function (t) {
          return {
            queries: {
              AdsPageMissingPagesContainerQueryReference: {
                environmentProviderOptions: {},
                options: { fetchPolicy: "network-only" },
                parameters: r("AdsPageMissingPagesContainerQuery$Parameters"),
                variables: { adAccountID: t.adAccountID },
              },
            },
          };
        },
        root: r("JSResourceForInteraction")(
          "AdsPageMissingPagesContainer.react",
        ).__setRef("AdsPageMissingPagesContainerEntrypoint"),
      },
      s = e;
    l.default = s;
  },
  98,
);
