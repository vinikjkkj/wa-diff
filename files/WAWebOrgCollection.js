__d(
  "WAWebOrgCollection",
  [
    "WAWebBaseCollection",
    "WAWebBoolFunc",
    "WAWebCollectionUtils",
    "WAWebOrgGetters",
    "WAWebOrgModel",
    "WAWebOrgOrder",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "org_members_applied",
      s = "org_identity_changed",
      u = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.allOrganizations = o("WAWebCollectionUtils").aggregated(
              o("WAWebBoolFunc").returnTrue,
            )),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.remove = function (n, r) {
            var e = t.prototype.remove.call(this, n, r);
            return (
              e.forEach(function (e) {
                e != null && o("WAWebOrgGetters").clearOrgGetterCacheFor(e);
              }),
              e
            );
          }),
          (r.reset = function () {
            (this.forEach(function (e) {
              return o("WAWebOrgGetters").clearOrgGetterCacheFor(e);
            }),
              t.prototype.reset.call(this));
          }),
          (r.addRows = function (t) {
            return this.add(t.map(d), { merge: !0 });
          }),
          (r.getOrderedOrgs = function () {
            return o("WAWebOrgOrder").sortOrgsForDisplay(
              this.filter(function (e) {
                return e.isMemberDirectoryEnabled !== !1;
              }),
            );
          }),
          (r.getViewerPrimaryOrgId = function () {
            var e, t;
            return (e =
              (t = this.getOrderedOrgs()[0]) == null ? void 0 : t.id) != null
              ? e
              : null;
          }),
          (r.notifyMembersApplied = function (n, r) {
            this.trigger(e, {
              lids: Array.from(new Set(r)),
              orgIds: Array.from(new Set(n)),
            });
          }),
          (r.notifyIdentityChanged = function (t) {
            this.trigger(s, { lids: t });
          }),
          n
        );
      })(o("WAWebBaseCollection").BaseCollection);
    u.model = o("WAWebOrgModel").Org;
    var c = new u();
    function d(e) {
      var t, n, r, o, a, i, l, s, u, c, d, m, p;
      return {
        coverPhotoHandle: (t = e.coverPhotoHandle) != null ? t : null,
        coverPhotoUrl: (n = e.coverPhotoUrl) != null ? n : null,
        description: (r = e.description) != null ? r : null,
        directoryIsComplete: (o = e.directoryIsComplete) != null ? o : null,
        iconFullUrl: (a = e.iconFullUrl) != null ? a : null,
        iconHandle: (i = e.iconHandle) != null ? i : null,
        iconThumbUrl: (l = e.iconThumbUrl) != null ? l : null,
        id: e.orgId,
        isMemberDirectoryEnabled:
          (s = e.isMemberDirectoryEnabled) != null ? s : null,
        managedChannels: (u = e.managedChannels) != null ? u : null,
        managedGroups: (c = e.managedGroups) != null ? c : null,
        memberCount: (d = e.memberCount) != null ? d : null,
        memberTagOptions: (m = e.memberTagOptions) != null ? m : null,
        name: e.name,
        viewerRole: (p = e.viewerRole) != null ? p : null,
      };
    }
    ((l.ORG_MEMBERS_APPLIED = e),
      (l.ORG_IDENTITY_CHANGED = s),
      (l.OrgCollection = c));
  },
  98,
);
