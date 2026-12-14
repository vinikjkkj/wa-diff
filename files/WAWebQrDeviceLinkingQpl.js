__d(
  "WAWebQrDeviceLinkingQpl",
  [
    "WATimeUtils",
    "WAWebAutoLogoutGating",
    "WAWebLinkDeviceExperience",
    "WAWebPairingType",
    "WAWebQplFlowWrapper",
    "justknobx",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = r("justknobx")._("4967")) != null ? e : 3e5,
      u = r("qpl")._(891431698, "3260");
    function c(e) {
      return (
        window.addEventListener("beforeunload", e),
        function () {
          window.removeEventListener("beforeunload", e);
        }
      );
    }
    var d = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.$6 = function (t) {
            var e;
            (e = this.$1) == null || e.addPoint(t);
          }),
          (t.$7 = function (t) {
            var e, n;
            ((e = this.$1) == null || e.end(t),
              (this.$1 = null),
              window.clearTimeout(this.$2),
              (n = this.$3) == null || n.call(this));
          }),
          (t.$8 = function () {
            var e = this;
            (window.clearTimeout(this.$2),
              (this.$2 = window.setTimeout(function () {
                (e.$6("timeout_expired_2min"), e.$7(113));
              }, s)));
          }),
          (t.$9 = function () {
            var e = this.$5,
              t = this.$4;
            return (
              (this.$5 = null),
              (this.$4 = null),
              e == null || t == null
                ? null
                : {
                    int: {
                      ms_since_get_started:
                        o("WATimeUtils").monotonicTimeSince(t),
                    },
                    string: { return_from_web_registration: e },
                  }
            );
          }),
          (t.initialize = function (t) {
            var e = this,
              n = this.$9();
            if ((this.$1 != null && this.$7(105), r("justknobx")._("4836"))) {
              var a = o("WAWebQplFlowWrapper").QPL.markerStart(u, {
                trackedForLoss: !0,
                cancelOnUnload: !0,
                annotations: {
                  bool: {
                    in_auto_logout_iframe: o(
                      "WAWebAutoLogoutGating",
                    ).isRunningInAutoLogoutIframe(),
                  },
                  int: {
                    md_link_device_experience_id: o(
                      "WAWebLinkDeviceExperience",
                    ).getWebCompanionLinkDeviceExperienceId(t),
                  },
                  string: {
                    code_type: o("WAWebPairingType").PairingType.QR_CODE,
                  },
                },
              });
              (n != null && a.annotate(n), (this.$1 = a));
            }
            (this.$8(),
              (this.$3 = c(function () {
                (e.$6("before_unload"), e.$7(706));
              })));
          }),
          (t.switchToPhoneNumber = function () {
            (this.$6("switch_to_phone_number"), this.$7(105));
          }),
          (t.switchToWebRegistration = function () {
            (this.$6("switch_to_web_registration"), this.$7(105));
          }),
          (t.getStartedClicked = function () {
            this.$1 != null &&
              (this.$6("get_started_clicked"),
              (this.$4 = o("WATimeUtils").monotonicTime()),
              this.$8());
          }),
          (t.returnFromWebRegistration = function (t) {
            this.$5 = t;
          }),
          (t.qrCodeInitialised = function () {
            this.$6("qr_code_initialised");
          }),
          (t.qrCodeRefreshed = function () {
            this.$6("qr_code_refreshed");
          }),
          (t.qrCodeRegRefreshed = function () {
            this.$6("qr_code_reg_refreshed");
          }),
          (t.qrCodeExpired = function () {
            this.$6("qr_code_expired");
          }),
          (t.qrCodeReloaded = function () {
            this.$6("qr_code_reloaded");
          }),
          (t.regRefreshNotificationReceived = function () {
            this.$6("companion_reg_refresh_notification_received");
          }),
          (t.pairStarted = function () {
            this.$6("pair_started");
          }),
          (t.clientPropsDone = function () {
            this.$6("client_props_done");
          }),
          (t.pairSuccess = function () {
            (this.$6("pair_success"), this.$7(2));
          }),
          (t.pairFailed = function (t) {
            var e;
            ((e = this.$1) == null ||
              e.annotate({
                string: (function (e) {
                  if (
                    ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                    e.reason === "exception" &&
                    "error" in e
                  ) {
                    var t = e.error;
                    return {
                      pair_fail_reason: "exception",
                      pair_fail_error_name: t.name,
                    };
                  }
                  if (
                    ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                    "reason" in e
                  ) {
                    var n = e.reason;
                    return { pair_fail_reason: n };
                  }
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })(t),
              }),
              this.$6("pair_failed"),
              this.$7(3));
          }),
          (t.stayLoggedInToggleClicked = function (t) {
            (this.$6(t ? "stay_logged_in_enabled" : "stay_logged_in_disabled"),
              this.$7(105));
          }),
          e
        );
      })(),
      m = new d();
    l.companionDeviceLinkingScreenQpl = m;
  },
  98,
);
