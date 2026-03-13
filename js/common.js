(() => {
  const STORE_UNLOCK = "unlocked";
  const STORE_POEM_KEY = "poemKey";
  const STORE_POEM_META = "poemMeta";
  const STORE_POEM_TITLE = "poemTitle";
  const STORE_POEM_TEXT = "poemText";

  const PASSWORD = "NicoleMissiona";

  const poemLibrary = {
    memory: {
      title: "Memory Match",
      meta: "You found all the pairs.",
      text:
        "Kung ang puso ko’y may silid ng alaala,\n" +
        "Pangalan mo’y nakaukit, di mabubura ng tadhana.\n" +
        "Kahit libong bituin ang sa langit ay mawala,\n" +
        "Ikaw pa rin ang hanap, sa bawat paghinga.\n\n" +
        "Tinitingnan kita nang may pagmamahal na wagas,\n" +
        "Hindi nagmamadali, pag-ibig ay walang wakas.\n" +
        "Araw-araw kitang pipiliin, pangako’y di kukupas,\n" +
        "Hanggang ang dulo ng walang hanggan ay ating matuklas.\n",
    },
    quiz: {
      title: "Sweet Quiz",
      meta: "You finished the quiz.",
      text:
        "Sumagot ang puso mo, tinig ay narinig,\n" +
        "Kaya heto ang puso ko, sa iyo’y pumipintig.\n\n" +
        "Subukan mong muli, ibang landas ay tahakin,\n" +
        "Ibang wakas man, ikaw pa rin ang mamahalin.\n",
    },
    tap: {
      title: "Tap Hearts",
      meta: "You collected a lot of hearts.",
      text:
        "Di ko man hawak ang susi ng kinabukasan,\n" +
        "Alam kong ikaw ang nais kong laging hagkan.\n" +
        "Patuloy na darating, kahit bagyo’y dumaan,\n" +
        "Sa piling ko’y payapa, yakap ko ay iyong tahanan.\n\n" +
        "Kung ang pag-ibig ay dagat ng pagsisikap,\n" +
        "Lalanguyin ko ito, maabot lang ang iyong yakap.\n" +
        "Ang bawat tibok, ikaw ang laging pangarap,\n" +
        "Sa iyo lang sasaya, at ikaw lang ang tanging hinahanap.\n",
    },
    gallery: {
      title: "Pictures",
      meta: "Little moments, big feelings.",
      text:
        "Ang bawat larawan, munting piraso ng langit,\n" +
        "Kuwento ng pag-ibig na sa atin ay nakaukit.\n" +
        "Kung sakaling malimot, halaga mo’y mawaglit,\n" +
        "Bumalik ka rito, sa puso ko’y kumapit.\n\n" +
        "Ikaw ang sining na di pagsasawaang masdan,\n" +
        "Ang tula ng buhay ko na walang katapusan.\n" +
        "Sa bawat tingin, mundo’y nagkukulay,\n" +
        "Ikaw ang obra na sa akin ay nagbigay-buhay.\n",
    },
  };

  const galleryImages = [
    // You can use .jpg, .png, .svg, .gif, etc.
    "./assets/photos/01.jpeg",
    "./assets/photos/02.jpeg",
    "./assets/photos/03.png",
    "./assets/photos/04.jpeg",
    "./assets/photos/05.jpeg",
    "./assets/photos/06.jpeg",
  ];

  function $(selector) {
    return document.querySelector(selector);
  }

  function $all(selector) {
    return Array.from(document.querySelectorAll(selector));
  }

  function isUnlocked() {
    return sessionStorage.getItem(STORE_UNLOCK) === "1";
  }

  function setUnlocked(value) {
    if (value) sessionStorage.setItem(STORE_UNLOCK, "1");
    else sessionStorage.removeItem(STORE_UNLOCK);
  }

  function requireUnlocked() {
    if (isUnlocked()) return true;
    location.replace("./index.html");
    return false;
  }

  function setPoemSelection(key, metaOverride, titleOverride, textOverride) {
    sessionStorage.setItem(STORE_POEM_KEY, key);
    if (typeof metaOverride === "string" && metaOverride.length > 0) {
      sessionStorage.setItem(STORE_POEM_META, metaOverride);
    } else {
      sessionStorage.removeItem(STORE_POEM_META);
    }

    if (typeof titleOverride === "string" && titleOverride.length > 0) {
      sessionStorage.setItem(STORE_POEM_TITLE, titleOverride);
    } else {
      sessionStorage.removeItem(STORE_POEM_TITLE);
    }

    if (typeof textOverride === "string" && textOverride.length > 0) {
      sessionStorage.setItem(STORE_POEM_TEXT, textOverride);
    } else {
      sessionStorage.removeItem(STORE_POEM_TEXT);
    }
  }

  function getPoemSelection() {
    const key = sessionStorage.getItem(STORE_POEM_KEY) || "memory";
    const meta = sessionStorage.getItem(STORE_POEM_META) || "";
    const title = sessionStorage.getItem(STORE_POEM_TITLE) || "";
    const text = sessionStorage.getItem(STORE_POEM_TEXT) || "";
    return { key, meta, title, text };
  }

  window.Valentine = {
    PASSWORD,
    poemLibrary,
    galleryImages,
    $,
    $all,
    isUnlocked,
    setUnlocked,
    requireUnlocked,
    setPoemSelection,
    getPoemSelection,
  };
})();
