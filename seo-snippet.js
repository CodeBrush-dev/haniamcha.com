// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.haniamcha.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.haniamcha.com/","title_tag":"خدمات طبية تشيكية وتنسيق علاج في التشيك | شركة هاني عمشة","meta_description":"شركة هاني عمشة لخدمات طبية تشيكية، تنسيق علاج في التشيك، حجز في مصحات، ترجمة طبية إنجليزية، تأمين نقل بالمطار، شقق مفروشة للتأجير ومساعدة للمرضى العرب."},{"page_url":"https://www.haniamcha.com/book-online","title_tag":"حجز في مصحات وخدمات طبية تشيكية | شركة هاني عمشة","meta_description":"احجز خدمات طبية تشيكية وبرامج تأهيل بعد الجراحة في التشيك مع شركة هاني عمشة، حجز في مصحات، رحلات جوية خاصة، وتأمين نقل بالمطار للمرضى العرب."},{"page_url":"https://www.haniamcha.com/blog","title_tag":"تأهيل بعد الجراحة وبرامج نقاهة في التشيك | هاني عمشة","meta_description":"مقالات متخصصة حول تأهيل بعد الجراحة وبرامج نقاهة في التشيك، خدمات طبية تشيكية، تنسيق علاج في التشيك، ومساعدة للمرضى العرب مع شركة هاني عمشة."}],"keywords":["خدمات طبية تشيكية","تنسيق علاج في التشيك","حجز في مصحات","ترجمة طبية إنجليزية","رحلات جوية خاصة","تأمين نقل بالمطار","مساعدة للمرضى العرب","تأهيل بعد الجراحة","شقق مفروشة للتأجير","برامج نقاهة في التشيك"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://www.haniamcha.com/#organization",
  "name": "شركة هاني عمشة",
  "url": "https://www.haniamcha.com/",
  "description": "شركة تنسيق طبية متخصصة بتنسيق رحلات العلاج الطبيعي والتأهيلي للمرضى العرب في جمهورية التشيك منذ عام 2001، تشمل خدمات الحجز في المصحات، الترجمة، النقل، السكن، وتنظيم برامج العلاج والنقاهة.",
  "image": "https://static.wixstatic.com/media/56e705_6dd085e078564a35b24873568a07dcad%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/56e705_6dd085e078564a35b24873568a07dcad%7Emv2.jpg",
  "logo": "https://static.wixstatic.com/media/56e705_6dd085e078564a35b24873568a07dcad%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/56e705_6dd085e078564a35b24873568a07dcad%7Emv2.jpg",
  "email": "info@haniamcha.com",
  "telephone": "+420773134564",
  "areaServed": [
    {
      "@type": "Country",
      "name": "Czech Republic"
    },
    {
      "@type": "Country",
      "name": "Countries with Arabic-speaking patients"
    }
  ],
  "sameAs": [],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "06:00",
      "closes": "18:00"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+420773134564",
      "email": "info@haniamcha.com",
      "availableLanguage": [
        "ar",
        "en"
      ]
    }
  ],
  "serviceOffer": {
    "@type": "OfferCatalog",
    "name": "خدمات شركة هاني عمشة",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalBusiness",
          "name": "تنسيق حجز العلاج في المصحات التشيكية",
          "description": "تنسيق حجز المصحة بعد التواصل مع المريض وإرسال المعلومات والتقارير الطبية للتقييم الطبي، واختيار المصحة المناسبة وإصدار دعوة للسفارة لتأشيرة السفر."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين النقل من وإلى مطار براغ الدولي",
          "description": "تأمين النقل من مطار براغ الدولي إلى تبليتسه، مع إمكانية إرسال السيارة مجانا في حال الإقامة داخل المصحة لمدة شهر أو أكثر."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين سيارات للإيجار",
          "description": "خدمة حجز سيارات للإيجار لاستخدامها خلال فترة الإقامة لأغراض السياحة والتنقل، مع إمكانية استلام وتسليم السيارة في مطار براغ."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين رحلات جوية خاصة",
          "description": "تنظيم رحلات جوية خاصة بترخيص طيران مع خصومات خاصة لعملاء المكتب."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "LodgingBusiness",
          "name": "تأمين حجز شقق وفنادق وشقق فندقية مفروشة",
          "description": "حجز شقق أو فنادق أو شقق فندقية للمرافقين خارج المصحة بحسب المواصفات المطلوبة مع تصويرها وإرسالها قبل السفر."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "ترجمة التقارير الطبية",
          "description": "خدمة ترجمة التقارير الطبية إلى اللغة الإنجليزية وتصديقها من الوزارات والسفارات المعنية وإصدار الشهادات والمشاهد لأغراض العمل."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalTherapy",
          "name": "كبسولة الأكسجين عالي الضغط",
          "description": "تشغيل كبسولات الأكسجين المضغوط من قبل فريق حاصل على شهادة تشغيل متخصصة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "رحلات إلى ميدان الرماية",
          "description": "تنظيم رحلات لهواة الرماية والسلاح إلى ميدان الرماية بترخيص سلاح وحمل وبأسعار خاصة لعملاء الشركة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين شرائح بيانات واتصال",
          "description": "توفير شرائح اتصال وبيانات للعملاء فور الوصول وفق أفضل العروض المتاحة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين أدوات طبية",
          "description": "توفير أدوات طبية لازمة للمريض للإيجار أو الشراء مثل الكراسي المتحركة اليدوية أو الكهربائية والرافعات والمشايات وخدمة النقل بذوي الاحتياجات الخاصة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين خدمة الشحن الجوي",
          "description": "خدمة شحن جوي للأمتعة مع استلامها ووزنها وتغليفها وإرسالها للشحن الجوي وتسليم بوليصة الشحن للمسافر."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين مواعيد في عيادات مختصة",
          "description": "تنسيق مواعيد عند أطباء أخصائيين مثل الأعصاب أو العظام مع الحجز والنقل والترجمة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين برامج نقاهة للمرافقين",
          "description": "برامج نقاهة للمرافقين مثل جلسات التدليك والعلاج بالطين والعلاج المائي خارج أوقات علاج المريض."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين صالة كبار الشخصيات في مطار براغ",
          "description": "حجز صالة كبار الشخصيات في مطار براغ مع نقل المسافرين من الطائرة إلى الصالة وإنهاء معاملات الجوازات واستلام الأمتعة."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تأمين أراضٍ وعقارات للبيع",
          "description": "خدمة شراء شقق ومنازل وأراضٍ في مدينة تبليتسه مع متابعة مراحل البيع والشراء والترميم والبناء وإمكانية الاستثمار والتأجير."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Course",
          "name": "تأمين كورسات لغة إنجليزية للأطفال",
          "description": "تنسيق برامج تعليمية في مدارس لغة إنجليزية للأطفال المرافقين للمريض أثناء فترة العلاج في المصحات."
        }
      }
    ]
  },
  "hasOfferCatalog": {
    "@id": "https://www.haniamcha.com/#organization"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
