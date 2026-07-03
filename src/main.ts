const button = document.getElementById("play") as HTMLButtonElement;

button.addEventListener("click", () => {
  const audioCtx = new AudioContext();
  const osc = audioCtx.createOscillator();
  osc.type = "square";
  osc.frequency.value = 440;

  osc.connect(audioCtx.destination);
  osc.start();

  setTimeout(()=> {
    osc.stop();
  }, 300);

});
