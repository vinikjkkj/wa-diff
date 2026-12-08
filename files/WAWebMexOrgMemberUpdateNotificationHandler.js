__d(
  "WAWebMexOrgMemberUpdateNotificationHandler",
  [
    "WAJids",
    "WALogger",
    "WAWebBackendApi",
    "WAWebCallsOnlyGating",
    "WAWebDBOrg",
    "WAWebDBOrgMemberDelta",
    "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery.graphql",
    "WAWebMexOrgMemberUpdateNotificationHandlerQuery.graphql",
    "WAWebOrgGatingUtils",
    "WAWebOrgMemberDisplayName",
    "WAWebOrgMembersPhash",
    "WAWebSchemaOrg",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b, v;
    (e !== void 0 ||
      (e = n("WAWebMexOrgMemberUpdateNotificationHandlerQuery.graphql")),
      s !== void 0 ||
        (s = n(
          "WAWebMexOrgMemberUpdateNotificationHandlerPnLidChangeQuery.graphql",
        )));
    var S = /^\d+$/;
    async function R(e, t) {
      var n,
        a = t.xwa2_notify_org_on_member_update;
      if (a == null)
        throw r("err")("unexpected null xwa2_notify_org_on_member_update");
      if (o("WAWebOrgGatingUtils").isOrgsEnabled()) {
        var i = a.org_id,
          l = a.org_member_updated_ts_usec,
          s = I(i, (n = a.members) != null ? n : []),
          _ = s.added,
          f = s.removedLids,
          g = s.updated,
          h = o("WAWebUserUtils").getMeLidUserOrThrow().user,
          y = await o("WAWebDBOrgMemberDelta").applyOrgMemberDelta(i, {
            added: _,
            memberUpdatedTsUsec: l,
            removedLids: f,
            removesViewer: f.includes(h),
            updated: g,
          });
        if (y.status === "missing_org") {
          (o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] update for an org not stored, syncing orgs",
              ])),
          ),
            o("WAWebBackendApi").frontendFireAndForget("syncOrgsInBackground", {
              bypassCooldown: !0,
              forceDirectory: !1,
            }));
          return;
        }
        if (y.status === "stale") {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] ignored an older member update",
              ])),
          );
          return;
        }
        if (y.status === "viewer_removed") {
          (o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] the viewer was removed from an org",
              ])),
          ),
            o("WAWebBackendApi").frontendFireAndForget("applyOrgRows", {
              isFullList: !0,
              rows: y.orgs,
            }));
          return;
        }
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[org-notification] applied added=",
              " removed=",
              " updated=",
              "",
            ])),
          _.length,
          f.length,
          g.length,
        );
        var C = Array.from(
          new Set(
            [].concat(
              _.map(function (e) {
                return e.lid;
              }),
              f,
              g.map(function (e) {
                return e.lid;
              }),
            ),
          ),
        );
        (o("WAWebBackendApi").frontendFireAndForget("applyOrgContactRows", {
          createModels: !0,
          lids: C,
          rows: y.rows,
        }),
          g.some(function (e) {
            return e.lid === h;
          }) &&
            (o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] the viewer's membership changed, syncing orgs",
                ])),
            ),
            o("WAWebBackendApi").frontendFireAndForget("syncOrgsInBackground", {
              bypassCooldown: !0,
              forceDirectory: !1,
            })),
          y.org.directoryIsComplete === !0 && (await k(i, a.phash, l)));
      }
    }
    async function L(e, t) {
      if (
        !(
          o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() ||
          !o("WAWebOrgGatingUtils").isOrgsEnabled()
        )
      ) {
        var n = t.xwa2_notify_org_on_member_pn_lid_change;
        if (n == null)
          throw r("err")(
            "unexpected null xwa2_notify_org_on_member_pn_lid_change",
          );
        var a = E(n);
        if (a != null) {
          var i = a.memberUpdatedTsUsec,
            l = a.newLid,
            s = a.oldLid,
            u = a.orgId,
            c = a.phash,
            d = await o("WAWebDBOrgMemberDelta").applyOrgMemberLidChange(u, {
              memberUpdatedTsUsec: i,
              newLid: l,
              oldLid: s,
            });
          if (d.status === "missing_org") {
            (o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] lid change for an org not stored, syncing orgs",
                ])),
            ),
              o("WAWebBackendApi").frontendFireAndForget(
                "syncOrgsInBackground",
                { bypassCooldown: !0, forceDirectory: !1 },
              ));
            return;
          }
          if (d.status === "stale") {
            o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] ignored an older member lid change",
                ])),
            );
            return;
          }
          (o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[org-notification] applied member lid change",
              ])),
          ),
            o("WAWebBackendApi").frontendFireAndForget("applyOrgContactRows", {
              createModels: !0,
              lids: [s, l],
              rows: d.rows,
            }),
            d.org.directoryIsComplete === !0 && (await k(u, c, i)));
        }
      }
    }
    function E(e) {
      var t = e.org_id,
        n = e.org_member_updated_ts_usec,
        r = e.phash;
      if (t.trim() === "" || r.trim() === "" || !S.test(n))
        return (
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] ignored a malformed member lid change",
                ])),
            )
            .sendLogs("org-member-lid-change-malformed"),
          null
        );
      var a = D(e.member_lid),
        i = D(e.new_member_lid);
      return a == null || i == null
        ? null
        : a === i
          ? (o("WALogger")
              .WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "[org-notification] ignored a member lid change with unchanged lid",
                  ])),
              )
              .sendLogs("org-member-lid-change-same-lid"),
            null)
          : {
              memberUpdatedTsUsec: n,
              newLid: i,
              oldLid: a,
              orgId: t,
              phash: r,
            };
    }
    async function k(e, t, n) {
      var r = await o("WAWebDBOrg").getOrgContacts(e),
        a = (await o("WAWebOrgMembersPhash").computeOrgMembersPhash(r)) === t;
      (a && (await o("WAWebDBOrg").markOrgDirectoryFresh(e, n, r.length)),
        o("WALogger").LOG(
          C ||
            (C = babelHelpers.taggedTemplateLiteralLoose([
              "[org-notification] stored directory hash matches=",
              "",
            ])),
          String(a),
        ));
    }
    function I(e, t) {
      var n = { added: [], removedLids: [], updated: [] };
      return (
        t.forEach(function (t) {
          var r = t == null ? null : D(t.member_lid);
          if (!(t == null || r == null))
            e: {
              var a = t.member_action;
              if (a === "ADD") {
                n.added.push(T(e, r, t));
                break e;
              }
              if (a === "REMOVE") {
                n.removedLids.push(r);
                break e;
              }
              if (a === "UPDATE") {
                n.updated.push({
                  lid: r,
                  memberTag: t.member_tag,
                  role:
                    t.role == null
                      ? null
                      : o("WAWebSchemaOrg").OrgMemberRole.cast(t.role),
                });
                break e;
              }
              {
                var i = a;
                o("WALogger").LOG(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[org-notification] skipped member action ",
                      "",
                    ])),
                  i,
                );
                break e;
              }
            }
        }),
        n
      );
    }
    function T(e, t, n) {
      var r, a, i;
      return {
        firstName: (r = n.display_name) != null ? r : "",
        lastName: n.display_last_name,
        lid: t,
        memberName: o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
          (a = n.display_name) != null ? a : "",
          n.display_last_name,
        ),
        memberTag: (i = n.member_tag) != null ? i : "",
        orgId: e,
        role:
          n.role == null
            ? null
            : o("WAWebSchemaOrg").OrgMemberRole.cast(n.role),
        username: o("WAWebUsernameTypes").asMaybeUsername(n.username),
      };
    }
    function D(e) {
      var t = o("WAJids").validateLidUserJid(e);
      return t == null
        ? (o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-notification] skipped a member with an invalid lid",
                ])),
            )
            .sendLogs("org-member-update-invalid-lid"),
          null)
        : o("WAJids").extractUserId(t);
    }
    ((l.mexHandleOrgMemberUpdate = R), (l.mexHandleOrgMemberPnLidChange = L));
  },
  98,
);
