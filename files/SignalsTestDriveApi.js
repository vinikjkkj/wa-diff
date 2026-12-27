__d(
  "SignalsTestDriveApi",
  [
    "AdsEventsManagerTestDriveOptInAction",
    "AsyncRequest",
    "ODS",
    "Promise",
    "SGWXControllerRequests",
    "SignalsEventsManagerLogger",
    "SignalsGatewayLoggingUtil",
    "SignalsTestDriveOptInSource",
    "XEventsManagerSignalsGatewayTestDriveController",
    "err",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m =
        ((e = {}),
        (e[(c = r("SignalsTestDriveOptInSource")).AM_PIXEL_CREATION] = (d = r(
          "SGWXControllerRequests",
        )).GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_AM_PIXEL_CREATION),
        (e[c.BM_PIXEL_CREATION] =
          d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_BM_PIXEL_CREATION),
        (e[c.BP_CREATION] = d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_BP_CREATION),
        (e[c.BUSINESS_PAGE] = d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_BUSINESS_PAGE),
        (e[c.DEEP_LINK_OR_UPSELL] =
          d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_DEEP_LINK_OR_UPSELL),
        (e[c.EM_PIXEL_CREATION] =
          d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_EM_PIXEL_CREATION),
        (e[c.MANUAL] = d.GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_MANUAL),
        e);
    function p(e, t, a, l, c, d, p) {
      var _;
      (o("SignalsGatewayLoggingUtil").sgwLogODS(
        r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_API_CALLED,
      ),
        p === !0 &&
          o("SignalsGatewayLoggingUtil").sgwLogODS(
            r("SGWXControllerRequests").GATEWAY_FREE_CAPIG_API_CALLED,
          ));
      var f =
        (_ = m[c]) != null
          ? _
          : r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_OPT_IN_SOURCE_OTHER;
      o("SignalsGatewayLoggingUtil").sgwLogODS(f);
      var g = r("XEventsManagerSignalsGatewayTestDriveController")
          .getURIBuilder()
          .getURI(),
        h = "opt_out";
      if (a) {
        (o("SignalsGatewayLoggingUtil").sgwLogODS(
          r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_CREATE_START,
        ),
          (h = "opt_in"),
          r("AdsEventsManagerTestDriveOptInAction").dispatch(
            { isBusinessOptedIn: l, pixelID: e },
            { line: "69", module: "SignalsTestDriveApi.js", moduleID: i.id },
          ));
        var y = new (u || (u = n("Promise")))(function (n, o) {
            var a = {
              business_id: t,
              business_opt_in: l,
              opt_in_source: c,
              zone: "us",
            };
            (e !== "" && (a.pixel_id = e),
              d != null && (a.ad_account_id = d),
              new (r("AsyncRequest"))()
                .setAllowCrossOrigin(!0)
                .setURI(g)
                .setMethod("POST")
                .setData(a)
                .setHandler(function (e) {
                  if (e.payload && e.payload.success) n(e.payload);
                  else {
                    var t,
                      a,
                      i = String(
                        (t =
                          (a = e.payload) == null
                            ? void 0
                            : a.failure_reason) != null
                          ? t
                          : "none",
                      );
                    o(
                      r("err")(
                        "Test Drive opt-in returned success: false, reason: " +
                          i,
                      ),
                    );
                  }
                })
                .setErrorHandler(function (e) {
                  o(
                    r("err")(
                      "Test Drive opt-in request failed with error code " +
                        e.getError(),
                    ),
                  );
                })
                .send());
          }),
          C = l ? "TEST_DRIVE_API_CALL_BUSINESS_OPT_IN" : "TEST_DRIVE_API_CALL";
        r("promiseDone")(
          r("SignalsEventsManagerLogger")
            .logPromise(y, C)
            .then(function () {
              o("SignalsGatewayLoggingUtil").sgwLogODS(
                r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_CREATE_SUCCESS,
              );
            })
            .catch(function () {
              o("SignalsGatewayLoggingUtil").sgwLogODS(
                r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_CREATE_FAILED,
              );
            }),
          function () {
            o("SignalsGatewayLoggingUtil").sgwLogODS(
              r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_CREATE_FINISHED,
            );
          },
        );
      } else
        (o("SignalsGatewayLoggingUtil").sgwLogODS(
          r("SGWXControllerRequests").GATEWAY_TEST_DRIVE_CREATE_SKIPPED,
        ),
          o("SignalsGatewayLoggingUtil").sgwLogODS(
            r("SGWXControllerRequests")
              .GATEWAY_TEST_DRIVE_CREATE_SKIPPED_IS_CHECKED_FALSE,
          ),
          o("SignalsGatewayLoggingUtil").sgwLogODS(
            l
              ? r("SGWXControllerRequests")
                  .GATEWAY_TEST_DRIVE_SKIPPED_WITH_BUSINESS_OPT_IN_TRUE
              : r("SGWXControllerRequests")
                  .GATEWAY_TEST_DRIVE_SKIPPED_WITH_BUSINESS_OPT_IN_FALSE,
          ),
          o("SignalsGatewayLoggingUtil").sgwLogODS(
            d != null
              ? r("SGWXControllerRequests")
                  .GATEWAY_TEST_DRIVE_SKIPPED_WITH_AD_ACCOUNT_ID
              : r("SGWXControllerRequests")
                  .GATEWAY_TEST_DRIVE_SKIPPED_WITHOUT_AD_ACCOUNT_ID,
          ));
      var b = p === !0 ? "free_capig" : "test_drive",
        v = l ? "_status_business." : "_status.";
      (s || (s = o("ODS"))).bumpEntityKey(8144, "obc.www.all", b + v + h);
    }
    l.callTestDriveAPI = p;
  },
  98,
);
