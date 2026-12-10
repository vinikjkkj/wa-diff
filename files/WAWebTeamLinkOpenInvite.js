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
      return d(e) ? (m(), !0) : !1;
    }
    function d(t) {
      var n,
        r = (n = t.match(e)) == null ? void 0 : n[1];
      if (r == null) return !1;
      var o = new URLSearchParams(r),
        a = o.get("provider_id");
      return (
        o.get("is_authorized_agent") === "true" &&
        o.get("v") === "3" &&
        a != null &&
        /^\d+$/.test(a)
      );
    }
    async function m() {
      var e = !1;
      try {
        var t = await u(),
          n = t.openTeamLinkInvite;
        e = n();
      } catch (e) {}
      e ||
        o("WDSToastImperativeHost").showWDSToast({
          message: s._(/*BTDS*/ ""),
          testid: "teamlink-invite-open-failed-toast",
        });
    }
    l.maybeOpenTeamLinkInviteLink = c;
  },
  226,
);
