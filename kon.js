window.onload = function () {
  // pilih mode: "video" atau "image"
  const bgMode = "image"; // ganti ke "video" kalo mau pake video

  if (bgMode === "video") {
    // background video
    const videoBg = document.createElement("video");
    videoBg.src = "https://www.dl.dropboxusercontent.com/scl/fi/clhupq8oy0ka3357r2xp4/a83d84ccc0b69412733a385c6550485b_720w.mp4?rlkey=6h4s7cq8jmac6y2xh1d6kzvo8&st=niyf3nc9&raw=1";
    videoBg.autoplay = true;
    videoBg.loop = true;
    videoBg.muted = true;
    Object.assign(videoBg.style, {
      position: "fixed", top: "0", left: "0", width: "100%", height: "100%",
      objectFit: "cover", zIndex: "-1"
    });
    document.body.appendChild(videoBg);
  } else {
    // background image
    document.body.style.margin = "0";
    document.body.style.height = "100vh";
    document.body.style.backgroundImage = "url('https://files.catbox.moe/uliy7l.jpg')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.overflow = "hidden";
  }

  // gambar tengah
  const img = document.createElement("img");
  img.src = "https://files.catbox.moe/8t6q7j.jpg";
  Object.assign(img.style, {
    position: "fixed", top: "20%", left: "50%",
    transform: "translate(-50%, -50%) scale(0.15)",
    zIndex: "10", maxWidth: "none", maxHeight: "none"
  });
  document.body.appendChild(img);

  // teks scroll
  const marquee = document.createElement("div");
  Object.assign(marquee.style, {
    position: "fixed", bottom: "20px", left: "0",
    width: "100%", overflow: "hidden", whiteSpace: "nowrap", zIndex: "20"
  });

  const text = document.createElement("div");
  text.innerHTML = `
    <span style="padding-right: 30px;">kami hanya bermain — kami hanya bermain — kami hanya bermain —</span>
    <span style="padding-right: 30px;">kami hanya bermain — kami hanya bermain — kami hanya bermain —</span>
  `;
  Object.assign(text.style, {
    display: "inline-block", fontSize: "15px",
    fontFamily: "monospace", color: "white",
    animation: "scrollText 15s linear infinite"
  });
  marquee.appendChild(text);
  document.body.appendChild(marquee);

  // animasi CSS
  const style = document.createElement("style");
  style.textContent = `
    @keyframes scrollText {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
  `;
  document.head.appendChild(style);

  // audio player
  const audio = document.createElement("audio");
  audio.src = "https://www.dl.dropboxusercontent.com/scl/fi/o2ofem2243tziq2zo2efq/TikSave.io_7430185630447062315.mp3.m4a?rlkey=zkd8fquq6e60hj1fosynau4h2&st=yamdk0rj&raw=1";
  audio.controls = true;
  audio.loop = true;
  Object.assign(audio.style, {
    position: "fixed",
    bottom: "60px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "90%",
    maxWidth: "400px",
    zIndex: "10000"
  });
  document.body.appendChild(audio);
};