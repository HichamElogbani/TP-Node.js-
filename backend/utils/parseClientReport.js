// utils/parseClientReport.js
function parseClientReport(content) {
  const lines = content.split("\n");

  const extractSection = (title) => {
    const start = lines.findIndex((l) => l.trim().startsWith(title));
    if (start === -1) return null;

    const nextSeparator = lines.slice(start + 1).findIndex((l) => l.trim() === "");
    const end = nextSeparator === -1 ? lines.length : start + 1 + nextSeparator;

    return lines.slice(start + 1, end).join("\n").trim();
  };

  // Extract key sections
  const operatingSystemSection = extractSection("Operating System");
  const computerSection = extractSection("Computer");
  const memorySection = extractSection("Memory");
  const drivesSection = extractSection("Drive Space");

  // Clean and parse info
  const operatingSystem = operatingSystemSection
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(" | ");

  const cpu = computerSection
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(" | ");

  const memory = memorySection
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(" | ");

  const drives = drivesSection
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join(" | ");

  return { operatingSystem, cpu, memory, drives };
}

module.exports = parseClientReport;