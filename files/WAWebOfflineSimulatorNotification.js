__d(
  "WAWebOfflineSimulatorNotification",
  [
    "InsecureRandom",
    "WATimeUtils",
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebLidAwareContactsDB",
    "WAWebModelStorageUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      t === void 0 && (t = 1);
      for (var n = [], r = 0; r < t; r++) {
        var a,
          i = o("WAWebWidFactory").createWid("16505555555@s.whatsapp.net"),
          l = o("WAWebWidFactory").createWid("16505555555@s.whatsapp.net");
        n.push(
          (a = o("WAWap")).wap(
            "notification",
            {
              from: o("WAWebCommsWapMd").CHAT_JID(e),
              type: "w:gp2",
              id: a.CUSTOM_STRING(a.generateId()),
              participant: o("WAWebCommsWapMd").DEVICE_JID(i),
              notify: a.CUSTOM_STRING("Test"),
              offline: "0",
              t: a.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
            },
            a.wap(
              "add",
              null,
              a.wap("participant", { jid: o("WAWebCommsWapMd").DEVICE_JID(l) }),
            ),
          ),
        );
      }
      return n;
    }
    var s = o("WAWebWidFactory").createWid("16505555555@s.whatsapp.net");
    function u(e, t) {
      return (
        t === void 0 && (t = 1),
        Array.from({ length: t }, function (e, t) {
          return t;
        }).map(function (t) {
          var n;
          return (n = o("WAWap")).wap(
            "notification",
            {
              from: o("WAWebCommsWapMd").CHAT_JID(e),
              type: "w:gp2",
              participant: o("WAWebCommsWapMd").DEVICE_JID(s),
              id: n.CUSTOM_STRING(n.generateId()),
              offline: "0",
              t: n.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
            },
            n.wap("subject", {
              s_o: o("WAWebCommsWapMd").DEVICE_JID(s),
              subject: n.CUSTOM_STRING("test-subject-" + t),
              s_t: n.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
            }),
          );
        })
      );
    }
    async function c(e) {
      e === void 0 && (e = 1);
      for (
        var t = await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["contact"],
              function () {
                return r("WAWebLidAwareContactsDB").all();
              },
              "debugReadAllContacts",
            ),
          n = [],
          a = 0;
        a < e;
        a++
      ) {
        var i,
          l = Math.floor(r("InsecureRandom").random() * t.length),
          s = t[l],
          u = o("WAWebWidFactory").createWid(s.id);
        n.push(
          (i = o("WAWap")).wap(
            "notification",
            {
              from: o("WAWebCommsWapMd").DEVICE_JID(u),
              type: "encrypt",
              id: i.CUSTOM_STRING(i.generateId()),
              t: i.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
            },
            i.wap("identity", null),
          ),
        );
      }
      return n;
    }
    async function d(e) {
      e === void 0 && (e = 1);
      for (
        var t = await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["group-metadata"],
              function (e) {
                var t = e[0];
                return t.all();
              },
              "debugReadAllGroups",
            ),
          n = t.filter(function (e) {
            return e.isParentGroup;
          }),
          a = o("WAWebWidFactory").createWid("16505555555@s.whatsapp.net"),
          i = [],
          l = 0;
        l < e;
        l++
      ) {
        var s,
          u = Math.floor(r("InsecureRandom").random() * n.length),
          c = n[u],
          d = o("WAWebWidFactory").createWid(c.id),
          m = o("WAWebWidFactory").createWid("120363038109422" + l + "@g.us");
        i.push(
          (s = o("WAWap")).wap(
            "notification",
            {
              from: o("WAWebCommsWapMd").CHAT_JID(d),
              type: "w:gp2",
              participant: o("WAWebCommsWapMd").DEVICE_JID(a),
              id: s.CUSTOM_STRING(s.generateId()),
              offline: "0",
              t: s.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
            },
            s.wap(
              "link",
              { link_type: "sub_group" },
              s.wap("group", {
                jid: o("WAWebCommsWapMd").CHAT_JID(m),
                subject: s.CUSTOM_STRING("Group-" + l),
                s_t: s.CUSTOM_STRING(String(o("WATimeUtils").unixTime())),
              }),
            ),
          ),
        );
      }
      return i;
    }
    ((l.createGroupChangeNotifications = e),
      (l.createGroupSubjectNotifications = u),
      (l.createIdentityChangeNotification = c),
      (l.createCommunityLinkNotification = d));
  },
  98,
);
