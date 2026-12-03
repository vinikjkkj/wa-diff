__d(
  "EBMinosBridgedAPIHandler",
  ["EBAPI", "EBMinosErrors", "WmiWireRoute"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      writeMinosKeyChangeAdminMessage: function (t) {
        return o("WmiWireRoute").wmiWireRoute(
          o("EBMinosErrors").EBMinosErrors,
          "writeMinosKeyChangeAdminMessage",
          t,
          function (e) {
            return r("EBAPI").writeMinosKeyChangeAdminMessage(e);
          },
          "key_change_notice_failed",
        );
      },
      writeMinosMailboxKeysForRecipientAPI: function () {
        return r("EBAPI").writeMinosMailboxKeysForRecipientAPI.apply(
          r("EBAPI"),
          arguments,
        );
      },
      writeMinosSecureStorageAlert: function (t) {
        return o("WmiWireRoute").wmiWireRoute(
          o("EBMinosErrors").EBMinosErrors,
          "writeMinosSecureStorageAlert",
          t,
          function (e) {
            return r("EBAPI").writeMinosSecureStorageAlert(e);
          },
          "key_change_notice_failed",
        );
      },
    };
    l.minosEBAPI = e;
  },
  98,
);
