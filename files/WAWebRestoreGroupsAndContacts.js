__d(
  "WAWebRestoreGroupsAndContacts",
  [
    "NativeSchedulerTickStrategy",
    "TaskScheduler",
    "WAJids",
    "WALogger",
    "WAWebApiContact",
    "WAWebApiHydrateWidsUtil",
    "WAWebBackendApi",
    "WAWebChatCollection",
    "WAWebChatGroupUtils",
    "WAWebContactCollection",
    "WAWebContactModel",
    "WAWebDBOutContactDatabaseApi",
    "WAWebFrontendContactGetters",
    "WAWebGroupMetadataCollection",
    "WAWebGroupQueryBridge",
    "WAWebLidAwareContactsDB",
    "WAWebModelStorageInitialize",
    "WAWebNoop",
    "WAWebPerformanceUtils",
    "WAWebSchemaGroupMetadata",
    "WAWebUIListener",
    "WAWebWamMemoryStat",
    "WAWebWamOfflineResumeReporter",
    "WAWebWid",
    "WAWebWidFactory",
    "getErrorSafe",
    "gkx",
    "justknobx",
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
      C,
      b = 500,
      v = "change:",
      S = { added: !1, keys: new Set() },
      R = o("TaskScheduler").taskScheduler(
        "contacts-restore",
        { concurrency: 1 },
        o("NativeSchedulerTickStrategy").makeNativeSchedulerTickStrategy(),
      ),
      L = Promise.resolve();
    function E() {
      return L;
    }
    var k = !1,
      I = null,
      T = Q();
    function D(e) {
      var t = (e == null ? void 0 : e.willRetryOnFailure) !== !0,
        n = I;
      return n != null ? ((I = null), t && P(n), n) : N(t);
    }
    function x() {
      if (!k) {
        var t = N(!1);
        ((I = t),
          t.catch(function (t) {
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[init-from-storage] early restoreGroupsAndContacts failed: ",
                  "",
                ])),
              String(t),
            );
          }));
      }
    }
    function $() {
      return T.promise;
    }
    function P(e) {
      e.catch(function () {
        T.resolve();
      });
    }
    function N(e) {
      ((k = !0),
        o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.qpl.addPoint(
          "RestoreGroupsAndContacts_start",
        ));
      var t = o("WAWebModelStorageInitialize").initializeWithoutGKs(),
        n = t.then(function () {
          return self.performance.now();
        }),
        a = n.then(q);
      L = a;
      var i = n.then(async function (e) {
        (o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[init-from-storage] restoreGroupsAndContacts: start",
            ])),
        ),
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.qpl.addPoint(
            "RestoreContactsReadByLid_start",
          ));
        var t = w() ? A() : null,
          n = r("WAWebLidAwareContactsDB")
            .all()
            .then(async function (n) {
              (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[init-from-storage] contacts: got ",
                    " from db",
                  ])),
                o("WAWebWamMemoryStat").roundIntForMetrics(n.length),
              ),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "WarmupAllLidMappings_start",
                ),
                await o("WAWebApiContact").warmUpAllLidPnMappings(n),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "WarmupAllLidMappings_end",
                ),
                U(n),
                V(n));
              var r = t != null ? await O(n, 0, t.changedContacts, []) : M(n);
              return (
                j(r),
                o("WAWebChatCollection").ChatCollection.forEach(K),
                T.resolve(),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.qpl.addPoint(
                  "RestoreContactsReadByLid_end",
                ),
                o("WALogger").LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[init-from-storage] contacts: restored ",
                      ", took ",
                      "",
                    ])),
                  o("WAWebWamMemoryStat").roundIntForMetrics(n.length),
                  o("WAWebPerformanceUtils").getElapsedTimeMs(e),
                ),
                n
              );
            });
        return n.finally(function () {
          t == null || t.stop();
        });
      });
      return (
        e && P(i),
        Promise.all([i, a])
          .then(function () {
            o(
              "WAWebWamOfflineResumeReporter",
            ).OfflineResumeReporter.qpl.addPoint(
              "RestoreGroupsAndContacts_end",
            );
          })
          .then(function () {
            o("WAWebDBOutContactDatabaseApi")
              .getAllOutContacts()
              .then(function (e) {
                var t = e.map(function (e) {
                  return {
                    id: e.id,
                    fullName: e.fullName,
                    firstName: e.firstName,
                  };
                });
                (o("WAWebBackendApi").frontendFireAndForget(
                  "bulkUpsertOutContacts",
                  { contacts: t },
                ),
                  o("WALogger").LOG(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[init-from-storage] out-contacts: restored ",
                        "",
                      ])),
                    o("WAWebWamMemoryStat").roundIntForMetrics(e.length),
                  ));
              })
              .catch(function (e) {
                o("WALogger").LOG(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "[init-from-storage] restoreOutContacts failed: ",
                      "",
                    ])),
                  String(e),
                );
              });
          })
      );
    }
    function M(e) {
      var t = o("WAWebApiHydrateWidsUtil").hydrateWids(e);
      return (
        o("WAWebContactCollection").ContactCollection.add(t, {
          silent: !0,
          merge: !0,
        }),
        t
      );
    }
    function w() {
      var e;
      return (
        typeof ((e = globalThis.scheduler) == null ? void 0 : e.postTask) ==
          "function" && r("gkx")("20365")
      );
    }
    function A() {
      var e = new Map(),
        t = new (o("WAWebUIListener").Listener)(
          o("WAWebContactCollection").ContactCollection,
          "all",
          function () {
            for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++)
              n[a] = arguments[a];
            var i = n[0],
              l = n[1];
            if (
              !(
                typeof i != "string" ||
                !(l instanceof r("WAWebContactModel")) ||
                !l.id.isUser()
              )
            ) {
              var s = o("WAWebWidFactory").asUserWidOrThrow(l.id),
                u = e.get(s);
              if (u == null) {
                var c = { added: !1, keys: new Set() };
                ((u = c), e.set(s, c));
              }
              i === "add"
                ? (u.added = !0)
                : i.startsWith(v) && u.keys.add(i.slice(v.length));
            }
          },
        );
      return (
        t.engage(),
        {
          changedContacts: e,
          stop: function () {
            t.disengage();
          },
        }
      );
    }
    function F(e, t) {
      return e.id.isUser()
        ? t.get(o("WAWebWidFactory").asUserWidOrThrow(e.id))
        : null;
    }
    async function O(e, t, n, a) {
      var i = o("WAWebApiHydrateWidsUtil")
          .hydrateWids(e.slice(t, t + b))
          .filter(function (e) {
            var t = e.id;
            return t instanceof r("WAWebWid");
          }),
        l = [],
        s = [];
      for (var u of i)
        F(u, n) == null
          ? l.push(u)
          : s.push(o("WAWebWidFactory").asUserWidOrThrow(u.id));
      if (
        (o("WAWebContactCollection").ContactCollection.add(l, {
          silent: !0,
          merge: !0,
        }),
        a.push.apply(a, l),
        s.length > 0)
      ) {
        var c = o("WAWebApiHydrateWidsUtil").hydrateWids(
          await r("WAWebLidAwareContactsDB").bulkGetWithLidData(s),
        );
        for (var d of c) {
          var m;
          B(d, (m = F(d, n)) != null ? m : S);
        }
        a.push.apply(a, c);
      }
      var p = t + b;
      return p >= e.length ? a : (await R.yield(), O(e, p, n, a));
    }
    function B(e, t) {
      var n = o("WAWebContactCollection").ContactCollection.get(e.id);
      if (n != null) {
        var r = {};
        for (var a of Object.entries(e)) {
          var i = a[0],
            l = a[1],
            s = t.keys.has(i) || (t.added && W(n, i));
          i !== "id" && l !== void 0 && !s && (r[i] = l);
        }
        n.set(r, { silent: !0 });
      }
    }
    function W(e, t) {
      var n = e.get(t);
      return n != null && n !== e.getDefault(t);
    }
    async function q(e) {
      o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.qpl.addPoint(
        "RestoreGroups_start",
      );
      var t = await o("WAWebSchemaGroupMetadata").getGroupMetadataTable().all();
      (r("WAWebGroupMetadataCollection").add(
        t.map(o("WAWebApiHydrateWidsUtil").hydrateWids),
        { merge: !0 },
      ),
        t.forEach(function (e) {
          var t = o("WAWebWidFactory").createWidFromWidLike(e.id);
          (e.isParentGroup === !0 &&
            o("WAWebChatCollection").ChatCollection.gadd({
              id: t,
              isReadOnly: !1,
            }),
            o("WAWebGroupQueryBridge").updateSubject(t, e.subject));
        }),
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[init-from-storage] groups: restored ",
              ", took ",
              "",
            ])),
          o("WAWebWamMemoryStat").roundIntForMetrics(t.length),
          o("WAWebPerformanceUtils").getElapsedTimeMs(e),
        ),
        o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.qpl.addPoint(
          "RestoreGroups_end",
        ));
    }
    async function U(e) {
      o("WAWebApiContact").armContactHashRepairWait();
      try {
        var t = [];
        for (var n of e)
          n.contactHash == null &&
            ((n.contactHash = o("WAWebApiContact").getContactHash(n.id)),
            t.push(n));
        t.length > 0 &&
          (o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[init-from-storage] contacts: ",
                " missing hash, updating",
              ])),
            t.length,
          ),
          await o("WAWebApiContact").updateContactsHashes(t));
      } catch (e) {
        o("WALogger").WARN(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "[init-from-storage] contacts: hash repair failed: ",
              "",
            ])),
          String(e),
        );
      } finally {
        o("WAWebApiContact").markContactHashRepairComplete();
      }
    }
    function V(e) {
      if (!r("justknobx")._("437"))
        try {
          var t = e
            .map(function (e) {
              var t = e.id;
              return t;
            })
            .filter(function (e) {
              return o("WAJids").validateUserJid(e) == null;
            });
          t.length > 0 &&
            o("WALogger")
              .ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[init-from-storage] contacts: ",
                    " rows with a non-jid id (",
                    ")",
                  ])),
                t.length,
                H(t),
              )
              .sendLogs("contact-db-non-jid-id");
        } catch (e) {
          o("WALogger").WARN(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[init-from-storage] contacts: non-jid id report failed: ",
                "",
              ])),
            String(e),
          );
        }
    }
    function H(e) {
      var t = new Map([
        ["wid", 0],
        ["device", 0],
        ["empty", 0],
      ]);
      for (var n of e) {
        var r,
          o = G(n),
          a = o === "other" ? z(n) : o;
        t.set(a, ((r = t.get(a)) != null ? r : 0) + 1);
      }
      return Array.from(t, function (e) {
        var t = e[0],
          n = e[1];
        return t + ": " + n;
      }).join(", ");
    }
    function G(e) {
      return e === ""
        ? "empty"
        : e.includes(":")
          ? "device"
          : e.endsWith("@c.us")
            ? "wid"
            : "other";
    }
    function z(e) {
      var t = e.lastIndexOf("@");
      return t === -1 ? "no-domain" : e.slice(t + 1);
    }
    function j(e) {
      try {
        e.forEach(function (e) {
          var t = e.id,
            n = e.textStatusExpiryTs;
          if (n != null) {
            var r;
            (r = o("WAWebContactCollection").ContactCollection.get(t)) ==
              null || r.restartTextStatusExpiration();
          }
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[init-from-storage] contacts: About expiry restart failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("restore-text-status-expiry-restart-failed");
      }
    }
    function K(e) {
      try {
        if (
          e.trusted ||
          !o("WAWebFrontendContactGetters").getIsMyContact(e.contact)
        )
          return;
        (e.isTrusted(), o("WAWebChatGroupUtils").updateTitle(e));
      } catch (e) {
        o("WALogger").WARN(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[init-from-storage] contacts: chat refresh failed: ",
              "",
            ])),
          String(e),
        );
      }
    }
    function Q() {
      var e = r("WAWebNoop"),
        t = new Promise(function (t) {
          e = t;
        });
      return { promise: t, resolve: e };
    }
    ((l.waitForGroupMetadataRestore = E),
      (l.restoreGroupsAndContacts = D),
      (l.startRestoreGroupsAndContactsEarly = x),
      (l.waitForRestoredContacts = $));
  },
  98,
);
