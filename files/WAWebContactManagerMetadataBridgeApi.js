__d(
  "WAWebContactManagerMetadataBridgeApi",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebContactManagerMetadataChangeNotifier",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        contactManagerMetadataChanged: function (t) {
          var e = t.metadataJids;
          o(
            "WAWebContactManagerMetadataChangeNotifier",
          ).notifyContactManagerMetadataChanged(e);
        },
        contactManagerMetadataApplyResult: function (n) {
          return r("JSResourceForInteraction")(
            "WAWebCustomerManagerSyncApplyQpl",
          )
            .__setRef("WAWebContactManagerMetadataBridgeApi")
            .load()
            .then(function (e) {
              var t = e.logCustomerManagerSyncApply;
              return t(n);
            })
            .catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] loading the sync apply QPL failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("customer-manager-sync-apply-qpl-load-failed");
            });
        },
      };
    l.ContactManagerMetadataBridgeApi = s;
  },
  98,
);
