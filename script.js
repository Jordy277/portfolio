$(function() {
  // --- Footer year ---
  $("#year").text(new Date().getFullYear());

  // --- Lightbox gallery ---
  const lightbox = $("#lightbox");
  const imgs = $(".art-grid img");
  const lightboxImg = $(".lightbox-img");
  let index = 0;

  imgs.click(function() {
    index = imgs.index(this);
    showImage(index);
    lightbox.addClass("active").fadeIn(200);
    $("body").css("overflow", "hidden"); // prevent background scroll
  });

  $(".close").click(closeLightbox);
  $("#lightbox").click(function(e) {
    if ($(e.target).is("#lightbox")) closeLightbox();
  });

  $(".next").click((e) => {
    e.stopPropagation();
    showImage((index + 1) % imgs.length);
  });

  $(".prev").click((e) => {
    e.stopPropagation();
    showImage((index - 1 + imgs.length) % imgs.length);
  });

  $(document).on("keydown", function(e) {
    if (!lightbox.hasClass("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showImage((index + 1) % imgs.length);
    if (e.key === "ArrowLeft") showImage((index - 1 + imgs.length) % imgs.length);
  });

  function showImage(i) {
    lightboxImg.attr("src", imgs.eq(i).attr("src"));
    index = i;
  }

  function closeLightbox() {
    lightbox.removeClass("active").fadeOut(200);
    $("body").css("overflow", "auto");
  }

  // --- Header hide in hero, show after scroll ---
  const header = $("header");
  const heroHeight = $("#hero").outerHeight();

  // Start hidden
  header.removeClass("visible");

  $(window).on("scroll", function() {
    if ($(this).scrollTop() < heroHeight * 0.8) {
      header.removeClass("visible");
    } else {
      header.addClass("visible");
    }
  });

  // --- Smooth scrolling for anchor links ---
  $('a[href^="#"]').on("click", function(e) {
    e.preventDefault();
    const target = $(this.getAttribute("href"));
    if (target.length) {
      $("html, body").animate(
        { scrollTop: target.offset().top },
        700,
        "swing"
      );
    }
  });
});
