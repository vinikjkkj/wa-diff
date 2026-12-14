__d(
  "WAWebUserDisclosureCollection",
  [
    "WAWebBaseCollection",
    "WAWebGetUserDisclosuresContentsAction",
    "WAWebMiscErrors",
    "WAWebUserDisclosureModel",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 864e5,
      s = (function (t) {
        function n() {
          for (var n, r = arguments.length, a = new Array(r), i = 0; i < r; i++)
            a[i] = arguments[i];
          return (
            (n = t.call.apply(t, [this].concat(a)) || this),
            (n.findImpl = async function (t) {
              var r,
                a = t.toString(),
                i = n.get(a);
              if (
                i != null &&
                i.privacyDisclosureModal != null &&
                i.endDate != null &&
                ((r = i.endDate) == null ? void 0 : r.getTime()) > Date.now() &&
                Date.now() - i.lastUpdated.getTime() < e
              )
                return i;
              var l = await o(
                "WAWebGetUserDisclosuresContentsAction",
              ).getDisclosuresContentAction(parseInt(a, 10));
              if (l == null) {
                var s, u;
                throw new (o("WAWebMiscErrors").ModelCreateError)(
                  (s = (u = n.modelClass) == null ? void 0 : u.name) != null
                    ? s
                    : "Unknown",
                  void 0,
                );
              }
              return n.gadd(
                {
                  id: a,
                  policyVersion: l.policyVersion,
                  privacyDisclosureModal: l.privacyDisclosureModal,
                  endDate: l.endDate,
                  lastUpdated: new Date(),
                },
                { merge: !0 },
              );
            }),
            babelHelpers.assertThisInitialized(n) ||
              babelHelpers.assertThisInitialized(n)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.find = async function (n, r) {
            var e,
              o = this.get(n);
            if (o == null || o.privacyDisclosureModal != null)
              return t.prototype.find.call(this, n, r);
            var a = await this.update(n, r);
            return (e = Array.isArray(a) ? a[0] : a) != null ? e : o;
          }),
          (a.updateNoticeStage = async function (t) {
            var e = t.accepted,
              n = t.id,
              o = t.policyVersion,
              a = t.stage,
              i = new (r("WAWebUserDisclosureModel"))({
                id: n,
                policyVersion: o,
                accepted: e,
                stage: a,
                lastUpdated: new Date(),
              });
            this.gadd(i, { merge: !0 });
          }),
          n
        );
      })(o("WAWebBaseCollection").BaseCollection);
    s.model = r("WAWebUserDisclosureModel");
    var u = new s();
    l.UserDisclosureCollection = u;
  },
  98,
);
