__d(
  "BizKitPermissionTasksForInstagramAccountAssetType_business.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: null,
      name: "BizKitPermissionTasksForInstagramAccountAssetType_business",
      selections: [
        {
          alias: null,
          args: null,
          concreteType: "BusinessUser",
          kind: "LinkedField",
          name: "business_user_for_viewer",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "backed_user_type",
              storageKey: null,
            },
            {
              alias: "isViewerIGMultiAdminOwner",
              args: null,
              kind: "ScalarField",
              name: "is_ig_multi_admin_owner",
              storageKey: null,
            },
            {
              alias: "canSeeIGMAExperience",
              args: null,
              kind: "ScalarField",
              name: "should_show_ig_multi_admin_for_user",
              storageKey: null,
            },
          ],
          storageKey: null,
        },
      ],
      type: "AdBusiness",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
