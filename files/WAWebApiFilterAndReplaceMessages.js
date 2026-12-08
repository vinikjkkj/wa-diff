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
    async function c(t, n, a) {
      a === void 0 &&
        (a = function (t) {
          return t();
        });
      var i = await o("WAWebApiOrphanRevoke").getOrphansRevokesCache(),
        l = [],
        s = [],
        u = 0,
        c = [],
        d = [];
      return (
        t.forEach(function (e) {
          var t,
            m = e.id.toString(),
            p = o("WAWebLidMigrationUtils").getAlternateMsgKey(e.id),
            _ = (t = i.get(m)) != null ? t : p && i.get(p.toString()),
            f = _
              ? o(
                  "WAWebCoexV2StoredRevokeAuthorization",
                ).getCoexV2OrphanRevokeOutcome(e, _)
              : null;
          if (
            (_ && f === "reject" && l.push(_),
            _ && (f == null || f === "accept"))
          )
            (u++,
              c.length < 3 && c.push(e.id.id),
              !r("WAWebWid").isStatus(e.id.remote) &&
                !o("WAWebInstantMsgTypes").isInstantMsgType(e.type) &&
                s.push(
                  o("WAWebApiOrphanRevoke").createRevokeMsgFromOrphanRevoke(
                    e,
                    _,
                  ),
                ),
              f === "accept" &&
                (a(function () {
                  return o(
                    "WAWebRequestDeleteAddOns",
                  ).requestDeleteAddOnsFireAndForget(e.id.remote.toString(), [
                    m,
                  ]);
                }),
                d.push(m)),
              l.push(_));
          else if (n) {
            var g = n(e);
            g && s.push(g);
          } else s.push(e);
        }),
        u > 0 &&
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[filterAndReplaceMessages] ",
                " orphan revokes ids=",
                "",
              ])),
            u,
            c,
          ),
        a(function () {
          (d.length > 0 &&
            (o("WAWebUiRuntime").isWebDiUiEnabled()
              ? o("WAWebUiRuntime")
                  .uiRuntime(o("WAWebReactionUiService").ReactionUiService)
                  .deleteModelsForLastAddOnPreview(d)
              : o("WAWebBackendApi").frontendFireAndForget(
                  "deleteModelsForLastAddOnPreview",
                  { messagesIds: d },
                )),
            o("WAWebApiOrphanRevoke").bulkRemoveOrphansUsingOrphansCache(l));
        }),
        { newMsgs: s }
      );
    }
    ((l.validateMsgFn = s),
      (l.filterAndReplaceMessagesInitialHistorySync = u),
      (l.filterAndReplaceMessages = c));
  },
  98,
);
