__d(
  "WAWebLogReceivedSignupConfirmations",
  [
    "WALogger",
    "WAWebInAppSignupInfoStore",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebMsgType",
    "WAWebSignupFlowLoggerLazy",
    "WAWebSignupQPLLogger",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var n = function () {
          if (
            i.type === o("WAWebMsgType").MSG_TYPE.INTERACTIVE &&
            i.nativeFlowName ===
              r("WAWebInteractiveMessagesNativeFlowName").INAPP_SIGNUP &&
            !i.id.fromMe
          ) {
            var t,
              n =
                (t = i.interactivePayload) == null ||
                (t = t.buttons) == null ||
                (t = t[0]) == null
                  ? void 0
                  : t.buttonParamsJson;
            if (n == null)
              return (
                o("WAWebSignupQPLLogger").confirmationMissingParams(),
                u(i),
                0
              );
            try {
              var a = JSON.parse(n),
                l = a.signup_id;
              if (l == null)
                return (
                  o("WAWebSignupQPLLogger").confirmationParseFailure(
                    "missing field 'signup_id'",
                  ),
                  u(i),
                  0
                );
              (o("WAWebSignupFlowLoggerLazy").logSignupOp({
                operation: o("WAWebSignupFlowLoggerLazy")
                  .SIGNUP_USER_JOURNEY_OPERATION.SIGNUP_CONFIRMATION_RECEIVED,
                signupId: String(l),
                businessWid: i.id.remote,
              }),
                o("WAWebSignupQPLLogger").confirmationSuccess(String(l)),
                o("WAWebInAppSignupInfoStore")
                  .stopPendingConfirmationTimer(String(l))
                  .then(function (t) {
                    t === "write_failed" &&
                      o("WALogger")
                        .ERROR(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "[signup:confirmation] timer stop failed signupId=",
                              "",
                            ])),
                          String(l),
                        )
                        .sendLogs("signup-stop-pending-confirmation-failed");
                  }));
            } catch (e) {
              (o("WAWebSignupQPLLogger").confirmationParseFailure(e), u(i));
            }
          }
        },
        a;
      for (var i of t) a = n();
    }
    function u(e) {
      o("WAWebSignupFlowLoggerLazy").logSignupOp({
        operation: o("WAWebSignupFlowLoggerLazy").SIGNUP_USER_JOURNEY_OPERATION
          .SIGNUP_CONFIRMATION_PARSE_FAILURE,
        signupId: "",
        businessWid: e.id.remote,
      });
    }
    l.logSignupConfirmationReceived = s;
  },
  98,
);
