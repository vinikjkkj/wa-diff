__d(
  "WAWebServerLeadStageRepull",
  [
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebApplyServerLeadStageJob",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebContactsDbLidMigrationUtils",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerLeadStageSyncJourneyLogger",
    "WAWebLidAwareContactsDB",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "WACustomerManagerLeadStageLastPull",
      d = "WACustomerManagerLeadStageLastActive",
      m = 3 * o("WATimeUtils").DAY_SECONDS,
      p = new Set(["labels_syncing", "no_lead_list"]),
      _ = null,
      f = null;
    function g() {
      !o("WAWebCustomerManagerGating").customerManagerEnabled() ||
        _ != null ||
        (y(),
        (_ = self.setInterval(function () {
          y();
        }, o("WATimeUtils").HOUR_MILLISECONDS)));
    }
    function h(e) {
      return (
        f == null &&
          (f = b(e).finally(function () {
            f = null;
          })),
        f
      );
    }
    async function y() {
      var e = o("WATimeUtils").unixTime(),
        t = L(d);
      (r("WAWebUserPrefsStore").setUser(d, e),
        !(
          !o("WAWebCustomerManagerGating").customerManagerEnabled() || !C(e, t)
        ) && (await h("timed")));
    }
    function C(e, t) {
      var n = L(c);
      return (
        n == null ||
        e - n > m ||
        (t != null && e - t > o("WATimeUtils").DAY_SECONDS)
      );
    }
    async function b(t) {
      var n = o("WATimeUtils").unixTime(),
        a = o("WATimeUtils").monotonicTime();
      try {
        var i = await v();
        if (i == null) {
          o(
            "WAWebCustomerManagerLeadStageSyncJourneyLogger",
          ).leadStageRepullResult({
            durationMs: o("WATimeUtils").monotonicTimeSince(a),
            outcomes: [],
            profileCount: null,
            result: "incomplete",
            trigger: t,
          });
          return;
        }
        var l = await R(i);
        if (
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] lead stage re-pull: ",
                "",
              ])),
            l.join(","),
          ),
          o(
            "WAWebCustomerManagerLeadStageSyncJourneyLogger",
          ).leadStageRepullResult({
            durationMs: o("WATimeUtils").monotonicTimeSince(a),
            outcomes: l,
            profileCount: i.length,
            result: "complete",
            trigger: t,
          }),
          l.some(function (e) {
            return p.has(e);
          }))
        )
          return;
        r("WAWebUserPrefsStore").setUser(c, n);
      } catch (e) {
        (o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] lead stage re-pull failed",
              ])),
          )
          .catching(r("getErrorSafe")(e)),
          o(
            "WAWebCustomerManagerLeadStageSyncJourneyLogger",
          ).leadStageRepullResult({
            durationMs: o("WATimeUtils").monotonicTimeSince(a),
            outcomes: [],
            profileCount: null,
            result: "failed",
            trigger: t,
          }));
      }
    }
    async function v() {
      var e = o(
          "WAWebContactsDbLidMigrationUtils",
        ).maybeReplacePhoneNumbersWithLatestLids(
          (await r("WAWebLidAwareContactsDB").all()).map(function (e) {
            return e.id;
          }),
        ),
        t = [];
      for (var n of new Set(e)) {
        var a = o("WAJids").validateLidUserJid(n);
        a != null && t.push(a);
      }
      return t.length === 0 ? null : S(t, 0, []);
    }
    async function S(e, t, n) {
      if (t >= e.length) return n;
      var r =
          t +
          o("WAWebContactManagerCustomerProfilesQuery")
            .MAX_COMPLETE_PROFILE_RECORDS,
        a = await o(
          "WAWebContactManagerCustomerProfilesQuery",
        ).fetchCompleteCustomerProfileRecords({ candidateLids: e.slice(t, r) });
      return a == null ? null : (n.push.apply(n, a), S(e, r, n));
    }
    function R(e) {
      var t = [];
      for (var n of e) {
        var a = n.chatJid,
          i = n.leadStage;
        i != null &&
          t.push(
            o("WAWebApplyServerLeadStageJob")
              .applyServerLeadStageJob({
                threadLid: String(a),
                leadStageId: String(i),
              })
              .catch(function (e) {
                return (
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[customer_manager] lead stage re-pull apply failed: ",
                        "",
                      ])),
                    r("getErrorSafe")(e).name,
                  ),
                  "failed"
                );
              }),
          );
      }
      return Promise.all(t);
    }
    function L(e) {
      var t = r("WAWebUserPrefsStore").getUser(e);
      return typeof t == "number" ? t : null;
    }
    ((l.startServerLeadStageRepull = g),
      (l.repullServerLeadStages = h),
      (l.maybeRepullServerLeadStages = y));
  },
  98,
);
