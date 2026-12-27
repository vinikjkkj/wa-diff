__d(
  "GeoCASDBusinessLinkBlockingDisclosuresOIDCModalContainer_content.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [
        { kind: "RootArgument", name: "entry_point" },
        { kind: "RootArgument", name: "feature_link_flow_type" },
        { kind: "RootArgument", name: "link_flow_source" },
        { kind: "RootArgument", name: "product_type" },
      ],
      kind: "Fragment",
      metadata: null,
      name: "GeoCASDBusinessLinkBlockingDisclosuresOIDCModalContainer_content",
      selections: [
        {
          args: [
            {
              kind: "Variable",
              name: "entry_point",
              variableName: "entry_point",
            },
            {
              kind: "Variable",
              name: "feature_link_flow_type",
              variableName: "feature_link_flow_type",
            },
            {
              kind: "Variable",
              name: "link_flow_source",
              variableName: "link_flow_source",
            },
            {
              kind: "Variable",
              name: "product_type",
              variableName: "product_type",
            },
          ],
          kind: "FragmentSpread",
          name: "useCASDBusinessLinkBlockingDisclosuresContent_content",
        },
      ],
      type: "BLBlockingDisclosureContent",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
