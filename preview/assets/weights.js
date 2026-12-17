"use strict";
(() => {
  const byId = id => document.getElementById(id);
  function parseNumbers(raw) {
    const cleaned = raw.trim().replace(/，/g, ",");
    if (!cleaned || /(^,|,\s*,|,$)/.test(cleaned)) throw new Error("存在空值，请补齐数字。");
    const fields = cleaned.split(/\s*,\s*|\s+/);
    const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
    if (fields.some(v => !numberPattern.test(v) || !Number.isFinite(Number(v)))) {
      throw new Error("只接受有限数值，请去掉单位、缺失标记或其他字符。");
    }
    return fields.map(Number);
  }
  const sum = arr => arr.reduce((total, value) => total + value, 0);
  function calculate(t, y) {
    if (t.length !== y.length) throw new Error("时间点和观测值的个数必须一致。");
    if (t.length < 2) throw new Error("至少需要两个时间点。");
    const span = t[t.length - 1] - t[0];
    const gaps = t.slice(1).map((v, i) => v - t[i]);
    if (gaps.some(gap => gap <= 0)) throw new Error("时间必须严格递增，不能重复。");
    if (!Number.isFinite(span)) throw new Error("时间跨度超出计算范围。");
    const w = t.map((_, i) => ((gaps[i-1] || 0) + (gaps[i] || 0)) / span / 2);
    const contributions = y.map((v, i) => v * w[i]);
    const weighted = sum(contributions);
    const simple = sum(y.map(v => v / y.length));
    if (![weighted, simple].every(Number.isFinite)) throw new Error("数值超出计算范围。");
    return {w, contributions, weighted, simple};
  }
  function rCode(t,y) {
    return [
      "time <- c(" + t.join(", ") + ")",
      "value <- c(" + y.join(", ") + ")",
      "dt <- diff(time)",
      "w <- (c(0, dt) + c(dt, 0)) / sum(dt) / 2",
      "data.frame(time, value, w, contribution = value * w)",
      "c(weighted = sum(value * w), simple = mean(value))"
    ].join("\n");
  }
  if (typeof document === "undefined") {
    if (typeof module !== "undefined") module.exports = {parseNumbers,calculate,rCode};
    return;
  }
  const form = byId("calc"), results = byId("results"), message = byId("message");
  const format = n => String(Number(n.toPrecision(8)));
  function clearResult() {
    results.hidden = true;
    message.hidden = true;
    byId("rows").replaceChildren();
    byId("r-snippet").textContent = "";
  }
  function update() {
    clearResult();
    try {
      const t = parseNumbers(byId("times").value);
      const y = parseNumbers(byId("values").value);
      const {w, contributions, weighted, simple} = calculate(t, y);
      byId("weighted").textContent = format(weighted);
      byId("simple").textContent = format(simple);
      const fragment = document.createDocumentFragment();
      t.forEach((v,i) => {
        const row = document.createElement("tr");
        for (const text of [format(v),format(y[i]),format(w[i]*100)+"%",format(contributions[i])]) {
          const cell = document.createElement("td");
          cell.textContent = text;
          row.append(cell);
        }
        fragment.append(row);
      });
      byId("rows").append(fragment);
      byId("r-snippet").textContent = rCode(t,y);
      results.hidden = false;
    } catch (error) {
      message.textContent = error.message;
      message.hidden = false;
    }
  }
  form.addEventListener("submit", event => { event.preventDefault(); update(); });
  form.addEventListener("input", clearResult);
  byId("restore-example").addEventListener("click", () => { form.reset(); update(); });
  form.hidden = false;
  update();
})();
