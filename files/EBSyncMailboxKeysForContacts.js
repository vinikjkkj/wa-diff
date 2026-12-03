__d(
  "EBSyncMailboxKeysForContacts",
  [
    "EBMinosErrors",
    "EBMinosFetchContactKeys",
    "EBMinosLogger",
    "EBMinosMailboxKeysCache",
    "EBMinosQplFlow",
    "EBMinosVerifyEpochAndWriteMailboxKey",
    "WmiErrorReport",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    async function s(t) {
      var n = "SPECIFIC_CONTACTS",
        a = o("EBMinosQplFlow").startMinosMailboxKeyFetchQpl(),
        i = t.filter(function (t) {
          var n = o("EBMinosMailboxKeysCache").getCachedMailboxKeys(t);
          return n == null
            ? (o("EBMinosLogger").minosLogger.LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Cached mailbox keys not found for contact ",
                    "",
                  ])),
                t,
              ),
              !0)
            : !1;
        });
      if (i.length === 0) {
        a.endSuccess({ string: { reason: "cache_hit" } });
        return;
      }
      a.addPoint("fetch_keys_start");
      var l = await o("EBMinosFetchContactKeys").fetchContactMinosKeys({
        contactIds: i,
        useCase: n,
      });
      if ((a.addPoint("fetch_keys_end"), l.value == null)) {
        a.endSuccess({ string: { reason: "server does_not_have_keys" } });
        return;
      }
      if (!l.success) {
        a.endFailWithError("fetch_keys_failed", l.error);
        return;
      }
      a.addPoint("verify_keys_start");
      var s = l.value.contactKeys.map(function (e) {
        var t = e.contactId,
          n = e.mailboxPublicKeys;
        return n == null
          ? Promise.resolve(!1)
          : o(
              "EBMinosVerifyEpochAndWriteMailboxKey",
            ).verifyEpochAndWriteMailboxKeyToMailbox(
              babelHelpers.extends(
                { entryPoint: "fetch-and-verify-minos-keys", userFbid: t },
                n,
              ),
            );
      });
      (a.addPoint("verify_keys_end"),
        Promise.all(s)
          .then(function (e) {
            var t = e.every(function (e) {
              return e === !0;
            });
            t
              ? a.endSuccess()
              : a.endFailWithError(
                  "verify_keys_failed",
                  "One or more keys failed verification",
                );
          })
          .catch(function (e) {
            (o("WmiErrorReport").reportWmiError(
              o("EBMinosErrors").EBMinosErrors.classify(
                e,
                "sync_mailbox_keys",
                "epoch_verify_call_failed",
              ),
              { loggerProject: "wmi_minos" },
            ),
              a.endFailWithError(
                "verify_keys_failed",
                r("getErrorSafe")(e).message,
              ));
          }));
    }
    l.syncMailboxKeysForContacts = s;
  },
  98,
);
