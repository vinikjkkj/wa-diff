__d(
  "MAIBAWhatsAppAccountSelector.entrypoint",
  ["JSResourceForInteraction", "MAIBAWhatsAppAccountSelectorQuery$Parameters"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      getPreloadProps: function (t) {
        return {
          queries: {
            queryReference: {
              parameters: r("MAIBAWhatsAppAccountSelectorQuery$Parameters"),
              variables: { businessID: t.businessID, searchTerm: null },
              options: { fetchPolicy: "network-only" },
            },
          },
        };
      },
      root: r("JSResourceForInteraction")(
        "MAIBAWhatsAppAccountSelector.react",
      ).__setRef("MAIBAWhatsAppAccountSelector.entrypoint"),
    };
    l.default = e;
  },
  98,
);
