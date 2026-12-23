__d(
  "WAWebApiFilterAndReplaceMessages",
  [
    "WALogger",
    "WAWebApiOrphanRevoke",
    "WAWebBackendApi",
    "WAWebCoexV2StoredRevokeAuthorization",
    "WAWebInstantMsgTypes",
    "WAWebLidMigrationUtils",
    "WAWebReactionUiService",
    "WAWebRequestDeleteAddOns",
    "WAWebUiRuntime",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return function (t) {
        return t.associationType != null ? e.get(t.id.toString()) : t;
      };
    }
    function u(e, t) {
      var n = [];
      return (
        e.forEach(function (e) {
          if (e != null)
            if (t) {
              var r = t(e);
              r && n.push(r);
            } else n.push(e);
        }),
        n
      );
    }
    async function c(e, t, n, r) {
      n === void 0 &&
        (n = function (t) {
          return t();
        });
      var a = r === void 0 ? {} : r,
        i = a.retainOrphanRevokes,
        l = i === void 0 ? !1 : i,
        s = await o("WAWebApiOrphanRevoke").getOrphansRevokesCache(),
        u = m(
          e,
          t,
          function (e) {
            var t,
              n = d(e),
              r = n.alternate,
              o = n.primary;
            return (t = s.get(o)) != null ? t : r == null ? void 0 : s.get(r);
          },
          n,
          function (e) {
            l ||
              o("WAWebApiOrphanRevoke").bulkRemoveOrphansUsingOrphansCache(e);
          },
        ),
        c = u.newMsgs;
      return { newMsgs: c };
    }
    function d(e) {
      var t;
      return {
        primary: e.toString(),
        alternate:
          (t = o("WAWebLidMigrationUtils").getAlternateMsgKey(e)) == null
            ? void 0
            : t.toString(),
      };
    }
    function m(t, n, a, i, l) {
      var s = [],
        u = new Set(),
        c = [],
        d = 0,
        m = [],
        p = [];
      return (
        t.forEach(function (e) {
          var t = e.id.toString(),
            l = a(e.id),
            _ = l
              ? o(
                  "WAWebCoexV2StoredRevokeAuthorization",
                ).getCoexV2OrphanRevokeOutcome(e, l)
              : null;
          if (
            (l && _ === "reject" && s.push(l),
            l && (_ == null || _ === "accept"))
          )
            (d++,
              m.length < 3 && m.push(e.id.id),
              !r("WAWebWid").isStatus(e.id.remote) &&
                !o("WAWebInstantMsgTypes").isInstantMsgType(e.type) &&
                (c.push(
                  o("WAWebApiOrphanRevoke").createRevokeMsgFromOrphanRevoke(
                    e,
                    l,
                  ),
                ),
                u.add(t)),
              _ === "accept" &&
                (i(function () {
                  return o(
                    "WAWebRequestDeleteAddOns",
                  ).requestDeleteAddOnsFireAndForget(e.id.remote.toString(), [
                    t,
                  ]);
                }),
                p.push(t)),
              s.push(l));
          else if (n) {
            var f = n(e);
            f && c.push(f);
          } else c.push(e);
        }),
        d > 0 &&
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[filterAndReplaceMessages] ",
                " orphan revokes ids=",
                "",
              ])),
            d,
            m,
          ),
        i(function () {
          (p.length > 0 &&
            (o("WAWebUiRuntime").isWebDiUiEnabled()
              ? o("WAWebUiRuntime")
                  .uiRuntime(o("WAWebReactionUiService").ReactionUiService)
                  .deleteModelsForLastAddOnPreview(p)
              : o("WAWebBackendApi").frontendFireAndForget(
                  "deleteModelsForLastAddOnPreview",
                  { messagesIds: p },
                )),
            l(s));
        }),
        { newMsgs: c, removes: s, tombstones: u }
      );
    }
    ((l.validateMsgFn = s),
      (l.filterAndReplaceMessagesInitialHistorySync = u),
      (l.filterAndReplaceMessages = c),
      (l.orphanRevokeKeys = d),
      (l.selectMessagesWithOrphanRevokes = m));
  },
  98,
);
