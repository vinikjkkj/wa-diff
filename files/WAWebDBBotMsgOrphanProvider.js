__d(
  "WAWebDBBotMsgOrphanProvider",
  [
    "WALogger",
    "WAWebBotGating",
    "WAWebBotGroupGatingUtils",
    "WAWebBotOrphanReplyLogger",
    "WAWebBotTypes",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebMessageAddOnType",
    "WAWebMsgKey",
    "WAWebMsgType",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C = r("requireDeferred")("WAWebReprocessOrphanBotMsg").__setRef(
        "WAWebDBBotMsgOrphanProvider",
      ),
      b = {
        type: o("WAWebMessageAddOnType").MessageAddOnType.BotMsmsg,
        matches: function (t) {
          return (
            t.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
            t.kind === o("WAWebMsgType").MsgKind.PlaceholderMessage &&
            t.subtype === o("WAWebCommonMsgSubtypeTypes").MsgSubtype.BotOrphan
          );
        },
        matchesFutureproof: function (t) {
          return !1;
        },
        canRenderInUi: function () {
          return !1;
        },
        processOrphansForNewMsg: function (t, n) {
          return R(n);
        },
        onRecordsPurged: function (t) {
          return (v(t), Promise.resolve());
        },
      };
    async function v(t) {
      try {
        var n = await C.load(),
          a = n.postPurgedOrphanBotMsgFailure;
        await Promise.all(
          t.map(function (e) {
            return S(e, a);
          }),
        );
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[BotMsgOrphanProvider] could not log the purged orphans",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("bot-orphan-purge-metric-failed", { sampling: 0.01 });
      }
    }
    async function S(e, t) {
      var n = e.parsedMsgPayload,
        a = n == null ? void 0 : n.botOrphanStanza;
      if (a != null)
        try {
          var i, l;
          await t(
            (i = n == null || (l = n.id) == null ? void 0 : l.id) != null
              ? i
              : x(e.msgKey),
            a,
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] could not log the purged orphan ",
                  "",
                ])),
              x(e.msgKey),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bot-orphan-purge-metric-failed", { sampling: 0.01 });
        }
    }
    async function R(e) {
      var t = L(e),
        n = t.heldOrphanMsgKeys,
        a = t.orphans;
      if (
        (n.length > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] gate off, keeping ",
                  " orphan(s) unreplayed",
                ])),
              n.length,
            )
            .tags("messaging")
            .sendLogs("bot-orphan-skipped-gate-off", { sampling: 0.01 }),
        a.length === 0)
      )
        return { retainedOrphanMsgKeys: n };
      var i;
      try {
        var l = await C.load();
        i = l.reprocessOrphanBotMsg;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] could not load the replay helper",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bot-orphan-replay-helper-load-failed"),
          {
            retainedOrphanMsgKeys: [].concat(
              n,
              a.map(function (e) {
                return e.msgKey;
              }),
            ),
          }
        );
      }
      var s = [].concat(a).sort(P($(a))),
        m = new Set(),
        p = new Map();
      return (
        await s.reduce(async function (e, t) {
          await e;
          try {
            var n = t.msgKey,
              a = t.parsedMsgPayload,
              l = k(t, p);
            if (l != null) {
              l === "held" && m.add(n);
              return;
            }
            var s = await T(t, i);
            (o("WAWebBotOrphanReplyLogger").logBotOrphanReplyReplayed({
              orphan: t,
              outcome: I(s),
            }),
              s.retain && m.add(n),
              !s.replayed &&
                (a == null ? void 0 : a.botEditType) ===
                  o("WAWebBotTypes").BotMsgEditType.FIRST &&
                D(t, s, p));
          } catch (e) {
            var u, c;
            (o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[BotMsgOrphanProvider] re-processing failed for ",
                    "",
                  ])),
                x(t.msgKey),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("bot-orphan-reprocess-failed"),
              m.add(t.msgKey));
            var _ =
              (u = t.parsedMsgPayload) == null || (u = u.id) == null
                ? void 0
                : u.id;
            ((c = t.parsedMsgPayload) == null ? void 0 : c.botEditType) ===
              o("WAWebBotTypes").BotMsgEditType.FIRST &&
              _ != null &&
              !p.has(_) &&
              p.set(_, "held");
          }
        }, Promise.resolve()),
        { retainedOrphanMsgKeys: [].concat(n, Array.from(m)) }
      );
    }
    function L(e) {
      if (o("WAWebBotGating").isBotOrphanMsgEnabled())
        return { heldOrphanMsgKeys: [], orphans: e };
      var t = e.filter(E),
        n =
          t.length > 0 &&
          o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
            ? t
            : [],
        r = new Set(n);
      return {
        heldOrphanMsgKeys: e
          .filter(function (e) {
            return !r.has(e);
          })
          .map(function (e) {
            return e.msgKey;
          }),
        orphans: n,
      };
    }
    function E(e) {
      try {
        return r("WAWebMsgKey").fromString(e.msgKey).remote.isGroup();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] could not parse the key of orphan ",
                  ", holding it as a direct orphan",
                ])),
              x(e.msgKey),
            )
            .catching(r("getErrorSafe")(t))
            .tags("messaging")
            .sendLogs("bot-orphan-key-parse-failed", { sampling: 0.01 }),
          !1
        );
      }
    }
    function k(e, t) {
      var n;
      if (B(e) === w) return null;
      var r = (n = e.parsedMsgPayload) == null ? void 0 : n.botEditTargetId;
      return r == null
        ? (t.size > 0 &&
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[BotMsgOrphanProvider] edit has no stream id, it cannot be gated on its head",
                  ])),
              )
              .tags("messaging")
              .sendLogs("bot-orphan-stream-edit-unkeyable", { sampling: 0.01 }),
          null)
        : t.get(r);
    }
    function I(e) {
      var t = e.replayed,
        n = e.retain;
      return t ? "ok" : n ? "held" : "dead";
    }
    async function T(e, t) {
      var n,
        a,
        i = e.parsedMsgPayload,
        l = i == null ? void 0 : i.botOrphanStanza,
        s =
          (n = i == null || (a = i.id) == null ? void 0 : a.id) != null
            ? n
            : x(e.msgKey);
      if (l == null)
        return (
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] discarding orphan with no replayable stanza ",
                  "",
                ])),
              s,
            )
            .tags("messaging")
            .sendLogs("bot-orphan-unrecoverable", { sampling: 0.01 }),
          { replayed: !1, retain: !1 }
        );
      try {
        o("WALogger")
          .LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[BotMsgOrphanProvider] re-processing orphan stanza ",
                "",
              ])),
            s,
          )
          .tags("messaging");
        var u = await t(s, l, i == null ? void 0 : i.clientReceivedTsMillis);
        return { replayed: u === "replayed", retain: u === "retryable" };
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] re-processing failed for stanza ",
                  "",
                ])),
              s,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bot-orphan-reprocess-failed"),
          { replayed: !1, retain: !0 }
        );
      }
    }
    function D(e, t, n) {
      var r,
        a =
          (r = e.parsedMsgPayload) == null || (r = r.id) == null
            ? void 0
            : r.id;
      a == null
        ? o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] failed stream head has no stanza id, its edits cannot be gated",
                ])),
            )
            .tags("messaging")
            .sendLogs("bot-orphan-stream-head-unkeyable")
        : n.set(a, t.retain ? "held" : "dead");
    }
    function x(e) {
      var t;
      return (t = e.split("_")[2]) != null ? t : "unknown";
    }
    function $(e) {
      var t = new Set(),
        n = new Set();
      for (var r of e) {
        var a,
          i = B(r);
        ((a = r.parsedMsgPayload) == null ? void 0 : a.botSenderTimestampMs) ==
        null
          ? n.add(i)
          : t.add(i);
      }
      var l = [];
      for (var s of n) t.delete(s) && l.push(s);
      return (
        l.length > 0 &&
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[BotMsgOrphanProvider] ranks ",
                  " have a row without a sender timestamp, ordering them by arrival",
                ])),
              l.join(","),
            )
            .tags("messaging"),
        t
      );
    }
    function P(e) {
      return function (t, n) {
        var r = B(t),
          o = r - B(n);
        if (o !== 0) return o;
        if (e.has(r)) {
          var a = N(t) - N(n);
          if (a !== 0) return a;
        }
        return M(t) - M(n);
      };
    }
    function N(e) {
      var t, n;
      return (t =
        (n = e.parsedMsgPayload) == null ? void 0 : n.botSenderTimestampMs) !=
        null
        ? t
        : 0;
    }
    function M(e) {
      var t, n;
      return (t =
        (n = e.parsedMsgPayload) == null ? void 0 : n.clientReceivedTsMillis) !=
        null
        ? t
        : Number.MAX_SAFE_INTEGER;
    }
    var w = 0,
      A = 1,
      F = 2,
      O = 3;
    function B(e) {
      var t = e.parsedMsgPayload;
      if (t == null) return O;
      var n = t.botEditType;
      if (n == null) return O;
      var r = o("WAWebBotTypes").BotMsgEditType.cast(n);
      return r == null
        ? O
        : r === o("WAWebBotTypes").BotMsgEditType.INNER
          ? A
          : r === o("WAWebBotTypes").BotMsgEditType.LAST
            ? F
            : r === o("WAWebBotTypes").BotMsgEditType.FIRST ||
                r === o("WAWebBotTypes").BotMsgEditType.FULL
              ? w
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      r,
                  );
                })();
    }
    ((l.botMsgOrphanProvider = b), (l.processBotMsgOrphans = R));
  },
  98,
);
