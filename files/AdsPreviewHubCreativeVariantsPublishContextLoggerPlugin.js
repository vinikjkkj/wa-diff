__d(
  "AdsPreviewHubCreativeVariantsPublishContextLoggerPlugin",
  ["AdsPEPublishContextLoggingStoreUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t) {
          if (r("gkx")("1100"))
            try {
              var e,
                n = (e = t.selection) == null ? void 0 : e.get("ad");
              if (n == null || n.size === 0) return;
              var a = o(
                "AdsPEPublishContextLoggingStoreUtils",
              ).getPublishContext(n.toArray());
              a != null &&
                o("AdsPEPublishContextLoggingStoreUtils").logPublishContext(
                  t.fakePublishID,
                  a,
                );
            } catch (e) {}
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
