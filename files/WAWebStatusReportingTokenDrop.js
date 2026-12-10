__d(
  "WAWebStatusReportingTokenDrop",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebDBMessageSerialization",
    "WAWebLidMigrationUtils",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      try {
        if (await c(t)) return;
        var n = o("WAWebLidMigrationUtils").getAlternateMsgKey(t);
        n != null && (await c(n));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "removeDecryptionFailurePlaceholder failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .tags("messaging", "report-token")
          .sendLogs("status-rt-drop-placeholder-removal-failed");
      }
    }
    async function c(e) {
      var t = e.toString(),
        n = await o("WAWebSchemaMessage").getMessageTable().get(t);
      if (n == null) return !1;
      var r = o("WAWebDBMessageSerialization").messageFromDbRow(n);
      return r.type !== o("WAWebMsgType").MSG_TYPE.CIPHERTEXT
        ? !1
        : (await o("WAWebSchemaMessage").getMessageTable().bulkRemove([t]),
          o("WAWebBackendApi").frontendFireAndForget("removePlaceholder", {
            msg: r,
          }),
          o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "removeDecryptionFailurePlaceholder: removed for ",
                  "",
                ])),
              e.id,
            )
            .tags("messaging", "report-token"),
          !0);
    }
    l.removeDecryptionFailurePlaceholder = u;
  },
  98,
);
