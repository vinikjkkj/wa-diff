__d(
  "WAWebBootstrapNewsletter",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBackendEventBusTypes",
    "WAWebCommonNewsletterEnums",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterExtendedGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterGetMyAddOnsJob",
    "WAWebNewsletterLoadingStageManager",
    "WAWebNoop",
    "WAWebQplFlowWrapper",
    "WAWebQueryAndUpdateAllNewslettersMetadataAction",
    "WAWebSyncdOrphan",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsStore",
    "qpl",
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
      h = 5e3,
      y = r("qpl")._(891434294, "3266"),
      C = null,
      b = !1,
      v = !1,
      S = n("$InternalEnum").Mirrored(["NewsletterLastBootstrapFailed"]),
      R = S.NewsletterLastBootstrapFailed;
    function L() {
      if (!o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()) {
        if (
          (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[newsletter-bootstrap] Skipped, channels ABProp is off",
              ])),
          ),
          !v)
        ) {
          v = !0;
          var t = function () {
            o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
              (o("WAWebBackendEventBus").BackendEventBus.off(
                o("WAWebBackendEventBusTypes").BackendEvent.ON_AB_PROPS_UPDATE,
                t,
              ),
              L());
          };
          o("WAWebBackendEventBus").BackendEventBus.onAbPropsUpdate(t);
        }
        return;
      }
      if (C != null)
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[newsletter-bootstrap] Bootstrap already ongoing, returning",
              ])),
          ),
          C
        );
      if (
        o("WAWebUserPrefsMultiDevice").getNewsletterWasBootstrapped() &&
        r("WAWebUserPrefsStore").get(R) !== !0
      ) {
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-bootstrap] Skipped, already bootstrapped",
            ])),
        );
        return;
      }
      if (
        o("WAWebNewsletterExtendedGatingUtils").isNewsletterEnabledOnPrimary()
      )
        return ((C = E()), C);
      (o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "[newsletter-bootstrap] Deferred, waiting for the phone's newsletter feature",
          ])),
      ),
        b ||
          ((b = !0),
          o("WAWebBackendEventBus").BackendEventBus.onPrimaryFeaturesSynced(
            function (e) {
              e.has("newsletter") && L();
            },
          )));
    }
    async function E() {
      o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "[newsletter-bootstrap] Bootstrap started",
          ])),
      );
      var e = o("WAWebQplFlowWrapper").QPL.markerStart(y),
        t = function () {
          return e.end(2);
        },
        n = function () {
          return e.end(3);
        },
        a = {
          instanceKey: e.instanceKey,
          addPoint: function (n, r) {
            return e.addPoint(n, r);
          },
          addPointLocal: function (n, r) {
            return e.addPointLocal(n, r);
          },
          annotate: function (n) {
            return e.annotate(n);
          },
          end: r("WAWebNoop"),
          drop: function () {
            return e.drop();
          },
        };
      o(
        "WAWebNewsletterLoadingStageManager",
      ).NewsletterLoadingStageManager.start();
      try {
        var i = await o(
          "WAWebQueryAndUpdateAllNewslettersMetadataAction",
        ).queryAndUpdateAllNewsletterMetadataAction(
          o("WAWebCommonNewsletterEnums").NewsletterMetadataUpdateEntryPoint
            .Bootstrap,
          { messageCount: 1, addSystemMsgs: !0, qplEvent: a },
        );
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter-bootstrap] All-channels query done, success=",
              " channels=",
              "",
            ])),
          String(i.success),
          i.success ? i.chats.length : 0,
        ),
          o(
            "WAWebNewsletterExtendedGatingUtils",
          ).isNewsletterReactionEnabled() &&
            (await o("WAWebNewsletterGetMyAddOnsJob")
              .getMyNewsletterAddOnsJob({ count: h })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[newsletter] Failed to retrieve my reactions on bootstrap",
                      ])),
                  )
                  .tags("newsletter")
                  .sendLogs("newsletter-bootstrap-my-reactions-failed");
              })),
          i.success
            ? (await o("WAWebSyncdOrphan").checkOrphanChats(
                i.chats.map(function (e) {
                  return e.id.toString();
                }),
              ),
              o("WAWebUserPrefsMultiDevice").setNewsletterWasBootstrapped(),
              r("WAWebUserPrefsStore").set(R, !1),
              o(
                "WAWebNewsletterLoadingStageManager",
              ).NewsletterLoadingStageManager.end(),
              t(),
              o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter-bootstrap] Bootstrap completed",
                  ])),
              ),
              o(
                "WAWebNewsletterGatingUtils",
              ).isNewsletterStatusReceiverEnabled() &&
                o("WAWebBackendApi").frontendFireAndForget(
                  "fillSubscribedStatusGaps",
                  {},
                ))
            : (o("WAWebUserPrefsMultiDevice").setNewsletterWasBootstrapped(),
              r("WAWebUserPrefsStore").set(R, !0),
              n(),
              o(
                "WAWebNewsletterLoadingStageManager",
              ).NewsletterLoadingStageManager.fail(),
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter-bootstrap] Bootstrap failed",
                    ])),
                )
                .tags("newsletter")
                .sendLogs("newsletter-bootstrap-failed")));
      } catch (e) {
        (n(),
          o(
            "WAWebNewsletterLoadingStageManager",
          ).NewsletterLoadingStageManager.fail(),
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter-bootstrap] Bootstrap failed",
                ])),
            )
            .tags("newsletter")
            .sendLogs("newsletter-bootstrap-failed"));
      } finally {
        C = null;
      }
    }
    l.bootstrapNewsletterBackend = L;
  },
  98,
);
