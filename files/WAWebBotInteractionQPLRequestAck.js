__d(
  "WAWebBotInteractionQPLRequestAck",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set([
        400, 403, 404, 405, 406, 409, 417, 420, 421, 428, 429, 431, 459, 475,
        479, 488, 495, 500,
      ]),
      l = "unknown";
    function s(e) {
      var t = e.errorCode,
        n = e.isAccepted,
        r = n === void 0 ? !0 : n;
      return r
        ? { bool: { ack_accepted: !0 } }
        : { bool: { ack_accepted: !1 }, string: { ack_error_code: u(t) } };
    }
    function u(t) {
      return t != null && e.has(t) ? String(t) : l;
    }
    i.getBotInteractionRequestAckAnnotations = s;
  },
  66,
);
