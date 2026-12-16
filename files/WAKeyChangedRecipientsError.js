__d(
  "WAKeyChangedRecipientsError",
  ["MAWODSProxy", "WAOdsEnums", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "key-changed-recipients";
    function s(t) {
      return (
        t != null &&
          o("MAWODSProxy").odsBumpEntityKey({
            entity: o("WAOdsEnums").Entity.GROUP_SKS_IDENTITY_CHANGE_CUTOFF,
            key: t,
          }),
        r("err")(e)
      );
    }
    function u(t) {
      return t instanceof Error && t.message.includes(e);
    }
    ((l.KEY_CHANGED_RECIPIENTS_ERROR = e),
      (l.makeKeyChangedRecipientsError = s),
      (l.isKeyChangedRecipientsError = u));
  },
  98,
);
