const projects = [];

if (process.env.SHARED) {
  for (let i = 0; i < 26; ++i) {
    const dependencies = i ? [`a${i - 1}`, `b${i - 1}`] : [];
    projects.push({ name: `a${i}`, dependencies }, { name: `b${i}`, dependencies });
  }
} else {
  for (let i = 0; i < 102; ++i)
    projects.push({ name: String(i), dependencies: i ? [String(i - 1)] : [] });
}

module.exports = { projects };
