__d(
  "WAWebGroupMembershipFormResponseAction",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBackendRuntime",
    "WAWebGroupMembershipFormCryptoTypes",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormHasResponse",
    "WAWebGroupMembershipRequestsService",
    "WAWebGroupMetadataCollection",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e4,
      d = r("JSResourceForInteraction")(
        "WAWebGroupMembershipFormAnswersJob",
      ).__setRef("WAWebGroupMembershipFormResponseAction"),
      m = new WeakMap(),
      p = new WeakMap();
    function _(e, t) {
      if (
        !(
          t.membershipFormResponse != null ||
          !o(
            "WAWebGroupMembershipFormHasResponse",
          ).hasGroupMembershipFormResponse(e, t) ||
          !o(
            "WAWebGroupMembershipFormGating",
          ).isGroupMembershipFormReviewEnabled()
        )
      ) {
        var n = m.get(t);
        if (n != null) {
          t.set({ membershipFormResponse: n });
          return;
        }
        S(e, t);
      }
    }
    function f(e, t) {
      (g(t), _(e, t));
    }
    function g(e) {
      (m.delete(e), e.set({ membershipFormResponse: void 0 }));
    }
    function h(t) {
      var n = o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            )
            .scheduleGroupMembershipFormAnswersRefetch(t, { debounced: !1 })
        : d.load().then(function (e) {
            return e.scheduleGroupMembershipFormAnswersRefetch(t, {
              debounced: !1,
            });
          });
      n.catch(function (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] membership form answers refetch failed to start",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("gmf-answers-refetch-load-failed");
      });
    }
    function y(e) {
      var t;
      (t = r("WAWebGroupMetadataCollection").get(e)) == null ||
        t.membershipApprovalRequests.forEach(function (t) {
          b(e, t, ["failed", "unavailable", "noKey"]);
        });
    }
    function C(e, t) {
      b(e, t, ["failed", "noKey"]);
    }
    function b(e, t, n) {
      var r;
      if (m.has(t)) {
        var o;
        p.set(t, [].concat((o = p.get(t)) != null ? o : [], n));
        return;
      }
      var a = (r = t.membershipFormResponse) == null ? void 0 : r.type;
      a == null || !n.includes(a) || S(e, t);
    }
    function v(e) {
      var t = m.get(e);
      t != null &&
        e.membershipFormResponse === t &&
        e.set({ membershipFormResponse: void 0 });
    }
    async function S(e, t) {
      var n = { type: "loading" };
      (p.delete(t), m.set(t, n), t.set({ membershipFormResponse: n }));
      var a = null,
        i = null,
        l = !1;
      try {
        a = await R(L(e, t));
      } catch (e) {
        ((l = !0), (i = e));
      }
      if (m.get(t) === n && (m.delete(t), t.membershipFormResponse === n)) {
        var c;
        (l
          ? (o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] membership form answers failed to load",
                  ])),
              )
              .catching(r("getErrorSafe")(i))
              .sendLogs("gmf-responses-load-failed"),
            (c = { type: "failed" }))
          : a == null
            ? (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[GMF] membership form answers timed out",
                    ])),
                )
                .sendLogs("gmf-responses-load-timeout"),
              (c = { type: "failed" }))
            : (c = o(
                "WAWebGroupMembershipFormCryptoTypes",
              ).getGroupMembershipFormResponseState(a)),
          t.set({ membershipFormResponse: c }));
        var d = p.get(t);
        (p.delete(t),
          (d == null ? void 0 : d.includes(c.type)) === !0 && S(e, t));
      }
    }
    async function R(e) {
      var t,
        n = new Promise(function (e) {
          t = self.setTimeout(function () {
            return e(null);
          }, c);
        });
      try {
        return await Promise.race([e, n]);
      } finally {
        self.clearTimeout(t);
      }
    }
    function L(e, t) {
      return o("WAWebGroupMembershipFormDevStore").isGMFDevMode()
        ? o("WAWebGroupMembershipFormDevStore")
            .loadDevMembershipFormAnswers(
              o("WAWebWidFactory").asGroupWidOrThrow(e),
              o("WAWebWidFactory").asUserWidOrThrow(t.id),
            )
            .then(function (e) {
              return e != null
                ? e
                : {
                    type: "failure",
                    error: o("WAWebGroupMembershipFormCryptoTypes")
                      .GroupMembershipFormDecodeError.CORRUPT,
                  };
            })
        : o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime")
              .runtime(
                o("WAWebGroupMembershipRequestsService")
                  .GroupMembershipRequestsService,
              )
              .decodeStoredGroupMembershipFormAnswers(e, t.id)
          : d.load().then(function (n) {
              return n.decodeStoredGroupMembershipFormAnswers(e, t.id);
            });
    }
    ((l.maybeLoadGroupMembershipFormResponse = _),
      (l.reloadGroupMembershipFormResponse = f),
      (l.dropGroupMembershipFormResponse = g),
      (l.refetchGroupMembershipFormAnswers = h),
      (l.retryFailedGroupMembershipFormResponses = y),
      (l.retryGroupMembershipFormResponse = C),
      (l.cancelGroupMembershipFormResponseLoad = v));
  },
  98,
);
