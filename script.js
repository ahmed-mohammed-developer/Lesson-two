// دوال العمليات الحسابية
function sum(x, y) {
  return x + y;
}

function subtract(x, y) {
  return x - y;
}

function multiply(x, y) {
  return x * y;
}

function divide(x, y) {
  if (y === 0) {
    return "لا يمكن القسمة على صفر!";
  }
  return x / y;
}

// دالة لعرض النتيجة
function showResult(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result;

  switch(operation) {
    case 'sum':
      result = sum(num1, num2);
      break;
    case 'subtract':
      result = subtract(num1, num2);
      break;
    case 'multiply':
      result = multiply(num1, num2);
      break;
    case 'divide':
      result = divide(num1, num2);
      break;
  }

  document.getElementById("result").innerText = "النتيجة: " + result;
}
