__d(
  "createAndUsePBTA",
  [
    "AdsInterfacesLogger",
    "AdsManagerRelayEnvironment",
    "AdsUEditorAdgroupSetBackedThreadsAccountAction",
    "RelayModern",
    "createAndUsePBTAMutation.graphql",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("createAndUsePBTAMutation.graphql"));
    function u(e, t, n, a, l) {
      o("RelayModern").commitMutation(r("AdsManagerRelayEnvironment"), {
        mutation: s,
        variables: { page_id: e },
        onCompleted: function (s) {
          var o,
            u =
              s == null ||
              (o = s.xfb_create_page_backed_threads_accounts) == null
                ? void 0
                : o.th_user_id;
          r("isTruthy")(u)
            ? (r("AdsUEditorAdgroupSetBackedThreadsAccountAction").dispatch(
                {
                  hostID: t,
                  threadsUserID: u,
                  adgroupIDs: n,
                  instagramAccountV2ID: "",
                },
                { line: "51", module: "createAndUsePBTA.js", moduleID: i.id },
              ),
              a == null || a(),
              r("AdsInterfacesLogger").log(
                {
                  eventName: "threads_ads_pbta_creation_success",
                  eventCategory: "user_action",
                  data: { page_id: e },
                },
                r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
              ))
            : (l == null || l(),
              r("AdsInterfacesLogger").log(
                {
                  eventName: "threads_ads_pbta_creation_error",
                  eventCategory: "errors",
                  data: {
                    page_id: e,
                    error_name: "failed request with null result",
                  },
                },
                r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
              ));
        },
        onError: function (n) {
          (l == null || l(),
            r("AdsInterfacesLogger").log(
              {
                eventName: "threads_ads_pbta_creation_error",
                eventCategory: "errors",
                data: { page_id: e, error_name: n.message },
              },
              r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
            ));
        },
      });
    }
    l.createAndUsePBTA = u;
  },
  98,
);
