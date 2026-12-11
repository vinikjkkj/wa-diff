__d(
  "MAIBAHostResponsePointContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.createContext,
      c = [
        "ack_from_server_displayed",
        "client_stop_received",
        "error_received",
        "final_token_displayed",
        "first_token_received",
        "initiating_client",
        "renaming_chat_title",
        "searching",
      ],
      d = 1e3,
      m = ["human_assistant", "model_content", "model_no_content", "tool_only"];
    function p(e) {
      return c.find(function (t) {
        return t === e;
      });
    }
    var _ = u(null);
    ((l.MAIBA_HOST_RESPONSE_POINT_NAMES = c),
      (l.MAIBA_HOST_NON_CONTENT_DISPLAY_HOLD_MS = d),
      (l.MAIBA_RESPONSE_KINDS = m),
      (l.toMAIBAHostResponsePointName = p),
      (l.MAIBAHostResponsePointContext = _));
  },
  98,
);
