__d(
  "ClaimBAAFromScopeSelectorNullStateAssetModalSuccessStatusUtils",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "AssignAssetsSuccess",
        "CreateAssetSuccess",
        "ClaimOwnedAssetSuccess",
        "ClaimOthersAssetSuccess",
        "RequestOwnedAssetSuccess",
        "RequestOthersAssetSuccess",
      ]),
      l = function (n) {
        switch (n) {
          case e.AssignAssetsSuccess:
            return e.AssignAssetsSuccess;
          case e.CreateAssetSuccess:
            return e.CreateAssetSuccess;
          case e.ClaimOwnedAssetSuccess:
            return e.ClaimOwnedAssetSuccess;
          case e.ClaimOthersAssetSuccess:
            return e.ClaimOthersAssetSuccess;
          case e.RequestOwnedAssetSuccess:
            return e.RequestOwnedAssetSuccess;
          case e.RequestOthersAssetSuccess:
            return e.RequestOthersAssetSuccess;
          default:
            return e.AssignAssetsSuccess;
        }
      };
    ((i.AssetModalSuccessStatus = e),
      (i.castParamStringToAssetModalSuccessStatus = l));
  },
  66,
);
