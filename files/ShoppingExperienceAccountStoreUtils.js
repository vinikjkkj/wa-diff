__d(
  "ShoppingExperienceAccountStoreUtils",
  ["AdsAccountStore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (
        ((e = r("AdsAccountStore").getSelectedAccount().getValue()) == null
          ? void 0
          : e.is_shopping_experience_enabled) === !0
      );
    }
    l.isShoppingExperienceAccount = e;
  },
  98,
);
