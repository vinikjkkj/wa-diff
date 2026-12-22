__d(
  "WAWebGroupMuseMemberNotices",
  [
    "JSResourceForInteraction",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebErrorBoundary.react",
    "WAWebGroupAgentNonInitiatorNux",
    "WAWebLazyLoadedRetriable",
    "WAWebMetaAiOpenGroupNux",
    "WAWebModalManager",
    "WAWebNoop",
    "WAWebNullFunc",
    "WAWebPDFNMetaModalLoadable",
    "getErrorSafe",
    "react",
    "useWAWebListener",
    "useWAWebOnUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = c || (c = o("react")),
      m = 1e4,
      p = new Set(),
      _ = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupAgentNonInitiatorNuxModal.react",
        )
          .__setRef("WAWebGroupMuseMemberNotices")
          .load();
      }, "GroupMuseMemberNoticeModal");
    async function f(t, n) {
      if (!p.has(t)) {
        p.add(t);
        var a = await g(t)
          .catch(function (n) {
            return (
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[GroupMuseMemberNotices] failed to show the group notices",
                    ])),
                )
                .catching(r("getErrorSafe")(n))
                .sendLogs("group-muse-member-notices-failed"),
              S(t)
            );
          })
          .finally(function () {
            p.delete(t);
          });
        a
          ? n()
          : o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GroupMuseMemberNotices] the open is dropped",
                ])),
            );
      }
    }
    async function g(e) {
      return !(await S(e)) ||
        !(await h(e)) ||
        !(await S(e)) ||
        (await y(e)) === "chat_out_of_view"
        ? !1
        : S(e);
    }
    async function h(e) {
      var t = !1,
        n = o("WAWebMetaAiOpenGroupNux").maybeShowMetaAiOpenGroupNux(
          e,
          function () {
            t = !0;
          },
        );
      try {
        await o("WAPromiseTimeout").promiseTimeout(n, m);
      } catch (e) {
        if (!(e instanceof o("WACustomError").TimeoutError)) throw e;
        if (!t) return !1;
        await n;
      }
      return !0;
    }
    async function y(e) {
      var t = o("WAWebBotTosIds").getMuseGroupNonInitiatorNoticeId();
      if (
        t == null ||
        !(await o(
          "WAWebGroupAgentNonInitiatorNux",
        ).isGroupAgentNonInitiatorNuxOwed(e)) ||
        (await R(), o("WAWebBotTos").hasAcceptedMuseGroupTos())
      )
        return "not_owed";
      var n = await o("WAPromiseTimeout").promiseTimeout(
          Promise.all([
            _(),
            o(
              "WAWebPDFNMetaModalLoadable",
            ).WAWebPDFNMetaModalLoadable.preload(),
          ]),
          m,
          "Group Muse member notice load timed out",
        ),
        r = n[0];
      return (await S(e))
        ? (await C(r, Number(t)), "closed")
        : "chat_out_of_view";
    }
    function C(e, t) {
      return new Promise(function (n) {
        var a = { isOpen: !0 },
          i = function () {
            a.isOpen = !1;
          },
          l = function () {
            return b(a);
          };
        o("WAWebModalManager").ModalManager.open(
          d.jsx(v, {
            onLeave: i,
            onUnmount: function () {
              (i(), n());
            },
            children: d.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
              fallback: o("WAWebNullFunc").returnNull,
              name: "group-muse-member-notice",
              onError: l,
              children: d.jsx(e, {
                noticeId: t,
                onClosed: r("WAWebNoop"),
                onLoadError: l,
              }),
            }),
          }),
        );
      });
    }
    function b(e) {
      e.isOpen && o("WAWebModalManager").closeModalManager();
    }
    function v(e) {
      var t = e.children,
        n = e.onLeave,
        a = e.onUnmount;
      return (
        o("useWAWebListener").useListener(
          o("WAWebModalManager").ModalManager,
          ["close_modal", "open_modal"],
          n,
        ),
        r("useWAWebOnUnmount")(a),
        t
      );
    }
    v.displayName = v.name + " [from " + i.id + "]";
    async function S(e) {
      return (
        e.active && !(await o("WAWebModalManager").ModalManager.existsAsync())
      );
    }
    async function R() {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebBotTos").refreshMuseGroupTosNotices(),
          o("WAWebBotTos").GROUP_NOTICE_CONFIRMATION_TIMEOUT_MS,
          "Muse group notice refresh timed out",
        );
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[GroupMuseMemberNotices] notice stage refresh failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    l.runAfterGroupMuseMemberNotices = f;
  },
  98,
);
