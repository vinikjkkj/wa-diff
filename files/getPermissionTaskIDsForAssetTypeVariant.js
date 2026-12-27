__d(
  "getPermissionTaskIDsForAssetTypeVariant",
  [
    "FBLogger",
    "RelayHooks",
    "getPermissionTaskIDsForAssetTypeVariant_assetTypePermissionConfigs.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var a = t.permissionManagementConfigs,
        i =
          a == null
            ? void 0
            : a.flatMap(function (t) {
                return o("RelayHooks").readInlineData(
                  e !== void 0
                    ? e
                    : (e = n(
                        "getPermissionTaskIDsForAssetTypeVariant_assetTypePermissionConfigs.graphql",
                      )),
                  t,
                );
              });
      return function (e, t) {
        var n, o;
        if (i == null) return null;
        var a = i.find(function (t) {
            return t.asset_type === e;
          }),
          l = a == null ? void 0 : a.asset_type_variant_config;
        if (l == null)
          return (
            t != null &&
              r("FBLogger")("permission_management_sdk").mustfix(
                "A non-null asset type variant %s is provided for asset type",
                String(t),
                String(e),
              ),
            null
          );
        var s = l.asset_variant_permission_config;
        if (t == null)
          return (
            r("FBLogger")("permission_management_sdk").mustfix(
              "Asset variant type cannot be null for asset type %s",
              String(e),
            ),
            new Set()
          );
        var u = new Set(
          s.map(function (e) {
            return e.asset_variant_name;
          }),
        );
        if (!u.has(t))
          return (
            r("FBLogger")("permission_management_sdk").mustfix(
              "Asset type %s does not support asset variant type %s",
              String(t),
              String(e),
            ),
            new Set()
          );
        var c =
          (n =
            (o = s.find(function (e) {
              var n = e.asset_variant_name;
              return n === t;
            })) == null
              ? void 0
              : o.available_permission_task_ids_for_variant) != null
            ? n
            : null;
        return c != null ? new Set(c) : null;
      };
    }
    l.default = s;
  },
  98,
);
