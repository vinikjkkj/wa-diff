__d(
  "WAWebUnpairDeviceJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAWap",
    "WAWebABProps",
    "WAWebCommsWapMd",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WADeprecatedWapParser"))("unpairResponse", function (e) {
      (e.assertTag("iq"), e.assertFromServer());
      var t = e.attrString("type"),
        n = 200;
      return (
        t === "error" && (n = e.child("error").attrInt("code")),
        { status: n }
      );
    });
    async function s(t, n) {
      var r,
        a =
          (r = o("WAWebUserUtils").getMaybeMeDeviceLid(!1)) != null
            ? r
            : o("WAWebUserUtils").getMeDevicePnLessOrFallback_DO_NOT_USE(),
        i = o("WAWap").wap(
          "iq",
          {
            to: o("WAWap").S_WHATSAPP_NET,
            type: "set",
            id: o("WAWap").generateId(),
            xmlns: "md",
          },
          o("WAWap").wap("remove-companion-device", {
            jid: o("WAWebCommsWapMd").DEVICE_JID(a),
            reason: o("WAWap").CUSTOM_STRING(t),
            trigger:
              n != null &&
              o("WAWebABProps").getABPropConfigValue(
                "md_logout_trigger_enabled",
              )
                ? o("WAWap").CUSTOM_STRING(n)
                : o("WAWap").DROP_ATTR,
          }),
        ),
        l = await o("WADeprecatedSendIq").deprecatedSendIq(i, e);
      return l.success ? { status: l.result.status } : { status: l.errorCode };
    }
    l.unpairDevice = s;
  },
  98,
);
