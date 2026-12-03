__d(
  "WAWebVoipInviteToCall",
  [
    "WALogger",
    "WAWebAdvSyncDeviceListApi",
    "WAWebLidMigrationUtils",
    "WAWebSendMsgDatabaseJob",
    "WAWebVoipActionWriteCallLogInviteeLoadable",
    "WAWebVoipCallBlockedModals",
    "WAWebVoipStackInterface",
    "WAWebVoipStartCall",
    "WAWebVoipUiLoadable",
    "WAWebVoipUiVideoGroupCallLoadable",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g, h;
    async function y(t, n) {
      var a = n === void 0 ? {} : n,
        i = a.isRering,
        l = i === void 0 ? !1 : i;
      if (
        !(await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded())
      ) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: inviteToCall called for chat: ",
              "",
            ])),
          t.toString(),
        );
        try {
          var m,
            p = await b(t);
          if (p == null) {
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: inviteToCall: LID resolution failed for participant, aborting invite",
                  ])),
              )
              .sendLogs("voip: inviteToCall: LID expected but missing");
            return;
          }
          var _ = p.lidJid,
            f = p.pnJid,
            g = (m = o("WAWebLidMigrationUtils").toLid(t)) != null ? m : t,
            h = await Promise.all([
              o("WAWebVoipStackInterface").getVoipStackInterface(),
              o("WAWebAdvSyncDeviceListApi").syncDeviceList({
                wids: [g],
                context: "voip",
                phash: null,
              }),
              o("WAWebVoipStartCall").preloadVoipBundleSafely(
                o("WAWebVoipUiLoadable").requireBundle,
                "voip-invite-to-call-preload-ui",
              ),
              o("WAWebVoipStartCall").preloadVoipBundleSafely(
                o("WAWebVoipUiVideoGroupCallLoadable").requireBundle,
                "voip-invite-to-call-preload-video-group",
              ),
            ]),
            y = h[0];
          if (!f) {
            var C, v;
            f =
              (C =
                (v = o("WAWebLidMigrationUtils").toPn(t)) == null
                  ? void 0
                  : v.toString()) != null
                ? C
                : "";
          }
          var S = await o("WAWebSendMsgDatabaseJob").getFanOutListJob([g]),
            R = o("WAWebVoipStartCall").mapDeviceIds(S, "inviteToCall"),
            L = await (y == null ? void 0 : y.inviteToCall(f, _, R));
          if (L != null && L !== 0) {
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: inviteToCall refused with status ",
                  "",
                ])),
              L,
            );
            return;
          }
          (o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: inviteToCall completed successfully for ",
                "",
              ])),
            t.toString(),
          ),
            y != null &&
              !l &&
              o(
                "WAWebVoipActionWriteCallLogInviteeLoadable",
              ).writeCallLogForInviteeLoadable(t));
        } catch (e) {
          throw (
            o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: inviteToCall failed for ",
                    "",
                  ])),
                t.toString(),
              )
              .catching(r("getErrorSafe")(e)),
            e
          );
        }
      }
    }
    async function C(e) {
      o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "voip: waveAtParticipant called for chat: ",
            "",
          ])),
        e.toString(),
      );
      try {
        var t,
          n = await b(e);
        if (n == null)
          return (
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: waveAtParticipant: LID resolution failed for participant, aborting wave",
                  ])),
              )
              .sendLogs("voip: waveAtParticipant: LID expected but missing"),
            !1
          );
        var a = n.lidJid,
          i = n.pnJid,
          l = (t = o("WAWebLidMigrationUtils").toLid(e)) != null ? t : e,
          s = await Promise.all([
            o("WAWebVoipStackInterface").getVoipStackInterface(),
            o("WAWebAdvSyncDeviceListApi").syncDeviceList({
              wids: [l],
              context: "voip",
              phash: null,
            }),
          ]),
          u = s[0];
        if (u == null)
          return (
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: waveAtParticipant: voipStackInterface is null, aborting wave",
                  ])),
              )
              .sendLogs("voip: waveAtParticipant: voipStackInterface is null"),
            !1
          );
        if (!i) {
          var c, d;
          i =
            (c =
              (d = o("WAWebLidMigrationUtils").toPn(e)) == null
                ? void 0
                : d.toString()) != null
              ? c
              : "";
        }
        var y = await o("WAWebSendMsgDatabaseJob").getFanOutListJob([l]),
          C = o("WAWebVoipStartCall").mapDeviceIds(y, "waveAtParticipant");
        return C.length === 0
          ? (o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: waveAtParticipant: no devices resolved for participant, aborting wave",
                  ])),
              )
              .sendLogs("voip: waveAtParticipant: empty device list"),
            !1)
          : (await u.sendWave(i, a, C),
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: waveAtParticipant completed successfully for ",
                  "",
                ])),
              e.toString(),
            ),
            !0);
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: waveAtParticipant failed for ",
                  "",
                ])),
              e.toString(),
            )
            .catching(r("getErrorSafe")(t)),
          t
        );
      }
    }
    async function b(e) {
      var t = e.toString(),
        n = "",
        r = "";
      if (e.isLid()) {
        var a, i, l, s;
        ((r =
          (a =
            (i = o("WAWebLidMigrationUtils").toLid(e)) == null
              ? void 0
              : i.toString()) != null
            ? a
            : t),
          (n =
            (l =
              (s = o("WAWebLidMigrationUtils").toPn(e)) == null
                ? void 0
                : s.toString()) != null
              ? l
              : ""));
      } else {
        var u, c, d, m;
        if (
          ((n =
            (u =
              (c = o("WAWebLidMigrationUtils").toPn(e)) == null
                ? void 0
                : c.toString()) != null
              ? u
              : t),
          (r =
            (d =
              (m = o("WAWebLidMigrationUtils").toLid(e)) == null
                ? void 0
                : m.toString()) != null
              ? d
              : ""),
          !r)
        ) {
          var p, _;
          (await o("WAWebAdvSyncDeviceListApi").syncDeviceList({
            wids: [e],
            context: "voip",
            phash: null,
          }),
            (r =
              (p =
                (_ = o("WAWebLidMigrationUtils").toLid(e)) == null
                  ? void 0
                  : _.toString()) != null
                ? p
                : ""));
        }
      }
      return r ? { lidJid: r, pnJid: n } : null;
    }
    ((l.inviteToCall = y), (l.waveAtParticipant = C));
  },
  98,
);
