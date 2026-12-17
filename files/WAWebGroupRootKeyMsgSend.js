__d(
  "WAWebGroupRootKeyMsgSend",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebDBGroupsGroupMetadata",
    "WAWebDeviceSyncManager",
    "WAWebGroupRootKeyRecipientEligibility",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSendMsgDatabaseJob",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n,
        a = t.groupWid,
        i = t.maxRecipients,
        l = t.onAccepted,
        s = t.onDispatch,
        d = t.onLocalFailure,
        m = t.protocolMessage,
        p = t.recipients,
        _ = t.retryPayload;
      if (o("WAWebRuntimeEnvironmentUtils").isServiceWorker()) return null;
      var f = p.filter(
        o("WAWebGroupRootKeyRecipientEligibility").isEligibleRootKeyRecipient,
      );
      await o("WAWebDeviceSyncManager")
        .maybeSyncDeviceList(f)
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] device list sync failed; using the cached list for ",
                  " recipients",
                ])),
              f.length,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-root-key-device-sync-failed", { sampling: 0.01 });
        });
      var g = (await o("WAWebSendMsgDatabaseJob").getFanOutListJob(f)).filter(
          o("WAWebGroupRootKeyRecipientEligibility").isEligibleRootKeyRecipient,
        ),
        h = g,
        y = f;
      if (i != null || s != null) {
        var C = new Set(g.map(c));
        y = f
          .filter(function (e) {
            return C.has(c(e));
          })
          .slice(0, i);
      }
      if (i != null) {
        var b = new Set(y.map(c));
        h = g.filter(function (e) {
          return b.has(c(e));
        });
      }
      if (h.length === 0) return null;
      var v = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(a);
      if (v == null) return (d == null || d(), null);
      s == null || s(y);
      var S = await o("WAWebBackendApi").frontendSendAndReceive(
        "sendTransientGroupRootKeyMsg",
        babelHelpers.extends(
          {
            devices: h,
            groupWid: a,
            isLidAddressingMode: v.isLidAddressingMode === !0,
            protocolMessage: m,
          },
          _ != null ? { retryPayload: _ } : {},
        ),
      );
      return (
        (S == null ? void 0 : S.accepted) === !0 &&
          (l == null || l(u(f, S.devices))),
        (n = S == null ? void 0 : S.accepted) != null ? n : null
      );
    }
    function u(e, t) {
      var n = new Set(t.map(c));
      return e.filter(function (e) {
        return n.has(c(e));
      });
    }
    function c(e) {
      return o("WAWebWidToJid").widToUserJid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
    }
    l.sendGroupRootKeyProtocolMsg = s;
  },
  98,
);
