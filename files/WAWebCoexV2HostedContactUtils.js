__d(
  "WAWebCoexV2HostedContactUtils",
  [
    "WALogger",
    "WAWebApiChatCommon",
    "WAWebApiContact",
    "WAWebApiDeviceList",
    "WAWebBlocklistMigration",
    "WAWebProtobufsAdv.pb",
    "WAWebSchemaBlocklist",
    "WAWebWidFactory",
    "cr:17733",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(e) {
      return (await p(e)) && ((await f(e)) || (await g(e)));
    }
    async function p(t) {
      try {
        var n = await o("WAWebApiContact").getContactRecord(t);
        return (n == null ? void 0 : n.isHosted) === !0;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer contact record",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("coexv2-peer-hosted-read-failed"),
          !1
        );
      }
    }
    async function _(e) {
      if (!e.isUser()) return !1;
      try {
        return o("WAWebBlocklistMigration").applyBlocklistV2Rules()
          ? await h(e)
          : await y(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer blocklist; treating peer as blocked",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-blocklist-read-failed"),
          !0
        );
      }
    }
    async function f(e) {
      if (n("cr:17733") == null || !e.isRegularUser()) return !1;
      try {
        return await n("cr:17733").isAeaEnforcementEnabledForAccount(
          o("WAWebWidFactory").asUserWidOrThrow(e),
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read the peer's AEA enforcement",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-aea-enforcement-read-failed"),
          !1
        );
      }
    }
    async function g(e) {
      try {
        var t = await o("WAWebApiDeviceList").getDeviceRecord(e);
        if (
          t != null &&
          t.deleted === !1 &&
          t.advAccountType ===
            o("WAWebProtobufsAdv.pb").ADVEncryptionType.HOSTED
        )
          return !0;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] relay: failed to read peer device list",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("coexv2-peer-device-list-read-failed"),
          !1
        );
      }
      return (
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[coexv2] relay: hosted contact's device list is not hosted",
              ])),
          )
          .sendLogs("coexv2-peer-device-list-not-hosted"),
        !1
      );
    }
    async function h(e) {
      if (e.isRegularUserPn()) {
        var t,
          n =
            (t = await o("WAWebApiChatCommon").getChatRecord(e)) == null
              ? void 0
              : t.accountLid;
        return n == null
          ? !1
          : (await o("WAWebSchemaBlocklist").getBlocklistTable().get(n)) !=
              null;
      }
      return C(e);
    }
    async function y(e) {
      if (await C(e)) return !0;
      var t = o("WAWebApiContact").getAlternateUserWid(
        o("WAWebWidFactory").asUserWidOrThrow(e),
      );
      return t != null && (await C(t));
    }
    async function C(e) {
      return (
        (await o("WAWebSchemaBlocklist")
          .getBlocklistTable()
          .get(e.toString())) != null
      );
    }
    ((l.isPeerCoexV2Hosted = m),
      (l.isPeerCoexV2HostedContact = p),
      (l.isPeerCoexV2Blocked = _));
  },
  98,
);
