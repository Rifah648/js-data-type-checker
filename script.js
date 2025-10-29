function checkType() {
  let input = document.getElementById("userinput").value.trim();
  let result = document.getElementById("result");

  
  document.getElementById("userinput").style.borderColor = "#fcb69f";

  let evaluated;

  
  try {
    evaluated = JSON.parse(input);
  } catch {
    
    try {
      
      if (/^\s*function\s*\(/.test(input) || /^\s*\(\s*\)\s*=>/.test(input)) {
        evaluated = eval('(' + input + ')'); 
      } else {
        evaluated = eval(input);
      }
    } catch {
      
      evaluated = input;
    }
  }

  
  let type;
  if (Array.isArray(evaluated)) {
    type = "array";
  } else if (evaluated === null) {
    type = "null";
  } else if (evaluated === undefined) {
    type = "undefined";
  } else if (typeof evaluated === "function") {
    type = "function";
  } else if (typeof evaluated === "object") {
    type = "object";
  } else if (typeof evaluated === "string") {
    
    if (/^\s*[\{\[]/.test(input)) {
      result.innerHTML = "⚠️ Invalid input! Check your syntax.";
      document.getElementById("userinput").style.borderColor = "red";
      return;
    }
    type = "string";
  } else {
    type = typeof evaluated;
  }

  
  result.innerHTML = `✅ Data Type: <b style="color:#007bff">${type}</b>`;
}
