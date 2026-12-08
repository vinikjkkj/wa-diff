__d(
  "WAWebAddonProcessRevoke",
  [
    "WALogger",
    "WAWebAddonConstants",
    "WAWebAddonDBTable",
    "WAWebAddonGatingUtils",
    "WAWebAddonLogUtils",
    "WAWebAddonProcessRevokeDataUtils",
    "WAWebAddonRetryRequestUtils",
    "WAWebAddonSelectUtils",
    "WAWebAddonUpdateDataUtils",
    "WAWebCommentRevokeUtils",
    "WAWebMsgGetters",
    "WAWebNoop",
    "WAWebUserUtils",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(e) {
      var t = new Map(),
        n = [];
      for (var a of o("WAWebAddonConstants").AddonTableMode.members())
        a !== o("WAWebAddonConstants").AddonTableMode.None &&
          n.push(
            o("WAWebAddonDBTable")
              .addonInternalDBTable.bulkGetByMsgKey(a, e, !1)
              .then(function (e) {
                for (var n of e) n != null && t.set(n.id.toString(), n);
              })
              .catch(r("WAWebNoop")),
          );
      return (
        await Promise.all(n),
        o("WAWebAddonSelectUtils").createAddonSelector(t)
      );
    }
    async function p(t, n) {
      var r = [],
        a = async function () {
          var e = i[0],
            n = i[1];
          r.push(
            o("WAWebAddonUpdateDataUtils")
              .updateAddonsInTableMode({ processMode: t.mode, tableMode: e }, n)
              .catch(function (t) {
                throw (
                  o("WALogger").WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "storeRevokesForTableMode for ",
                        ": ",
                        "",
                      ])),
                    e,
                    t,
                  ),
                  t
                );
              }),
          );
        };
      for (var i of n) await a();
      var l = await Promise.allSettled(r);
      o("WAWebAddonLogUtils").hasSettledWithError(l) &&
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "revoking addons finished with errors",
              ])),
          )
          .tags("addons", "messaging")
          .sendLogs("revokeAddonMsgs");
    }
    async function _(e, t, n) {
      var a = [],
        i = new Map(),
        l = new Set(),
        s = r("justknobx")._("9056");
      for (var c of t) {
        var d = n.get(r("nullthrows")(c.protocolMessageKey));
        if (f(d, c, l, s)) {
          var m = o("WAWebAddonSelectUtils").getTableModeByMsgType(d.type);
          i.has(m) || i.set(m, { add: [], remove: [] });
          var _ = r("nullthrows")(i.get(m));
          (c.id.equals(d.id) || _.remove.push(d),
            _.add.push(c),
            o("WAWebUserUtils").isMeAccount(o("WAWebMsgGetters").getFrom(d)) &&
              a.push([d, c]));
        }
      }
      (o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[addon-infra]: processRevokeMsgs ",
            " addon(s)",
          ])),
        i.size,
      ),
        await p(e, i),
        await o("WAWebAddonRetryRequestUtils").replaceSelfMessageTypeRows(a));
    }
    function f(e, t, n, a) {
      if (!o("WAWebAddonGatingUtils").isUnifiedInfraEnabled(e)) return !1;
      if (
        !a ||
        o("WAWebAddonSelectUtils").getTableModeByMsgType(e.type) !==
          o("WAWebAddonConstants").AddonTableMode.Comment
      )
        return !0;
      var i = r("nullthrows")(t.protocolMessageKey).toString();
      return n.has(i) ? !1 : (n.add(i), !0);
    }
    async function g(e, t) {
      var n = { mode: o("WAWebAddonConstants").AddonProcessMode.SendRevoke };
      try {
        await _(
          n,
          [
            o("WAWebAddonProcessRevokeDataUtils").protocolRevokeToRevokeMsgData(
              e,
            ),
          ],
          o("WAWebAddonSelectUtils").createAddonSelector(
            new Map([[t.id.toString(), t]]),
          ),
        );
      } catch (n) {
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "process addon revoke ",
                  ", ",
                  ": ",
                  "",
                ])),
              e.id,
              t.id,
              n,
            )
            .tags("addons", "messaging")
            .sendLogs("processSentRevokeMsg"),
          n
        );
      }
    }
    async function h(e) {
      var t = { mode: o("WAWebAddonConstants").AddonProcessMode.Revoke },
        n = new Set();
      try {
        var r = e.map(function (e) {
            return e.revokeMsgKey;
          }),
          a = await m(r),
          i = await o("WAWebCommentRevokeUtils").getProcessedCommentRevokeKeys(
            r.filter(function (e) {
              return !a.has(e);
            }),
          ),
          l = e.filter(function (e) {
            return !i.has(e.revokeMsgKey.toString());
          }),
          s = [];
        for (var u of l) {
          var c = u.revokeMsgKey;
          if (!a.has(c)) {
            n.add(c);
            continue;
          }
          var p = a.get(c),
            f = o(
              "WAWebAddonProcessRevokeDataUtils",
            ).revokeMsgInfoToRevokeMsgData(u, p);
          s.push(f);
        }
        return (await _(t, s, a), n);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "process addon revokes: ",
                  "",
                ])),
              e,
            )
            .tags("addons", "messaging")
            .sendLogs("processAddonRevokes"),
          e
        );
      }
    }
    ((l.processSentRevokeMsg = g), (l.processRevokeMsgs = h));
  },
  98,
);
