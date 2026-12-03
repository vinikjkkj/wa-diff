__d(
  "WAWebJoinGroupContextEligibility",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebJoinGroupContextGatingUtils",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = t.groupJoinContext,
        a = t.groupMetadata,
        i = t.source;
      try {
        var l = await u({ groupJoinContext: n, groupMetadata: a, source: i });
        return l == null ? { show: !0 } : { show: !1, skipReason: l };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[join-group-context] eligibility check failed, showing the standard join dialog",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("join-group-context-eligibility-failed"),
          { show: !1, skipReason: "error" }
        );
      }
    }
    async function u(e) {
      var t = e.groupJoinContext,
        n = e.groupMetadata,
        r = e.source;
      if (!o("WAWebJoinGroupContextGatingUtils").isJoinGroupContextEnabled())
        return "not_in_experiment";
      if (!t) return "not_flagged";
      if (r !== "invite_link") return "not_invite_link";
      var a = n.owner;
      return o("WAWebUserUtils").isMeAccount(a)
        ? "creator_is_me"
        : (await c(a))
          ? "creator_is_contact"
          : o("WAWebJoinGroupContextGatingUtils").isJoinGroupContextUiEnabled()
            ? null
            : "control_arm";
    }
    async function c(e) {
      return e == null
        ? !1
        : o("WAWebApiContact").isAddressBookContact(
            o("WAWebWidToJid").widToUserJid(
              o("WAWebWidFactory").asUserWidOrThrow(e),
            ),
          );
    }
    l.getJoinGroupContextDecision = s;
  },
  98,
);
