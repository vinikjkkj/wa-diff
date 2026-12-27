__d(
  "ErrorAPIConverter.brands",
  ["ClientIDs", "ErrorMap.brands"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.error || e,
        r = o("ErrorMap.brands").lookup(n);
      return {
        id: o("ClientIDs").getNewClientID(),
        code: n.code,
        error_subcode: e.error_subcode || n.error_subcode,
        msg: r.msg,
        title: r.title,
        errorType: t || n.type,
        creationTime: new Date(),
      };
    }
    function s(t, n) {
      return e({ error: { code: -1, message: t } }, n);
    }
    function u(t, n) {
      var r = e(
        {
          error: {
            code: -1,
            message: t.messageBody || t.errorSummary || t.errorDescription,
            error_user_msg: t.translatedMessage || t.errorDescription,
          },
        },
        n,
      );
      return (
        (r.id = t.clientID || r.id),
        (r.useType = t.useType || "error"),
        (r.isPinned = t.isPinned),
        (r.title = t.title || t.errorSummary),
        (r.cta_action = t.cta_action),
        (r.cta_action_label = t.cta_action_label),
        (r.urlParamNameToClear = t.urlParamNameToClear),
        r
      );
    }
    function c(e) {
      return {
        code: e.code,
        error_user_msg: e.error_user_msg,
        error_user_title: e.error_user_title,
        message: e.message,
        type: e.type,
      };
    }
    ((l.fromAPI = e),
      (l.fromErrorMessage = s),
      (l.fromServerPayload = u),
      (l.toObject = c));
  },
  98,
);
