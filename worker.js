
self.onmessage = function (event) {
  /*
    event.data contains data sent from main thread.
  */
  const data = event.data;

  if (data.task === "heavyCalculation") {
    const limit = data.limit;

    const start = performance.now();

    let sum = 0;

    /*
      Heavy work happens here.
    */
    for (let i = 0; i < limit; i++) {
      sum += i;
    }

    const end = performance.now();

    /*
      Send result back to main thread.
    */
    self.postMessage({
      result: sum,
      time: ((end - start) / 1000).toFixed(2),
    });
  }
};