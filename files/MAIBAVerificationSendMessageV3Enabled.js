__d(
  "MAIBAVerificationSendMessageV3Enabled",
  ["gkx", "relay-runtime", "relay-runtime/store/RelayStoreUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === "BUSINESS_SUPPORT_HOME_HARM_VERIFICATION" ||
        e === "VERIFICATION_CENTER_START_VERIFICATION"
      );
    }
    function s(e, t) {
      if (t == null || t === "") return null;
      var n = e.getStore().getSource(),
        r = n.get(o("relay-runtime").ROOT_ID),
        a =
          r != null
            ? o("relay-runtime").Record.getLinkedRecordID(
                r,
                o("relay-runtime/store/RelayStoreUtils").getStableStorageKey(
                  "fetch__XFBMAIBAConversation",
                  { id: t },
                ),
              )
            : null,
        i = a != null ? n.get(a) : null;
      return i != null
        ? o("relay-runtime").Record.getValue(i, "entry_point")
        : null;
    }
    function u(t, n, r) {
      var o;
      return e((o = s(t, n)) != null ? o : r);
    }
    function c(e, t, n) {
      return u(e, t, n) && r("gkx")("6321");
    }
    ((l.isMAIBAVerificationConversation = u),
      (l.MAIBAVerificationSendMessageV3Enabled = c));
  },
  98,
);
