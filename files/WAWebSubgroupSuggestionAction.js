__d(
  "WAWebSubgroupSuggestionAction",
  [
    "fbt",
    "WAWebBackendErrors",
    "WAWebCellRequestState",
    "WAWebCommunityGatingUtils",
    "WAWebCommunitySubgroupSuggestionsModals.react",
    "WAWebCommunitySubgroupSuggestionsModalsSubgroupSuggestionsApproveLimit.react",
    "WAWebModalManager",
    "WAWebStateUtils",
    "WAWebSubgroupSuggestionPacers",
    "WAWebSubgroupSuggestionsActionJob",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSIconIcCancel.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 401,
      d = 404;
    function m() {
      return s._(/*BTDS*/ "");
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e, t) {
      switch (e) {
        case 401:
          return t ===
            o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
              .CANCEL
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
        case 404:
          return s._(/*BTDS*/ "");
        case 419:
          return s._(/*BTDS*/ "");
        case 409:
          return s._(/*BTDS*/ "");
      }
      return m();
    }
    var _ = function (t, n, r) {
        var e = new Map();
        (n.map(function (t) {
          return e.set(t.id, t);
        }),
          t.forEach(function (t) {
            if (t.error != null) {
              var n = e.get(t.id);
              n &&
                ((n.error = p(Number(t.error), r)),
                (n.currentState = o("WAWebCellRequestState").State.Error));
            }
          }));
      },
      f = function (t, n) {
        n.forEach(function (e) {
          ((e.currentState = o("WAWebCellRequestState").State.Error),
            t instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
              (e.error = m()));
        });
      },
      g = function (t, n) {
        var e = 0;
        return (
          t.forEach(function (t) {
            t.currentState !== o("WAWebCellRequestState").State.Error &&
              ((t.currentState = n), e++);
          }),
          e
        );
      },
      h = async function (t, n, r) {
        var e,
          a = o("WAWebStateUtils").unproxy(t);
        await o("WAWebSubgroupSuggestionPacers")
          .getSubgroupSuggestionPacer(r)
          .waitForTurn();
        var i = y(a, n, r),
          l = n.filter(function (e) {
            var t = e.id;
            return !i.has(t);
          }),
          s =
            l.length === 0
              ? []
              : await o(
                  "WAWebSubgroupSuggestionsActionJob",
                ).sendSubgroupSuggestionsAction({
                  action: r,
                  isLidAddressingMode:
                    ((e = a.groupMetadata) == null
                      ? void 0
                      : e.isLidAddressingMode) === !0,
                  parentGroupId: a.id,
                  subgroupSuggestions: l.map(function (e) {
                    return { id: e.groupId, creator: e.owner };
                  }),
                });
        return [].concat(
          s,
          Array.from(i, function (e) {
            var t = e[0],
              n = e[1];
            return { error: String(n), id: t };
          }),
        );
      };
    function y(e, t, n) {
      if (
        n ===
        o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction.CANCEL
      )
        return new Map();
      var r = e.groupMetadata;
      if (r == null || !r.participants.iAmAdmin())
        return new Map(
          t.map(function (e) {
            var t = e.id;
            return [t, c];
          }),
        );
      var a = r.subgroupSuggestions;
      return new Map(
        t
          .filter(function (e) {
            var t = e.id;
            return a.get(t) == null;
          })
          .map(function (e) {
            var t = e.id;
            return [t, d];
          }),
      );
    }
    async function C(e, t) {
      t == null ||
        t.forEach(function (e) {
          e.currentState = o("WAWebCellRequestState").State.Loading;
        });
      try {
        var n = await h(
          e,
          t,
          o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
            .CANCEL,
        );
        _(
          n,
          t,
          o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
            .CANCEL,
        );
        var a = g(t, o("WAWebCellRequestState").State.Canceled);
        a > 0 &&
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "default",
            Icon: r("WDSIconIcCancel.react"),
            message: s._(/*BTDS*/ "", [s._plural(a, "number")]),
          });
      } catch (e) {
        f(r("getErrorSafe")(e), t);
      }
    }
    async function b(e, t) {
      t == null ||
        t.forEach(function (e) {
          e.currentState = o("WAWebCellRequestState").State.Loading;
        });
      try {
        var n = await h(
          e,
          t,
          o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
            .REJECT,
        );
        _(
          n,
          t,
          o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
            .REJECT,
        );
        var a = g(t, o("WAWebCellRequestState").State.Rejected);
        a > 0 &&
          o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, {
              msg: s._(/*BTDS*/ "", [s._plural(a, "number")]),
            }),
          );
      } catch (e) {
        f(r("getErrorSafe")(e), t);
      }
    }
    async function v(e, t, n) {
      if (e.groupMetadata) {
        var a =
            e.groupMetadata.joinedSubgroups.length +
            e.groupMetadata.unjoinedSubgroups.length,
          i = o("WAWebCommunityGatingUtils").getParentGroupLinkLimit() - a;
        if (i <= 0) {
          o("WAWebModalManager").ModalManager.open(
            u.jsx(
              o(
                "WAWebCommunitySubgroupSuggestionsModalsSubgroupSuggestionsApproveLimit.react",
              ).SubgroupSuggestionsApproveLimit,
              { onOK: n },
            ),
          );
          return;
        } else if (
          t.length > i &&
          !(await o(
            "WAWebCommunitySubgroupSuggestionsModals.react",
          ).confirmCommunityFull(i, t.length))
        )
          return;
        t == null ||
          t.forEach(function (e) {
            e.currentState = o("WAWebCellRequestState").State.Loading;
          });
        try {
          var l = await h(
            e,
            t,
            o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
              .APPROVE,
          );
          _(
            l,
            t,
            o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
              .APPROVE,
          );
          var c = g(t, o("WAWebCellRequestState").State.Approved);
          c > 0 &&
            o("WAWebToastManager").ToastManager.open(
              u.jsx(o("WAWebToast.react").Toast, {
                msg: s._(/*BTDS*/ "", [s._plural(c, "number")]),
              }),
            );
        } catch (e) {
          f(r("getErrorSafe")(e), t);
        }
      }
    }
    ((l.cancelSubgroupSuggestions = C),
      (l.rejectSubgroupSuggestions = b),
      (l.approveSubgroupSuggestions = v));
  },
  226,
);
