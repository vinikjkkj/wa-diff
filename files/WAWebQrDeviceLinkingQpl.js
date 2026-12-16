__d(
  "WAWebQrDeviceLinkingQpl",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAltDeviceLinkingApi",
    "WAWebAutoLogoutGating",
    "WAWebEnvironment",
    "WAWebLinkDeviceExperience",
    "WAWebPairingType",
    "WAWebQplFlowWrapper",
    "justknobx",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (e = r("justknobx")._("4967")) != null ? e : 3e5,
      c = r("qpl")._(891431698, "3260"),
      d = r("qpl")._(891430409, "3269"),
      m = "paired_after_get_started";
    function p(e) {
      return (
        window.addEventListener("beforeunload", e),
        function () {
          window.removeEventListener("beforeunload", e);
        }
      );
    }
    var _ = (function () {
        function e() {
          this.$7 = !1;
        }
        var t = e.prototype;
        return (
          (t.$8 = function (t) {
            var e;
            (e = this.$1) == null || e.addPoint(t);
          }),
          (t.$9 = function (t) {
            var e;
            ((e = this.$1) == null || e.end(t), this.$10());
          }),
          (t.$10 = function () {
            var e;
            ((this.$1 = null),
              window.clearTimeout(this.$2),
              (e = this.$3) == null || e.call(this));
          }),
          (t.$11 = function () {
            var e = this;
            (window.clearTimeout(this.$2),
              (this.$2 = window.setTimeout(function () {
                (e.$8("timeout_expired_2min"), e.$9(113));
              }, u)));
          }),
          (t.$12 = function () {
            var e = this.$6,
              t = this.$4;
            return (
              (this.$6 = null),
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
          (t.$13 = function () {
            var e = this.$5;
            if (
              ((this.$5 = null), !(e == null || !r("WAWebEnvironment").isWeb))
            )
              try {
                o("WAWebQplFlowWrapper")
                  .QPL.markerStart(d, {
                    annotations: {
                      int: {
                        md_link_device_experience_id: o(
                          "WAWebLinkDeviceExperience",
                        ).getWebCompanionLinkDeviceExperienceId(),
                        ms_since_first_get_started:
                          o("WATimeUtils").monotonicTimeSince(e),
                      },
                      string: {
                        source_type: m,
                        code_type: o(
                          "WAWebAltDeviceLinkingApi",
                        ).getPairingType(),
                      },
                    },
                  })
                  .end(2);
              } catch (e) {
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "companionDeviceLinkingScreenQpl: paired_after_get_started not logged",
                    ])),
                );
              }
          }),
          (t.initialize = function (t) {
            var e = this;
            if (!this.$7) {
              var n = this.$12();
              if ((this.$1 != null && this.$9(105), r("justknobx")._("4836"))) {
                var a = o("WAWebQplFlowWrapper").QPL.markerStart(c, {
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
              (this.$11(),
                (this.$3 = p(function () {
                  (e.$8("before_unload"), e.$9(706));
                })));
            }
          }),
          (t.discardBeforeRedirect = function () {
            ((this.$7 = !0),
              this.$1 != null &&
                o("WAWebQplFlowWrapper").QPL.markerDiscard(c, {
                  instanceKey: this.$1.instanceKey,
                }),
              this.$10());
          }),
          (t.switchToPhoneNumber = function () {
            (this.$8("switch_to_phone_number"), this.$9(105));
          }),
          (t.switchToWebRegistration = function () {
            (this.$8("switch_to_web_registration"), this.$9(105));
          }),
          (t.getStartedClicked = function () {
            (this.$5 == null && (this.$5 = o("WATimeUtils").monotonicTime()),
              this.$1 != null &&
                (this.$8("get_started_clicked"),
                (this.$4 = o("WATimeUtils").monotonicTime()),
                this.$11()));
          }),
          (t.returnFromWebRegistration = function (t) {
            this.$6 = t;
          }),
          (t.qrCodeInitialised = function () {
            this.$8("qr_code_initialised");
          }),
          (t.qrCodeRefreshed = function () {
            this.$8("qr_code_refreshed");
          }),
          (t.qrCodeRegRefreshed = function () {
            this.$8("qr_code_reg_refreshed");
          }),
          (t.qrCodeExpired = function () {
            this.$8("qr_code_expired");
          }),
          (t.qrCodeReloaded = function () {
            this.$8("qr_code_reloaded");
          }),
          (t.regRefreshNotificationReceived = function () {
            this.$8("companion_reg_refresh_notification_received");
          }),
          (t.pairStarted = function () {
            this.$8("pair_started");
          }),
          (t.clientPropsDone = function () {
            this.$8("client_props_done");
          }),
          (t.pairSuccess = function () {
            (this.$8("pair_success"), this.$9(2), this.$13());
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
              this.$8("pair_failed"),
              this.$9(3));
          }),
          (t.stayLoggedInToggleClicked = function (t) {
            (this.$8(t ? "stay_logged_in_enabled" : "stay_logged_in_disabled"),
              this.$9(105));
          }),
          e
        );
      })(),
      f = new _();
    l.companionDeviceLinkingScreenQpl = f;
  },
  98,
);
