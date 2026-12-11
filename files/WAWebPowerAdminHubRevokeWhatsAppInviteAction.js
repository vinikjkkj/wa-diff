__d(
  "WAWebPowerAdminHubRevokeWhatsAppInviteAction",
  [
    "WAWebABProps",
    "WAWebGroupAdminChats",
    "WAWebGroupInviteV4Utils",
    "WAWebPowerAdminHubWhatsAppInvites",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 200,
      s = 299;
    async function u(t) {
      var n = t.chat,
        r = t.key,
        a = n.groupMetadata;
      if (
        a == null ||
        !c(n) ||
        o("WAWebPowerAdminHubWhatsAppInvites")
          .getHubWhatsAppInviteRevokes()
          .revoking.has(r)
      )
        return "not_allowed";
      o("WAWebPowerAdminHubWhatsAppInvites").markHubWhatsAppInviteRevoking(
        r,
        !0,
      );
      try {
        var i = await d(n, a, t.wid);
        return i == null
          ? "not_allowed"
          : i < e || i > s
            ? "failed"
            : (o(
                "WAWebPowerAdminHubWhatsAppInvites",
              ).markHubWhatsAppInviteRevoked(r, t.expireTs),
              "revoked");
      } finally {
        o("WAWebPowerAdminHubWhatsAppInvites").markHubWhatsAppInviteRevoking(
          r,
          !1,
        );
      }
    }
    function c(e) {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub") &&
        o("WAWebGroupAdminChats").isAdminGroupChat(e)
      );
    }
    function d(e, t, n) {
      var r = t.revokeGroupsV4AddInvitePromise;
      return r != null
        ? r.then(function () {
            return d(e, t, n);
          })
        : c(e)
          ? o("WAWebGroupInviteV4Utils").revokeGroupsV4AddInvite(t, [n])
          : Promise.resolve(null);
    }
    l.revokeHubWhatsAppInvite = u;
  },
  98,
);
