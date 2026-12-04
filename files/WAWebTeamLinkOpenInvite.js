__d(
  "WAWebTeamLinkOpenInvite",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WDSToastImperativeHost",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e =
        /^whatsapp-smb:\/\/settings\/(?:account\/)?business-platforms\/?\?([^#]*)/i,
      u = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebTeamLinkOpenInviteAction")
          .__setRef("WAWebTeamLinkOpenInvite")
          .load();
      }, "TeamLinkOpenInviteAction");
    function c(e) {
      var t = d(e);
      return t == null ? !1 : (m(t), !0);
    }
    function d(t) {
      var n,
        r = (n = t.match(e)) == null ? void 0 : n[1];
      if (r == null) return null;
      var o = new URLSearchParams(r),
        a = o.get("provider_id");
      return o.get("is_authorized_agent") !== "true" ||
        o.get("v") !== "3" ||
        a == null ||
        !/^\d+$/.test(a)
        ? null
        : a;
    }
    async function m(e) {
      var t = !1;
      try {
        var n = await u(),
          r = n.openTeamLinkInvite;
        t = await r(e);
      } catch (e) {}
      t ||
        o("WDSToastImperativeHost").showWDSToast({
          message: s._(/*BTDS*/ ""),
          testid: "teamlink-invite-open-failed-toast",
        });
    }
    l.maybeOpenTeamLinkInviteLink = c;
  },
  226,
);
