__d(
  "WAWebLeadSublistBridgeApi",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebCustomerProfileChangeNotifier",
    "WAWebLeadSublistChangeNotifier",
    "WAWebPendingLeadRemovals",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = {
        syncLeadSublist: function (t) {
          var e = t.chatJid;
          o("WAWebLeadSublistChangeNotifier").notifyLeadSublistChanged(
            o("WAWebWidToJid").widToChatJid(o("WAWebWidFactory").createWid(e)),
          );
        },
        removeLeadSublistFromCollection: function (t) {
          var e = t.chatJid;
          o("WAWebLeadSublistChangeNotifier").notifyLeadSublistChanged(
            o("WAWebWidToJid").widToChatJid(o("WAWebWidFactory").createWid(e)),
          );
        },
        leadRemovedFromChat: function (n) {
          var t = n.chatJid,
            a = o("WAWebPendingLeadRemovals").holdPendingLeadRemoval();
          return r("JSResourceForInteraction")("WAWebSyncLeadStageToProfile")
            .__setRef("WAWebLeadSublistBridgeApi")
            .load()
            .then(function (e) {
              var n = e.clearLeadStageOnProfile,
                r = e.getLeadProfileChatJidForChatJid,
                o = r(t);
              o != null && n(o);
            })
            .catch(function (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] lead removal: loading the stage writer failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("lead-removed-clear-stage-load-failed");
            })
            .finally(a);
        },
        serverLeadStageApplied: function (t) {
          var e = t.profileChatJid;
          (o("WAWebLeadSublistChangeNotifier").notifyLeadSublistChanged(),
            o(
              "WAWebCustomerProfileChangeNotifier",
            ).notifyCustomerProfileChanged(
              o("WAWebWidToJid").widToChatJid(
                o("WAWebWidFactory").createWid(e),
              ),
            ));
        },
        serverLeadStageApplyResult: function (t) {
          var e = t.leadStageId,
            n = t.outcome;
          return r("JSResourceForInteraction")(
            "WAWebCustomerManagerLeadStageSyncJourneyLogger",
          )
            .__setRef("WAWebLeadSublistBridgeApi")
            .load()
            .then(function (t) {
              var r = t.leadStageServerApplyResult;
              return r(n, e, "notification");
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] loading the lead stage apply logger failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("lead-stage-server-apply-log-load-failed");
            });
        },
        startServerLeadStageRepull: function () {
          return r("JSResourceForInteraction")("WAWebServerLeadStageRepull")
            .__setRef("WAWebLeadSublistBridgeApi")
            .load()
            .then(function (e) {
              var t = e.startServerLeadStageRepull;
              return t();
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] loading the lead stage re-pull failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("lead-stage-repull-load-failed");
            });
        },
        repullServerLeadStages: function () {
          return r("JSResourceForInteraction")("WAWebServerLeadStageRepull")
            .__setRef("WAWebLeadSublistBridgeApi")
            .load()
            .then(function (e) {
              var t = e.repullServerLeadStages;
              return t("bulk_notification");
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] loading the lead stage bulk re-pull failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("lead-stage-bulk-repull-load-failed");
            });
        },
      };
    l.LeadSublistBridgeApi = d;
  },
  98,
);
