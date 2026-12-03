__d(
  "MAWDeviceRegistrationWorker",
  [
    "MAWClearSignalAndTempStores",
    "MAWCryptoAuthTokenWrapper",
    "MAWCurrentUser",
    "MAWDeviceRegistrationActions",
    "MAWDeviceRegistrationCommon",
    "MAWDeviceRegistrationODSBump",
    "MAWDeviceRegistrationSessionUtil",
    "MAWDeviceRegistrationUtilWorker",
    "MAWQplProxy",
    "MAWTryRegisterAtomic",
    "MAWTryRegisterLegacy",
    "MessengerWebInitData",
    "UserAgentData",
    "WADbDeviceRegistration",
    "WADbMetaTxns",
    "WADbRegistrationApi",
    "WADeviceRegistrationGating",
    "WAJids",
    "WAMockServerShell",
    "WATimeUtils",
    "WMIRateLimiter",
    "cr:7755",
    "getErrorSafe",
    "getSafeQplErrorMessage",
    "justknobx",
    "promiseDone",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = r("justknobx")._("3282"),
      g = r("justknobx")._("3325"),
      h = { key: "device_registration", limit: g, windowMs: 3600 * 1e3 };
    function y(e) {
      return e === 0x453bf7349370c ||
        e === 936619743392459 ||
        e === 487152425211411 ||
        e === 0x3ae327b82f808
        ? "instagram.com"
        : e === 772021112871879
          ? "messenger.com"
          : e === 0x7e36f3fcc43bc
            ? "facebook.com"
            : "unknown";
    }
    async function C(t, a) {
      var i = o("MAWQplProxy").startQplUserFlow(
          r("qpl")._(25307273, "1410"),
          {
            string: {
              browser_name: r("UserAgentData").browserName,
              device_os: r("UserAgentData").platformName,
              device_os_version: r("UserAgentData").platformVersion,
              interface: y(Number(o("MAWCurrentUser").getAppID())),
            },
          },
          { providedTimeoutInMs: 2e4 },
        ),
        l = function (t, n) {
          return o("MAWQplProxy").measurePerfInQPL(i, t, n);
        };
      try {
        var p =
          a != null ? a : o("MAWCryptoAuthTokenWrapper").getCryptoAuthToken();
        if (p == null || p.encrypted_serialized_cat === "")
          return (
            o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Crypto Auth Token was null or incomplete",
                ])),
            ),
            i.endFail("empty_cat_token"),
            o("MAWDeviceRegistrationCommon").handleRegistrationError(
              o("WADbDeviceRegistration").DEVICE_REGISTER_ERROR_EMPTY_CAT_TOKEN,
              414,
            )
          );
        if (
          (t != null &&
            o("MAWQplProxy").sendQPLAnnotationsThroughBridge(t, {
              int: {
                secondsUntilCATExpiration: Math.floor(
                  p.expiration_time_in_seconds -
                    o("WATimeUtils").unixTimeWithoutClockSkewCorrection(),
                ),
              },
            }),
          !o("WATimeUtils").isInFuture(
            o("WATimeUtils").castToUnixTime(p.expiration_time_in_seconds),
          ))
        )
          return (
            i.endFail("expired_cat_token"),
            o("MAWDeviceRegistrationCommon").handleRegistrationError(
              o("WADbDeviceRegistration")
                .DEVICE_REGISTER_ERROR_EXPIRED_CAT_TOKEN,
              413,
            )
          );
        if (o("WAMockServerShell").isMockServerMode) {
          var _ = await o(
            "MAWDeviceRegistrationUtilWorker",
          ).createNewRegistrationMeta();
          return (
            await Promise.all([
              o("WADbRegistrationApi").saveRegistrationMeta(
                o("MAWCurrentUser").getID(),
                _,
              ),
              o("WADbRegistrationApi").saveDeviceId(
                o("WAJids").interpretAsDeviceId(1),
              ),
              o("WADbMetaTxns").saveCAT(p),
            ]),
            i.addPoint("wa_device_registration_mock_server"),
            i.endSuccess(),
            {
              message: "Skipping registration because of Mock Server",
              registrationState: {
                registrationTime: _.registrationUnixTime,
                type: o("WADbDeviceRegistration").RegistrationStatesEnum
                  .finished,
              },
              status: 200,
            }
          );
        }
        n("cr:7755") != null &&
          (await n("cr:7755").updateRegDataFromLocalStorage());
        var C = o("MAWDeviceRegistrationActions").getRegistrationMetaWorm(),
          b = await l("get_registration_data", C);
        (i.addAnnotations({
          string: { unique_device_id: b == null ? void 0 : b.deviceUUID },
        }),
          t != null &&
            o("MAWQplProxy").sendQplPointThroughBridge(
              t,
              "device_registration_check",
              {
                annotations: {
                  bool: {
                    identityCompareResult:
                      b == null ? void 0 : b.identityCompareResult,
                  },
                  int: {
                    registrationVersion:
                      b == null ? void 0 : b.registrationVersion,
                  },
                },
              },
            ));
        var v = (b == null ? void 0 : b.identityCompareResult) === !1;
        if (b == null || b.deviceId == null || v) {
          if (
            (i.addAnnotations({ bool: { isNewRegistartion: !0 } }),
            t != null &&
              o("MAWQplProxy").sendQplPointThroughBridge(
                t,
                "device_registration_new_reg_start",
              ),
            o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.DEBUG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "RATE LIMIT SETTINGS LOG ONLY: ",
                  " ENABLED: ",
                  " COUNT: ",
                  "",
                ])),
              !1,
              f,
              g,
            ),
            f)
          ) {
            var S = await o("WMIRateLimiter").checkAndRecordAttempt(h),
              R = {
                bool: { rateLimitBreached: S.limitBreached },
                int: { rateLimitCount: S.currentCount },
              };
            if (
              (i.addAnnotations(R),
              o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.DEBUG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Client rate limiting check complete. ",
                    "/",
                    " attempts.",
                  ])),
                S.currentCount,
                h.limit,
              ),
              S.limitBreached)
            )
              return (
                o(
                  "MAWDeviceRegistrationCommon",
                ).deviceRegistrationLogger.MUSTFIX(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "Device registration client rate limit exceeded. ",
                      "/",
                      " attempts.",
                    ])),
                  S.currentCount,
                  h.limit,
                ),
                i.endFail("client_rate_limit_exceeded"),
                o("MAWDeviceRegistrationCommon").handleRegistrationError(
                  "client_rate_limit_exceeded",
                  500,
                )
              );
            o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.DEBUG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "Device registration rate limit check passed",
                ])),
            );
          }
          var L = o(
            "WADeviceRegistrationGating",
          ).isAtomicDeviceRegistrationEnabled();
          i.addAnnotations({ bool: { isAtomicRegistration: L } });
          try {
            (await l(
              "clear_signal_stores",
              o("MAWClearSignalAndTempStores").clearSignalAndTempStores(),
            ),
              t != null &&
                o("MAWQplProxy").sendQplPointThroughBridge(
                  t,
                  "device_registration_signal_temp_stores_cleared",
                ),
              L ||
                (await l("save_cat", o("WADbMetaTxns").saveCAT(p)),
                t != null &&
                  o("MAWQplProxy").sendQplPointThroughBridge(
                    t,
                    "device_registration_cat_saved",
                  )));
          } catch (e) {
            return o("MAWDeviceRegistrationCommon").handleRegistrationError(
              o("getSafeQplErrorMessage").getSafeQPLErrorMessage(e),
            );
          }
          var E = L
              ? o("MAWTryRegisterAtomic").tryRegisterAtomic
              : o("MAWTryRegisterLegacy").tryRegisterLegacy,
            k = await l("try_register", E(p, i, t));
          return (
            k.registrationState.type ===
            o("WADbDeviceRegistration").RegistrationStatesEnum.failed
              ? i.endFail("wa_device_registration_failed", {
                  string: { errorMsg: k.message },
                })
              : (i.addPoint("wa_device_registration_successful"),
                i.endSuccess()),
            t != null &&
              o("MAWQplProxy").sendQplPointThroughBridge(
                t,
                "device_registration_new_reg_end",
              ),
            k
          );
        } else {
          (i.addAnnotations({ bool: { isNewRegistartion: !1 } }),
            t != null &&
              o("MAWQplProxy").sendQplPointThroughBridge(
                t,
                "device_registration_existing_reg_start",
              ),
            await l("save_cat", o("WADbMetaTxns").saveCAT(p)));
          var I = r("MessengerWebInitData").sessionId,
            T =
              b.lastSessionDeviceWasLinkedTo == null ||
              b.lastSessionDeviceWasLinkedTo !== I;
          (I != null &&
            !(b.deviceUUID === I || b.deviceUUID.startsWith(I + "-")) &&
            T &&
            !o("MAWDeviceRegistrationCommon").isIGD() &&
            r("promiseDone")(
              o("MAWDeviceRegistrationSessionUtil").linkDeviceToTheSession(
                b.deviceUUID,
                I,
              ),
            ),
            t != null &&
              o("MAWQplProxy").sendQplPointThroughBridge(
                t,
                "device_registration_existing_reg_end",
              ));
        }
        return (
          r("MAWDeviceRegistrationODSBump")("already_registered"),
          i.addPoint("wa_device_registration_persisted"),
          i.endSuccess(),
          o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.DEBUG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Skipping device registration",
              ])),
          ),
          {
            message: o("WADbDeviceRegistration").DEVICE_ALREADY_REGISTERED,
            registrationState: {
              type: o("WADbDeviceRegistration").RegistrationStatesEnum.finished,
            },
            status: 200,
          }
        );
      } catch (e) {
        var D,
          x = r("getErrorSafe")(e);
        throw (
          i.endFail("uncaught_exception", {
            string: {
              errorMsg: (D = x.message) != null ? D : "No error message",
            },
          }),
          x
        );
      }
    }
    function b(e) {
      (r("MAWDeviceRegistrationODSBump")("fail"),
        o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.MUSTFIX(
          p || (p = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
          o("WADbDeviceRegistration").FAILED_REGISTRATION_RETRIES,
        ));
      for (var t of e)
        o("MAWDeviceRegistrationCommon").deviceRegistrationLogger.MUSTFIX(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "Device registration failure - ",
              "",
            ])),
          t,
        );
    }
    ((l.handleRegistrationError = o(
      "MAWDeviceRegistrationCommon",
    ).handleRegistrationError),
      (l.setupDeviceRegistration = C),
      (l.logDeviceRegistrationRetryFailure = b));
  },
  98,
);
