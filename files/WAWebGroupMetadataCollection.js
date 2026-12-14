__d(
  "WAWebGroupMetadataCollection",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebCmd",
    "WAWebFindGroupMetadataAction",
    "WAWebFrontendGroupMetadataGetters",
    "WAWebGroupMetadataGetters",
    "WAWebGroupMetadataModel",
    "WAWebIsCagGroupCache",
    "WAWebOrgCollection",
    "WAWebProfilePicThumbCollection",
    "WAWebStaleBaseCollection",
    "WAWebUpdateSubgroupsCommunityAction",
    "WAWebWid",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (function (t) {
        function n() {
          var n;
          return (
            (n = t.call(this) || this),
            (n.$GroupMetadataCollection$p_1 = new Map()),
            (n._handleIsParentGroupChange = function (e) {
              e.isParentGroup === !0 &&
                o(
                  "WAWebProfilePicThumbCollection",
                ).ProfilePicThumbCollection.update(e.id);
            }),
            (n.findImpl = async function (t, n) {
              if (r("WAWebWid").isGroup(t)) {
                var a,
                  i = o("WAWebChatCollection").ChatCollection.get(t);
                return i != null &&
                  i.isReadOnly &&
                  (i == null || (a = i.groupMetadata) == null
                    ? void 0
                    : a.stale) === !1
                  ? (o("WALogger").LOG(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "groupMetadata: skip trying to find groupMetadata wid ",
                          "",
                        ])),
                      t.toString(),
                    ),
                    Promise.resolve({ id: t }))
                  : o("WAWebFindGroupMetadataAction")
                      .findGroupMetadata(
                        t,
                        n == null ? void 0 : n.queryPriority,
                      )
                      .then(function (e) {
                        return e == null ? e : babelHelpers.extends({}, e);
                      });
              }
              return (
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "groupMetadata:find trying to fetch non-group wid ",
                      "",
                    ])),
                  t.toString(),
                ),
                Promise.reject(
                  r("err")(
                    "groupMetadata:find trying to fetch non-group wid " +
                      t.toString(),
                  ),
                )
              );
            }),
            n.listenTo(n, "add", n._handleGroupAdd),
            n.listenTo(n, "remove", n._handleGroupRemove),
            n.listenTo(n, "change:parentGroup", n._handleParentGroupChange),
            n.listenTo(n, "change:isParentGroup", n._handleIsParentGroupChange),
            n.listenTo(
              n,
              "change:defaultSubgroup",
              n._handleDefaultSubgroupChange,
            ),
            o("WAWebOrgCollection").OrgCollection.on(
              o("WAWebOrgCollection").ORG_MEMBERS_APPLIED,
              function () {
                return n.$GroupMetadataCollection$p_2();
              },
            ),
            o("WAWebCmd").Cmd.on("on_ab_props_update_from_bridge", function () {
              return n.$GroupMetadataCollection$p_2();
            }),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.$GroupMetadataCollection$p_2 = function () {
            this.forEach(function (e) {
              return e.isTrusted();
            });
          }),
          (a._handleGroupAdd = function (t) {
            if (
              (t.defaultSubgroup === !0 && r("WAWebIsCagGroupCache").add(t.id),
              !!t.participants.iAmMember())
            ) {
              var e = t.parentGroup ? this.get(t.parentGroup.toString()) : null;
              if (e != null) {
                var n = t.id;
                o(
                  "WAWebUpdateSubgroupsCommunityAction",
                ).subgroupUnjoinedToJoined(e, n);
              }
            }
          }),
          (a._handleGroupRemove = function (t) {
            if (
              (t.defaultSubgroup === !0 &&
                r("WAWebIsCagGroupCache").remove(t.id),
              !!t.participants.iAmMember())
            ) {
              var e = t.parentGroup ? this.get(t.parentGroup.toString()) : null;
              e != null &&
                o("WAWebUpdateSubgroupsCommunityAction").updateJoinedSubgroups(
                  e,
                );
            }
          }),
          (a._handleParentGroupChange = function (t, n, r) {
            if (t.participants.iAmMember()) {
              var e = t.id,
                a = n != null ? this.get(n.toString()) : null,
                i = r != null ? this.get(r.toString()) : null;
              a != null
                ? (o(
                    "WAWebUpdateSubgroupsCommunityAction",
                  ).subgroupUnjoinedToJoined(a, e),
                  i != null &&
                    o(
                      "WAWebUpdateSubgroupsCommunityAction",
                    ).updateJoinedSubgroups(i))
                : i != null &&
                  o("WAWebUpdateSubgroupsCommunityAction").unlinkParentGroup(
                    i,
                    e,
                  );
            }
          }),
          (a._handleDefaultSubgroupChange = function (t, n) {
            n === !0
              ? r("WAWebIsCagGroupCache").add(t.id)
              : r("WAWebIsCagGroupCache").remove(t.id);
          }),
          (a.remove = function (n, r) {
            var e = t.prototype.remove.call(this, n, r);
            return (
              e.forEach(function (e) {
                e != null && c(e);
              }),
              e
            );
          }),
          (a.reset = function () {
            (this.forEach(c), t.prototype.reset.call(this));
          }),
          (a.find = function (n, r) {
            var e = this;
            if ((r == null ? void 0 : r.queryPriority) == null)
              return t.prototype.find.call(this, n, r);
            var o = String(n),
              a = this.$GroupMetadataCollection$p_1.get(o);
            if (a != null) return a;
            var i =
              this._inflight[o] != null
                ? this._query({ data: n, options: r, type: "UPDATE" })
                : t.prototype.find.call(this, n, r);
            this.$GroupMetadataCollection$p_1.set(o, i);
            var l = function () {
              e.$GroupMetadataCollection$p_1.get(o) === i &&
                e.$GroupMetadataCollection$p_1.delete(o);
            };
            return (i.then(l, l), i);
          }),
          n
        );
      })(o("WAWebStaleBaseCollection").StaleBaseCollection);
    u.model = r("WAWebGroupMetadataModel");
    function c(e) {
      (o("WAWebGroupMetadataGetters").clearGroupMetadataGetterCacheFor(e),
        o(
          "WAWebFrontendGroupMetadataGetters",
        ).clearFrontendGroupMetadataGetterCacheFor(e));
    }
    var d = new u();
    l.default = d;
  },
  98,
);
