// utils/parseClientReport.js
function parseClientReport(content) {
  console.log('azaz', content.includes('User') );
  const lines = content.split(/\r?\n/).map((l) => l.trim());
  let computerName = null, os = null, processor = null, ram = null, drives = null;
  for (let index = 0; index < lines.length; index++) {
    if (lines[index].includes('User') && lines[index+1].startsWith('----') ){
      computerName = lines[index+2].split("Name:")[1];
      console.log("computerName", computerName);
    }

    if (String(lines[index]).startsWith('Operating System') && String(lines[index+1]).startsWith('----') ){
      os = lines[index+2] + lines[index+3];
      console.log("os", os);
    }

    if (String(lines[index]).startsWith('Computer') && String(lines[index+1]).startsWith('----') ){
      processor = lines[index+3];
      console.log("processor", processor);
    }

    if (String(lines[index]).startsWith('Memory') && String(lines[index+1]).startsWith('----') ){
      ram = lines[index+2];
      console.log("ram", ram);
    }

    if (String(lines[index]).startsWith("Drive Space") && String(lines[index+1]).startsWith("----") ){
      drives = lines[index+2] + " | " + lines[index+3] + " | " + lines[index+4];
      console.log("drives", drives);
    }
    
  }
  // Try to extract computer name if available in filename or inside file
  
    console.log("computerName",computerName)
    console.log("processor",processor)
    console.log("ram",ram)
    console.log("drives",drives)
    console.log("operatingSystem", os)

  return {
    computerName,
    processor,
    ram,
    drives,
    operatingSystem: os,
  };
}
module.exports = parseClientReport;