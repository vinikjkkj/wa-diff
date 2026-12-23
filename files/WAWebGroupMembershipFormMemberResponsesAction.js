__d(
  "WAWebGroupMembershipFormMemberResponsesAction",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGroupMembershipFormCryptoTypes",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipRequestsService",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e4,
      c = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormMemberAnswerIdsJob",
      ).__setRef("WAWebGroupMembershipFormMemberResponsesAction"),
      d = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormMemberAnswersJob",
      ).__setRef("WAWebGroupMembershipFormMemberResponsesAction");
    async function m(e) {
      var t = await (o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            )
            .getGroupMembershipFormMemberAnswerIds(e)
        : c.load().then(function (t) {
            return t.getGroupMembershipFormMemberAnswerIds(e);
          }));
      return new Set(
        t.length > 0 &&
          o(
            "WAWebGroupMembershipFormGating",
          ).isGroupMembershipFormReviewEnabled()
          ? t
          : [],
      );
    }
    async function p(t, n) {
      try {
        var a = await f(_(t, n));
        return a == null
          ? (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] member answers timed out",
                  ])),
              )
              .sendLogs("gmf-member-responses-load-timeout"),
            { type: "failed" })
          : o(
              "WAWebGroupMembershipFormCryptoTypes",
            ).getGroupMembershipFormResponseState(a);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] member answers failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-member-responses-load-failed"),
          { type: "failed" }
        );
      }
    }
    function _(e, t) {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            )
            .loadGroupMembershipFormMemberAnswers(e, t)
        : d.load().then(function (n) {
            return n.loadGroupMembershipFormMemberAnswers(e, t);
          });
    }
    async function f(e) {
      var t,
        n = new Promise(function (e) {
          t = self.setTimeout(function () {
            return e(null);
          }, u);
        });
      try {
        return await Promise.race([e, n]);
      } finally {
        self.clearTimeout(t);
      }
    }
    ((l.getGroupMembershipFormMemberAnswerIds = m),
      (l.loadGroupMembershipFormMemberResponse = p));
  },
  98,
);
