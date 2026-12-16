__d(
  "WAWebProfileLeadStageReconcile",
  [
    "WALogger",
    "WAWebApplyServerLeadStageJob",
    "WAWebCustomerManagerLeadStageSyncJourneyLogger",
    "WAWebIsOnLeadListInStorage",
    "WAWebLeadListConstants",
    "WAWebLeadStage",
    "WAWebLeadStageMembership",
    "WAWebLeadSublistGating",
    "WAWebSchemaLabelSublist",
    "WAWebServerLeadStageReconcile",
    "WAWebSyncLeadStageToProfile",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = new Set(["never_set", "no_profile", "not_on_lead", "unchanged"]);
    function m(t) {
      if (
        !o("WAWebLeadSublistGating").isContactIdEligibleForLeadSublist(
          o("WAWebWidFactory").createWid(String(t)),
        )
      )
        return function () {
          return Promise.resolve();
        };
      var n = g(t),
        a = !1;
      return function (i) {
        return a
          ? Promise.resolve()
          : ((a = !0),
            p(t, i, n).catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] profile lead stage reconcile failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            }));
      };
    }
    async function p(e, t, n) {
      var a = await Promise.all([n, g(e), f(e)]),
        i = a[0],
        l = a[1],
        u = a[2],
        c = o("WAWebServerLeadStageReconcile").decideServerLeadStageReconcile({
          hasFiledStage: (l == null ? void 0 : l.stage) != null,
          isOnLeadList: u,
          isRecentLocalWrite: o(
            "WAWebSyncLeadStageToProfile",
          ).isLeadStageMirrorRecent(e),
          isStaleRead: i == null || l == null || i.stage !== l.stage,
          server: t,
        });
      if (c.kind === "skip") {
        _(c.reason, null);
        return;
      }
      var d = c.leadStageId,
        m = await o("WAWebApplyServerLeadStageJob")
          .applyServerLeadStageJob({ leadStageId: d, threadLid: String(e) })
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[customer_manager] profile lead stage apply failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              "error"
            );
          });
      _(m, d);
    }
    function _(e, t) {
      d.has(e) ||
        o(
          "WAWebCustomerManagerLeadStageSyncJourneyLogger",
        ).leadStageServerApplyResult(e, t, "profile_open");
    }
    function f(e) {
      return o("WAWebIsOnLeadListInStorage")
        .isOnLeadListInStorage(e)
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[customer_manager] reading the Lead membership failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            !1
          );
        });
    }
    async function g(e) {
      try {
        var t,
          n = String(e),
          a = o("WAWebLeadStageMembership").alternateSpelling(n),
          i = (a == null ? [n] : [n, a]).map(function (e) {
            return o("WAWebSchemaLabelSublist").createLabelSublistPrimaryKey({
              chatJid: e,
              predefinedId: o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID,
            });
          }),
          l = await o("WAWebSchemaLabelSublist")
            .getLabelSublistTable()
            .bulkGet(i),
          s = l[0],
          u = l[1];
        return {
          stage:
            (t = o("WAWebLeadStage").getLeadStageFromNumber(
              s == null ? void 0 : s.subListId,
            )) != null
              ? t
              : o("WAWebLeadStage").getLeadStageFromNumber(
                  u == null ? void 0 : u.subListId,
                ),
        };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[customer_manager] reading the filed lead stage failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    l.startProfileLeadStageReconcile = m;
  },
  98,
);
