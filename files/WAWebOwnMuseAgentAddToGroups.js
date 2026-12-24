__d(
  "WAWebOwnMuseAgentAddToGroups",
  [
    "fbt",
    "WAWebGroupAgentConflictAddResult",
    "WAWebModalManager",
    "WAWebMuseInitiatorNotice",
    "WAWebOwnMuseAgentGroupOffer",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return {
        confirmBeforeAdd: function (n, r) {
          return c(n, e, r);
        },
        filterGroup: function (n) {
          return u(n, e);
        },
      };
    }
    function u(e, t) {
      var n = o("WAWebOwnMuseAgentGroupOffer").getOwnMuseAgentGroupState(e);
      return n == null
        ? !1
        : (function (e) {
            if (e === null) return !0;
            if (e === "advanced_chat_privacy")
              return s._(/*BTDS*/ "").toString();
            if (e === "meta_ai_tee_agent") return s._(/*BTDS*/ "").toString();
            if (e === "group_muse" || e === "meta_ai_open_agent")
              return o("WAWebGroupAgentConflictAddResult")
                .formatAgentConflictRefusal([t.id])
                .toString();
            if (e === "group_type") return !1;
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(o("WAWebOwnMuseAgentGroupOffer").getOwnMuseAgentGroupRefusal(n));
    }
    async function c(e, t, n) {
      var r = !1,
        a = await o("WAWebMuseInitiatorNotice").confirmMuseInitiatorNotice({
          canShow: n,
          onShown: function () {
            r = !0;
          },
        });
      return !a ||
        r ||
        !n() ||
        !(await o("WAWebModalManager").ModalManager.existsAsync())
        ? !1
        : o("WAWebOwnMuseAgentGroupOffer").canOfferOwnMuseAgentNow(e.id, t)
          ? !0
          : (o("WAWebOwnMuseAgentGroupOffer").openOwnMuseAgentAddFailedToast(t),
            !1);
    }
    l.createOwnMuseAgentAddToGroupsChecks = e;
  },
  226,
);
