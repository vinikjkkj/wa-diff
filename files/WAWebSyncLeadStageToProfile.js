__d(
  "WAWebSyncLeadStageToProfile",
  [
    "JSResourceForInteraction",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerLeadStageSyncJourneyLogger",
    "WAWebLazyLoadedRetriable",
    "WAWebLidMigrationUtils",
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
      d,
      m = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebCustomerDataFieldSaver")
          .__setRef("WAWebSyncLeadStageToProfile")
          .load();
      }, "CustomerProfileLeadStage");
    function p(e) {
      var t;
      if (!e.id.isUser()) return null;
      var n =
        (t = e.accountLid) != null
          ? t
          : o("WAWebLidMigrationUtils").toUserLid(e.id);
      return n != null ? o("WAWebWidToJid").widToChatJid(n) : null;
    }
    function _(e) {
      return f(e.id);
    }
    function f(e) {
      var t,
        n,
        r = o("WAWebChatCollection").ChatCollection.get(e);
      return (t = r != null ? p(r) : null) != null
        ? t
        : o("WAJids").validateChatJid(
            (n = e == null ? void 0 : e.toJid()) != null ? n : "",
          );
    }
    function g(e) {
      var t = o("WAWebWidFactory").createWid(e);
      if (!o("WAWebCustomerManagerGating").isWidEligibleForCustomerFields(t))
        return null;
      var n = o("WAWebChatCollection").ChatCollection.get(e);
      if (n != null) return p(n);
      var r = o("WAWebLidMigrationUtils").toUserLid(t);
      return r != null ? o("WAWebWidToJid").widToChatJid(r) : null;
    }
    function h(t, n, a) {
      if (t == null) {
        (o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] lead stage skipped: chat has no LID",
              ])),
          )
          .sendLogs("lead-stage-customer-profile-no-lid"),
          E("upsert", n, { status: "skipped_no_lid" }, null),
          k(a, { status: "skipped_no_lid" }));
        return;
      }
      var i = o("WATimeUtils").monotonicTime();
      (R(t),
        m()
          .then(function (e) {
            return e.upsertLeadStageToProfile(t, n);
          })
          .then(
            function () {
              return { status: "written" };
            },
            function (e) {
              return (
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[customer_manager] lead stage customer profile upsert failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("lead-stage-customer-profile-upsert-fail"),
                { error: r("getErrorSafe")(e), status: "failed" }
              );
            },
          )
          .then(function (e) {
            (L(t), E("upsert", n, e, i), k(a, e));
          }));
    }
    function y(e) {
      if (e == null) {
        (o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] lead stage clear skipped: chat has no LID",
              ])),
          )
          .sendLogs("lead-stage-customer-profile-no-lid"),
          E("clear", null, { status: "skipped_no_lid" }, null));
        return;
      }
      var t = o("WATimeUtils").monotonicTime();
      (R(e),
        m()
          .then(function (t) {
            return t.clearLeadStageOnProfile(e);
          })
          .then(
            function () {
              return { status: "written" };
            },
            function (e) {
              return (
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[customer_manager] lead stage customer profile clear failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("lead-stage-customer-profile-clear-fail"),
                { error: r("getErrorSafe")(e), status: "failed" }
              );
            },
          )
          .then(function (n) {
            (L(e), E("clear", null, n, t));
          }));
    }
    var C = 6e4,
      b = new Map(),
      v = new Map();
    function S(e) {
      var t;
      if (
        o("WAWebPendingLeadRemovals").hasPendingLeadRemoval() ||
        ((t = b.get(e)) != null ? t : 0) > 0
      )
        return !0;
      var n = v.get(e);
      return n == null
        ? !1
        : o("WATimeUtils").monotonicTimeSince(n) < C
          ? !0
          : (v.delete(e), !1);
    }
    function R(e) {
      var t;
      (b.set(e, ((t = b.get(e)) != null ? t : 0) + 1),
        v.set(e, o("WATimeUtils").monotonicTime()));
    }
    function L(e) {
      var t,
        n = ((t = b.get(e)) != null ? t : 0) - 1;
      (n > 0 ? b.set(e, n) : b.delete(e),
        v.set(e, o("WATimeUtils").monotonicTime()));
    }
    function E(e, t, n, r) {
      o("WAWebCustomerManagerLeadStageSyncJourneyLogger").leadStageMirrorResult(
        {
          durationMs: r == null ? null : o("WATimeUtils").monotonicTimeSince(r),
          errorName: n.status === "failed" ? n.error.name : null,
          operation: e,
          stage: t,
          status: n.status,
        },
      );
    }
    function k(e, t) {
      try {
        e == null || e(t);
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] lead stage mirror observer threw",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("lead-stage-customer-profile-observer-throw");
      }
    }
    ((l.getLeadProfileChatJid = p),
      (l.getLeadProfileChatJidForContact = _),
      (l.getLeadProfileChatJidForContactId = f),
      (l.getLeadProfileChatJidForChatJid = g),
      (l.syncLeadStageToProfile = h),
      (l.clearLeadStageOnProfile = y),
      (l.isLeadStageMirrorRecent = S));
  },
  98,
);
