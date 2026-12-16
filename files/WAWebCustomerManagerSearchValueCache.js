__d(
  "WAWebCustomerManagerSearchValueCache",
  [
    "WAArraysShallowEqual",
    "WALogger",
    "WAWebApiContact",
    "WAWebCustomerManagerChatResolver",
    "WAWebCustomerManagerDateFormatUtils",
    "WAWebCustomerManagerSearchValueMatcher",
    "WAWebCustomerProfileAcquisitionSource",
    "WAWebCustomerProfileAcquisitionSourceNames",
    "WAWebL10NAccentFold",
    "WAWebLabelCollection",
    "WAWebLeadStage",
    "WAWebLeadStageNames",
    "WAWebListItemParentType",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 1e4,
      u = 512,
      c = 1024,
      d = (function () {
        function e(e) {
          (e === void 0 && (e = s),
            (this.$1 = new Map()),
            (this.$4 = new Map()),
            (this.$5 = new Map()),
            (this.$6 = new Map()),
            (this.$7 = null),
            (this.$2 = e));
        }
        var t = e.prototype;
        return (
          (t.prepareForQuery = function () {
            this.$7 = null;
            var e = new Intl.DateTimeFormat().resolvedOptions().timeZone;
            e !== this.$3 && (this.clear(), (this.$3 = e));
          }),
          (t.matchesText = function (t, n, r, a) {
            var e = this.$8(String(t.chatJid)),
              i = e.text;
            if (
              i == null ||
              i.email !== t.email ||
              i.address !== t.address ||
              i.altPhoneNumbers !== t.altPhoneNumbers ||
              i.lastOrderDescription !== t.lastOrderDescription ||
              i.acquisitionSource !== t.acquisitionSource ||
              i.leadStage !== t.leadStage ||
              i.noteContent !== n
            ) {
              var l,
                s = o(
                  "WAWebCustomerProfileAcquisitionSourceNames",
                ).getProfileAcquisitionSourceLabel(
                  (l = t.acquisitionSource) != null
                    ? l
                    : o("WAWebCustomerProfileAcquisitionSource")
                        .PROFILE_ACQUISITION_SOURCE_UNKNOWN,
                ),
                u = o("WAWebLeadStage").getLeadStageFromNumber(t.leadStage);
              ((i = {
                acquisitionSource: t.acquisitionSource,
                address: t.address,
                altPhoneNumbers: t.altPhoneNumbers,
                email: t.email,
                lastOrderDescription: t.lastOrderDescription,
                leadStage: t.leadStage,
                noteContent: n,
                values: this.$9(
                  [t.email, t.address, t.lastOrderDescription, n].concat(
                    p(t.altPhoneNumbers),
                    [
                      s == null ? null : String(s),
                      u == null
                        ? null
                        : String(o("WAWebLeadStageNames").getLeadStageName(u)),
                    ],
                  ),
                ),
              }),
                (e.text = i));
            }
            return m(i.values, r, a);
          }),
          (t.matchesDates = function (t, n, r) {
            var e;
            if (/^[0-9]{1,7}$/.test(n)) return !1;
            var a = this.$8(String(t.chatJid)),
              i =
                (e = o(
                  "WAWebCustomerManagerChatResolver",
                ).resolveCustomerManagerChat(t.chatJid)) == null
                  ? void 0
                  : e.t,
              l = a.dates;
            return (
              (l == null ||
                l.birthday !== t.birthday ||
                l.createdAt !== t.createdAt ||
                l.modifiedAt !== t.modifiedAt ||
                l.lastMessageAt !== i) &&
                ((l = {
                  birthday: t.birthday,
                  createdAt: t.createdAt,
                  lastMessageAt: i,
                  modifiedAt: t.modifiedAt,
                  values: [].concat(
                    this.$10(t.birthday),
                    this.$9(
                      [].concat(
                        _(i, "instant"),
                        _(t.createdAt, "instant", !1),
                        _(t.modifiedAt, "instant", !1),
                      ),
                    ),
                  ),
                }),
                (a.dates = l)),
              m(l.values, n, r != null && r.length >= 8 ? r : null)
            );
          }),
          (t.matchesLabels = function (t, n, a, i) {
            var e,
              l = String(t.chatJid),
              s = this.$8(l),
              u = (e = n == null ? void 0 : n.labels) != null ? e : [],
              c = s.labels;
            if (
              c == null ||
              c.contact !== n ||
              !r("WAArraysShallowEqual")(c.contactLabelIds, u)
            ) {
              this.$11(l, c);
              var d = Array.from(new Set([].concat(u, this.$12(l))));
              if (
                ((c = {
                  contact: n,
                  contactLabelIds: [].concat(u),
                  labelIds: d,
                  values: this.$9(
                    d.map(function (e) {
                      var t;
                      return (t = o("WAWebLabelCollection").LabelCollection.get(
                        e,
                      )) == null
                        ? void 0
                        : t.name;
                    }),
                  ),
                }),
                (s.labels = c),
                this.$1.get(l) === s)
              )
                for (var p of d) {
                  var _ = this.$5.get(p);
                  (_ == null && ((_ = new Set()), this.$5.set(p, _)), _.add(l));
                }
            }
            return m(c.values, a, i);
          }),
          (t.invalidateLabel = function (t) {
            this.$7 = null;
            for (var e of (n = this.$5.get(t)) != null ? n : []) {
              var n,
                r = this.$1.get(e);
              r != null && (this.$11(e, r.labels), delete r.labels);
            }
          }),
          (t.invalidateCustomer = function (t) {
            var e;
            ((this.$7 = null),
              this.$11(t, (e = this.$1.get(t)) == null ? void 0 : e.labels),
              this.$1.delete(t));
          }),
          (t.clear = function () {
            ((this.$7 = null),
              this.$1.clear(),
              this.$4.clear(),
              this.$5.clear(),
              this.$6.clear());
          }),
          (t.$12 = function (t) {
            var e,
              n = this.$7;
            n == null && ((n = f()), (this.$7 = n));
            var r = (e = n.get(t)) != null ? e : [],
              o = g(t),
              a = o != null ? n.get(o.toString()) : null;
            return a == null ? r : Array.from(new Set([].concat(r, a)));
          }),
          (t.$11 = function (t, n) {
            for (var e of (r = n == null ? void 0 : n.labelIds) != null
              ? r
              : []) {
              var r,
                o = this.$5.get(e);
              o != null && (o.delete(t), o.size === 0 && this.$5.delete(e));
            }
          }),
          (t.$10 = function (t) {
            if (t == null || t === 0) return [];
            var e = this.$4.get(t);
            if (e != null) return e;
            var n = this.$9(_(t, "birthday"));
            return (this.$4.size < u && this.$4.set(t, n), n);
          }),
          (t.$9 = function (t) {
            var e = [];
            for (var n of t)
              if (!(n == null || n === "")) {
                var r = this.$6.get(n);
                (r == null &&
                  ((r = { folded: o("WAWebL10NAccentFold").accentFold(n) }),
                  this.$6.size < c && this.$6.set(n, r)),
                  e.push(r));
              }
            return e;
          }),
          (t.$8 = function (t) {
            var e = this.$1.get(t);
            return (
              e == null &&
                ((e = {}), this.$1.size < this.$2 && this.$1.set(t, e)),
              e
            );
          }),
          e
        );
      })();
    function m(e, t, n) {
      return e.some(function (e) {
        if (e.folded.includes(t)) return !0;
        if (n == null) return !1;
        var r = e.digits;
        return (
          r == null && ((r = e.folded.replace(/[^0-9]/g, "")), (e.digits = r)),
          r !== "" && r.includes(n)
        );
      });
    }
    function p(e) {
      if (e == null || e === "") return [];
      var t;
      try {
        t = JSON.parse(e);
      } catch (t) {
        return [e];
      }
      return Array.isArray(t)
        ? t.filter(function (e) {
            return typeof e == "string";
          })
        : [e];
    }
    function _(e, t, n) {
      if ((n === void 0 && (n = !0), e == null || e === 0)) return [];
      var r = new Date(e * 1e3);
      if (!Number.isFinite(r.getTime())) return [];
      var a = o("WAWebCustomerManagerSearchValueMatcher").formatSearchDateIso(
        r,
        t,
      );
      if (!n) return [a];
      var i =
        t === "birthday"
          ? o("WAWebCustomerManagerDateFormatUtils").formatCustomerBirthday(e)
          : t === "instant"
            ? o("WAWebCustomerManagerDateFormatUtils").formatCustomerDate(e)
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
      return [a, i];
    }
    function f() {
      var e = new Map();
      for (var t of o("WAWebLabelCollection").LabelCollection.getModelsArray())
        for (var n of t.labelItemCollection.getModelsArray())
          if (
            n.parentType ===
            o("WAWebListItemParentType").LabelItemParentType.Contact
          ) {
            var r = e.get(n.parentId);
            r != null ? r.push(t.id) : e.set(n.parentId, [t.id]);
          }
      return e;
    }
    function g(t) {
      var n;
      try {
        var r = o("WAWebWidFactory").createWid(t);
        if (!r.isUser()) return null;
        n = o("WAWebWidFactory").asUserWidOrThrow(r);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "WAWebCustomerManagerSearchValueCache: customer id is not a wid",
                ])),
            )
            .sendLogs("label-item-parent-not-a-wid"),
          null
        );
      }
      return n.isLid()
        ? o("WAWebApiContact").getPnIfLidIsLatestMapping(n)
        : o("WAWebApiContact").getCurrentLid(n);
    }
    l.CustomerSearchValueCache = d;
  },
  98,
);
