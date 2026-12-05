__d(
  "MAIBABSHCaseConversationKey",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "maiba_bsh_case_conversation:v1:";
    function l(t, n, r, o, a) {
      return t === "" || t === "0" || r == null || r === ""
        ? null
        : e +
            JSON.stringify([
              t,
              n,
              r,
              o != null ? o : null,
              a != null ? a : null,
            ]);
    }
    ((i.BSH_CASE_CONVERSATION_PREFIX = e), (i.getBSHCaseConversationKey = l));
  },
  66,
);
