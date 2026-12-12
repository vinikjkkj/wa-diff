__d(
  "WAWebChatEagerlyEstablishE2EeSessionBridge",
  [
    "WALogger",
    "WAWebApiParticipantStore",
    "WAWebBackendErrors",
    "WAWebChatGetters",
    "WAWebLidMigrationUtils",
    "WAWebMaibaWASSMigration",
    "WAWebManageE2ESessionsJob",
    "WAWebPQGatingUtils",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebSendMsgDatabaseJob",
    "WAWebSessionScope",
    "WAWebSharedPrekeyBundle",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebStatusSessionGatingUtils",
    "WAWebUserPrefsStatus",
    "WAWebUserUtils",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWamNumberToSizeBucket",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 406;
    async function m(t) {
      var n,
        a = null;
      if (o("WAWebChatGetters").getIsGroup(t)) {
        var i = await o("WAWebApiParticipantStore").getGroupSenderKeyList(t.id);
        ((n = i.skDistribList),
          (a = r("WAWebWamNumberToSizeBucket")(
            i.skDistribList.length + i.skList.length,
          )));
      } else if (t.id.isStatus()) {
        var l = await o("WAWebUserPrefsStatus").getStatusList();
        l.list = r("compactMap")(l.list, o("WAWebLidMigrationUtils").toUserLid);
        var m = o("WAWebUserUtils").getMeDeviceLidOrThrow();
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "eagerlyEstablishE2EESession: status eager session start, contacts=",
              "",
            ])),
          l.list.length,
        );
        var p = await o("WAWebSendMsgDatabaseJob").getFanOutListJob(
            [].concat(l.list, [m]),
            void 0,
            !0,
          ),
          f = await o("WAWebUserPrefsStatus").getStatusSkDistribList(p, {
            isFullAudience: !1,
          }),
          g = f.skDistribList;
        ((n = g),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "eagerlyEstablishE2EESession: status skDistribList=",
                " allDevices=",
                "",
              ])),
            g.length,
            p.length,
          ));
      } else {
        var h = o("WAWebMaibaWASSMigration").maybeReplaceMaibaAiHubWidWithFbid(
          o(
            "WAWebSimpleSignalPNToFBIDMigration",
          ).maybeReplaceDeprecatedBotPnWithFbid(t.id),
        );
        n = await o("WAWebSendMsgDatabaseJob").getFanOutListJob([
          h,
          o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        ]);
      }
      try {
        var y = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope: _(t),
          wids: n,
        });
        o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
          count: y == null ? void 0 : y.depletedPrekeyCount,
          prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
            .PREKEYS_FETCH_CONTEXT.USER_INTENT_PREFETCH,
          messageType: o("WAWebChatGetters").getIsGroup(t)
            ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
            : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL,
          deviceSizeBucket: a,
        });
      } catch (e) {
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.statusCode === d
          ? o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "eagerlyEstablishE2EESession: ignore prekey err, device unregistered ",
                  "",
                ])),
              e,
            )
          : o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "error: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("eagerlyEstablishE2EESession: failed");
      }
    }
    function p(e) {
      o("WAWebSharedPrekeyBundle").warmSharedPrekeyBundleForMentionedWids(e);
    }
    function _(e) {
      return e.id.isStatus()
        ? o("WAWebStatusSessionGatingUtils").getStatusSessionScope()
        : o("WAWebChatGetters").getIsUser(e) &&
            o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
          ? o("WAWebSessionScope").SessionScope.PQ
          : o("WAWebSessionScope").SessionScope.DEFAULT;
    }
    ((l.eagerlyEstablishE2EESession = m),
      (l.prefetchMentionedAgentPrekeys = p));
  },
  98,
);
