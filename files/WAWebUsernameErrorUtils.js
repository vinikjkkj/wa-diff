__d(
  "WAWebUsernameErrorUtils",
  [
    "$InternalEnum",
    "WAWebBackendErrors",
    "WAWebFbtCommon",
    "WAWebUsernameStringUtils",
    "WDSToastImperativeHost",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      BAD_REQUEST: 400,
      FORBIDDEN: 403,
      NOT_FOUND: 404,
      NOT_ACCEPTABLE: 406,
      RATE_OVER_LIMIT: 429,
      INTERNAL_SERVER_ERROR: 500,
      USERNAME_NOT_AVAILABLE: 40601,
      USERNAME_SET_OVER_LIMIT: 40602,
      USERNAME_CHANGE_BLOCKED: 40603,
      USERNAME_KEY_REQUESTOR_RATE_LIMITED: 42901,
      USERNAME_KEY_REQUESTEE_RATE_LIMITED: 42902,
    });
    function s(t, n) {
      var r =
        t instanceof o("WAWebBackendErrors").ServerStatusCodeError
          ? t.statusCode
          : null;
      switch (r) {
        case e.USERNAME_CHANGE_BLOCKED:
          u(
            o("WAWebUsernameStringUtils").getUsernameChangeNotAllowedMessage(),
            n,
          );
          break;
        default:
          u(o("WAWebUsernameStringUtils").getUsernameGenericErrorMessage(), n);
          break;
      }
    }
    var u = function (t, n) {
      o("WDSToastImperativeHost").showWDSToast({
        testid: "toast-body",
        align: "start",
        type: "error",
        message: t,
        action: n
          ? {
              label: r("WAWebFbtCommon")("Try again"),
              onPress: function () {
                n();
              },
            }
          : void 0,
      });
    };
    ((l.WAWebUsernameErrorCodes = e), (l.handleErrorBasedOnErrorCode = s));
  },
  98,
);
